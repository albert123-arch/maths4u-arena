import {additionalLessons} from "./public-additional-lessons";
import type {AmCompositeFunctionsModel} from "./public-am-composite-functions-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<AmCompositeFunctionsModel>();
const chain="amOrderChain",expand="amExpandChain",gate="amRootDomain",hole="amChainHole",both="amCommuting";
const start=(...v:number[])=>[...v,0];

section("Read the order from the input",undefined,9,[1,3,5],
  "In ~gf(x)=g(f(x))~, the first calculation is f. Its entire output becomes the input to g. Keep the intermediate value visible. In ~fg(x)~ you begin with g instead.",
  ["Two different totals","A workshop doubles a length using ~f(x)=2x~ and trims 3 units using ~g(x)=x-3~. Starting at 8, doubling first gives ~gf(8)=16-3=13~. Trimming first gives ~fg(8)=2(8-3)=10~."]);
ask("Keep the middle value","Let ~f(x)=2x-1~ and ~g(x)=x^2+3~. For ~gf(2)~, enter the intermediate value and then the final answer.",chain,start(0,2,0),[3,12],
  "Read from the number inside the brackets.","Apply f first to get ~f(2)=3~.",
  "Put the whole result into g. Then ~g(3)=9+3=12~.","ordered");
ask("Use the opposite order","For ~f(x)=2x-1~ and ~g(x)=x^2+3~, find ~fg(2)~.",chain,start(0,2,1),13,
  "The inner function is now g.","First ~g(2)=4+3=7~.",
  "Next ~f(7)=14-1=13~. Swapping the order changes the result.");
ask("A negative starting number","For ~f(x)=x+2~ and ~g(x)=x^2-1~, give ~gf(-3)~ and ~fg(-3)~ in order.",chain,start(2,-3,0),[0,10],
  "Use brackets around each negative input to a square.","For gf use ~f(-3)=-1~, then ~g(-1)=1-1=0~.",
  "For fg use ~g(-3)=9-1=8~, then ~f(8)=10~.","ordered");
ask("Choose the process","A machine first replaces x by ~4-x~ and then doubles the result and adds 1. Given ~f(x)=2x+1~ and ~g(x)=4-x~, which rule represents it?",chain,start(3,1,1),"~fg(x)=9-2x~",
  "The first calculation goes inside the other rule.","The first result is ~g(x)=4-x~. Insert this into f.",
  "The outcome is ~f(g(x))=2(4-x)+1=9-2x~.",
  ["~gf(x)=3-2x~","~fg(x)=9-2x~","~fg(x)=8-x~"]);
ask("One agreeing value","For ~f(x)=1-2x~ and ~g(x)=x^2~, the two orders agree at 0. Calculate ~gf(1)~ and ~fg(1)~ in order.",chain,start(4,1,0),[1,-1],
  "Test the two rules with a fresh starting value.","First ~gf(1)=(-1)^2=1~.",
  "In the other order ~fg(1)=1-2(1)=-1~. Agreement at zero did not prove that the functions agree everywhere.","ordered");

section("Substitute a complete expression",undefined,12,[6,7,9,11],
  "Write the outer rule with an empty pair of brackets. Fill the brackets with the inner expression. Expand only after every occurrence of the input has been replaced. Compare the resulting rules.",
  ["Square the full bracket","For ~f(x)=3x-2~ and ~g(x)=x^2+1~, obtain ~gf(x)=(3x-2)^2+1=9x^2-12x+5~. In reverse, ~fg(x)=3(x^2+1)-2=3x^2+1~."]);
ask("Read three coefficients","For ~f(x)=2x+1~ and ~g(x)=x^2-3~, write ~gf(x)=ax^2+bx+c~. Give a, b and c.",expand,start(3,1,-3,1,0),[4,4,-2],
  "Include the product of the two terms twice.","Substitute to get ~(2x+1)^2-3~. Expand to ~4x^2+4x+1-3~.",
  "The collected coefficients are 4, 4 and −2.","ordered");
ask("Which terms are multiplied?","For ~f(x)=2x+1~ and ~g(x)=x^2-3~, choose ~fg(x)~.",expand,start(3,1,-3,2,1),"~2x^2-5~",
  "Apply the multiplier of f to both terms of g.","The substitution gives ~2(x^2-3)+1~.",
  "Collecting constants gives ~2x^2-5~.",
  ["~4x^2+4x-2~","~2x^2-2~","~2x^2-5~"]);
