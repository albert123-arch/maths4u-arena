import {advancedLessons} from "./public-advanced-lessons";
import type {P3BracketsModel} from "./public-p3-sign-change-brackets-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<P3BracketsModel>();
const sq="p3SquareCrossing",gap="p3GraphGap",fine="p3TenthTable",end="p3ExactEnd",many="p3OneOrThree";
const start=(...v:number[])=>[...v,0];

section("Trap a crossing",undefined,9,[1,3,5],
  "A root is an input where ~f(x)=0~. First sketch or estimate where the graph crosses the axis. A bracket consists of two inputs a and b. If f is continuous on ~[a,b]~ and ~f(a)f(b)<0~, the graph must pass through zero at least once between them. Report the inputs as bounds on the root.",
  ["Test neighbouring integers","For ~f(x)=x^2-8~, the positive crossing looks close to 3. Compute ~f(2)=-4~ and ~f(3)=1~. A polynomial is continuous, so a positive root r satisfies ~2<r<3~."]);
ask("Above and below","For ~f(x)=x^2-5~, find ~f(2)~ then ~f(3)~.",
  sq,start(4,0,0),[-1,4],"Read the heights of the two dots, including their signs.",
  "Compute ~2^2-5=4-5=-1~ and ~3^2-5=9-5=4~.",
  "The heights are ~-1~ and 4. Their opposite signs bracket a root between 2 and 3.","ordered");
ask("Choose a shorter span","For ~x^2=7~, find the two consecutive positive multiples of ~0.5~ that bracket the root. Give the lower input then the upper.",
  sq,start(5,1,1),["5/2",3],"Locate 7 between two squares.",
  "At ~2.5~ the square is ~6.25<7~. At 3 the square is ~9>7~.",
  "The continuous graph of ~x^2-7~ crosses the axis between 2.5 and 3.","ordered");
ask("Try a larger power","Give consecutive integers in increasing order between which ~x^3+x-11~ changes sign.",
  fine,start(7,0,1),[2,3],"Compare the cube plus its input with 11.",
  "At 2 the result is ~8+2-11=-1~. At 3 it is ~27+3-11=19~.",
  "The polynomial is continuous. Its root lies in ~2<x<3~.","ordered");
ask("Left of the origin","For ~f(x)=x^3-2x+9~, give the consecutive negative integers bracketing a root, smaller first.",
  sq,start(1,0,1),[-3,-2],"Cube each negative input with its sign attached.",
  "Compute ~f(-3)=-27+6+9=-12~ and ~f(-2)=-8+4+9=5~.",
  "The sign changes across a continuous interval. The lower bound is ~-3~ and the upper bound is ~-2~.","ordered");
ask("What has been proved?","A polynomial p has ~p(4)=12~ and ~p(5)=-3~. Which conclusion follows from these two values and continuity?",
  many,start(0,0,0),"At least one root between 4 and 5","A curve may cross the axis more than once.",
  "The product of the endpoint values is ~-36<0~. A polynomial has no breaks on this interval.",
  "At least one interior zero follows. These two values do not specify the exact position or the total number.",["Exactly one root between 4 and 5","At least one root between 4 and 5","A root at the midpoint"]);

section("Turn intersections into zeros",undefined,11,[6,7,9,10],
  "For ~L(x)=R(x)~, form a single function ~f(x)=L(x)-R(x)~ on the common domain. A negative value means the graph of L is lower. A positive value means L is higher. If the continuous graphs swap their vertical order, they intersect. Use radians for trigonometric graphs.",
  ["A line meets a parabola","To solve ~x^2=3x+2~, test ~f(x)=x^2-3x-2~. At 3 the line is higher by 2. At 4 the parabola is higher by 2. Thus an intersection has x-coordinate between 3 and 4."]);
ask("Which graph leads?","Let ~f(x)=2^x-(x+3)~. Enter ~f(2)~ then ~f(3)~. In Explain, compare the original graphs.",
  gap,start(4,0,0),[-1,2],"Subtract the line height from the exponential height at each input.",
  "At 2, the gap is ~4-5=-1~. At 3, the gap is ~8-6=2~.",
  "The exponential starts below the line and ends above it. The signed gaps are ~-1~ then 2.","ordered");
ask("Raise the line","Replace the line by ~y=x+4~. Give the first pair of consecutive non-negative integers where the sign of ~2^x-(x+4)~ changes, in increasing order.",
  gap,start(4,1,0),[2,3],"Check a short table starting at zero.",
  "For ~x=0,1,2,3~ the differences are ~-3,-3,-2,1~.",
  "The first opposite signs occur at 2 and 3. The two graphs are continuous there.","ordered");
