import {additionalLessons} from "./public-additional-lessons";
import type {AmSolveCubicsModel} from "./public-am-solve-cubics-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<AmSolveCubicsModel>();
const given="amSolveGiven",probe="amSolveProbe",repeat="amSolveRepeat",exact="amSolveExact",meeting="amSolveMeeting";
const start=(...v:number[])=>[...v,0];

section("Keep the first solution",undefined,10,[1,2,3],
  "Work over the real numbers. If ~P(x)=(mx+n)Q(x)~, then ~P(x)=0~ means ~mx+n=0~ or ~Q(x)=0~. Record the first solution before dividing. Solve the whole quadratic and combine the results. A solution that appears in both lists belongs in the final set once.",
  ["Two routes to zero","Solve ~x^3-2x^2-13x-10=0~ given the factor ~x+1~. Record ~x=-1~. Using ~-1~ on ~1,-2,-13,-10~ gives the row ~1,-3,-10,0~. The quadratic is ~x^2-3x-10=(x-5)(x+2)~. The three solutions are ~-2,-1,5~. Their product is 10, consistent with the constant ~-10~."]);
ask("Keep a known root","Solve ~x^3-2x^2-9x+18=0~ given the root 3. Enter all three solutions in any order.",given,start(1,-3,1,1,-6),[-3,2,3],
  "Write down 3 before using it to find the quadratic.","Using 3 with ~1,-2,-9,18~ gives ~1,1,-6,0~. Hence ~P=(x-3)(x^2+x-6)~.",
  "Since ~x^2+x-6=(x+3)(x-2)~, the complete set is ~-3,2,3~. Each value makes a factor zero.");
ask("Use a plus sign correctly","The equation ~x^3-4x^2-7x+10=0~ has factor ~x+2~ on the left. Give all three solutions.",given,start(1,2,1,-6,5),[-2,1,5],
  "Use the zero of ~x+2~ as the multiplier.","The known solution is ~-2~. The synthetic row is ~1,-6,5,0~ since ~-4-2=-6~, ~-7+12=5~ and ~10-10=0~.",
  "The quotient is ~(x-1)(x-5)~. The solutions are ~-2,1,5~.");
ask("Include a fractional root","Given that ~2x-1~ is a factor of ~2x^3+x^2-25x+12~, solve ~2x^3+x^2-25x+12=0~. Enter all three roots.",given,start(2,-1,1,1,-12),[-4,"1/2",3],
  "The known solution is a fraction. Divide the first three synthetic entries by 2.","Using ~1/2~ produces ~2,2,-24,0~. The quotient for ~2x-1~ is ~x^2+x-12~.",
  "The quadratic is ~(x+4)(x-3)~. Combining its solutions with ~1/2~ gives ~-4,1/2,3~.");
ask("Combine overlapping lists","Solve ~2x^3-x^2-4x+3=0~ given the root 1. Enter the two distinct real solutions.",given,start(1,-1,2,1,-3),["-3/2",1],
  "One root also solves the quadratic.","Using 1 gives the row ~2,1,-3,0~. The quotient is ~2x^2+x-3=(2x+3)(x-1)~.",
  "The full product is ~(x-1)^2(2x+3)~. Only ~1~ and ~-3/2~ are distinct solutions.");
ask("Solve two non-monic factors","Solve ~6x^3-17x^2-5x+6=0~ given the factor ~3x+2~. Enter every solution exactly.",given,start(3,2,2,-7,3),["-2/3","1/2",3],
  "Find the root of the given factor, then compare coefficients to obtain the quadratic.","The first solution is ~-2/3~. Writing the other factor as ~2x^2+bx+3~ gives ~3b+4=-17~, so ~b=-7~. Check ~9+2b=-5~.",
  "The quadratic is ~(2x-1)(x-3)~. Together the factors give ~-2/3,1/2,3~.");

section("Find a first factor",undefined,11,[6,8,9,11],
  "First look for a common factor or group the terms in pairs. If the polynomial has integer coefficients and a non-zero constant, an integer root must divide that constant. Test a candidate by substitution. Only a zero justifies treating the bracket as a factor. An unsuccessful trial eliminates that input alone.",
  ["A short list of trials","For ~P=x^3-4x^2-x+4~, possible integer roots are ~\\pm1,\\pm2,\\pm4~. Since ~P(1)=1-4-1+4=0~, use 1 to get ~1,-3,-4,0~. The remaining factor is ~(x-4)(x+1)~. Thus ~P=0~ has solutions ~-1,1,4~. Grouping as ~(x-4)(x^2-1)~ gives the same answer."]);