ask("A decreasing inner line","For ~f(x)=3-x~ and ~g(x)=x^2+2~, find the coefficient of x in ~gf(x)~.",expand,start(1,3,2,1,0),-6,
  "Track the sign of the product term.","We obtain ~(3-x)^2+2=9-6x+x^2+2~.",
  "The term in x is ~-6x~, so the coefficient is −6.");
ask("Undo the last stage twice","For ~f(x)=x-2~ and ~g(x)=x^2+1~, solve ~gf(x)=5~.",expand,start(2,-2,1,0,0),[0,4],
  "Isolate the square before taking roots.","The equation is ~(x-2)^2+1=5~, so ~x-2=\\pm2~.",
  "The inputs are 0 and 4. Both give the required output.");
ask("Recover the outer constant","Let ~f(x)=2x-1~ and ~g(x)=x^2+k~. If ~gf(2)=7~, find k.",expand,start(3,-1,0,2,0),-2,
  "The input to g is not 2.","First ~f(2)=3~. Therefore ~g(3)=9+k=7~.",
  "Subtract 9 from both sides to give ~k=-2~.");
ask("Solve for agreement","Let ~f(x)=x+1~ and ~g(x)=x^2~. Find the input at which ~gf(x)=fg(x)~.",expand,start(2,1,0,0,0),0,
  "Expand both sides and cancel the common square.","The equation is ~(x+1)^2=x^2+1~, giving ~x^2+2x+1=x^2+1~.",
  "Only ~2x=0~ remains, so the curves meet at input zero.");

section("Fit the output to the next domain",undefined,11,[12,13,15,16],
  "For gf, start with a legal input of f and require ~f(x)~ to belong to the domain of g. If the second rule contains a real square root, the whole radicand must be non-negative. Give the largest possible real domain unless a smaller one is stated.",
  ["A falling line enters a root","With ~f(x)=7-2x~ and ~g(x)=\\sqrt{x-1}~, the composite is ~gf(x)=\\sqrt{6-2x}~. Solve ~6-2x\\geq0~ to obtain ~x\\leq3~. The other order, ~7-2\\sqrt{x-1}~, requires ~x\\geq1~."]);
ask("Start at the boundary","For ~f(x)=2x-3~ and ~g(x)=\\sqrt{x-1}~, find the smallest allowed input of ~gf~.",gate,start(3,-3,1,2,0),2,
  "The first function must produce at least 1.","We need ~2x-3\\geq1~, so ~2x\\geq4~.",
  "The boundary is 2. It is included because the root of zero exists.");
ask("An inequality changes direction","For ~f(x)=1-2x~ and ~g(x)=\\sqrt{x+2}~, choose the domain of ~gf~.",gate,start(0,1,-2,2,0),"~x\\leq3/2~",
  "Check which side gives a non-negative radicand.","The composite is ~\\sqrt{3-2x}~. We need ~3-2x\\geq0~.",
  "Dividing by −2 reverses the inequality. Hence ~x\\leq3/2~.",
  ["~x\\geq3/2~","~x\\leq3/2~","~x\\leq-2~"]);
ask("Swap before restricting","For ~f(x)=1-2x~ and ~g(x)=\\sqrt{x+2}~, give the smallest input of ~fg~ and its output there.",gate,start(0,1,-2,-2,1),[-2,1],
  "Here the square root is evaluated first.","The inner rule permits ~x\\geq-2~. The outer line accepts every real input.",
  "At −2 the inner value is zero, so the final result is ~f(0)=1~.","ordered");
ask("Select every input that passes","Let ~f(x)=3-x~ and ~g(x)=\\sqrt{x-2}~. Select every listed x for which ~gf(x)~ is real.",gate,start(1,3,2,1,0),"−2|0|1",
  "Require the output of f to be at least 2.","Solve ~3-x\\geq2~ to obtain ~x\\leq1~.",
  "The inputs −2, 0 and 1 work. Both 2 and 3 make the radicand negative.",["−2","0","1","2","3"]);
ask("Solve and check the boundary","For ~f(x)=2x-1~ and ~g(x)=\\sqrt{x+1}~, solve ~gf(x)=2~.",gate,start(3,-1,-1,2,0),2,
  "Simplify the complete radicand.","The equation becomes ~\\sqrt{2x}=2~ with ~x\\geq0~.",
  "Squaring gives ~2x=4~. Input 2 is allowed and returns 2.");

