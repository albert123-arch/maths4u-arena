import {advancedLessons} from "./public-advanced-lessons";
import type {P1MappingsModel} from "./public-p1-mappings-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<P1MappingsModel>();
const arrows="p1ArrowMap",rule="p1RuleInputs",domain="p1AllowedSet",image="p1IntervalImage",reverse="p1ReverseMap",chain="p1FollowRules";
const start=(...v:number[])=>[...v,0];


section("When is a rule a function?",undefined,9,[1,2,4],
  "A function assigns exactly one output to every input in its domain. The domain is the set of allowed inputs. The range contains the outputs actually reached. Read ~f:x\\mapsto x^2~ as a rule sending x to its square. Trace the arrows from each input before deciding whether it is a function.",
  ["Shared outputs","For ~x\\in\\{-2,0,2\\}~ the rule ~f(x)=x^2+1~ gives 5, 1 and 5. Each input has a single image, so this is a function. Its range is ~\\{1,5\\}~. Repeating an output does not add a new element."]);
ask("One image per input","The domain is ~\\{-2,-1,0,1,2\\}~. A rule squares each input. Enter all distinct values in the range.",
  arrows,start(-2,1),[0,1,4],"Evaluate the five inputs and remove repeats.",
  "The images, in domain order, are 4, 1, 0, 1 and 4. Each input has exactly one image.",
  "The distinct outputs are 0, 1 and 4. Values such as 2 and 3 are not reached.");
ask("Two outputs from zero","A diagram on inputs −2, −1, 0, 1 and 2 sends zero to both 0 and 3. Every other input has one arrow. What prevents this from defining a function?",
  arrows,start(0,3),"One input has two different outputs","Check how many arrows leave each input.",
  "The domain includes zero, so it must have exactly one image. The proposed diagram gives it two.",
  "Sharing an output between different inputs is allowed. Two distinct outputs for the same input break the rule.",
  ["Several inputs share an output","One input has two different outputs","The domain contains negative numbers","Some outputs are smaller than their inputs"]);
ask("An input left behind","A map on ~\\{-2,-1,0,1,2\\}~ has arrows ~-2\\mapsto0~, ~-1\\mapsto1~, ~1\\mapsto3~ and ~2\\mapsto4~ only. Which input still needs an arrow?",
  arrows,start(-1,4),0,"Look down the domain rather than the output list.",
  "Four distinct inputs already have one image. Comparing their list with the stated domain leaves 0.",
  "Give zero exactly one image to obtain a function on that domain. The new image could already be in use.");
ask("Classify the diagrams","Each rule has domain ~\\{1,2,3\\}~. Select all rules that define functions on this whole domain.",
  arrows,start(2,5),"Every input goes to 2|Each input goes to its negative","Every input must be used exactly once as a starting point.",
  "Sending every input to 2 is a constant function. Negating the input also gives exactly one answer for each starting value.",
  "Leaving 3 without an output fails the existence condition. Allowing two images for 2 fails uniqueness.",
  ["Every input goes to 2","Only 1 and 2 have images","Each input goes to its negative","Each input goes to itself and 2 also goes to 3"]);
ask("A finite range needs counting","All eight inputs in a table have exactly one output each. Only three different outputs appear. How many elements are in the range?",
  arrows,start(1,1),3,"Count reached values once each.",
  "The eight starting entries tell us the size of the domain. Different starting points can lead to the same end.",
  "Exactly three different values occur, so the range has three elements.");

section("Read and evaluate function notation",undefined,9,[6,7,9,10],
  "In ~f(t)~ the expression inside the brackets supplies the input. Replace each occurrence of the rule's variable with that entire expression. Use brackets around a negative value and distinguish changing an input from changing an output.",
  ["A negative input","Let ~f:x\\mapsto x^2-3x~. Then ~f(-2)=(-2)^2-3(-2)=4+6=10~. The symbol f names the rule. It is not a number multiplying −2."]);
ask("Start with a negative number","For ~f:x\\mapsto2x+1~, find ~f(-4)~.",
  rule,start(-4,1),-7,"Double the input before adding one.",
  "Replace x by −4. This gives ~f(-4)=2(-4)+1~.",
  "The result is ~-8+1=-7~.");
ask("Where do the brackets go?","If ~g(t)=t^2-3~, calculate ~g(-5)~.",
  rule,start(-5,2),22,"Square the negative input as a whole.",
  "The square is ~(-5)^2=25~. Both factors are negative.",
  "Now subtract 3 to get ~g(-5)=25-3=22~.");