ask("Recover from a failed test","For ~P=x^3-2x^2-11x+12~, compare the inputs ~-1~ and 1. Solve ~P=0~ and give all three solutions.",probe,start(1,1,-1,-12,-1),[-3,1,4],
  "A failed trial is useful. Try its opposite before dividing.","Here ~P(-1)=-1-2+11+12=20~ but ~P(1)=1-2-11+12=0~. Using 1 gives ~1,-1,-12,0~.",
  "Thus ~P=(x-1)(x-4)(x+3)~. The solutions are ~-3,1,4~.");
ask("Group the terms in pairs","Solve ~x^3+4x^2-4x-16=0~ by grouping. Give all three real solutions.",probe,start(-2,1,2,-8,2),[-4,-2,2],
  "Take a common factor from the first two terms and another from the last two.","Write ~x^2(x+4)-4(x+4)=(x+4)(x^2-4)~.",
  "The difference of squares gives ~(x+4)(x-2)(x+2)=0~. Hence ~x=-4,-2,2~.");
ask("Do not lose zero","A student divides ~x^3-x^2-12x=0~ by x and finds two roots. Give the complete solution set.",probe,start(0,1,-1,-12,1),[-3,0,4],
  "Factor out x first. At which value would division by x be invalid?","The equation is ~x(x^2-x-12)=0~. The first factor gives ~x=0~.",
  "The quadratic is ~(x-4)(x+3)~. The full set is ~-3,0,4~. Dividing by x without testing zero would lose that solution.");
ask("An integer test gives a fraction later","Solve ~2x^3-5x^2-11x-4=0~. Try ~x=-1~ and give all three roots.",probe,start(-1,2,-7,-4,1),[-1,"-1/2",4],
  "The first successful input does not force the other solutions to be integers.","At ~-1~ the value is ~-2-5+11-4=0~. Division by ~x+1~ gives the row ~2,-7,-4,0~.",
  "The quotient is ~(2x+1)(x-4)~. The three roots are ~-1,-1/2,4~.");
ask("Solve a difference of powers","Which list contains every real solution of ~x^3=9x~ exactly once?",probe,start(3,1,3,0,-3),"~-3,0,3~",
  "Move all terms to the left before taking out a factor.","The equation is ~x(x^2-9)=0~, so either ~x=0~ or ~x^2=9~.",
  "Taking both square roots gives ~x=\\pm3~. Together the three solutions are ~-3,0,3~.",
  ["~-3,3~","~0,3~","~-3,0,3~","~0,9~"]);
ask("Find a common bracket","Solve ~x^3-2x^2-16x+32=0~. Give all three distinct solutions.",probe,start(2,1,0,-16,-1),[-4,2,4],
  "Look for a common bracket after grouping the terms.","Group to obtain ~x^2(x-2)-16(x-2)=(x-2)(x^2-16)~. There is one common factor ~x-2~.",
  "Factor the difference of squares as ~(x-4)(x+4)~. The three solutions are ~-4,2,4~.");

section("Count distinct solutions",undefined,9,[12,13,14],
  "Multiplicity counts copies of a factor. A double root gives a point of contact with the axis. A triple root gives a crossing with a horizontal tangent. Either is a single value of x. In the experiment merge the two root positions and observe how the graph and the solution set change.",
  ["A double root supplies one value","Solve ~x^3-5x^2+7x-3=0~. Testing 1 gives zero. The quotient is ~x^2-4x+3=(x-1)(x-3)~. Hence the cubic is ~(x-1)^2(x-3)~. Its distinct roots are 1 and 3. The graph touches at 1 and crosses at 3."]);
ask("Count the contact once","Solve ~x^3-5x^2+3x+9=0~ using the factor ~x+1~. Enter the two distinct roots.",repeat,start(-1,3),[-1,3],
  "Check whether the quadratic is a perfect square.","Using ~-1~ gives ~1,-6,9,0~. The quotient is ~x^2-6x+9=(x-3)^2~.",
  "The equation becomes ~(x+1)(x-3)^2=0~. The roots are ~-1~ and 3, with 3 occurring twice.");
ask("Label the two intercepts","The graph ~y=x^3-12x+16~ has a zero at ~-4~. Enter the x-coordinate where it touches the axis, then the one where it crosses.",repeat,start(-4,2),[2,-4],
  "Find the multiplicity of each root before choosing the order.","Use ~-4~ with ~1,0,-12,16~ to get ~1,-4,4,0~. Thus ~y=(x+4)(x-2)^2~.",
  "The double root 2 gives contact. The simple root ~-4~ gives a crossing.","ordered");
