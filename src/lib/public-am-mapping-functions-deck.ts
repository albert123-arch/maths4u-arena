import {additionalLessons} from "./public-additional-lessons";
import type {AmMappingFunctionsModel} from "./public-am-mapping-functions-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<AmMappingFunctionsModel>();
const edit="amArrowEditor",set="amImageSet",scan="amLineTest",back="amReverseArrows",order="amOrderMachines";
const arrows=(a:number,b:number,c:number,d:number,i=1,extra=0,plot=0)=>[a,b,c,d,i,extra,plot,0];
const start=(...v:number[])=>[...v,0];

section("Follow every input",undefined,9,[1,3,5],
  "A mapping diagram shows links from inputs to outputs. A function must assign exactly one output to every input in the stated domain. Several inputs may reach the same value. A target can be unused.",
  ["The locker rule","Each pupil has one assigned locker. Jo and Sam share locker 6. The assignment from pupil to locker is a function because each pupil has one locker number. Reading from locker to pupil would give two names for locker 6."]);
ask("Sharing a target","The four inputs 1, 2, 3 and 4 point to 3, 1, 3 and 2 respectively. Which statement describes the rule?",edit,arrows(3,1,3,2,3),"It is a function. Two inputs share 3.",
  "Count the arrows leaving each input.","Every input has exactly one output. Inputs 1 and 3 both point to 3.",
  "Sharing an output is allowed, and an unused target causes no problem.",
  ["It fails because 3 is used twice.","It is a function. Two inputs share 3.","It fails because 4 is unused."]);
ask("One missing assignment","A machine accepts 1, 2, 3 and 4. Its recorded pairs are ~(1,4),(2,1),(4,2)~. Which input still needs an output?",edit,arrows(4,1,0,2,3),3,
  "Read the first coordinate of every pair.","The first coordinates are 1, 2 and 4.",
  "Input 3 belongs to the domain and has no arrow. It must be assigned one output.");
ask("A split at one input","The pairs are ~(1,2),(2,3),(2,4),(3,1),(4,2)~. Which input prevents these pairs from defining a function?",edit,arrows(2,3,1,2,2,1),2,
  "Find an input with two different outputs.","Input 2 is paired with both 3 and 4.",
  "The shared output 2 is allowed. It is the split at input 2 that breaks the rule.");
ask("How many repairs?","The domain and target set are both ~\\{1,2,3,4\\}~. Inputs 1, 2 and 4 already point to 1. How many different choices for the arrow from 3 complete a function?",edit,arrows(1,1,0,1,3),4,
  "The question does not require all targets to be used.","The new arrow must end at one of the four targets. Output 1 is still available.",
  "There are four choices. Each gives exactly one arrow from input 3.");
ask("Which single changes work?","A rule has ~1\\mapsto2~, ~2\\mapsto3~, ~3\\mapsto1~ and ~4\\mapsto4~. Select every change that leaves a function. Start afresh for each choice.",edit,arrows(2,3,1,4,4),"Move the arrow from 4 to target 2.|Swap the outputs of 1 and 2.",
  "After a change, check for missing or split arrows.","Moving the arrow from 4 gives a shared output but keeps one arrow per input. Swapping two outputs also keeps one per input.",
  "Removing an arrow leaves a gap. Adding a different output without removing the old one gives a split.",
  ["Remove the arrow from 3.","Move the arrow from 4 to target 2.","Add a second arrow from 2 to target 1.","Swap the outputs of 1 and 2."]);

section("Read the domain and the image set",undefined,10,[6,7,9,10],
  "The domain is the set of allowed inputs. The image of one input is its output. The range, also called the image set, consists of the distinct values reached. A target list can contain more values than the range.",
  ["An unused target","A rule sends −2, 0 and 3 to 4, 0 and 9. If the target list is 0, 1, 4, 9, the domain is ~\\{-2,0,3\\}~ and the range is ~\\{0,4,9\\}~. No arrow reaches 1."]);
ask("Trace a negative input","The domain is ~\\{-2,-1,0,2\\}~. A function sends x to ~x^2~. What is the image of −2?",set,start(0,0,1),4,
  "Substitute the whole input with brackets.","The image is ~(-2)^2=(-2)(-2)~.",
  "The product is 4. A second input, 2, also reaches 4.");
