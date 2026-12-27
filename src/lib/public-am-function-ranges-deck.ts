import {additionalLessons} from "./public-additional-lessons";
import type {AmFunctionRangesModel} from "./public-am-function-ranges-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<AmFunctionRangesModel>();
const line="amLinearWindow",root="amRootGate",gap="amReciprocalGap",turn="amTurnWindow",arc="amDoubleGate";
const start=(...v:number[])=>[...v,0];

section("Project a graph onto each axis",undefined,9,[1,2,4],
  "The domain contains every allowed input x. The range contains every output y reached at least once. Read across for the inputs and up for the outputs. A filled dot includes a value. A hollow dot excludes that point.",
  ["A falling line","For ~y=7-3x~ on ~1<x\\le4~, the right endpoint gives −5 and is included. The left endpoint would give 4 but is excluded. The line passes through every height between them, so ~-5\\le y<4~."]);
ask("A closed interval","A sensor uses ~y=2x+1~ for ~-2\\le x\\le2~. Enter its least and greatest readings in that order.",line,start(2,1,0,0,-2),[-3,5],
  "The gradient is positive. Start with the left endpoint.","At −2 the output is ~2(-2)+1=-3~. At 2 it is ~2(2)+1=5~.",
  "Both inputs are allowed, so the range is ~-3\\le y\\le5~.","ordered");
ask("Which end is open?","Find the range of ~y=3-2x~ for ~-2\\le x<2~.",line,start(-2,3,0,1,2),"~-1<y\\le7~",
  "The largest input would give the smallest output.","At ~x=-2~ we obtain 7. The excluded input ~x=2~ would give −1.",
  "The line is falling. Its range is ~-1<y\\le7~.",
  ["~-1\\le y<7~","~-1<y\\le7~","~-1\\le y\\le7~","~-1<y<7~"]);
ask("The output interval is given","For ~y=x-2~, the range is ~-4<y\\le0~. What is the corresponding domain?",line,start(1,-2,1,0,0),"~-2<x\\le2~",
  "Rearrange to make x the subject.","Since ~x=y+2~, add 2 to all three parts of the output inequality.",
  "This gives ~-2<x\\le2~. The lower end remains excluded.",
  ["~-6<x\\le-2~","~-2\\le x<2~","~-2<x\\le2~"]);
ask("Two open ends, one output","For ~-2<x<2~, the rule is ~y=-3~. How many distinct outputs are there? Then give the output.",line,start(0,-3,1,1,0),[1,-3],
  "Try a value strictly inside the interval.","The allowed input 0 already gives −3. The rule has no x term, so changing the input cannot change the result.",
  "There is exactly one output, −3. Opening both ends does not remove this value.","ordered");
ask("A target reading","The rule ~y=1-x~ accepts ~-2<x<2~. Select every reading it can produce.",line,start(-1,1,1,1,1),"0|2",
  "Either find the range or reverse the calculation for each reading.","The limiting heights are −1 and 3. Both endpoints are open.",
  "The range is ~-1<y<3~. The readings 0 and 2 occur at 1 and −1 respectively.",["−1","0","2","3"]);

section("Start a square-root graph",undefined,12,[6,7,9,11],
  "Unless a smaller domain is stated, take every real input for which the formula makes sense. For a square root, the expression inside must be non-negative. The square-root symbol gives the non-negative value, including zero.",
  ["A maximum at the start","For ~y=6-\\sqrt{x+4}~, require ~x+4\\ge0~, giving ~x\\ge-4~. The root is zero at −4. Subtracting a non-negative number gives ~y\\le6~, and every smaller value occurs as the root increases."]);
ask("First allowed input","Find the smallest real input for ~y=1+\\sqrt{x-2}~ and then its output.",root,start(2,1,0,0,2),[2,1],
  "Set the expression under the root equal to zero.","The condition is ~x-2\\ge0~, so the first allowed input is 2.",
  "The output is ~1+\\sqrt0=1~. The point is included.","ordered");
ask("Which way does the root run?","Choose the domain of ~y=\\sqrt{1-x}-2~.",root,start(1,-2,1,0,1),"~x\\le1~",
  "Move x to the other side of the inequality.","We need ~1-x\\ge0~, which is equivalent to ~x\\le1~.",
  "The value 1 is included. The subtraction of 2 happens after the root, so it leaves the domain unchanged.",
  ["~x\\ge1~","~x<1~","~x\\le1~","~x\\le-2~"]);