ask("Three copies of one factor","For ~x^3+6x^2+12x+8=0~, enter the only real solution and its multiplicity, in order.",repeat,start(-2,-2),[-2,3],
  "Check whether the expression is the cube of a binomial.","The expansion of ~(x+2)^3~ is ~x^3+6x^2+12x+8~.",
  "All three factors vanish at ~-2~. This is a single solution of multiplicity 3.","ordered");
ask("A repeated negative solution","Solve ~x^3+6x^2+9x=0~. Give each distinct root once.",repeat,start(0,-3),[-3,0],
  "The linear factor x is visible. Complete the square in the other factor.","Take out x to get ~x(x^2+6x+9)=x(x+3)^2~.",
  "The root 0 is simple and ~-3~ is double. The distinct values are ~-3,0~.");
ask("Check a cancellation","For ~x^3=2x^2~, give the root lost by cancelling ~x^2~, then the sum of the distinct roots.",repeat,start(2,0),[0,2],
  "Rewrite as a product before deciding which divisions are valid.","Move all terms to obtain ~x^2(x-2)=0~. The solutions are 0 and 2.",
  "Their sum is 2. Cancelling ~x^2~ would lose the double root at zero, even though the sum would appear correct.","ordered");

section("Solve the remaining quadratic exactly",undefined,12,[17,18,19,22],
  "The quadratic can have two real roots, one repeated real root or no real roots. Calculate ~D=b^2-4ac~. When ~D>0~ is not a perfect square, keep the square root exact. Compare the resulting roots with the known solution before counting distinct values. Change c in the model and watch the quadratic move through the axis.",
  ["Keep the surds","For ~x^3-3x^2-2x+6=0~, grouping gives ~(x-3)(x^2-2)=0~. The quadratic gives ~x^2=2~ and hence ~x=\\pm\\sqrt{2}~. The complete set is ~-\\sqrt{2},\\sqrt{2},3~. Each exact surd makes the quadratic zero."]);
ask("Complete a square after division","Given the root 1 of ~x^3-5x^2+5x-1=0~, choose the complete set of real roots.",exact,start(1,1,-4,1),"~1,\\ 2-\\sqrt{3},\\ 2+\\sqrt{3}~",
  "Divide by ~x-1~, then complete the square in the quotient.","The row ~1,-4,1,0~ gives the equation ~(x-1)(x^2-4x+1)=0~.",
  "The quadratic gives ~(x-2)^2=3~, so both ~2-\\sqrt{3}~ and ~2+\\sqrt{3}~ join the root 1.",
  ["~2-\\sqrt{3},\\ 2+\\sqrt{3}~","~1,\\ -2-\\sqrt{3},\\ -2+\\sqrt{3}~","~1,\\ 2-\\sqrt{3},\\ 2+\\sqrt{3}~","~1,\\ 2-\\sqrt{5},\\ 2+\\sqrt{5}~"]);
ask("Prove there is only one","Find the only real solution of ~x^3+3x^2+7x+21=0~. Justify why no other real value works.",exact,start(-3,1,0,7),-3,
  "Group the terms. Consider the smallest possible value of the quadratic.","Write ~x^2(x+3)+7(x+3)=(x+3)(x^2+7)~.",
  "Since ~x^2+7\\ge7~ for all real x, the quadratic cannot vanish. Thus ~x=-3~ is the only real solution.");
ask("Keep the denominator on both terms","Solve ~2x^3-2x^2-5x-1=0~ given the factor ~x+1~. The two other roots are written as ~\\frac{p\\pm\\sqrt{q}}{2}~ with q a positive integer. Give p and q in order.",exact,start(-1,2,-4,-1),[2,6],
  "Use the quadratic formula, then simplify the whole fraction.","Using ~-1~ gives ~2,-4,-1,0~. The linear factor gives ~-1~ and the quadratic is ~2x^2-4x-1=0~.",
  "The other roots are ~\\frac{4\\pm\\sqrt{24}}{4}=\\frac{2\\pm\\sqrt{6}}{2}~. Thus ~p=2~ and ~q=6~.","ordered");
