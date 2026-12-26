import {additionalLessons} from "./public-additional-lessons";
import type {AmInequalityModel} from "./public-am-inequalities-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<AmInequalityModel>();
const signs="amSigns",shade="amShade",integers="amIntegers",order="ordered";
const lt=0,le=1,gt=2,ge=3;
const check=(l:number,r:number,a:number,op:number,x=0)=>[l,r,Math.abs(a),Number(a<0),op,x];
const level=(h:number,q:number,a:number,op:number,x=0)=>check(h,q,a,op,x);
const windowOf=(l:number,r:number,a:number,op:number,t:number,radius:number)=>[...check(l,r,a,op,t),radius];

section("Locate the boundaries",undefined,8,[1,2,4],
  "Use the zeros to split the number line. A continuous curve cannot change sign inside a region without crossing zero. One test input per region is enough.",
  ["First try a linear factor","In ~(x-2)(x+3)<0~, the factor ~x-2~ is negative for ~x<2~. The factor ~x+3~ is positive for ~x>-3~. Their signs differ precisely when ~-3<x<2~. At each boundary the product is zero, so neither endpoint qualifies."]);
ask("Remember the negative sign","To solve ~-3(x-2)(x+4)>0~, first suppose ~x+4>0~. Which exact additional condition makes the product positive?",signs,check(-4,2,-3,gt,1),"~x<2~",
  "If one factor is positive, the other must be positive too.","Require ~-3(x-2)>0~. Dividing by −3 reverses the inequality to ~x-2<0~.",
  "Thus ~x<2~. Together with ~x>-4~, this gives the positive region ~-4<x<2~.",
  ["~x>2~","~x<2~","~x\\leq2~","~x<-4~"]);
ask("Two critical values","Find the critical values for ~x^2+x-12<0~. Enter the smaller value first.",signs,check(-4,3,1,lt),[-4,3],
  "Start by solving the corresponding equation.","The factorisation is ~x^2+x-12=(x+4)(x-3)~.","The expression is zero at −4 and 3. These are the boundaries of the sign regions.",order);
ask("Test the three regions","For ~f(x)=(x+4)(x-3)~, calculate ~f(-5)~, ~f(0)~ and ~f(4)~ in that order. Compare the signs with the graph.",signs,check(-4,3,1,lt,-5),[8,-12,8],
  "Evaluate the two factors at each input before multiplying.","At −5 the product is ~(-1)(-8)=8~. At 0 it is ~4(-3)=-12~.","At 4 it is ~8(1)=8~. The signs from left to right are positive, negative, positive.",order);
ask("Read the sign from the curve","Choose the complete solution of ~x^2+x-12<0~.",signs,check(-4,3,1,lt),"~-4<x<3~",
  "The inequality asks for the part below the horizontal axis.","The graph crosses at −4 and 3. Between them the test input 0 gives −12.",
  "The graph is positive outside. Neither zero gives a negative value, so ~-4<x<3~.",
  ["~x<-4~ or ~x>3~","~-4\\leq x\\leq3~","~-4<x<3~","~x=-4~ or ~x=3~"]);
ask("Only the endpoints change","Change ~x^2+x-12<0~ to ~x^2+x-12\\leq0~. Enter just the two newly admitted inputs, in either order.",signs,check(-4,3,1,lt,-4),[-4,3],
  "Choose ≤ in the model and watch the endpoints.","Both inequalities include every input between −4 and 3. The new one also accepts an output of zero.","The newly included inputs are −4 and 3.");

section("Inside or outside?",undefined,12,[6,8,9,11],
  "A solution can be one interval or two separate parts. Use ‘and’ for conditions that hold together and ‘or’ when either part is allowed.",
  ["Write two separate rays","For ~x^2-2x-3\\geq0~, factor to get ~(x+1)(x-3)\\geq0~. Both factors are negative to the left of −1 and positive to the right of 3. Zero is allowed. Write ~x\\leq-1~ or ~x\\geq3~."]);
