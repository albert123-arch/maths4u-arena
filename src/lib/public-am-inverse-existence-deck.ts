import {additionalLessons} from "./public-additional-lessons";
import type {AmInverseExistenceModel} from "./public-am-inverse-existence-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<AmInverseExistenceModel>();
const arrows="amUndoBubbles",scan="amHorizontalTest",pair="amFindPair",trim="amTrimDomain",wave="amRestrictWave";
const start=(...v:number[])=>[...v,0];

section("Read a mapping backwards",undefined,9,[1,2,4],
  "Start from the range, the outputs actually reached. An inverse function must send each of these outputs back to exactly one original input. If two different inputs have the same image, reversing the arrows would give two answers.",
  ["Two seats, one code","Seats 4, 5 and 6 have codes A, B and A. Each seat has just one code, so the forward rule is a function. Code A could mean seat 4 or seat 6. The reverse rule cannot be a function."]);
ask("Trace one return journey","A function sends inputs 1, 2, 3 and 4 to 3, 1, 3 and 2 respectively. Which inputs would both be assigned to 3 by the reverse rule?",arrows,start(0,0,3,1),[1,3],
  "Find every occurrence of 3 in the list of outputs.","The first arrow leads from 1 to 3 and the third leads from 3 to 3.",
  "Reversing gives 3 two possible images, 1 and 3. One output cannot select between them.");
ask("Give the reason in words","The four arrows are ~1\\mapsto3~, ~2\\mapsto1~, ~3\\mapsto3~, ~4\\mapsto2~. Which statement explains why the function has no inverse?",arrows,start(0,0,3,0),"Inputs 1 and 3 share output 3.",
  "Look for one reached output with more than one source.","Every input has exactly one arrow. Input 3 mapping to itself is allowed.",
  "The reverse would have to send 3 to both 1 and 3. That fails the definition of a function.",
  ["Input 3 maps to itself.","Inputs 1 and 3 share output 3.","The output list is out of order."]);
ask("Recover an input","The outputs for inputs 1, 2, 3 and 4 are 4, 2, 1 and 3 respectively. Find ~f^{-1}(1)~.",arrows,start(1,0,1,0),3,
  "Start at output 1 and trace the arrow backwards.","All four outputs differ, so each has a unique source.",
  "The arrow from 3 ends at 1. The inverse sends 1 back to 3.");
ask("Repair with one removal","The output list for inputs 1, 2, 3 and 4 is 3, 1, 3, 2 in order. Select all single inputs whose removal would leave a one-one function.",arrows,start(0,0,3,0),"1|3",
  "Remove just one member of a pair that shares its output.","Only inputs 1 and 3 share an output. Removing either leaves three different outputs.",
  "Removing 2 or 4 keeps both arrows to 3. The possible removals are 1 and 3.",
  ["1","2","3","4"]);
ask("How many returns are lost?","A constant function maps each of 1, 2, 3 and 4 to 2. How many inputs must be removed to leave a non-empty domain on which an inverse exists?",arrows,start(2,0,2,1),3,
  "How many arrows can end at 2 if the reverse is to be a function?","Any two remaining inputs would give two return choices for 2.",
  "Keep exactly one of the four inputs. Remove the other three.");

section("Test a graph at every height",undefined,10,[6,7,9,10],
  "A horizontal line at height b meets the graph once for each solution of ~f(x)=b~. An inverse on the range exists precisely when every horizontal line meets the graph at most once. A line missing the graph is outside the range.",
  ["One height tells the story","On ~-1\\leq x\\leq3~, the line ~y=4~ cuts ~y=(x-1)^2~ at −1 and 3. Both inputs are allowed. The reverse would send 4 to two numbers, so this function has no inverse on that domain."]);
ask("One horizontal line","On ~-2\\leq x\\leq2~, find both x-coordinates where the horizontal line ~y=3~ meets ~y=x^2-1~.",scan,start(3,3),[-2,2],
  "Set the two y-values equal.","Solve ~x^2-1=3~, giving ~x^2=4~.",
  "Both −2 and 2 belong to the interval. The output 3 has no unique return.");
ask("One hit cannot prove it","A learner sees that ~y=-1~ touches ~f(x)=x^2-1~ once on ~[-2,2]~ and concludes that f has an inverse. Which reply is decisive?",scan,start(3,-1),"At height 0 the inputs −1 and 1 both occur.",
  "Test a second height above the minimum.","The line at −1 meets the graph at the vertex. This is only one height.",
  "At height 0 the equation is ~x^2=1~. Two permitted inputs give that output, so there is no inverse.",
  ["The minimum is negative.","At height 0 the inputs −1 and 1 both occur.","A curved graph can never have an inverse."]);
