import {additionalLessons} from "./public-additional-lessons";
import type {AmFunctionNotationModel} from "./public-am-function-notation-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<AmFunctionNotationModel>();
const fill="amInputSubstitution",table="amFunctionTable",shift="amArgumentShift",solve="amPreimageScan",compare="amNotationCompare";
const start=(...v:number[])=>[...v,0];
const rows="For inputs −2, −1, 0, 1, 2 in that order, f gives 1, 2, −2, 1, 0 and g gives 0, −2, 2, −1, 1. ";

section("Put the whole input in brackets",undefined,10,[1,2,4,6],
  "The notation ~f:x\\mapsto x^2+3~ gives a rule. The expression ~f(a)~ means its value when x is replaced by a. Substitute into every position, keeping brackets round the input. Check the domain before calculating.",
  ["A negative argument","For ~f(x)=2x^2+x~, evaluate ~f(-3)~. Replace both occurrences of x to get ~2(-3)^2+(-3)~. Squaring gives 9, so the output is ~18-3=15~."]);
ask("Two appearances of x","The rule is ~f:x\\mapsto x^2-3x+2~. Find ~f(-2)~.",fill,start(0,-2),12,
  "Put −2 in brackets in both positions.","The substitution gives ~(-2)^2-3(-2)+2~.",
  "The square is 4 and the middle term is 6. The output is ~4+6+2=12~.");
ask("An odd power","For ~f(x)=2x^3-x~, find ~f(-2)~.",fill,start(1,-2),-14,
  "A negative input stays negative when cubed.","The expression becomes ~2(-2)^3-(-2)~.",
  "We get ~2(-8)+2=-14~.");
ask("Read the bars last","If ~f(x)=|2x+1|~, calculate ~f(-3)~.",fill,start(2,-3),5,
  "Evaluate the expression between the bars first.","The inside becomes ~2(-3)+1=-5~.",
  "Taking its absolute value gives 5.");
ask("An exact fraction","For ~f(x)=\\frac{x+2}{x-1}~, evaluate ~f(-1)~ exactly.",fill,start(3,-1),"-1/2",
  "Use the same input above and below the fraction bar.","The numerator is ~-1+2=1~. The denominator is ~-1-1=-2~.",
  "The quotient is ~1/(-2)=-1/2~.");
ask("A missing value","For ~f(x)=\\frac{x+2}{x-1}~, which listed input gives no value?",fill,start(3,1),"1",
  "A fraction can equal zero, but its denominator cannot be zero.","The denominator vanishes when ~x-1=0~, giving ~x=1~.",
  "At −2 the numerator vanishes instead, so that input gives zero and is allowed.",["−2","−1","0","1"]);
ask("Check a root input","If ~f(x)=\\sqrt{x+3}~, choose every listed argument that has a real image.",fill,start(4,-3),"−3|−1|1",
  "Require the quantity under the root to be non-negative.","The condition ~x+3\\ge0~ means ~x\\ge-3~.",
  "The inputs −3, −1 and 1 work. The input −4 would require a real square root of −1.",["−4","−3","−1","1"]);

section("Read function notation in a table",undefined,9,[7,9,10],
  "A function can be specified by a table. Find the input column, then read the named row. In ~fg(x)=f(g(x))~, use the first output as the new input. Do not multiply the two entries.",
  ["Change columns","Suppose ~g(4)=-2~ and ~f(-2)=7~. For ~fg(4)~ start with g in column 4. Its output −2 sends you to column −2 in the f row. Thus ~fg(4)=7~."]);
ask("Same column, different rows",rows+"Give ~f(0)~ and then ~g(0)~.",table,start(0,0),[-2,2],
  "The input zero is in the third column.","The third entry in the f row is −2. The same column in the g row contains 2.",
  "The ordered pair of readings is −2, then 2.","ordered");
ask("All columns that work",rows+"Find every input t with ~f(t)=1~.",table,start(-2,0),[-2,1],
  "Search the entire output row for 1.","The first and fourth entries of the f row are both 1.",
  "Their input labels are −2 and 1.");