ask("Two separate parts","Solve ~x^2-6x+5>0~.",signs,check(1,5,1,gt,3),"~x<1~ or ~x>5~",
  "Test one value between the roots and one on either side.","The expression is ~(x-1)(x-5)~. At 3 the product is negative. At 0 and 6 it is positive.",
  "The answer is ~x<1~ or ~x>5~. The two zeros are excluded.",
  ["~1<x<5~","~x<1~ and ~x>5~","~x\\leq1~ or ~x\\geq5~","~x<1~ or ~x>5~"]);
ask("Include both ends","How many integers solve ~x^2-6x+5\\leq0~? The model shows the integer inputs from 0 to 6.",integers,windowOf(1,5,1,le,3,3),5,
  "The curve opens upwards. Include the points where it meets the axis.","The zeros are 1 and 5. The non-positive part is ~1\\leq x\\leq5~.","The integers 1, 2, 3, 4 and 5 all qualify. The count is 5.");
ask("A fractional boundary","Solve ~2x^2+5x-3\\geq0~.",signs,check(-3,0.5,2,ge,0),"~x\\leq-3~ or ~x\\geq1/2~",
  "Factor the expression as a product of two linear factors.","We have ~(2x-1)(x+3)\\geq0~. The critical inputs are ~-3~ and ~1/2~.",
  "The factors have the same sign outside the roots. Include both zeros to obtain ~x\\leq-3~ or ~x\\geq1/2~.",
  ["~-3\\leq x\\leq1/2~","~x<-3~ or ~x>1/2~","~x\\leq-3~ or ~x\\geq1/2~","~x\\leq-1/2~ or ~x\\geq3~"]);
ask("Collect on one side","For ~2x^2>3x+2~, the answer is ~x<p~ or ~x>q~, with ~p<q~. Enter ~p~ then ~q~.",signs,check(-0.5,2,2,gt,1),["-1/2",2],
  "Subtract the whole right side before finding the zeros.","Rearrange to ~2x^2-3x-2>0~ and factor as ~(2x+1)(x-2)>0~.","Both factors have the same sign when ~x<-1/2~ or ~x>2~. Thus the boundaries are ~-1/2~ and 2.",order);
ask("One test in each region","Choose every value that satisfies ~(x+2)(x-4)\\geq0~.",signs,check(-2,4,1,ge,-2),"~x=-3~|~x=-2~|~x=4~|~x=5~",
  "Classify the two zeros separately from the intervals.","The product is non-negative when ~x\\leq-2~ or ~x\\geq4~.",
  "The values −3, −2, 4 and 5 qualify. At 0 the product is −8.",
  ["~x=-3~","~x=-2~","~x=0~","~x=4~","~x=5~"]);
ask("Why division is risky","A student divides ~x^2>3x~ by ~x~ and concludes ~x>3~. Which part of the solution is missing?",signs,check(0,3,1,gt,-1),"~x<0~",
  "Check a negative input before dividing by a variable.","Write ~x(x-3)>0~. The factors are both positive for ~x>3~ and both negative for ~x<0~.",
  "The missing part is ~x<0~. At zero the original strict inequality is false.",
  ["~x=0~","~0<x<3~","~x\\leq0~","~x<0~"]);

section("Reverse the opening",undefined,11,[12,13,14,16],
  "Check whether the parabola opens up or down. If you multiply the entire inequality by a negative number, reverse the inequality sign.",
  ["Two equivalent descriptions","Consider ~-x^2+2x+8>0~. Multiplying by −1 gives ~x^2-2x-8<0~, so ~(x-4)(x+2)<0~. Hence ~-2<x<4~. On the original downward parabola this is the region above the axis."]);
ask("Above the axis","Solve ~6-x-x^2>0~.",signs,check(-3,2,-1,gt),"~-3<x<2~",
  "Try 0. The answer must contain it.","Multiplying by −1 gives ~x^2+x-6<0~, or ~(x+3)(x-2)<0~.",
  "The factors differ in sign between −3 and 2. The endpoints give zero and are excluded.",
  ["~x<-3~ or ~x>2~","~-3\\leq x\\leq2~","~-3<x<2~","~-2<x<3~"]);