ask("A missed line","For ~y=x+1~ on ~[-2,2]~, the line ~y=-2~ misses the graph. What does this show?",scan,start(0,-2),"−2 is outside the range.",
  "Check the smallest output.","At the smallest input −2 the output is −1. The line rises to height 3.",
  "An inverse is defined on the range from −1 to 3. It needs no value at −2.",
  ["There is no inverse.","−2 is outside the range.","−2 is outside the original domain."]);
ask("A decreasing rule","For ~f(x)=2-x~ on ~[-2,2]~, find the unique input which gives output 3.",scan,start(1,3),-1,
  "A decreasing line still gives different outputs for different inputs.","Solve ~2-x=3~, so ~-x=1~.",
  "The input is −1. Every height from 0 to 4 occurs exactly once.");
ask("Choose every reversible rule","All the functions below have domain ~[-2,2]~. Select all that have an inverse on their range.",scan,start(4,0),"~f(x)=x^3~|~f(x)=2-x~",
  "Look for a repeated height or strict increase or decrease.","The cubic rises throughout, even though it flattens at zero. The straight line falls throughout.",
  "The modulus takes the same value at −1 and 1. The constant gives 1 everywhere. Only the cubic and decreasing line pass.",
  ["~f(x)=x^3~","~f(x)=\\lvert x\\rvert~","~f(x)=1~","~f(x)=2-x~"]);

section("Build a counterexample",undefined,10,[11,13,15],
  "A complete explanation names two different allowed inputs, shows that their outputs agree and explains what this means for the reverse. For a square or modulus, look the same distance to either side of its centre.",
  ["Use two legal inputs","For ~f(x)=(x+3)^2+2~ on ~[-5,0]~, choose −4 and −2. Both outputs are 3. Reversing would have to send 3 to both −4 and −2, so the inverse is not a function."]);
ask("Find the partner","For ~f(x)=(x-1)^2+1~ on ~[-1,3]~, one input is 3. Find the other input with this image and then the shared output.",pair,start(0,1,1,2),[-1,5],
  "Reflect the given input in the centre 1.","Input 3 is two units to the right of 1. The matching input is ~1-2=-1~.",
  "Both heights equal ~2^2+1=5~. Reversing at 5 gives two choices.","ordered");
ask("Modulus and a shift","On ~[-3,1]~, find the two inputs giving output zero for ~f(x)=|x+1|-1~.",pair,start(1,-1,-1,1),[-2,0],
  "Move the constant before splitting into cases.","The equation becomes ~|x+1|=1~. Thus ~x+1=1~ or ~x+1=-1~.",
  "The inputs are 0 and −2. A single inverse value at 0 would miss one of them.");
ask("Which explanation is complete?","Why does ~f(x)=(x+1)^2~ have no inverse on ~[-3,1]~?",pair,start(0,-1,0,1),"Both −2 and 0 give 1, so 1 would reverse to two inputs.",
  "Check both the domain and the arithmetic of each claim.","At −2 and 0 the quantities inside the square are −1 and 1. Both squares are 1.",
  "The two distinct inputs are permitted. Reversal fails at 1. Knowing that a rule contains a square is insufficient without its domain.",
  ["It contains a square.","Both −4 and 2 give 9, so 9 has two inputs here.","Both −2 and 0 give 1, so 1 would reverse to two inputs."]);
ask("Discard a false witness","Which pairs prove failure of one-one behaviour for ~f(x)=|x-1|+1~ on ~[-1,3]~? Select all that work.",pair,start(1,1,1,0),"~(-1,3)~|~(0,2)~",
  "Choose two distinct inputs in the given domain.","Inputs −1 and 3 both give 3. Inputs 0 and 2 both give 2.",
  "The pair ~(1,1)~ repeats an input. The pair ~(-2,4)~ uses inputs outside the domain.",
  ["~(-1,3)~","~(1,1)~","~(0,2)~","~(-2,4)~"]);
ask("A pair around the centre","For ~f(x)=x^2-1~ on ~[-2,2]~, choose inputs a distance 1 from the centre. Give the smaller input, the larger input and their common output.",pair,start(0,0,-1,1),[-1,1,0],
  "The centre is 0.","The inputs one unit away are −1 and 1. Each square is 1.",
  "Subtract 1 to get the shared image 0. This rules out an inverse.","ordered");

section("Restrict the original domain",undefined,12,[16,17,19,21],
  "Keep a single increasing or decreasing branch. Make sure the new domain contains the required inputs, then identify its range. That range is the domain for the inverse. Both endpoints count on a closed interval.",
  ["A left branch works too","For ~f(x)=(x-4)^2~ on ~[1,4]~, the outputs fall steadily from 9 to 0. Each height occurs once. The inverse accepts values from 0 to 9. For example it sends 4 to 2, since 6 is outside the domain."]);