ask("Follow the inner letter",rows+"Find ~fg(-1)~.",table,start(-1,2),1,
  "The g row is used first.","Read ~g(-1)=-2~. The next input is −2.",
  "Now use ~f(-2)=1~, giving ~fg(-1)=1~.");
ask("Read both orders",rows+"Calculate ~fg(2)~ and then ~gf(2)~.",table,start(2,2),[1,2],
  "Write both expressions with inner brackets.","We have ~g(2)=1~, so ~fg(2)=f(1)=1~.",
  "In reverse, ~f(2)=0~ and ~gf(2)=g(0)=2~.","ordered");
ask("Return to the same row",rows+"Calculate ~f(f(1))~.",table,start(1,4),1,
  "Use the f row a second time.","The value ~f(1)=1~ returns you to the same column.",
  "Applying f again gives 1. The value 1 is a fixed point of f.");

section("Use an expression as the input",undefined,11,[12,13,15,16],
  "Replace each x by the complete expression inside the brackets. Expand a square before collecting terms. In particular ~f(x+h)~ changes the input, whereas ~f(x)+h~ changes the output.",
  ["Include the cross term","For ~f(x)=x^2+x-1~, find ~f(x+3)~. Substitute to obtain ~(x+3)^2+(x+3)-1~. Expand and collect to get ~x^2+7x+11~."]);
ask("Shift both occurrences","Let ~f(x)=x^2-2x+3~. Write ~f(x+2)=x^2+px+q~. Enter p and q.",shift,start(-2,3,2,0),[2,3],
  "Replace x in the square and in the linear term.","Expand ~(x+2)^2-2(x+2)+3~ as ~x^2+4x+4-2x-4+3~.",
  "Collect to get ~x^2+2x+3~, giving ~p=2~ and ~q=3~.","ordered");
ask("A negative shift","For ~f(x)=x^2+x-2~, expand ~f(x-3)~ in the form ~x^2+px+q~. Enter p and q.",shift,start(1,-2,-3,0),[-5,4],
  "The square contributes a negative cross term.","The expression becomes ~(x-3)^2+x-3-2=x^2-6x+9+x-5~.",
  "Collecting gives ~x^2-5x+4~. Thus ~p=-5~ and ~q=4~.","ordered");
ask("Negate the input","If ~f(x)=x^2+2x-3~, which expression is ~f(-x)~?",shift,start(2,-3,0,1),"~x^2-2x-3~",
  "Apply the minus sign to x before the rule acts.","Replace each x to obtain ~(-x)^2+2(-x)-3~.",
  "The square stays positive and the linear term changes sign. The constant stays −3.",
  ["~-x^2-2x+3~","~x^2-2x-3~","~x^2-2x+3~"]);
ask("A reversed bracket","Let ~f(x)=x^2-x+1~. Find p and q if ~f(2-x)=x^2+px+q~.",shift,start(-1,1,2,1),[-3,3],
  "The linear term is now the negative of the entire argument.","Expand ~(2-x)^2-(2-x)+1~ to obtain ~4-4x+x^2-2+x+1~.",
  "The result is ~x^2-3x+3~, so the coefficients are −3 and 3.","ordered");
ask("A difference of values","Let ~f(x)=x^2-2x+1~. Write ~f(x+3)-f(x)=ax+b~. Enter a and b.",shift,start(-2,1,3,0),[6,3],
  "Expand the shifted rule first. Subtract the original rule in brackets.","We have ~f(x+3)=(x+3)^2-2(x+3)+1=x^2+4x+4~.",
  "Subtracting ~x^2-2x+1~ leaves ~6x+3~, so ~a=6~ and ~b=3~.","ordered");

section("Read an equation as a search",undefined,10,[17,19,21],
  "The instruction to find ~f(3)~ supplies an input. The equation ~f(x)=3~ supplies an output and asks for every legal input. Scan the graph horizontally, then solve exactly.",
  ["One rule, two questions","For ~f(x)=(x+2)^2~, the value ~f(2)~ is 16. Solving ~f(x)=2~ gives ~x+2=\\pm\\sqrt2~, hence ~x=-2\\pm\\sqrt2~."]);