ask("Distinct squares","The rule is ~f(x)=x^2~ on ~\\{-2,-1,1,2\\}~. Enter every member of its range once.",set,start(0,1,2),[1,4],
  "List the four outputs, then remove repetitions.","The images in input order are 4, 1, 1 and 4.",
  "The range is ~\\{1,4\\}~. The values 0, 2 and 3 are never reached.");
ask("Work out the size of each set","A machine returns ~|x|~ for inputs ~-3,-1,0,1~ only. Give the size of its domain and then the size of its range.",set,start(1,3,2),[4,3],
  "Equal distances from zero give equal outputs.","There are four distinct inputs. Their images are 3, 1, 0 and 1.",
  "The three different images are 0, 1 and 3. The two sizes are 4 and 3.","ordered");
ask("Find the inputs for one image","A rule maps ~x\\mapsto(x-1)^2~ on ~\\{0,1,2,3\\}~. Which inputs have image 1?",set,start(4,2,1),[0,2],
  "Search for values one unit away from 1.","The equation ~(x-1)^2=1~ gives ~x-1=1~ or ~x-1=-1~.",
  "The inputs 2 and 0 both belong to the domain.");
ask("A finite range with gaps","Find the complete range of ~x\\mapsto 2x+1~ if only ~-3,-1,0,1~ are accepted.",set,start(2,3,1),[-5,-1,1,3],
  "Use the four listed values only.","Doubling gives −6, −2, 0 and 2.",
  "Adding 1 to each gives the range ~\\{-5,-1,1,3\\}~. No other inputs are allowed.");

section("Read pairs on a graph",undefined,11,[11,12,14,16],
  "Plot each pair as an input x and an output y. A vertical line at every allowed x must meet the graph exactly once. For a one-one function, each output comes from one input. A many-one function has a shared output.",
  ["Two scans, two questions","On ~-1\\le x\\le1~, the graph ~y=x^2~ has exactly one point above every permitted x. It is a function. The horizontal line ~y=1~ meets it at −1 and 1, so the function is many-one."]);
ask("A vertical test on four columns","The plotted pairs are ~(1,3),(2,1),(3,2),(3,3),(4,4)~. Give the x-coordinate of the vertical line with two points, then the number of points on it.",edit,arrows(3,1,2,4,3,1,1),[3,2],
  "A vertical line fixes the first coordinate.","Only 3 occurs twice as the first coordinate.",
  "The points are ~(3,2)~ and ~(3,3)~. The line is ~x=3~ and the count is 2.","ordered");
ask("The sideways curve","The graph ~x=y^2~ is drawn for ~-2\\le y\\le2~. Enter both y values above ~x=1~.",scan,start(2,0,1),[-1,1],
  "Solve for y with x fixed.","At ~x=1~ we need ~y^2=1~, so ~y=\\pm1~.",
  "Both −1 and 1 are allowed. Two outputs for one x mean that this graph does not define y as a function of x.");
ask("An increasing line","The graph ~y=x+1~ is drawn from ~x=-2~ to ~x=2~. Which description fits it?",scan,start(3,1,2),"One-one function",
  "Test vertical and horizontal lines in that order.","Every allowed x gives one y. The equation ~x=y-1~ recovers only one input for each image.",
  "No output is shared, so the function is one-one.",["One-one function","Many-one function","Not a function"]);
ask("The effect of a restriction","For ~y=x^2~, count the intersections with ~y=4~ on ~-2\\le x\\le2~ and then on ~0\\le x\\le2~.",scan,start(0,1,4),[2,1],
  "Both intervals include their endpoints.","From ~x^2=4~ the possible inputs are −2 and 2. Both are in the first interval.",
  "Only 2 is in the second interval. The counts are 2 and 1.","ordered");
ask("The constant output","Every real x between −2 and 2 inclusive gives ~y=1~. What type of mapping is this?",scan,start(4,1,1),"Many-one function",
  "Distinguish one output per input from one input per output.","Each permitted input has exactly one output. The horizontal line ~y=1~ contains the whole segment.",
  "All inputs share the same image, so this is many-one.",["Not a function","One-one function","Many-one function"]);
ask("A scan outside the domain","For ~y=x^2~ on ~0\\le x\\le2~, the line ~x=-1~ misses the graph. Does this stop the rule being a function?",scan,start(1,0,-1),"No. The input −1 is outside the domain.",
  "Which vertical lines must be tested?","Only a line at an allowed input needs exactly one point.",
  "Every x from 0 to 2 has a single square. Missing a line at −1 does not affect the function.",
  ["Yes. Every real x must have an image.","No. The input −1 is outside the domain.","Yes. A parabola is never a function."]);