ask("Turn the curve downwards","What is the complete range of ~y=3-\\sqrt{x+1}~?",root,start(-1,3,0,1,3),"~y\\le3~",
  "What is the smallest amount you can subtract?","At ~x=-1~ we subtract zero, giving the maximum 3. As x increases, the root grows without a bound.",
  "Every value at or below 3 is reached. The range is ~y\\le3~.",["~y<3~","~y\\ge3~","~y\\le3~"]);
ask("Two upper bounds","For ~y=-1-\\sqrt{2-x}~, write the domain as ~x\\le a~ and the range as ~y\\le b~. Enter a and b.",root,start(2,-1,1,1,2),[2,-1],
  "Check the sign inside and the sign outside separately.","The root requires ~2-x\\ge0~, so ~x\\le2~. At 2 the root is zero.",
  "Subtracting the root from −1 gives ~y\\le-1~ with no lower bound. Thus ~a=2~ and ~b=-1~.","ordered");
ask("Can a negative reading occur?","For ~y=2+\\sqrt{x+2}~, choose all the listed outputs that can occur.",root,start(-2,2,0,0,-2),"2|4|8",
  "The viewing window shows only part of an unbounded graph.","Every output is at least 2. To reach a value ~y\\ge2~, use ~x=(y-2)^2-2~.",
  "The outputs 2, 4 and 8 come from −2, 2 and 34. The value 1 is too small.",["1","2","4","8"]);
ask("Run a root backwards","The graph ~y=1-\\sqrt{1-x}~ contains a point with ~y=-1~. Find its x-coordinate.",root,start(1,1,1,1,-3),-3,
  "Isolate the square root before squaring.","The equation gives ~\\sqrt{1-x}=2~. Squaring gives ~1-x=4~.",
  "Thus ~x=-3~. Substitution gives ~1-\\sqrt4=-1~, as required.");

section("Find the two gaps",undefined,10,[12,13,14,16],
  "A zero denominator removes an input. For a non-zero constant divided by a linear expression, the fraction can never be zero. A vertical shift moves this missing output. Rearranging shows that every other height is possible.",
  ["Prove the output gap","For ~y=4+3/(x+5)~, exclude ~x=-5~. The output cannot be 4. For every ~y\\ne4~, choose ~x=3/(y-4)-5~. That input is legal, so the range contains all real values except 4."]);
ask("Location of each gap","For ~y=2+1/(x-1)~, enter the excluded input and then the missing output.",gap,start(1,2,2,2),[1,2],
  "One gap belongs to the denominator. The other belongs to the shift.","The denominator vanishes at 1. The fraction is never zero, so the output cannot be 2.",
  "Every other height gives ~x=1+1/(y-2)~. The two gaps are 1 and 2.","ordered");
ask("A negative numerator","Find the range of ~y=-3-2/(x+2)~.",gap,start(-2,-3,0,-3),"All real y except −3.",
  "Which height would require a zero fraction?","The term ~-2/(x+2)~ is non-zero for every legal input. This excludes −3.",
  "If ~y\\ne-3~, then ~x=-2-2/(y+3)~ works. Every other height is reached.",
  ["All real y except −2.","Only ~y<-3~.","All real y except −3.","Only ~y>-3~."]);
ask("Test a height","For ~y=-1+2/(x-2)~, find the input giving ~y=3~. Give an exact value.",gap,start(2,-1,3,3),"5/2",
  "Move the vertical shift first.","We need ~4=2/(x-2)~, so ~x-2=1/2~.",
  "Hence ~x=5/2~, which is different from the excluded input 2.");
ask("Build a rule from its gaps","For ~y=k-1/(x-h)~, the domain excludes −1 and the range excludes 3. Enter h and k.",gap,start(-1,3,1,3),[-1,3],
  "Which parameter locates the zero of the denominator?","The denominator is zero when ~x=h~, so ~h=-1~.",
  "The fraction never vanishes. Its missing height after shifting is k, giving ~k=3~.","ordered");
ask("Which statements hold?","For ~y=1+2/(x+1)~, select all true statements.",gap,start(-1,1,3,0),"The input −1 is excluded.|The output 1 is impossible.|Zero is an output.",
  "Test zero by solving the equation instead of guessing from the asymptotes.","The input −1 makes the denominator zero. The output 1 requires a zero numerator, which is impossible.",
  "At ~x=-3~ the output is zero. Negative outputs are also possible, for example −1 at ~x=-2~.",
  ["The input −1 is excluded.","The output 1 is impossible.","Zero is an output.","All outputs are positive."]);