ask("Recover the starting value","The rule ~h(x)=4-x~ has output −1. Find the input.",
  rule,start(2,3),5,"Set the expression for the output equal to −1.",
  "Write ~4-x=-1~. Subtract 4 from both sides to obtain ~-x=-5~.",
  "Thus ~x=5~. Substitution gives ~4-5=-1~ as required.");
ask("Change the input by one","For ~f(x)=2x+1~, which expression equals ~f(a+1)~ for all real a?",
  rule,start(1,1),"~2a+3~","Replace x with the whole expression a + 1.",
  "Use ~f(a+1)=2(a+1)+1~. The multiplier applies to both terms inside the brackets.",
  "Expand to ~2a+2+1=2a+3~. Adding one after evaluating ~f(a)~ would produce a different expression.",
  ["~2a+1~","~2a+2~","~2a+3~","~3a+1~"]);
ask("Input shift or output shift?","Given ~f(x)=x^2-3~, find ~f(3+1)-[f(3)+1]~.",
  rule,start(3,2),6,"Compute the two bracketed quantities separately.",
  "The first quantity is ~f(4)=16-3=13~. The second is ~f(3)+1=9-3+1=7~.",
  "Subtracting gives ~13-7=6~. A change before squaring can have a larger effect.");

section("Find the permitted inputs",undefined,12,[11,12,14,16],
  "Work with real values. A square root needs a non-negative expression underneath it. A divisor cannot be zero. A stated domain can narrow the inputs further. Apply all the conditions together. In the lab the integer trials are samples of a real domain.",
  ["Two tests at once","For ~f(x)=\\sqrt{x+5}/(x-2)~ the root requires ~x\\ge-5~. The denominator excludes 2. The largest real domain is ~x\\ge-5,\\ x\\ne2~. At −5 the root is zero and the denominator is −7, so that endpoint stays."]);
ask("A first allowed input","Find the smallest real input of ~f(x)=\\sqrt{x+2}~.",
  domain,start(-3,1),-2,"Allow zero under the square root.",
  "We require ~x+2\\ge0~, giving ~x\\ge-2~.",
  "At −2 the output is zero. The minimum input is therefore −2.");
ask("Exclude a divisor","Which single real input must be removed from the domain of ~g(x)=5/(x-1)~?",
  domain,start(1,2),1,"Find where the denominator vanishes.",
  "The rule divides by ~x-1~. Set ~x-1=0~ to identify the forbidden value.",
  "Exclude 1. Every other real input gives a non-zero divisor.");
ask("Select the legal values","Which of −3, −2, 0, 1 and 4 are valid real inputs of ~h(x)=\\sqrt{x+2}/(x-1)~? List all valid inputs.",
  domain,start(1,3),[-2,0,4],"A zero numerator may be valid but a zero divisor is forbidden.",
  "The root requires ~x\\ge-2~, removing −3. The divisor also requires ~x\\ne1~.",
  "The remaining inputs are −2, 0 and 4. At −2 the quotient equals zero.");
ask("A root in the denominator","Choose the largest real domain of ~k(x)=1/\\sqrt{x-1}~.",
  domain,start(1,5),"~x>1~","Check what happens at the point where the root equals zero.",
  "Reality requires ~x-1\\ge0~. Equality gives a zero denominator, so remove it.",
  "We need ~x-1>0~, giving exactly ~x>1~.",
  ["~x\\ge1~","~x>1~","~x\\ne1~","~x\\le1~"]);
ask("A stated interval matters","The function ~p(x)=3x~ is defined only for ~-2<x\\le4~. Which of the inputs −2, 0, 3, 4 and 5 are allowed? Enter all of them.",
  domain,start(3,7),[0,3,4],"The formula may work at inputs outside the stated domain.",
  "The strict lower bound excludes −2. The upper endpoint 4 is included and anything above it is outside.",
  "This leaves 0, 3 and 4. Evaluating the formula at 5 would not define ~p(5)~ for this function.");
ask("Three simultaneous restrictions","The rule ~f(x)=\\sqrt{x+2}/(x-1)~ also requires ~x<4~. How many integer inputs are permitted?",
  domain,start(4,4),5,"List the integers from the lower endpoint up to but excluding 4.",
  "The root and stated limit give ~-2\\le x<4~. This lists −2, −1, 0, 1, 2 and 3.",
  "Exclude 1 because the denominator vanishes there. Five inputs remain.");

section("Trace a whole range",undefined,12,[17,18,20,22],
  "For a continuous curve on an interval, read all the heights it attains. Look inside the interval for turning points as well as checking its ends. A filled endpoint belongs to the graph. An open endpoint is excluded, but the same height may occur somewhere else.",
  ["A turning point inside","On ~-1\\le x\\le3~, let ~f(x)=(x-1)^2+2~. The two end heights are both 6. At ~x=1~ the height is 2, the minimum. Every intermediate height occurs, so the range is ~2\\le f(x)\\le6~."]);