section("Read arrows backwards",undefined,10,[17,18,20],
  "An inverse function takes an image back to the original input. Its domain is the original range. Reverse the arrows. Each new input needs exactly one output, so an inverse function needs a one-one rule.",
  ["A unique return trip","The function sends 2 to 7 and 4 to 13. Reversing gives 7 to 2 and 13 to 4. Thus ~f^{-1}(13)=4~. The raised −1 means undo the function, so we look for the original input."]);
ask("Which output has two origins?","A function squares each member of ~\\{-2,-1,0,2\\}~. Which image would have two arrows leaving it if we reversed the diagram?",back,start(0,0,1,0),4,
  "Find the target reached twice.","The squares are 4, 1, 0 and 4.",
  "The reversed input 4 would point to both −2 and 2. No single inverse function is possible on this domain.");
ask("A unique return","For ~f(x)=2x+1~ with domain ~\\{-3,-1,0,1\\}~, find ~f^{-1}(-5)~.",back,start(2,3,1,1),-3,
  "Look for the input whose output is −5.","Solve ~2x+1=-5~, so ~2x=-6~.",
  "The solution is −3. It belongs to the domain and is the only input giving −5.");
ask("Which restriction works?","A rule returns ~|x|~. Which of the listed domains gives a one-one function and hence an inverse on its range?",back,start(1,1,1,0),"~\\{0,1,2,3\\}~",
  "Look for opposite non-zero inputs.","The pair −2 and 2 would share an image, as would −1 and 1.",
  "On ~\\{0,1,2,3\\}~ each value is its own image. Every reverse arrow is unique.",
  ["~\\{-2,-1,0,2\\}~","~\\{0,1,2,3\\}~","~\\{-3,-1,0,1\\}~"]);
ask("Inputs of the inverse","The function ~h(x)=x^2~ has domain ~\\{0,1,2,3\\}~. Enter the complete domain of ~h^{-1}~.",back,start(0,2,3,1),[0,1,4,9],
  "Which values can start a return journey?","Squaring the four allowed inputs gives 0, 1, 4 and 9. Each is reached once.",
  "These are exactly the inputs of the inverse. For example, ~h^{-1}(9)=3~.");
ask("A constant rule in reverse","Every input in ~\\{-2,-1,1,2\\}~ maps to 3. How many different outputs would input 3 have after reversal?",back,start(3,1,2,1),4,
  "Trace every arrow ending at 3.","There are four original inputs and all four have image 3.",
  "The reverse would send 3 to four different values. That fails the function rule.");

section("A pair of machines",undefined,13,[22,24,26,27],
  "A composition feeds one output into a second rule. The notation ~fg(x)~ means ~f(g(x))~. Apply g first. Check that the intermediate value is accepted by f. Swapping the order can change the result.",
  ["Trace both stages","Take ~f(x)=3x~ and ~g(x)=x+5~ for all real x. At input 2, ~fg(2)=f(7)=21~. In reverse order, ~gf(2)=g(6)=11~. The same two machines give different answers."]);
ask("Inside first","Let ~f(x)=2x+1~ and ~g(x)=x^2~. To find ~fg(-3)~, enter the middle value and then the final output.",order,start(0,-3,0,0,0),[9,19],
  "The inside function is g.","First ~g(-3)=9~. Carry 9 to the second machine.",
  "Now ~f(9)=2(9)+1=19~. The two readings are 9 and 19.","ordered");
ask("Run them in the opposite order","With ~f(x)=2x+1~ and ~g(x)=x^2~, find ~gf(-3)~.",order,start(0,-3,1,0,0),25,
  "This time f acts first.","The first output is ~f(-3)=-6+1=-5~.",
  "Square the whole value to obtain ~g(-5)=25~.");
ask("Record the difference","For ~f(x)=2x+1~ and ~g(x)=x-4~, find ~fg(3)-gf(3)~.",order,start(1,3,0,0,0),-4,
  "Keep two separate calculation lines.","We have ~fg(3)=f(-1)=-1~. In the other order ~gf(3)=g(7)=3~.",
  "Subtract in the requested order to get ~-1-3=-4~.");