ask("Choose a complete branch","For ~f(x)=(x-1)^2~ on ~[-1,3]~, select all listed subintervals on which an inverse exists.",trim,start(1,2,2,1),"~[-1,1]~|~[1,3]~|~[0,1]~",
  "Test whether the interval goes through both sides of 1.","The function falls up to 1 and rises from 1. It is one-one on either complete side and on any smaller interval within it.",
  "The interval ~[0,2]~ includes both 0 and 2, which give output 1. The other three choices work.",
  ["~[-1,1]~","~[0,2]~","~[1,3]~","~[0,1]~"]);
ask("Read back on the left","Restrict ~f(x)=(x+1)^2~ to ~[-3,-1]~. Which input must ~f^{-1}(1)~ return?",trim,start(-1,2,0,1),-2,
  "Test both square roots against the interval.","The possible inputs before applying the restriction are −2 and 0.",
  "Only −2 is in the domain. This branch gives one return value.");
ask("Read back on the right","Restrict ~f(x)=(x-1)^2~ to ~[1,3]~. Give ~f^{-1}(0)~ and ~f^{-1}(4)~ in that order.",trim,start(1,0,2,4),[1,3],
  "Read the inputs from the two ends of the rising branch.","The minimum 0 occurs at 1. The maximum 4 occurs at 3.",
  "Thus the inverse sends 0 to 1 and 4 to 3.","ordered");
ask("A shorter interval can still fail","Let ~f(x)=x^2~ with ~-1\\leq x\\leq2~. Find the two inputs that disprove the existence of an inverse at output 1.",trim,start(0,1,2,1),[-1,1],
  "The interval is shorter but reaches both sides of zero.","Both −1 and 1 are included. Squaring either gives 1.",
  "The reverse cannot choose a unique input. Keeping a longer interval on one side does not remove this pair.");
ask("The widest right branch","The original domain of ~f(x)=(x+1)^2~ is ~[-3,1]~. Find the smallest c for which f is one-one on ~[c,1]~ within this domain.",trim,start(-1,1,2,1),-1,
  "Move the left endpoint towards the turning point.","For any c below −1 the interval includes points equally far to either side of −1.",
  "At ~c=-1~ the interval first becomes a single increasing branch. Any larger c also works but leaves a shorter interval.");
ask("Just one input","The only allowed input for ~f(x)=(x-1)^2~ is 1. Which statement is correct?",trim,start(1,0,0,0),"The inverse exists and sends 0 to 1.",
  "Write down the one arrow.","The only input 1 gives output 0. Its range consists of 0 alone.",
  "The reversed arrow sends 0 to 1. There is no second choice.",
  ["The inverse exists and sends 0 to 1.","A single input can never be reversed.","The inverse sends 1 to 0."]);

section("Find a reversible part of a wave",undefined,12,[22,23,25,27],
  "The full sine and cosine waves repeat. Restrict the input to an interval on which the chosen wave is strictly increasing or strictly decreasing. A peak or trough can be an endpoint. Test both ends and the interior.",
  ["Keep a decreasing half-turn","On ~90^\\circ\\leq x\\leq270^\\circ~, sine falls from 1 to −1. Every height occurs exactly once. In this interval the input giving ~1/2~ is 150°. The alternative 30° is excluded."]);
ask("Three returns to zero","List all inputs in degrees giving output zero for ~f(x)=\\sin x~ on ~[0^\\circ,360^\\circ]~.",wave,start(0,0,0,0),[0,180,360],
  "Include both ends of this closed interval.","The sine graph reaches zero at each multiple of 180°.",
  "The allowed inputs are 0°, 180° and 360°. The reverse would assign three values to 0.");
ask("Why half a turn can fail","For ~f(x)=\\sin x~ on ~[0^\\circ,180^\\circ]~, give two inputs in degrees that share the output ~1/2~.",wave,start(0,2,1,0),[30,150],
  "Reflect one angle in the peak at 90°.","Sine is ~1/2~ at 30°. The same height occurs at ~180^\\circ-30^\\circ~.",
  "The inputs 30° and 150° are distinct and allowed. An interval of length 180° alone does not guarantee an inverse.");
ask("Keep the rising part","On ~[-90^\\circ,90^\\circ]~, which input in degrees does the inverse of sine assign to ~-1/2~?",wave,start(0,1,-1,0),-30,
  "Choose the angle on the increasing branch.","Sine rises from −1 to 1 throughout this interval.",
  "Since ~\\sin(-30^\\circ)=-1/2~, the unique return is −30°.");