ask("Locate a surd pair","The equation ~x^3-4x^2+8=0~ has root 2. The remaining roots are ~h-\\sqrt{k}~ and ~h+\\sqrt{k}~. Enter h and k in order.",exact,start(2,1,-2,-4),[1,5],
  "Include the zero coefficient of x before dividing by ~x-2~.","The synthetic row is ~1,-2,-4,0~. Hence solve ~x^2-2x-4=0~ alongside ~x=2~.",
  "Completing the square gives ~(x-1)^2=5~. Thus the other roots are ~1\\pm\\sqrt{5}~, so ~h=1~ and ~k=5~.","ordered");
ask("A zero discriminant","For ~x^3+x^2-x-1=0~, divide by ~x-1~. Give the discriminant of the quotient and the total number of distinct real roots of the cubic, in order.",exact,start(1,1,2,1),[0,2],
  "The discriminant describes the quotient. Include the root of the linear factor as well.","We have ~x^3+x^2-x-1=(x-1)(x^2+2x+1)~. Thus ~D=2^2-4=0~.",
  "The quadratic supplies the double root ~-1~. Together with 1 there are two distinct roots.","ordered");
ask("A positive discriminant can mislead","A student divides ~x^3-4x^2+5x-2~ by ~x-1~ and finds a positive quadratic discriminant. How many distinct real solutions does the original equation have when set equal to zero?",exact,start(1,1,-3,2),2,
  "Check whether the known solution also satisfies the quotient.","The quotient is ~x^2-3x+2~. Its discriminant is ~9-8=1~ and it factors as ~(x-1)(x-2)~.",
  "The full equation is ~(x-1)^2(x-2)=0~. The two distinct solutions are 1 and 2.");

section("Find intersections by subtraction",undefined,11,[23,24,25,26],
  "When a cubic equals a linear expression, subtract the right side to form a polynomial equal to zero. Its roots are the x-coordinates of the intersections. To obtain a full point, substitute back into either original expression. A repeated root can correspond to a tangency.",
  ["Return to the original height","Find the intersections of ~y=x^3+2x^2-2x+2~ and ~y=x+2~. Subtract to get ~x^3+2x^2-3x=x(x+3)(x-1)=0~. The x-values are ~-3,0,1~. Substitution into the line gives the points ~(-3,-1),(0,2),(1,3)~."]);
ask("Bring both sides together","Solve ~x^3-5x^2+4x+11=2x+3~ given that 2 is a solution. Enter all three values of x.",meeting,start(2,1,-3,-4,2,3),[-1,2,4],
  "Subtract both terms on the right. Use the known input on the new coefficients.","The difference is ~x^3-5x^2+2x+8~. Division by ~x-2~ gives ~x^2-3x-4~ with zero remainder.",
  "Hence ~(x-2)(x-4)(x+1)=0~. The solutions are ~-1,2,4~. At 2 both original sides give 7.");
ask("Find a point of tangency","The graphs ~y=x^3+x^2-11x-8~ and ~y=-3x+4~ touch at one point and cross at another. Enter the x- and y-coordinates of the point of contact, in order.",meeting,start(-2,1,-1,-6,-3,4),[-2,10],
  "Find the repeated root of the difference, then use the original line.","Subtracting gives ~x^3+x^2-8x-12~. Testing ~-2~ gives 0. The quotient is ~x^2-x-6=(x+2)(x-3)~.",
  "The difference is ~(x+2)^2(x-3)~. The contact occurs at ~x=-2~. On the line ~y=-3(-2)+4=10~, giving ~(-2,10)~.","ordered");
ask("Preserve an intersection on the vertical axis","Find all x-coordinates where ~y=x^3-5x^2+10x-7~ meets ~y=4x-7~.",meeting,start(0,1,-5,6,4,-7),[0,2,3],
  "Equal constants disappear on subtraction. Factor out x without losing zero.","The difference is ~x^3-5x^2+6x=x(x^2-5x+6)~.",
  "Thus ~x(x-2)(x-3)=0~ gives ~0,2,3~. At zero both graphs have height ~-7~.");
ask("Just one intersection","The cubic ~y=x^3+5x^2+8x+7~ meets ~y=-x+2~ at exactly one real point. Give its x- and y-coordinates, in order.",meeting,start(-1,1,4,5,-1,2),[-1,3],
  "Use ~-1~ in the difference. Show that the remaining quadratic stays positive.","Subtracting gives ~x^3+5x^2+9x+5=(x+1)(x^2+4x+5)~. Here ~x^2+4x+5=(x+2)^2+1>0~.",
  "Therefore ~x=-1~ is the only real solution. The line gives ~y=-(-1)+2=3~, so the point is ~(-1,3)~.","ordered");