ask("Below or on the axis","Find the solution set of ~4-x^2\\leq0~.",signs,check(-2,2,-1,le,3),"~x\\leq-2~ or ~x\\geq2~",
  "Rearrange to compare a square with 4.","The condition is ~x^2\\geq4~, so the distance of x from zero is at least 2.",
  "This gives ~x\\leq-2~ or ~x\\geq2~. The input 0 is between the roots and fails the test.",
  ["~-2\\leq x\\leq2~","~x\\geq2~","~x<-2~ or ~x>2~","~x\\leq-2~ or ~x\\geq2~"]);
ask("Measure the interval","The solution of ~-2x^2+5x+3\\geq0~ is a closed interval. Find its length.",signs,check(-0.5,3,-2,ge,1),"7/2",
  "Subtract the lower boundary from the upper one.","Factor as ~-(2x+1)(x-3)~. The downward curve is on or above the axis for ~-1/2\\leq x\\leq3~.","The interval has length ~3-(-1/2)=7/2~.");
ask("Compare two graphs","Where is the parabola ~y=x^2-2x~ strictly above the line ~y=x+4~? The model shows their difference.",signs,check(-1,4,1,gt),"~x<-1~ or ~x>4~",
  "Subtract the line from the curve.","We require ~x^2-3x-4>0~, or ~(x+1)(x-4)>0~.",
  "The difference is positive outside the roots. Thus ~x<-1~ or ~x>4~.",
  ["~-1<x<4~","~x<-1~ or ~x>4~","~x\\leq-1~ or ~x\\geq4~","~x<-4~ or ~x>1~"]);
ask("When does the line win?","The line ~y=3x-2~ is at least as high as ~y=x^2~ on a closed interval. Enter its left endpoint followed by its right endpoint.",signs,check(1,2,-1,ge,1.5),[1,2],
  "At least as high allows equality.","Write ~3x-2-x^2\\geq0~. Multiplying by −1 gives ~(x-1)(x-2)\\leq0~.","The product is non-positive from 1 to 2 inclusive. Both endpoints represent intersections.",order);

section("A touch or no crossing",undefined,11,[17,18,20,22],
  "Complete the square to see whether the curve touches the axis or misses it. A repeated root creates a boundary where the sign stays the same on both sides.",
  ["One allowed value","For ~2x^2-12x+18\\leq0~, the left side is ~2(x-3)^2~. Its smallest value is zero. The curve touches the axis at ~x=3~ and lies above it everywhere else. Thus only 3 works. Changing the sign to ~<~ would leave no solutions."]);
ask("A gap at one input","Solve ~(x-2)^2>0~ over the real numbers.",shade,level(2,0,1,gt,2),"~x\\ne2~",
  "Test a point on each side of the turning point as well as the turning point itself.","The square is zero at 2 and strictly positive on both sides.",
  "Every real input except 2 is allowed. We can write ~x\\ne2~, meaning ~x<2~ or ~x>2~.",
  ["All real numbers","~x>2~","~x\\ne2~","~x=2~"]);
ask("Just one solution","Find the only value of ~x~ for which ~-(x+1)^2\\geq0~.",shade,level(-1,0,-1,ge,-1),-1,
  "How large can the negative of a square be?","The expression is never positive. It meets the requirement only when it is zero.",
  "Solve ~x+1=0~ to get ~x=-1~. The solution line has one filled dot.");
ask("A minimum above zero","Which inputs satisfy ~x^2-4x+8<0~?",shade,level(2,-4,1,lt,2),"No real numbers",
  "Complete the square. Check the minimum against the inequality.","Write ~x^2-4x+8=(x-2)^2+4~. The minimum value is 4 at ~x=2~.",
  "The whole curve lies above the axis, so there are no real solutions.",
  ["~x<2~","~x=2~","No real numbers","All real numbers"]);
ask("The other side of the axis","Solve ~-x^2-2x-3<0~.",shade,level(-1,-2,-1,lt,-1),"All real numbers",
  "Find the maximum value of the expression.","The expression is ~-(x+1)^2-2~. It is at most −2, even at its highest point.",
  "All real numbers satisfy the inequality. A curve with no zeros may still satisfy a strict inequality everywhere.",
  ["No real numbers","~x\\ne-1~","All real numbers","~x=-1~"]);