section("Look inside the interval",undefined,11,[17,19,20],
  "An interior turning point can set a bound that neither endpoint shows. Compare its height with the two end heights. A limiting height belongs to the range if at least one permitted input reaches it.",
  ["A missed minimum","For ~y=(x-1)^2+2~ on ~-1\\le x\\le4~, the endpoint heights are 6 and 11. The input 1 lies inside and gives 2. The full range is ~2\\le y\\le11~."]);
ask("One hidden extreme","For ~y=(x+1)^2-2~ on ~-2\\le x\\le2~, give the minimum and then the maximum output.",turn,start(-1,-2,0,0,-1),[-2,7],
  "Test the vertex as well as the two ends.","At ~x=-1~ the square vanishes, giving −2. The end heights are −1 and 7.",
  "The range runs from −2 to 7, with both bounds included.","ordered");
ask("A closed top","Find the range of ~y=3-(x-1)^2~ on ~-2<x\\le2~.",turn,start(1,3,1,1,1),"~-6<y\\le3~",
  "Where is the square largest, and where does it vanish?","The peak is 3 at the allowed input 1. The excluded left end would give −6, and the other end gives 2.",
  "No other permitted input reaches −6. The range is ~-6<y\\le3~.",
  ["~-6\\le y\\le3~","~-6<y\\le3~","~2\\le y\\le3~"]);
ask("Two routes to one height","For ~y=x^2+1~ on ~-2<x\\le2~, which range is correct?",turn,start(0,1,0,1,2),"~1\\le y\\le5~",
  "Losing one input need not remove its image.","The minimum 1 occurs at 0. Both −2 and 2 give height 5 on the full curve.",
  "The allowed input 2 still gives 5. The range is ~1\\le y\\le5~.",
  ["~1\\le y<5~","~1<y<5~","~1\\le y\\le5~"]);
ask("An excluded vertex","The graph is ~y=(x-2)^2-1~ for ~-2\\le x<2~. Give its range.",turn,start(2,-1,0,2,2),"~-1<y\\le15~",
  "Does any other input give the vertex height?","The value −1 needs ~x=2~, which is excluded. Values can approach −1 from above.",
  "At ~x=-2~ the output is 15. The curve decreases across the interval, so ~-1<y\\le15~.",
  ["~-1\\le y<15~","~0\\le y\\le15~","~-1<y\\le15~"]);
ask("Both outer points removed","For ~y=2-x^2~ on ~-2<x<2~, select the values in the range.",turn,start(0,2,1,3,0),"−1|0|2",
  "Check which bound comes from the middle.","At ~x=0~ the value is 2. As x approaches either end the output approaches −2 without reaching it.",
  "The range is ~-2<y\\le2~. The listed values −1, 0 and 2 lie in it.",["−2","−1","0","2","3"]);

section("Combine restrictions",undefined,11,[22,24,25,27],
  "A square root in a numerator may be zero. The same root in a denominator must be positive. Use both sides of a squared inequality. For a positive numerator, the largest positive divisor gives the smallest quotient.",
  ["Compare two domains","For ~\\sqrt{25-x^2}~, require ~x^2\\le25~, giving ~-5\\le x\\le5~. For ~1/\\sqrt{25-x^2}~, equality would give division by zero. The new domain is ~-5<x<5~."]);
ask("A semicircular opening","A window has upper edge ~y=\\sqrt{16-x^2}~. Enter the leftmost and rightmost x-coordinates of this edge.",arc,start(4,0,-4),[-4,4],
  "Require a non-negative radicand.","The inequality ~16-x^2\\ge0~ gives ~x^2\\le16~.",
  "The full interval is ~-4\\le x\\le4~. Both ends have height zero.","ordered");
ask("Heights on the upper arc","For ~y=\\sqrt{9-x^2}~, give the least height and then the greatest.",arc,start(3,0,0),[0,3],
  "The square-root symbol selects the upper half.","At ~x=\\pm3~ the height is zero. The radicand is largest at zero, where it is 9.",
  "The maximum height is ~\\sqrt9=3~. All heights between 0 and 3 occur.","ordered");