ask("The missing minimum","For ~f(x)=x^2~ on ~-2\\le x\\le3~, enter the minimum and maximum outputs in that order.",
  image,start(-4,1),[0,9],"Check the turning point before comparing the endpoints.",
  "The endpoint values are 4 and 9. The vertex at ~x=0~ belongs to the domain and gives the smallest possible square, zero.",
  "The extreme outputs are 0 and 9. A continuous curve connects them, so all heights between are reached.","ordered");
ask("A missing endpoint","Choose the range of ~f(x)=x^2~ on ~0<x\\le3~.",
  image,start(0,2),"~0<y\\le9~","The domain approaches zero without containing it.",
  "For positive x the square increases. Values can approach zero but cannot equal it.",
  "The upper endpoint is included and gives 9. Thus the range is ~0<y\\le9~.",
  ["~0\\le y\\le9~","~0<y<9~","~0<y\\le9~","~0\\le y<9~"]);
ask("An open end with a second route","The domain of ~q(x)=x^2~ is ~-2\\le x<2~. Which input still gives the output 4?",
  image,start(4,3),-2,"A positive square can come from two opposite signs.",
  "Solve ~x^2=4~ to get ~x=-2~ or ~x=2~. The positive solution is excluded by the strict end.",
  "The input −2 belongs and gives 4. The highest point is still reached.");
ask("Remove both ends","What is the range of ~f(x)=x^2~ when ~-2<x<2~?",
  image,start(-4,4),"~0\\le y<4~","The origin belongs even though neither end does.",
  "The smallest output is 0 at ~x=0~. Only ±2 would give the height 4 and both are excluded.",
  "All heights between occur. The range is ~0\\le y<4~.",
  ["~0<y<4~","~0\\le y<4~","~0\\le y\\le4~","~{-2}<y<2~"]);
ask("A decreasing rule","Choose the range of ~f(x)=3-2x~ on ~-2\\le x<2~.",
  image,start(-4,5),"~{-1}<y\\le7~","The included left endpoint gives the larger output.",
  "The slope is negative. At −2 the output is 7. As x approaches 2 the output approaches −1 from above.",
  "There is no other way to obtain −1. The range is ~-1<y\\le7~.",
  ["~{-1}\\le y<7~","~{-1}<y\\le7~","~{-1}<y<7~","~{-2}\\le y<2~"]);
ask("A maximum in the interior","For ~f(x)=6-(x-2)^2~ with ~-1<x\\le3~, select every output that occurs.",
  image,start(4,6),"0|5|6","Locate the vertex, then check which input could give the lowest proposed value.",
  "The vertex gives 6 at ~x=2~. At 3 the height is 5. Along the left arc the heights increase from just above −3 to 6.",
  "Thus 0, 5 and 6 occur. The value −3 would require −1 or 5, neither permitted. The output 7 exceeds the maximum.",
  ["−3","0","5","6","7"]);

section("Follow arrows backwards and in pairs",undefined,11,[23,25,26],
  "A one-one function sends different inputs to different outputs. Reversing its arrows gives an inverse function on the range. In ~gf(x)=g(f(x))~ apply f first. The first output must be an allowed input of the next rule. These tests answer different questions.",
  ["Undo and then combine","Let ~f(x)=2x+1~ and ~g(x)=x^2-3~ for all real x. Since ~f(3)=7~, we have ~f^{-1}(7)=3~. In contrast ~gf(3)=g(7)=46~. The inverse reverses f, while the composite continues with g."]);
ask("Which inputs reach the mark?","Let ~f(x)=x^2~ with domain ~\\{-2,-1,0,1,2\\}~. Find every input with image 1.",
  reverse,start(1,1),[-1,1],"Follow both arrows ending at 1.",
  "Solving ~x^2=1~ gives two different real values, −1 and 1. Both are listed in the domain.",
  "The inverse relation would send 1 to two places. This function is not one-one.");
ask("An inverse value from a table","A one-one function sends −2, −1, 0, 1 and 2 to 1, 3, 0, 4 and 2 respectively. Find ~f^{-1}(3)~.",
  reverse,start(3,2),-1,"Look for 3 in the output row.",
  "The output 3 is paired with the input −1. Thus ~f(-1)=3~.",
  "Reverse that single arrow to get ~f^{-1}(3)=-1~. The inverse returns an input.");