ask("Three target settings","For ~(x-1)^2\\leq q~, which settings of ~q~ allow at least one real input? Select all that work.",shade,level(1,-1,1,le,1),"~q=0~|~q=4~",
  "Use the target buttons to compare the number lines.","A square is at least zero, so −1 is impossible. For 0 the only input is 1.",
  "For 4 the full interval ~-1\\leq x\\leq3~ works. Choose 0 and 4.",
  ["~q=-1~","~q=0~","~q=4~"]);
ask("Always positive","Find the condition on ~k~ for ~x^2+6x+k>0~ to hold for every real ~x~. The model starts at ~k=9~.",shade,level(-3,0,1,gt,-3),"~k>9~",
  "Write the least value in terms of k. In the model the target is ~9-k~.","Complete the square to obtain ~(x+3)^2+k-9~. Its minimum is ~k-9~ at ~x=-3~.",
  "We require ~k-9>0~, so ~k>9~. At equality the single input −3 would fail.",
  ["~k<9~","~k\\geq9~","~k>9~","~k>-9~"]);

section("Exact limits and restricted inputs",undefined,10,[23,25,26],
  "Keep exact boundaries until the final step. Intersect the real solution with the allowed inputs, which might be whole numbers or times starting at zero.",
  ["Fit a strip","A strip of width ~w~ cm has length ~8-w~ cm. For area at least 13 cm², require ~w(8-w)\\geq13~, giving ~(w-4)^2\\leq3~. Hence ~4-\\sqrt3\\leq w\\leq4+\\sqrt3~. The whole-centimetre widths are 3, 4 and 5. Each gives a positive length."]);
ask("Do not round a boundary","Which interval solves ~x^2-4x-1\\leq0~ exactly?",shade,level(2,5,1,le,2),"~2-\\sqrt5\\leq x\\leq2+\\sqrt5~",
  "Complete the square and think about distance from 2.","We have ~(x-2)^2\\leq5~. Therefore ~-\\sqrt5\\leq x-2\\leq\\sqrt5~.",
  "Add 2 throughout. Both ends of ~2-\\sqrt5\\leq x\\leq2+\\sqrt5~ are included.",
  ["~2-\\sqrt5<x<2+\\sqrt5~","~2-\\sqrt5\\leq x\\leq2+\\sqrt5~","~-2-\\sqrt5\\leq x\\leq-2+\\sqrt5~","~-3\\leq x\\leq7~"]);
ask("Two exact rays","Solve ~x^2+2x-6\\geq0~ without using rounded values.",shade,level(-1,7,1,ge,-1),"~x\\leq-1-\\sqrt7~ or ~x\\geq-1+\\sqrt7~",
  "Compare the distance from −1 with the square root of 7.","Write ~(x+1)^2\\geq7~. Then ~x+1\\leq-\\sqrt7~ or ~x+1\\geq\\sqrt7~.",
  "Subtract 1 in each part to get ~x\\leq-1-\\sqrt7~ or ~x\\geq-1+\\sqrt7~.",
  ["~-1-\\sqrt7\\leq x\\leq-1+\\sqrt7~","~x\\leq1-\\sqrt7~ or ~x\\geq1+\\sqrt7~","~x<-1-\\sqrt7~ or ~x>-1+\\sqrt7~","~x\\leq-1-\\sqrt7~ or ~x\\geq-1+\\sqrt7~"]);
ask("A rectangular panel","A panel measures ~x~ metres by ~6-x~ metres. Its area must exceed 5 m². Enter every possible whole number of metres for ~x~, in any order.",integers,windowOf(1,5,-1,gt,3,3),[2,3,4],
  "Both sides must be positive. Subtract 5 from the area.","Solve ~x(6-x)-5>0~, or ~-(x-1)(x-5)>0~. The graph is positive for ~1<x<5~.",
  "This lies inside ~0<x<6~. The whole numbers 2, 3 and 4 give areas 8, 9 and 8 m². At either boundary the area is only 5 m².");