section("Protect both denominators",undefined,11,[17,18,20,22],
  "Write down exclusions before simplifying. A starting input can fail the first rule, or its image can make the next denominator zero. Keep both checks even if a factor cancels from the final expression.",
  ["A missing point survives","Let ~f(x)=1/(x-3)~ and ~g(x)=1/(x-2)~. In gf the first rule forbids 3. The second forbids ~1/(x-3)=2~, so also exclude ~7/2~. The simplified rule is ~(x-3)/(7-2x)~ with both exclusions."]);
ask("Two places to stop","Let ~f(x)=g(x)=1/(x-1)~. Find all real inputs excluded from ~gf~.",hole,start(1,1,2,0),[1,2],
  "Check both stages, even though the rules coincide.","First exclude 1. The next step also fails when ~1/(x-1)=1~.",
  "That equation gives ~x=2~. Exclude both 1 and 2.");
ask("Identify the blocked step","Let ~f(x)=1/(x+1)~ and ~g(x)=1/(x-1)~. Why is ~gf(0)~ undefined?",hole,start(-1,1,0,0),"The first output is 1, which g cannot accept.",
  "Compute the inner value before looking at the second denominator.","The first rule gives ~f(0)=1~. Its own denominator is non-zero.",
  "The second rule now requires ~g(1)=1/0~, which is undefined.",
  ["The original input is zero.","The first output is 1, which g cannot accept.","The first rule is undefined at 0."]);
ask("Simplify without filling a gap","For ~f(x)=1/(x-1)~ and ~g(x)=1/x~, choose the complete description of ~gf(x)~.",hole,start(1,0,1,0),"~x-1,\\ x\\ne1~",
  "Keep the first restriction when the two reciprocals cancel.","First require ~x\\ne1~. Every valid output of f is non-zero, so g is then defined.",
  "Taking the reciprocal gives ~x-1~. The original input 1 is still excluded.",
  ["~x-1~ for all real x","~x-1,\\ x\\ne0~","~x-1,\\ x\\ne1~"]);
ask("Does double reversal restore zero?","Let ~f(x)=1/x~. Which statement about ~f(f(x))~ is correct?",hole,start(0,0,0,0),"It equals x for every non-zero input.",
  "Try to complete the first calculation at zero.","At zero the first reciprocal fails. For any other input the first output is also non-zero.",
  "Thus ~1/(1/x)=x~ exactly on the domain ~x\\ne0~.",
  ["It equals x for all real inputs.","It equals x for every non-zero input.","It is undefined for every negative input."]);
ask("Both orders must exist","For ~f(x)=1/(x-1)~ and ~g(x)=1/(x+1)~, list all inputs excluded from at least one of ~gf~ and ~fg~.",hole,start(1,-1,0,1),[-1,0,1],
  "Make two exclusion lists and combine them.","For gf exclude 1 and solve ~1/(x-1)=-1~, giving 0.",
  "For fg exclude −1 and solve ~1/(x+1)=1~, also giving 0. The combined list is −1, 0 and 1.");
ask("A cancelled equation","For ~f(x)=1/(x+1)~ and ~g(x)=1/x~, how many solutions does ~gf(x)=0~ have?",hole,start(-1,0,-1,0),0,
  "Check any solution of the simplified rule against both steps.","The composite simplifies to ~x+1~ where ~x\\ne-1~.",
  "The only candidate for output zero is −1. The first denominator vanishes there, so no solution remains.");

section("When do both orders agree?",undefined,10,[23,24,26],
  "For two linear rules, compare the coefficients and constants after composing in both orders. Equal gradients and different intercepts mean no intersections. Equal gradients and equal intercepts give identical rules on the same domain.",
  ["Two translations","With ~f(x)=x+5~ and ~g(x)=x-2~, both orders give ~x+3~. This is an identity on all real numbers because the order of adding the two constants makes no difference."]);
ask("Compare the intercepts","Let ~f(x)=2x+1~ and ~g(x)=2-x~. Enter ~gf(0)~ and ~fg(0)~ in order.",both,start(3,1,1,2,0,0),[1,5],
  "Use the constant term of each rule first.","We have ~f(0)=1~ and then ~g(1)=1~.",
  "Also ~g(0)=2~ and then ~f(2)=5~. The two rules have different intercepts.","ordered");
ask("Choose a constant to make the rules agree","Let ~f(x)=2x+1~ and ~g(x)=d-x~. Find d so that ~gf(x)=fg(x)~ for every x.",both,start(3,1,1,0,1,0),-2,
  "Set the two constant terms equal.","We have ~gf(x)=-2x+d-1~ and ~fg(x)=-2x+2d+1~.",
  "Solve ~d-1=2d+1~ to obtain ~d=-2~. Both rules then give ~-2x-3~.");