ask("Reverse the difference","At ~x=3~ then ~x=4~, compute the signed gaps for ~g(x)=2x+7-x^2~.",
  gap,start(6,0,0),[4,-1],"Here the line is written first.",
  "The gaps are ~6+7-9=4~ and ~8+7-16=-1~.",
  "Changing the order would negate both gaps. The intersection is bracketed by the same two inputs.","ordered");
ask("A horizontal target","Find consecutive positive integers bracketing the solution of ~\\ln x=2~. Give the smaller then the larger integer.",
  gap,start(3,1,0),[7,8],"Sketch the increasing logarithm. Estimate the input using the inverse function.",
  "The target input is ~e^2\\approx7.389~. Check ~\\ln 7-2\\approx-0.0541~ and ~\\ln 8-2\\approx0.0794~.",
  "The logarithm is continuous on this positive interval. The required integers are 7 and 8.","ordered");
ask("A curved graph and a diagonal","In radians, which consecutive tenths in ~[0,1]~ bracket a solution of ~\\cos x=x~? Give lower then upper.",
  gap,start(5,0,1),["7/10","4/5"],"Test the sign of the height above the line y = x.",
  "At ~0.7~, ~\\cos(0.7)-0.7\\approx0.06484~. At ~0.8~, ~\\cos(0.8)-0.8\\approx-0.10329~.",
  "The continuous difference switches sign. Thus ~0.7<x<0.8~ for a solution.","ordered");

section("Refine a table",undefined,11,[11,12,14,15],
  "Start with a known bracket. Insert a test input and keep two neighbours with opposite signs. A test value of exactly zero settles that root. Keep calculator precision when deciding a sign. If a root lies strictly between a and b, its distance from the midpoint is less than ~\\tfrac12(b-a)~.",
  ["Halve an interval","For ~x^2-6~ on ~[2,3]~, the endpoint signs are negative then positive. Test ~2.5~ to obtain ~0.25>0~. Keep ~[2,2.5]~. The midpoint ~2.25~ of this shorter interval is within ~0.25~ of the root."]);
ask("Read the sign table","For ~f(x)=x^3+x-7~, calculate ~f(1.7)~ and ~f(1.8)~ in that order. Give exact decimals.",
  fine,start(7,0,1),["-0.387","0.632"],"Cube first. Add the full input before subtracting 7.",
  "Use ~1.7^3=4.913~ and ~1.8^3=5.832~.",
  "The two results are ~4.913+1.7-7=-0.387~ and ~5.832+1.8-7=0.632~.","ordered");
ask("Move the target","For ~x^3+x=5~, give the two adjacent tenths bracketing the positive root, smaller first.",
  fine,start(5,1,1),["3/2","8/5"],"Lowering the target should move the crossing to the left.",
  "The differences at 1.5 and 1.6 are ~3.375+1.5-5=-0.125~ and ~4.096+1.6-5=0.696~.",
  "The polynomial changes sign between 1.5 and 1.6.","ordered");
ask("Refine once more","For ~f(x)=x^3+x-7~, start from ~[1.7,1.8]~. Test its midpoint and enter the new bracket in increasing order.",
  fine,start(7,0,1),["17/10","7/4"],"The value at 1.7 is negative. Determine the sign at 1.75.",
  "At ~1.75~, the result is ~5.359375+1.75-7=0.109375>0~.",
  "Keep the negative end at ~1.7~ and the new positive end at ~1.75~.","ordered");
ask("Stay near the crossing","For ~x^2=10~, begin with ~[3.1,3.2]~. Which two endpoints remain after testing the midpoint? Give them in order.",
  sq,start(6,1,1),["63/20","16/5"],"The midpoint is 3.15. Check its square without rounding.",
  "The midpoint gives ~3.15^2-10=9.9225-10=-0.0775~. At 3.2 the result is ~0.24>0~.",
  "Keep the right half with endpoints 3.15 and 3.2.","ordered");
ask("Report the midpoint and tolerance","Given ~1.72<r<1.76~, enter the midpoint estimate followed by half the width of the bracket.",
  fine,start(7,0,1),["87/50","1/50"],"The maximum distance to an endpoint is half the full span.",
  "The midpoint is ~\\tfrac12(1.72+1.76)=1.74~.",
  "The half-width is ~\\tfrac12(1.76-1.72)=0.02~. Hence ~|r-1.74|<0.02~.","ordered");

