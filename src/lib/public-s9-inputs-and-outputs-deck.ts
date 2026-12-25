import {assemble,type Model} from "./public-lesson";
import {lowerLessons} from "./public-lower-lessons";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<Model>();
const reader="lower-0862-s9-inputs-and-rules";

const machine="s9FunctionMap",branch="s9Previous",reverse="s9UndoFormula";
const view=(x:number,p:number,a:number,b:number,h:number,mode=1,order=0)=>[x,p,a,b,h,order,mode,0];
section("One rule in four forms",reader,12,[1,2,3,4,6],
  "A function gives exactly one output for each permitted input. Several different inputs may have the same output. A machine shows operations, a mapping shows arrows, an equation gives a calculation and a graph locates each input and output as a point.",
  ["Follow an input","For ~y=3x-4~, the input 2 gives 6 − 4 = 2. The mapping contains 2 → 2 and the graph contains (2, 2). The input −1 gives −7, so (−1, −7) is another point."]);
ask("Read a machine","A machine triples the input and adds 5. What output does it give for −4?",machine,view(1,1,3,5,-7),-7,
  "Multiply before adding.","3 × (−4) = −12.","Adding 5 gives −7.");
ask("Reverse two operations","A machine triples an input and adds 5. The output is 17. Find the input.",machine,view(0,1,3,5,17),4,
  "Undo the last operation first.","17 − 5 = 12.","Divide by 3 to obtain 4. Check 3 × 4 + 5 = 17.");
ask("Trace the arrows","For ~y=2x+1~, follow inputs −2, 0 and 2 on the mapping. Give the outputs in that order.",machine,view(0,1,2,1,1,2),[-3,1,5],
  "Each arrow applies the same rule.","Double the inputs to obtain −4, 0 and 4.","Adding 1 gives −3, 1 and 5.","ordered");
ask("Plot a point","For ~y=2x+1~, give the coordinates on the graph at x = 3. Enter x then y.",machine,view(1,1,2,1,7,3),[3,7],
  "Use the input for the horizontal coordinate.","2 × 3 + 1 = 7.","The point is (3, 7).","ordered");
ask("Read the axes","The graph of ~y=4x-3~ meets the vertical axis at what output?",machine,view(2,1,4,-3,0,3),-3,
  "The vertical axis has x = 0.","Substitute zero as the input.","4 × 0 − 3 = −3.");
ask("A function or not?","A mapping has arrows −2 → 4, 0 → 0 and 2 → 4, with no other inputs. Does it define a function?",machine,view(2,2,1,0,4,2),"Yes, each input has exactly one output",
  "Count the arrows leaving each input.","The inputs −2 and 2 share an output, but neither has two different outputs.","A shared output is allowed. Each input determines just one value.",["Yes, each input has exactly one output","No, an output is repeated","No, one input is zero"]);

section("Work backwards through a square",reader,14,[7,8,9,10,12,13],
  "An output may have two, one or no real inputs. Undo the shift and any multiplier before solving for a square. A positive square comes from two opposite real numbers. The square root symbol itself means the non-negative root.",
  ["Keep both possibilities","If ~2x^2+1=19~, subtract 1 and divide by 2. The equation ~x^2=9~ has inputs −3 and 3. Both give the same output, but the machine is still a function."]);
ask("Square first","Use the rule ~y=x^2-6~. What is the output for input −5?",machine,view(0,2,1,-6,19),19,
  "Square the whole negative input.","(−5)² = 25.","Subtract 6 to get 19.");
ask("Find the pair","Find all real inputs when ~y=x^2-6~ gives output 10.",branch,[10,-6,2,0],[-4,4],
  "Add 6 to restore the square.","x² = 16.","Both −4 and 4 give 10 after squaring and subtracting 6.");
ask("A single input","For ~y=x^2-6~, find the unique input that gives output −6.",machine,view(2,2,1,-6,-6,3),0,
  "Restore the square.","x² = 0.","Only zero has square zero. The graph just touches the horizontal line.");
ask("An unreachable output","How many real inputs can give −7 under ~y=x^2-6~?",branch,[-7,-6,2,0],0,
  "Consider the smallest possible square.","The equation would require x² = −1.","A real square is non-negative, so this output has no real input.");