ask("Separate contact and crossing","For ~x^3-7x^2+21x-18=5x-6~, give the solution at which the graphs touch, then the solution at which they cross.",meeting,start(3,1,-4,4,5,-6),[2,3],
  "After subtracting the line, try 3 and inspect the resulting quadratic.","The difference is ~x^3-7x^2+16x-12~. Using 3 gives ~1,-4,4,0~, so the quadratic is ~(x-2)^2~.",
  "The double root 2 gives contact. The simple root 3 gives a crossing.","ordered");

section("Exit check",undefined,7,[28,29,30],
  "Choose your method independently. Keep the first solution visible throughout. Check the quotient, collect all distinct real solutions and use the original equation to verify them.",
  ["A failed search for extra roots","For ~x^3+3x^2+4x+2=0~, testing ~-1~ gives 0. The quotient is ~x^2+2x+2=(x+1)^2+1~. It is strictly positive for real x. The complete answer is the single root ~-1~."]);
ask("Exit · keep the fraction","Solve ~2x^3-x^2-22x-24=0~ using the factor ~2x+3~. Give all three distinct roots.",given,start(2,3,1,-2,-8),[-2,"-3/2",4],
  "Keep the root of ~2x+3~. Match the coefficients of the remaining quadratic.","The known root is ~-3/2~. The quotient starts with ~x^2~ and ends with ~-8~. Its linear coefficient b satisfies ~2b+3=-1~, giving ~b=-2~.",
  "The factorisation is ~(2x+3)(x-4)(x+2)=0~. Thus the three values are ~-3/2,4,-2~.");
ask("Exit · choose the exact set","Given that ~-2~ solves ~x^3-4x^2-6x+12=0~, which set contains all its real roots?",exact,start(-2,1,-6,6),"~-2,\\ 3-\\sqrt{3},\\ 3+\\sqrt{3}~",
  "Divide by ~x+2~. Write the quadratic in completed-square form.","Using ~-2~ gives ~1,-6,6,0~. The quotient equation becomes ~x^2-6x+6=0~.",
  "Then ~(x-3)^2=3~, so the extra roots are ~3\\pm\\sqrt{3}~. Include the original solution ~-2~.",
  ["~3-\\sqrt{3},\\ 3+\\sqrt{3}~","~-2,\\ 3-\\sqrt{6},\\ 3+\\sqrt{6}~","~2,\\ 3-\\sqrt{3},\\ 3+\\sqrt{3}~","~-2,\\ 3-\\sqrt{3},\\ 3+\\sqrt{3}~"]);
ask("Exit · find all meetings","Find every x-coordinate where ~y=x^3+x^2-19x+22~ and ~y=-2x+7~ meet.",meeting,start(1,1,2,-15,-2,7),[-5,1,3],
  "Move the line to the left. Try 1 before searching for larger roots.","The difference is ~x^3+x^2-17x+15~. At 1 this is zero. The quotient is ~x^2+2x-15~.",
  "The difference factors as ~(x-1)(x+5)(x-3)~. The x-values are ~-5,1,3~, giving the points ~(-5,17),(1,5),(3,1)~.");

export const amSolveCubicsDeck=assemble(additionalLessons[31],groups,cards,{model:given,seed:start(1,1,1,-3,-10)},{
  hook:"A cubic can have three linear factors and just one distinct solution. What would its graph look like?",
  objective:"Use a first factor to solve a cubic equation completely over the real numbers and interpret solutions as intersections.",
  success:"I can keep zero and fractional roots, recognise repeated solutions, give exact surds and justify when no further real roots exist.",
  codes:"0606 · 3.3 · Solving cubic equations",
  homework:"Solve ~x^3-4x^2-7x+10=2x-2~ by forming a zero on one side and testing 1. Give exact roots and the corresponding points on the line. Separately, find all real roots of ~x^3-3x^2-9x+27=0~ and explain the behaviour of its graph at each root.",
  examples,notes:[
    ["Start","Write ~P(x)=0~. Check for a common factor, then use substitution to test a candidate."],
    ["Keep","If ~P(r)=0~, record r and divide by ~x-r~. Include zero coefficients."],
    ["Quadratic","Factorise, complete the square or use the quadratic formula. Keep surds exact."],
    ["Count","Combine the real roots. List repeated values once and state multiplicities when needed."],
    ["Intersections","Solve the difference equation. Use the original line to recover each height."]
  ]
});