ask("Supply the inputs","For ~f(x)=(x-1)^2+1~, solve ~f(x)=5~.",solve,start(1,1,0,5),[-1,3],
  "Subtract the outside constant before taking square roots.","The equation becomes ~(x-1)^2=4~, so ~x-1=2~ or ~x-1=-2~.",
  "The two inputs are 3 and −1. Each is two units from 1.");
ask("A single touch","For ~f(x)=(x+2)^2-1~, solve ~f(x)=-1~.",solve,start(-2,-1,0,-1),-2,
  "The required output equals the turning height.","We obtain ~(x+2)^2=0~.",
  "Only ~x=-2~ works. The horizontal line touches the graph at one input.");
ask("An unreachable output","For ~f(x)=|x-1|+2~, how many real inputs satisfy ~f(x)=1~?",solve,start(1,2,1,1),0,
  "What is the least value of an absolute value?","The equation would require ~|x-1|=-1~.",
  "An absolute value cannot be negative. There are zero real inputs.");
ask("Distance from the centre","For ~f(t)=|t+1|-2~, solve ~f(t)=2~.",solve,start(-1,-2,1,2),[-5,3],
  "The input letter can change while the rule stays the same.","We require ~|t+1|=4~, giving ~t+1=4~ or ~t+1=-4~.",
  "The possible inputs are 3 and −5.");
ask("Exact answers from a graph","For ~f(x)=(x-2)^2+1~, which pair solves ~f(x)=4~?",solve,start(2,1,0,4),"~2-\\sqrt3,\\ 2+\\sqrt3~",
  "Use the graph to count the points and use algebra for their exact positions.","The equation is ~(x-2)^2=3~, so ~x-2=\\pm\\sqrt3~.",
  "Add 2 to both choices. The two exact inputs are ~2-\\sqrt3~ and ~2+\\sqrt3~.",
  ["~-2-\\sqrt3,\\ -2+\\sqrt3~","~2-\\sqrt3,\\ 2+\\sqrt3~","~1,\\ 3~"]);

section("Distinguish four instructions",undefined,13,[22,23,25,27],
  "Here ~f^2(x)~ means ~f(f(x))~, applying f twice. Write ~[f(x)]^2~ to square the output. The inverse ~f^{-1}(x)~ asks for the original input. The reciprocal ~1/f(x)~ divides 1 by the output.",
  ["Keep the brackets visible","Let ~f(x)=x+3~. Then ~f^2(2)=f(5)=8~ and ~[f(2)]^2=25~. To find ~f^{-1}(2)~, solve ~t+3=2~, so the answer is −1. The reciprocal ~1/f(2)~ is ~1/5~."]);
ask("Apply or square?","Let ~f(x)=2x+1~. Give ~f^2(3)~ and then ~[f(3)]^2~, using ~f^2(x)=f(f(x))~.",compare,start(0,3,0),[15,49],
  "Both calculations begin with the same value.","First ~f(3)=7~. Apply f again to obtain ~f(7)=15~.",
  "Squaring the first output gives ~7^2=49~. The answers are 15 and 49.","ordered");
ask("Inverse or reciprocal?","For ~f(x)=3x-1~, give ~f^{-1}(2)~ and then ~1/f(2)~.",compare,start(1,2,2),[1,"1/5"],
  "For the inverse, ask which input gives 2.","Solve ~3t-1=2~ to get ~t=1~. Hence ~f^{-1}(2)=1~.",
  "For the reciprocal, first calculate ~f(2)=5~. The second answer is ~1/5~.","ordered");
ask("A fractional inverse reading","If ~f(x)=2x+1~, find ~f^{-1}(-2)~.",compare,start(0,-2,2),"-3/2",
  "Set the output equal to −2.","Solve ~2t+1=-2~ to obtain ~2t=-3~.",
  "The input is ~-3/2~. Substituting gives ~2(-3/2)+1=-2~.");
ask("A zero output","For ~f(x)=2x-2~, which expression has no real value?",compare,start(3,1,3),"~1/f(1)~",
  "Check the denominator and the inverse separately.","The output ~f(1)=0~ makes ~1/f(1)~ a division by zero.",
  "The inverse input for 1 is ~3/2~. Applying f again gives −2, and squaring the zero output gives 0. All three of those operations work.",
  ["~f^{-1}(1)~","~[f(1)]^2~","~1/f(1)~","~f(f(1))~"]);