section("Separate an exact endpoint",undefined,9,[16,18,20],
  "If ~f(a)=0~, then a is already a root. In this case ~f(a)f(b)=0~, so a strict sign change has not been established. To find another root, test a new interval or factor the expression. Keep the distinction between open and closed intervals.",
  ["A root at the boundary","For ~f(x)=(x-1)(x-4)~ on ~[1,3]~, the values at 1 and 3 are 0 and ~-2~. The first factor gives the root 1. The other root 4 is outside, so there is no root in ~1<x<3~."]);
ask("Read a zero exactly","For ~f(x)=(x-2)(x+1)~ on ~[1,2]~, enter the endpoint that is a root.",
  end,start(2,0,0),2,"An exact zero is stronger than an estimate.",
  "At 1 the two factors give ~(-1)(2)=-2~. At 2 the first factor is zero.",
  "Record the root ~x=2~. It is the right endpoint.");
ask("Product equals zero","Let ~p(x)=(x-3)(x+1)~. What is ~p(3)p(4)~?",
  end,start(6,1,0),0,"Check the first factor at the left endpoint.",
  "We get ~p(3)=0~ and ~p(4)=5~.",
  "The product is 0. The root at 3 does not establish another root in the open interval.");
ask("Move the same root inside","For ~f(x)=(x-2)(x+1)~, give the signs numerically by calculating ~f(1.5)~ then ~f(2.5)~.",
  end,start(3,0,0),["-5/4","7/4"],"Both inputs have a positive second factor.",
  "At 1.5, ~(-0.5)(2.5)=-1.25~. At 2.5, ~(0.5)(3.5)=1.75~.",
  "The product is negative, so 2 is now strictly inside a sign-change bracket.","ordered");
ask("Count only interior roots","How many roots of ~x(x-2)(x-5)=0~ lie in ~0<x<5~?",
  end,start(4,0,0),1,"Check whether each endpoint is allowed.",
  "The factorisation gives exactly the roots 0, 2 and 5.",
  "The interval excludes 0 and 5. Only 2 remains, so the count is 1.");
ask("Search beyond a known root","For ~x^3-6x=0~, zero is known. Give consecutive positive integers bracketing the positive crossing, smaller first.",
  end,start(5,1,0),[2,3],"Remove the known factor before testing other inputs.",
  "Factorise as ~x(x^2-6)~. For ~x>0~ the sign is that of ~x^2-6~.",
  "Its values at 2 and 3 are ~-2~ and 3, so a positive crossing lies in ~2<x<3~.","ordered");

section("Decide whether the root is unique",undefined,13,[21,23,25,27],
  "Continuity and opposite signs give existence. For uniqueness, also show that the function is strictly increasing or strictly decreasing throughout the bracket, or count the roots by exact factorisation. A positive derivative everywhere inside the interval is sufficient for strict increase.",
  ["Use two arguments","For ~h(x)=x^3+2x-6~, ~h(1)=-3~ and ~h(2)=6~. Continuity gives a root. Since ~h'(x)=3x^2+2>0~ for every real x, the graph rises throughout. The root is unique."]);
ask("Same test, several crossings","Count the different roots of ~f(x)=(x-0.5)(x-2)(x-3.5)~ in ~0<x<4~.",
  many,start(0,0,0),3,"Set each factor equal to zero.",
  "The three inputs are 0.5, 2 and 3.5. All lie strictly inside the interval.",
  "The count is 3, even though the endpoint signs are opposite.");
ask("Isolate just one crossing","For ~f(x)=(x-0.5)(x-2)(x-3.5)~, find ~f(1)~ then ~f(3)~.",
  many,start(4,0,0),["5/4","-5/4"],"Check how many factors are negative in each product.",
  "At 1 the product is ~(0.5)(-1)(-2.5)=1.25~.",
  "At 3 it is ~(2.5)(1)(-0.5)=-1.25~. Only the middle root 2 lies between these inputs.","ordered");
ask("A rising alternative","For ~g(x)=(x-2)^3+(x-2)~, what is the smallest value of ~g'(x)~ on ~[0,4]~?",
  many,start(0,1,0),1,"A square is always non-negative.",
  "Differentiate to obtain ~g'(x)=3(x-2)^2+1~.",
  "The square vanishes at 2. The minimum derivative is 1, so the graph rises throughout.");
ask("Find a derivative guarantee","For ~f(x)=x^3+x-7~, give the smallest value of ~f'(x)~ on ~[1,2]~.",
  fine,start(7,0,0),4,"On positive inputs the square is smallest at the left edge.",
  "We have ~f'(x)=3x^2+1~. On this interval ~x^2\\ge1~.",
  "The minimum occurs at ~x=1~, giving ~3+1=4>0~.");