ask("Pairs A","Find all real inputs for ~y=3x^2~ when y = 75.",machine,view(1,2,3,0,75,3),[-5,5],
  "Undo multiplication by 3.","75 ÷ 3 = 25.","Both −5 and 5 have square 25.");
ask("Pairs B","A function squares its input, multiplies the result by 4 and adds 7. Find all inputs giving 43.",reverse,[2,4,7,2,1,0],[-3,3],
  "Remove the 7 before dividing.","(43 − 7)/4 = 9.","The inputs −3 and 3 both give 4 × 9 + 7 = 43.");
ask("A restricted input","The rule ~A=2x^2+5~ models a design with positive length x. When A = 37, what is the length?",machine,view(1,2,2,5,37,3),4,
  "Solve for the square and apply the restriction.","2x² = 32 gives x² = 16.","Both signs solve the equation, but only x = 4 is an allowed length.");

section("Distinguish two graphs",reader,11,[14,15,16,18,19],
  "Compare a power followed by a shift with a shift followed by a power. Draw both rules at the same inputs. Use a horizontal target to locate every possible input. The mapping diagram only displays a sample.",
  ["A shifted minimum","The rule ~y=(x-3)^2~ reaches zero at x = 3. By contrast ~y=x^2-3~ gives −3 at x = 0. Brackets move the operation inside the square."]);
ask("Match graph A","A machine squares x and then adds 2. Which equation describes graph A?",machine,view(0,2,1,2,2,4),"y = x² + 2",
  "Apply the square before the addition.","The intermediate output is x².","Adding 2 afterwards gives y = x² + 2.",["y = (x + 2)²","y = x² + 2","y = 2x²"]);
ask("Match graph B","A machine adds 2 and then squares. Find the input where graph B reaches its lowest value.",machine,view(0,2,1,2,0,4,1),-2,
  "Which input makes the bracket zero?","The graph is y = (x + 2)².","At x = −2 the square is zero. No smaller output is possible.");
ask("Read a common input","Graph A is ~y=x^2+2~ and B is ~y=(x+2)^2~. Give the two outputs at x = 1, in the order A, B.",machine,view(0,2,1,2,3,4),[3,9],
  "Keep the order of operations different.","For A use 1² + 2 = 3.","For B use (1 + 2)² = 9.","ordered");
ask("Read graph A backwards","For ~y=x^2+2~, give all real inputs mapped to 6.",machine,view(1,2,1,2,6,3),[-2,2],
  "Find the intersections with y = 6.","Subtract 2 to get x² = 4.","Both −2 and 2 work.");
ask("Read graph B backwards","For ~y=(x+2)^2~, give all real inputs mapped to 4.",machine,view(0,2,1,2,4,3,1),[-4,0],
  "The square applies to x + 2.","The bracket can be 2 or −2.","Subtract 2 from both alternatives. The inputs are 0 and −4.");
ask("Find a shared point","At which input do ~x^2+2~ and ~(x+2)^2~ give the same output?",machine,view(1,2,1,2,2,4),-0.5,
  "Expand the second square.","x² + 2 = x² + 4x + 4 gives 4x = −2.","x = −0.5 gives 2.25 on both graphs.");

section("Reverse a cube",reader,17,[20,21,23,25,26,27,28,29],
  "Cubing preserves order and keeps the sign of a real input. A horizontal line can cut a translated cube graph only once. Reverse a machine by undoing its operations in the opposite order.",
  ["A negative output","For ~y=2x^3+9~, an output of −45 gives ~x^3=(-45-9)/2=-27~. The unique real input is −3. Check by cubing it and applying the remaining steps."]);
ask("A cubic machine","Find the output of ~y=x^3+5~ when x = −3.",machine,view(-1,3,1,5,-22),-22,
  "Multiply three copies of −3.","(−3)³ = −27.","Add 5 to obtain −22.");
ask("A cube in reverse","Find the input of ~y=x^3+5~ when the output is 69.",branch,[69,5,3,0],4,
  "Subtract the added constant first.","The cube is 69 − 5 = 64.","The real cube root of 64 is 4.");