ask("Do the orders ever agree?","Let ~f(x)=2x+1~, ~g(x)=x^2~. Test the four listed inputs and select all for which ~fg(x)=gf(x)~.",order,start(0,0,0,0,0),"−2|0",
  "Write each composition as a rule, then compare.","The outputs are ~2x^2+1~ and ~(2x+1)^2~. Equality gives ~2x^2+4x=0~.",
  "Factor as ~2x(x+2)=0~. Both −2 and 0 work.",["−2","−1","0","2"]);
ask("An absolute value changes the order","For ~f(x)=2x+1~ and ~g(x)=|x|~, give ~fg(-4)~ and then ~gf(-4)~.",order,start(2,-4,0,0,0),[9,7],
  "Decide whether to take the absolute value before or after the linear rule.","First ~g(-4)=4~, so ~fg(-4)=f(4)=9~.",
  "In the reverse order ~f(-4)=-7~, so ~gf(-4)=|-7|=7~.","ordered");
ask("The second machine refuses","Let ~g(x)=x-4~ for real x. The rule ~f(x)=2x+1~ accepts only non-negative inputs. Which listed starting values are allowed for ~fg(x)~?",order,start(1,4,0,1,1),"4|6",
  "The value entering f can be zero but cannot be negative.","The number handed to f is ~x-4~. It must satisfy ~x-4\\ge0~.",
  "This requires ~x\\ge4~. Both 4 and 6 work. The value 4 gives an allowed intermediate zero.",["0","3","4","6"]);

section("Exit check",undefined,7,[28,29,30],
  "Check every input, count distinct images, explain whether a return rule is possible and trace a composition in the correct order.",
  ["A quick audit","A function sends 1 to 8, 2 to 8 and 3 to 9. The domain has three members and the range has two. The shared output 8 makes the function many-one and prevents a unique reverse."]);
ask("Exit · repair the split","The pairs are ~(1,2),(2,4),(3,3),(4,1),(4,2)~. To obtain a one-one function on all four inputs, delete one pair. Give its input and then its output.",edit,arrows(2,4,3,1,4,1),[4,2],
  "Resolve the split without leaving a shared image.","Input 4 has two arrows. Input 1 already uses target 2.",
  "Delete ~(4,2)~ and keep ~(4,1)~. Now all four inputs have different images.","ordered");
ask("Exit · recover the original value","On ~\\{0,1,2,3\\}~ a one-one function uses ~f(x)=2x+1~. Find ~f^{-1}(5)~.",back,start(2,2,3,1),2,
  "Reverse the arrow ending at 5.","From ~2x+1=5~ obtain ~2x=4~.",
  "The allowed input is 2. Checking gives ~f(2)=5~.");
ask("Exit · the last reading","For ~f(x)=2x+1~ and ~g(x)=|x|~, find ~gf(-2)~ and then ~fg(-2)~.",order,start(2,-2,1,0,0),[3,5],
  "Read the letter nearest the input first.","We have ~gf(-2)=g(-3)=3~.",
  "Reversing gives ~fg(-2)=f(2)=5~. The requested order is 3, then 5.","ordered");

export const amMappingFunctionsDeck=assemble(additionalLessons[70],groups,cards,{model:edit,seed:arrows(2,4,2,1)},{
  hook:"Two passengers can have the same destination. Can one ticket name two different final destinations and still give a single rule from ticket to destination?",
  objective:"Recognise a function in arrows, pairs and graphs. Describe its domain, image set, type, inverse and composition.",
  success:"I can distinguish shared outputs from split arrows, test a graph, reverse a one-one mapping and trace two rules in order.",
  codes:"0606 · 1.1 · Mappings and functions",
  homework:"Map ~\\{-2,0,1,4\\}~ using ~x\\mapsto(x-1)^2~. List the range and explain whether the function has an inverse. Describe the vertical and horizontal scans of ~y=|x|~ on ~-2\\le x\\le2~. For ~f(x)=3x-1~ and ~g(x)=x^2~, compare ~fg(-2)~ with ~gf(-2)~.",
  examples,notes:[
    ["Function","Every permitted input has exactly one output."],
    ["Domain and range","The domain lists the allowed inputs. The range lists the distinct images."],
    ["Type","One-one means different inputs give different outputs. Many-one means some share an output."],
    ["Inverse","Reverse the arrows of a one-one function. Start from its range."],
    ["Composition","In ~fg(x)=f(g(x))~, apply g first. Its output must be allowed by f."]
  ]
});