ask("Choose the cosine restrictions","Select all intervals on which ~f(x)=\\cos x~ has an inverse on its range.",wave,start(1,2,1,1),"~[0,\\pi]~|~[\\pi,2\\pi]~|~[0,\\pi/2]~",
  "Look for a maximum strictly inside an interval.","Cosine decreases as x runs from 0 to π and increases as x runs from π to ~2\\pi~. The first quarter-turn also works.",
  "On ~[-\\pi/2,\\pi/2]~, opposite inputs have equal cosine. That interval fails.",
  ["~[0,\\pi]~","~[-\\pi/2,\\pi/2]~","~[\\pi,2\\pi]~","~[0,\\pi/2]~"]);
ask("One value, different chosen branches","Cosine is restricted first to ~[0^\\circ,180^\\circ]~ and then to ~[180^\\circ,360^\\circ]~. Give the inverse image of ~1/2~ on the first branch and then on the second, in degrees.",wave,start(1,5,1,0),[60,300],
  "Locate one solution on each monotone branch.","Cosine is ~1/2~ at 60° and at ~360^\\circ-60^\\circ=300^\\circ~.",
  "The first interval keeps 60°. The second keeps 300°. Each branch gives just one answer.","ordered");
ask("Look beyond the chosen height","On ~[0^\\circ,120^\\circ]~, the graph of sine meets the line ~y=1/2~ once. Does the function have an inverse on its range?",wave,start(0,6,1,0),"No, because 60° and 120° have the same image.",
  "The selected line may miss a pair closer to the peak.","The inputs 60° and 120° are equally far from 90°. Both sine values equal ~\\sqrt3/2~.",
  "Reversal would give that height two answers. One successful horizontal test cannot prove that every height works.",
  ["Yes, because one height was tested.","No, because 60° and 120° have the same image.","No, because the interval includes zero."]);

section("Exit check",undefined,7,[28,29,30],
  "For a negative answer give a pair of distinct permitted inputs and their common image. For a positive answer explain why every image has exactly one source.",
  ["A rule on a finite domain","On ~\\{-2,1,3\\}~, squaring gives 4, 1 and 9. These are distinct. The inverse exists on that range even though the full parabola would fail the horizontal line test."]);
ask("Exit · count the shared outputs","Inputs 1, 2, 3 and 4 go to 2, 3, 2 and 3 in order. How many different outputs would have more than one return value?",arrows,start(3,0,2,1),2,
  "Count each output with at least two incoming arrows once.","Output 2 comes from 1 and 3. Output 3 comes from 2 and 4.",
  "Exactly two outputs cause the reverse rule to fail.");
ask("Exit · isolate a branch","For ~f(x)=(x-1)^2~ with ~-1\\leq x\\leq1~, give the least and greatest inputs accepted by the inverse.",trim,start(1,2,0,1),[0,4],
  "The inverse accepts exactly the original range.","On the chosen branch the outputs fall from 4 to 0, taking all values between them.",
  "The inverse therefore accepts the closed interval from 0 to 4.","ordered");
ask("Exit · explain the obstruction","Why does cosine on ~[-90^\\circ,90^\\circ]~ have no inverse on its range?",wave,start(1,1,1,0),"Both −60° and 60° give one half, so reversal is ambiguous.",
  "Look for two legal inputs on opposite sides of the peak.","Cosine has the same value at opposite angles. Both −60° and 60° give ~1/2~.",
  "A function cannot send this one value back to both angles.",
  ["The graph has a maximum.","It takes the value zero.","Both −60° and 60° give one half, so reversal is ambiguous."]);

export const amInverseExistenceDeck=assemble(additionalLessons[75],groups,cards,{model:arrows,seed:start(0,0,3,0)},{
  hook:"If you know a machine returned 3, can you tell which number was entered? What evidence would show that recovery is impossible?",
  objective:"Explain in words why a function may have no inverse and choose restrictions that make reversal possible.",
  success:"I can exhibit two legal inputs with one image or explain why every value in the range comes from just one input.",
  codes:"0606 · 1.5 · When an inverse exists",
  homework:"For outputs 5, 3, 5, 1 from inputs 1, 2, 3, 4, explain which two inputs obstruct reversal. On ~[0,6]~ find two inputs sharing height 4 for ~f(x)=(x-3)^2~ and choose a complete decreasing branch. Compare the reversibility of sine and cosine on ~[0,\\pi]~.",
  examples,notes:[
    ["Inverse","The inverse on the range must recover exactly one original input."],
    ["Counterexample","Give two distinct inputs in the domain and show that their images agree."],
    ["Graph","A horizontal line meeting twice disproves one-one behaviour."],
    ["Restriction","Keeping one strictly increasing or strictly decreasing branch is sufficient."],
    ["Endpoints","Check that each proposed witness is in the allowed interval."]
  ]
});