ask("Combine the evidence","A differentiable function satisfies ~f(1)=-4~ and ~f(2)=3~. Which additional statement guarantees exactly one zero between them?",
  many,start(3,1,0),"The derivative is positive throughout the interval","Which fact prevents a second crossing?",
  "Differentiability implies continuity, so opposite signs give at least one zero.",
  "A positive derivative everywhere inside forces strict increase. One more sample value or the slope at a single point cannot guarantee this.",["The derivative is positive at 1.5","The derivative is positive throughout the interval","The value at 1.5 is negative"]);
ask("A falling graph","How many roots of ~f(x)=4-x-e^x~ lie in ~[0,2]~?",
  gap,start(2,1,1),1,"Check the endpoints and the sign of the derivative separately.",
  "Here ~f(0)=3>0~ and ~f(2)=2-e^2<0~. The function is continuous.",
  "Since ~f'(x)=-1-e^x<0~, the graph decreases throughout. There is exactly one root.");
ask("Two brackets for one equation","Find both consecutive-integer brackets for the roots of ~x^2-4x+1=0~. Enter the four endpoints in increasing order.",
  many,start(0,0,0),[0,1,3,4],"Check both sides of the minimum at 2.",
  "At 0, 1, 2, 3 and 4 the values are ~1,-2,-3,-2,1~.",
  "The changes occur from 0 to 1 and from 3 to 4. These locate two distinct roots, the maximum for a quadratic.","ordered");

section("Exit check",undefined,7,[28,29,30],
  "Choose a continuous difference, locate two useful inputs and justify what you claim. A bracket is a statement about inputs. The function values supply the evidence. Add a separate argument for uniqueness where needed.",
  ["Check the domain first","For ~\\sqrt x+x=3~, use ~f(x)=\\sqrt x+x-3~ on non-negative inputs. Since ~f(1)=-1~ and ~f(2)=\\sqrt2-1>0~, there is a root in ~1<x<2~. Both terms increase, so there is only one."]);
ask("Exit · a power and a line","Give the consecutive non-negative integers bracketing a solution of ~3^x=2x+4~, smaller first.",
  gap,start(2,0,0),[1,2],"Compare the two sides at 1 and 2.",
  "The continuous difference ~3^x-2x-4~ gives ~3-2-4=-3~ at 1.",
  "At 2 it gives ~9-4-4=1~. These signs bracket the solution between 1 and 2.","ordered");
ask("Exit · a smaller interval","For ~x^3-4=0~, find consecutive tenths bracketing the real root, smaller first.",
  fine,start(5,1,1),["3/2","8/5"],"The integer bracket is from 1 to 2. Try 1.5.",
  "At 1.5 the difference is ~3.375-4=-0.625~. At 1.6 it is ~4.096-4=0.096~.",
  "The cubic is continuous and increasing. Its root is between 1.5 and 1.6.","ordered");
ask("Exit · existence and uniqueness","How many different roots of ~x^3+4x-12=0~ are in ~1<x<2~?",
  many,start(2,1,0),1,"Use the signs of the function for existence and its derivative for uniqueness.",
  "The polynomial gives ~-7~ at 1 and 4 at 2. There is a sign change on a continuous interval.",
  "Its derivative ~3x^2+4~ is always positive. The interval contains exactly one root.");

export const p3BracketsDeck=assemble(advancedLessons.find(l=>l.id==="p3Brackets")!,groups,cards,{model:many,seed:start(0,0,0)},{
  hook:"Two continuous curves start below the axis and end above it. Switch between them. How much can the two endpoint signs tell you about the number of crossings?",
  objective:"Locate roots using graphs and sign changes, narrow a bracket and justify when it contains exactly one root.",
  success:"I can use the signs at two inputs, handle an endpoint zero separately and explain any claim of uniqueness.",
  codes:"9709 P3 · 3.6 Numerical solution of equations · Locating roots",
  homework:"Find consecutive integers bracketing the positive root of ~x^2+x-19=0~. Locate a solution of ~e^{-x}=x~ between consecutive tenths. Prove that ~x^3+5x=13~ has exactly one real root and bracket it between consecutive integers.",
  examples,notes:[
    ["Continuity","Check the function on the entire interval."],
    ["Crossing","Opposite signs guarantee at least one interior zero for a continuous function."],
    ["Intersection","Subtract one graph height from the other."],
    ["Endpoint","A zero gives an exact root at that input."],
    ["Uniqueness","Strict monotonicity prevents a second crossing."]
  ]
});