ask("Through zero","Which input gives output 5 under ~y=x^3+5~?",machine,view(1,3,1,5,5),0,
  "Find the value before adding 5.","The cube must be zero.","Only x = 0 has cube zero.");
ask("Complete the cubic table","For ~y=x^3-2~, give the outputs for inputs −2, −1 and 0, in order.",machine,view(-1,3,1,-2,-3,2),[-10,-3,-2],
  "Retain the minus signs when cubing.","The cubes are −8, −1 and 0.","Subtracting 2 gives −10, −3 and −2.","ordered");
ask("Locate the point","The graph ~y=x^3-2~ passes through a point with y = 25. Give the point as x followed by y.",machine,view(1,3,1,-2,25,3),[3,25],
  "Recover the cube.","x³ = 25 + 2 = 27, giving x = 3.","The ordered pair is (3, 25).","ordered");
ask("Count intersections","Compare the complete graph of ~y=x^3-2~ with the horizontal line ~y=-66~. How many real intersections are there?",machine,view(0,3,1,-2,-66,3),1,
  "Solve for the cube.","x³ = −64 gives x = −4.","The cube function is strictly increasing, so there is exactly one intersection.");
ask("A multiplier outside","A machine cubes the input and doubles the result. Find the output at x = −2.",machine,view(1,3,2,0,-16,4),-16,
  "Apply the cube before doubling.","(−2)³ = −8.","Doubling gives −16.");
ask("A multiplier inside","A machine doubles the input and then cubes the result. Find the output at x = −2.",machine,view(1,3,2,0,-64,4,1),-64,
  "Double −2 first.","The intermediate value is −4.","(−4)³ = −64. The multiplier was also cubed.");
ask("Undo the outer operation","An input is doubled, increased by 1 and then cubed. Find the input if the output is −27.",machine,view(0,3,2,1,-27,1,1),-2,
  "First take the real cube root.","2x + 1 = −3 gives 2x = −4.","The input is −2. It produces −4, then −3, then −27.");
ask("Recover two alternatives","Double an input, add 1 and square the result. Give all real inputs that produce 25.",machine,view(0,2,2,1,25,3,1),[-3,2],
  "There are two possibilities before the square.","Solve 2x + 1 = 5 and 2x + 1 = −5.","The resulting inputs are 2 and −3. Substitution confirms both.");

section("Exit check",reader,6,[30,31,32],
  "Check the arrows leaving each input, then work through an even and an odd power.");
ask("Exit · Check a mapping","A diagram shows only 1 → 4, 1 → 7 and 2 → 9. Which property prevents it from describing a function?",machine,view(1,2,1,3,4,2),"One input has two distinct outputs",
  "Trace every arrow from 1.","The arrows from 1 lead to 4 and 7.","A function must give a single result for the same input.",["There are three outputs","One input has two distinct outputs","The numbers are positive"]);
ask("Exit · A square target","Find every real input that gives 2 for the function ~y=2x^2-16~.",machine,view(0,2,2,-16,2,3),[-3,3],
  "Add 16 and then halve.","The required square is 9.","The inputs −3 and 3 both work.");
ask("Exit · A cube target","Find the real input when ~y=3x^3-7~ gives −31.",machine,view(1,3,3,-7,-31),-2,
  "Reverse the subtraction first.","3x³ = −24, so x³ = −8.","The unique real cube root is −2.");

export const inputs9Deck=assemble(lowerLessons[228],groups,cards,{model:machine,seed:view(2,2,1,0,4,2)},{
  hook:"How can a machine have one output for every input and still give two answers when you run it backwards?",
  objective:"Connect a machine, equation, mapping and graph, and recover real inputs using inverse operations with powers.",
  success:"I can recognise a function, find every possible input for a given output and justify why changing operation order changes a graph.",
  codes:"9As.03",
  homework:"Create a machine using a square and a shift, then reverse their order. Draw both mappings for integer inputs from −2 to 2. Choose an output with two inputs and one with none. Repeat with a cube and explain what changes.",
  examples,notes:[
    ["Function","Each permitted input has exactly one output."],
    ["Point","In (x, y) the input comes first."],
    ["Reverse","Undo the last operation first."],
    ["Even power","A square can give two real input choices, one or none."],
    ["Odd power","Every real number has a unique real cube root."]
  ]
});