ask("Choose the one-one rules","Which of the following functions on the real numbers are one-one? Select all that qualify.",
  reverse,start(2,5),"~f(x)=3x-4~|~g(x)=x^3~","Look for repeated outputs from different inputs.",
  "The line has non-zero slope and the cubic increases strictly, so both give different outputs for different inputs.",
  "Squaring sends −1 and 1 to the same value. A constant function sends every input to the same value. Neither is one-one.",
  ["~f(x)=3x-4~","~h(x)=x^2~","~g(x)=x^3~","~k(x)=2~"]);
ask("Read from the right","For ~f(x)=2x+1~ and ~g(x)=x^2-3~, find ~gf(2)~.",
  chain,start(2,1),22,"The letter next to the input acts first.",
  "The first output is ~f(2)=2(2)+1=5~. Use this entire value as the input to g.",
  "Hence ~gf(2)=g(5)=5^2-3=22~.");
ask("Swap the order","For ~f(x)=2x+1~ and ~g(x)=x^2-3~, find ~fg(2)~.",
  chain,start(2,2),3,"Start with g this time.",
  "Calculate ~g(2)=2^2-3=1~. Now feed 1 to f.",
  "The answer is ~fg(2)=f(1)=2(1)+1=3~. Changing the order changed the answer.");

section("Exit check",undefined,7,[28,29,30],
  "Read the stated domain first. Confirm that every input gives exactly one output. When finding a range, include all heights actually reached. When reversing a mapping, confirm that every reached height has a unique input.",
  ["A one-sided square","On ~0\\le x\\le4~, the rule ~r(x)=x^2~ has range ~0\\le y\\le16~. Only the positive side and zero are allowed, so ~r^{-1}(9)=3~. The input −3 would give the same square but is outside this domain."]);
ask("Exit · valid integers","Find every integer input of ~f(x)=\\sqrt{x+2}/(x-1)~ subject to ~x<2~.",
  domain,start(1,6),[-2,-1,0],"Use both the formula and the extra upper bound.",
  "The root requires ~x\\ge-2~ and the stated limit says ~x<2~. The integer candidates are −2, −1, 0 and 1.",
  "Remove 1 because of the denominator. The remaining inputs are −2, −1 and 0.");
ask("Exit · an exact range","For ~h(x)=6-(x-2)^2~ on ~-1<x\\le3~, which range is correct?",
  image,start(0,6),"~{-3}<y\\le6~","The lower endpoint of the domain is open. The turning point belongs.",
  "As x approaches −1 the height approaches −3, which is never reached. At ~x=2~ the output is 6.",
  "The left arc already covers every height above −3 through 6. The endpoint at 3 adds no new heights.",
  ["~{-3}\\le y\\le6~","~5\\le y\\le6~","~{-3}<y\\le6~","~{-3}<y<6~"]);
ask("Exit · reverse a pair of operations","With ~f(x)=2x+1~ and ~g(x)=x^2-3~, find ~gf(-1)~ followed by ~fg(-1)~.",
  chain,start(-1,1),[-2,-3],"Make two separate chains starting from −1.",
  "For gf use ~f(-1)=-1~ and then ~g(-1)=1-3=-2~.",
  "For fg start with ~g(-1)=-2~ and apply ~f(-2)=-4+1=-3~. Enter −2 followed by −3.","ordered");

export const p1MappingsDeck=assemble(advancedLessons.find(l=>l.id==="p1Mappings")!,groups,cards,{model:arrows,seed:start(-2,1)},{
  hook:"Two inputs can arrive at the same output. Can the arrows still describe a function, and can we reverse them?",
  objective:"Read a function as a rule with a domain, identify the actual range and distinguish a one-one map from a many-one map.",
  success:"I can check input restrictions, explain open endpoints, find an inverse value and evaluate two rules in the intended order.",
  codes:"9709 P1 · 1.2 Functions · Domain and range",
  homework:"Find all integer inputs of ~\\sqrt{x+3}/(x-2)~ when ~x<4~. Determine the range of ~y=5-(x+1)^2~ on ~-3\\le x<2~. For ~f(x)=2x+1~ and ~g(x)=x^2-3~, compare ~gf(0)~ with ~fg(0)~.",
  examples,notes:[
    ["Function","Every input in the domain has exactly one image. Outputs may be shared."],
    ["Domain","Apply the stated limits and all restrictions from the formula together."],
    ["Range","Collect actual outputs. On a curve, check interior turning points and endpoint inclusion."],
    ["One-one","Each reached output has only one input. The inverse goes from the range back to the original domain."],
    ["Order","The composite gf applies f first. For the whole domain to work, the range of f must fit inside the domain of g."]
  ]
});