ask("Undo by repeating","For ~f(x)=4-x~, find ~f(f(-3))~. Then give ~f^{-1}(-3)~.",compare,start(2,-3,0),[-3,7],
  "Trace the two outputs before solving the inverse equation.","First ~f(-3)=7~. Applying f again gives ~4-7=-3~.",
  "For the inverse solve ~4-t=-3~. This gives ~t=7~.","ordered");
ask("Select the equivalent forms","For ~f(x)=3x-1~, select every expression equal to ~f(f(x))~ for every real x. Use ~f^2(x)=f(f(x))~.",compare,start(1,2,0),"~9x-4~|~3f(x)-1~|~f^2(x)~",
  "Write the outer rule with its complete input.","Replacing the input of the outer rule gives ~3f(x)-1=3(3x-1)-1=9x-4~.",
  "This is ~f^2(x)~ under the stated convention. The squared value ~[f(x)]^2~ is quadratic, so it is different.",
  ["~9x-4~","~[f(x)]^2~","~3f(x)-1~","~f^2(x)~"]);

section("Exit check",undefined,7,[28,29,30],
  "Identify whether you have an input, a target value, an expression to substitute or a sequence of operations. Give exact answers.",
  ["Read before calculating","For ~p(x)=5x-2~, the statement ~p(a)=8~ asks for an input. Solve ~5a-2=8~ to obtain ~a=2~. The value ~p(8)=38~ answers a different question."]);
ask("Exit · a bracket with a minus","Let ~f(x)=x^2+2x+1~. Write ~f(1-x)=x^2+ax+b~. Give a and b.",shift,start(2,1,1,1),[-4,4],
  "Replace every x by the expression in brackets.","We have ~(1-x)^2+2(1-x)+1=1-2x+x^2+2-2x+1~.",
  "The simplified result is ~x^2-4x+4~. The coefficients are −4 and 4.","ordered");
ask("Exit · all inputs","For ~f(u)=|u-2|-1~, solve ~f(u)=2~.",solve,start(2,-1,1,2),[-1,5],
  "Isolate the absolute value.","The equation becomes ~|u-2|=3~. This gives ~u-2=3~ or ~u-2=-3~.",
  "Both 5 and −1 work in the original rule.");
ask("Exit · two different operations","For ~f(x)=3x-1~, find ~f(f(-1))~ and then ~f^{-1}(-1)~.",compare,start(1,-1,0),[-13,0],
  "For the second answer find the input whose image is −1.","First ~f(-1)=-4~. Applying the rule again gives ~f(-4)=-13~.",
  "For the inverse solve ~3t-1=-1~. Hence ~t=0~.","ordered");

export const amFunctionNotationDeck=assemble(additionalLessons[72],groups,cards,{model:fill,seed:start(0,-2)},{
  hook:"If the number 3 appears inside brackets, you have an input. If it appears after an equals sign, you may have an output. What changes in your calculation?",
  objective:"Interpret and use function notation with numbers, tables and algebraic inputs, including repeated and inverse operations.",
  success:"I can replace every input, find all inputs for an output and distinguish composition, squaring, inverse and reciprocal.",
  codes:"0606 · 1.3 · Function notation",
  homework:"For ~f(x)=x^2-3x+2~, find ~f(-4)~ and simplify ~f(x+1)~. For ~g(t)=|t+2|~, solve ~g(t)=3~. For ~h(x)=2x-2~, compare ~h(h(3))~, ~[h(3)]^2~, ~h^{-1}(3)~ and ~1/h(3)~.",
  examples,notes:[
    ["Argument","The expression in the brackets replaces every occurrence of the input variable."],
    ["Output given","To solve ~f(x)=k~, find all legal inputs with image k."],
    ["Order","In ~fg(x)=f(g(x))~ read the inner rule first."],
    ["Iteration","Here ~f^2(x)=f(f(x))~. Use ~[f(x)]^2~ to square the output."],
    ["Undo","The inverse reverses the rule. A reciprocal divides 1 by a non-zero output."]
  ]
});