ask("The same arc as a divisor","What is the domain of ~y=4/\\sqrt{16-x^2}~?",arc,start(4,1,4),"~-4<x<4~",
  "Use a strict inequality under this root.","The divisor must exist and be non-zero. This gives ~16-x^2>0~.",
  "Hence ~x^2<16~, so ~-4<x<4~. Both ends are excluded.",
  ["~-4\\le x\\le4~","~x<4~","~-4<x<4~","~x\\ne4~"]);
ask("Find the bottom of a quotient","For ~y=3/\\sqrt{9-x^2}~, enter the input giving the minimum and then the minimum value.",arc,start(3,1,0),[0,1],
  "Make the divisor as large as possible.","The positive divisor reaches its largest value 3 at ~x=0~.",
  "The quotient there is ~3/3=1~. Every other permitted input makes the divisor smaller.","ordered");
ask("Is there a greatest value?","Choose the complete range of ~y=2/\\sqrt{4-x^2}~.",arc,start(2,1,1),"~y\\ge1~",
  "Watch the denominator near an excluded endpoint.","The divisor lies in ~0<\\sqrt{4-x^2}\\le2~, so the quotient is at least 1.",
  "At zero we get 1. The divisor can approach zero continuously from above, so every larger output occurs.",
  ["~0<y\\le1~","~y>1~","~y\\ge1~","~1\\le y\\le2~"]);
ask("Reach the same height twice","For ~y=\\sqrt{16-x^2}~, find all inputs giving ~y=\\sqrt7~.",arc,start(4,0,3),[-3,3],
  "Both sides are non-negative. Squaring is safe here.","Squaring yields ~16-x^2=7~, so ~x^2=9~.",
  "Both −3 and 3 are in the domain and give the requested height.");

section("Exit check",undefined,7,[28,29,30],
  "Identify what restricts the input, find the limiting heights and check which boundary values are actually reached.",
  ["Test a proposed range","A learner writes ~y>5~ for ~y=5+\\sqrt{x}~. At the allowed input 0, the output is 5. The corrected range is ~y\\ge5~."]);
ask("Exit · two directions","For ~y=2-\\sqrt{-1-x}~, give the largest possible x and then the largest possible y.",root,start(-1,2,1,1,-1),[-1,2],
  "Each maximum occurs when the root vanishes.","The input condition ~-1-x\\ge0~ gives ~x\\le-1~.",
  "At ~x=-1~ the output is 2. Subtracting the root cannot produce any larger value.","ordered");
ask("Exit · two translations","For ~y=-2+2/(x+1)~, enter the excluded input and then the excluded output.",gap,start(-1,-2,3,-2),[-1,-2],
  "Set the denominator equal to zero and then identify the vertical shift.","The input −1 makes the denominator zero. A non-zero fraction cannot add zero to −2.",
  "All other heights are reached using ~x=2/(y+2)-1~. The exclusions are −1 and −2.","ordered");
ask("Exit · read all three heights","For ~y=(x-1)^2+1~ on ~-2<x\\le2~, choose the full range.",turn,start(1,1,0,1,1),"~1\\le y<10~",
  "Check both ends and the turning point.","The vertex gives 1 at ~x=1~. The right endpoint gives 2. The excluded left endpoint would give 10.",
  "The other input giving 10 is 4, outside the interval. Hence ~1\\le y<10~.",
  ["~1\\le y\\le10~","~2\\le y<10~","~1\\le y<10~","~1<y\\le10~"]);

export const amFunctionRangesDeck=assemble(additionalLessons[71],groups,cards,{model:line,seed:start(-2,3,0,1,0)},{
  hook:"If we erase one endpoint of a graph, must a height disappear from its range? Compare a line with a curve that reaches the same height twice.",
  objective:"Determine the complete domain and range of real functions, including restrictions at roots, denominators and open endpoints.",
  success:"I can test an input, justify a missing output, check the vertex and distinguish a limiting height from a value the graph reaches.",
  codes:"0606 · 1.2 · Domain and range",
  homework:"Give the domain and range of ~y=4-\\sqrt{3-x}~ and of ~y=5-3/(x-2)~. Then find the range of ~y=(x+1)^2-3~ on ~-4<x\\le2~. Explain what happens to the range if both endpoints are excluded.",
  examples,notes:[
    ["Input","Use the stated interval as well as every condition imposed by the formula."],
    ["Root","The expression inside a real square root must be at least zero."],
    ["Divisor","A divisor must be non-zero. A square-root divisor must be positive."],
    ["Output","A height is in the range if at least one legal input reaches it."],
    ["Bounds","Compare turning points and endpoint heights. Check whether each bound is attained."]
  ]
});