ask("Count the readings","A sensor records a signal ~S=12+2t-2t^2~ at each whole second from ~t=0~ to ~t=6~ inclusive. At how many readings is ~S\\geq8~?",integers,windowOf(-1,2,-2,ge,3,3),3,
  "The sensor starts at zero. Keep only readings in the recording period.","The condition is ~4+2t-2t^2\\geq0~, so ~-2(t-2)(t+1)\\geq0~. Over the reals this gives ~-1\\leq t\\leq2~.",
  "Keep 0, 1 and 2 seconds. The readings are 12, 12 and 8. There are 3 qualifying readings.");
ask("Fractional zeros and integers","How many integers ~n~ from −3 to 3 inclusive satisfy ~4n^2-1>0~?",integers,windowOf(-0.5,0.5,4,gt,0,3),6,
  "Choose ≥ after making a prediction. Are the two boundary points integers?","The zeros of ~(2n-1)(2n+1)~ are ~-1/2~ and ~1/2~. The expression is positive outside them.",
  "Only 0 fails among the seven integers. The count is 6 and allowing equality would leave the count unchanged.");

section("Exit check",undefined,8,[28,29,30],
  "Work independently. Find the boundaries, explain a sign and check the endpoints before using a model to verify the answer.",
  ["Check your solution","For ~(3-x)(x+2)\\geq0~, try −3, 0 and 4. The signs are negative, positive and negative. Both zeros work, so the complete interval is ~-2\\leq x\\leq3~."]);
ask("Exit · a strict inequality","Solve ~2x^2-x-6<0~.",signs,check(-1.5,2,2,lt),"~-3/2<x<2~",
  "The product should be negative at 0.","Factor to give ~(2x+3)(x-2)<0~. The boundaries are ~-3/2~ and 2.",
  "The upward curve is negative between the boundaries, so ~-3/2<x<2~.",
  ["~-3/2\\leq x\\leq2~","~x<-3/2~ or ~x>2~","~-2<x<3/2~","~-3/2<x<2~"]);
ask("Exit · one excluded point","Find the complete solution of ~-x^2+6x-9<0~.",shade,level(3,0,-1,lt,3),"~x\\ne3~",
  "Does touching the axis change the sign?","Rewrite as ~-(x-3)^2<0~. It is negative on both sides of 3.",
  "At 3 the value is zero. Therefore the solution is ~x\\ne3~.",
  ["~x<3~","~x\\ne3~","All real numbers","~x=3~"]);
ask("Exit · a finite window","How many integers in ~-5\\leq x\\leq5~ satisfy ~x^2+2x-8\\geq0~?",integers,windowOf(-4,2,1,ge,0,5),6,
  "Find the two rays first. Count only their integer points inside the given window.","We need ~(x+4)(x-2)\\geq0~, so ~x\\leq-4~ or ~x\\geq2~.",
  "The permitted integers are −5, −4, 2, 3, 4 and 5. There are 6 in total.");

export const amInequalitiesDeck=assemble(additionalLessons[5],groups,cards,{model:signs,seed:check(-2,3,1,lt)},{
  hook:"Two roots split a line into three regions. How can testing just three inputs tell us about infinitely many others?",
  objective:"Solve quadratic inequalities using a graph or algebra and describe exactly which inputs work.",
  success:"I can justify each sign region, distinguish a touch from a crossing and apply restrictions to a complete solution.",
  codes:"0606 · 2.5 · Quadratic inequalities",
  homework:"Design one quadratic with two distinct zeros. Give it four different inequality signs and draw the four solution lines. Repeat with a double zero. Explain which changes affect only endpoints.",
  examples,notes:[
    ["Compare with zero","Collect all terms on one side. Multiplying or dividing by a negative number reverses the inequality."],
    ["Test each region","Locate the real zeros. Between consecutive zeros a continuous quadratic has constant sign. Test one input in each region."],
    ["Write the solution","Join two disjoint rays with ‘or’. Include zeros only for ~\\leq~ and ~\\geq~. Filled dots mark included endpoints."],
    ["A repeated root","A square touching zero has the same sign on both sides. Test the zero separately. With no real zeros, test any one input to get the sign everywhere."],
    ["Restrict last","Use exact values for boundaries. Keep only the inputs allowed by the original problem."]
  ]
});