ask("Identify the common rule","For ~f(x)=2-x~ and ~g(x)=2x-1~, the two compositions are identical. Give their gradient and then their intercept.",both,start(1,2,3,-1,-1,1),[-2,3],
  "Substitute into both expressions.","The first order gives ~2(2-x)-1=-2x+3~.",
  "The other gives ~2-(2x-1)=-2x+3~. The gradient is −2 and the intercept is 3.","ordered");
ask("What must be equal?","For ~f(x)=ax+b~ and ~g(x)=cx+d~, which condition is necessary and sufficient for ~gf=fg~ on all real inputs?",both,start(0,1,3,-1,0,0),"~cb+d=ad+b~",
  "The coefficient of x is the product of the two gradients in either order.","Expand to get ~gf(x)=cax+cb+d~ and ~fg(x)=acx+ad+b~.",
  "The variable terms agree automatically. The constants must satisfy ~cb+d=ad+b~.",
  ["~a=c~","~cb+d=ad+b~","~b=d~"]);
ask("Decide how many meetings","For ~f(x)=x+3~ and ~g(x)=2x-1~, how many inputs give equal results in both orders?",both,start(2,3,3,-1,1,0),0,
  "Check whether the two lines are distinct and parallel.","Here ~gf(x)=2x+5~ and ~fg(x)=2x+2~.",
  "The difference is always 3. No input makes it zero.");

section("Exit check",undefined,7,[28,29,30],
  "Read from the inside, keep the full bracket and test each intermediate value against the next domain.",
  ["One order only","For ~f(x)=x-6~ and ~g(x)=\\sqrt x~, input 4 fails gf because ~f(4)=-2~. In the other order ~fg(4)=f(2)=-4~. A negative final result is permitted here."]);
ask("Exit · square a binomial","For ~f(x)=1-2x~ and ~g(x)=x^2+2~, give the coefficients of ~x^2~, x and the constant in ~gf(x)~.",expand,start(0,1,2,1,0),[4,-4,3],
  "Write the entire inner line inside the square.","We obtain ~(1-2x)^2+2=1-4x+4x^2+2~.",
  "In descending powers the coefficients are 4, −4 and 3.","ordered");
ask("Exit · compare domains","Let ~f(x)=2x+1~ and ~g(x)=\\sqrt{x-2}~. Enter the least allowed input of ~gf~ and then the least allowed input of ~fg~.",gate,start(3,1,2,1,0),["1/2",2],
  "Decide where the root is applied in each order.","For gf the condition is ~2x+1\\geq2~, giving ~x\\geq1/2~.",
  "For fg the condition is ~x\\geq2~. Both boundaries are included.","ordered");
ask("Exit · retain two exclusions","Let ~f(x)=1/(x+1)~ and ~g(x)=1/(x-1)~. List all inputs excluded from ~gf~.",hole,start(-1,1,-1,0),[-1,0],
  "One value fails first. Another produces the forbidden intermediate value 1.","The first denominator excludes −1. The second requires ~1/(x+1)\\ne1~.",
  "Solving the equality gives 0. Exclude −1 and 0.");

export const amCompositeFunctionsDeck=assemble(additionalLessons[78],groups,cards,{model:chain,seed:start(0,2,0)},{
  hook:"If changing the order of two steps gives the same result for one input, will it work for every input? Can swapping the order make a legal calculation impossible?",
  objective:"Form and use composite functions, determine their domains and investigate agreement between the two orders.",
  success:"I can substitute a complete expression, check both stages and distinguish equality at a point from equality of functions.",
  codes:"0606 · 1.7 · Composite functions and their domains",
  homework:"For ~f(x)=3x-1~ and ~g(x)=x^2+2~, expand both orders. Give both composite domains for ~p(x)=5-2x~ and ~q(x)=\\sqrt{x-3}~. Find k so that ~r(x)=2x+k~ and ~s(x)=3x-4~ give the same rule in both orders.",
  examples,notes:[
    ["Order","In gf, apply f first and then g."],
    ["Substitution","Use brackets around the complete inner rule."],
    ["Domain","Keep inputs accepted by f whose images are accepted by g."],
    ["Cancellation","Record both exclusions before simplifying."],
    ["Agreement","Equal values at one input need not imply equal functions."]
  ]
});
