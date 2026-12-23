import {assemble,course,type Model} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<Model>();
const model="equations-model",rules="equations-formulae",roots="equations-advanced-formulae",
  maps="functions-notation",composite="functions-composition",range="functions-domain-range",
  inverse="functions-inverse-linear",branch="functions-inverse-restrictions",
  quadratics="equations-quadratic",bounds="inequalities-solving-linear";

section("Summary · identify the unknown",model,5,[1,3],"Distinguish a sum from a product before selecting an equation. Use a second measurement as a check.",
  ["One rectangle","Sides w and ~w+5~ give perimeter ~4w+10~ and area ~w(w+5)~. If the perimeter is 34, the width is 6 and the area is 66."]);
ask("Two measurements of a sign","A rectangular sign has perimeter 58 cm. Its longer side exceeds its shorter side by 5 cm. Find the width in cm then the area in cm². For Extended, verify the positive root using the area equation.",
  "eqSides",[9,5,0],[12,204],"Find half the perimeter before using the difference.",
  "The adjacent sides add to 29, so ~2w+5=29~ and ~w=12~. The area is ~12(17)=204~ cm².",
  "Extended check. The equation ~w(w+5)=204~ becomes ~(w-12)(w+17)=0~. Only 12 is positive.","ordered");
ask("An order slip","A box of 6 pens and a $4 folder cost $17.50. Find the cost of a pen in dollars.",
  "lnMachine",[12,8,35,0],2.25,"Double the amounts to remove the decimal from the bill.",
  "From ~6p+4=17.50~ obtain ~12p+8=35~.","Solve ~12p=27~ to get $2.25 per pen.");
ask("A gate in a fence","A 3 m gate replaces part of a fence around a rectangular plot. Its length is twice its width. If 69 m of fence is used, find the width then the length in metres.",
  "eqSides",[9,9,0],[12,24],"Include the gate in the boundary length.",
  "The whole boundary is 72 m, so ~2(w+2w)=72~.","The width is 12 m and length 24 m. Check ~2(12+24)-3=69~.","ordered");

section("Summary · reverse the steps",rules,5,[4,5],"When a square root or square appears, isolate it before deciding which inverse operation to use.",
  ["Two routes","If ~y=3(x+4)~ then ~x=y/3-4~. If ~y=3x+4~ then ~x=(y-4)/3~. Test both outputs at 12."]);
ask("Choose the new subject","For ~t=8(n-3)~, enter an expression for n in terms of t.",
  "rrRule",[8,-3,16,1],"t/8+3","Divide by the outside factor.",
  "~n-3=t/8~.","Add 3 for ~n=t/8+3~.","expression");
ask("Extended · square a root","Given ~p=3\\sqrt{x}-5~, find x for ~p=16~.",
  "rrRoot",[3,-5,16,0],49,"Remove the constant and multiplier before squaring.",
  "The isolated root is ~(16+5)/3=7~.","Square 7 to obtain 49. The original reading is ~3(7)-5=16~.");
ask("Extended · collect one letter","If ~ax+8=5x+29~, find x when ~a=8~. Then give the a-value that makes the equation impossible.",
  "ufTerms",[8,8,5,29,0],[7,5],"Factor out x after collecting.",
  "~(a-5)x=21~ gives ~x=7~ when a is 8.","With ~a=5~ the equation reads ~0=21~, so no x works.","ordered");

section("Summary · arrows",maps,4,[7,11],"Read the argument carefully. An inverse recovers an input. A composite takes the first image into another rule.",
  ["Inside first","If ~p(x)=5-x~ and ~q(x)=2x~, then ~qp(1)=2(5-1)=8~ but ~pq(1)=5-2=3~."]);
ask("Signed input pair","For ~f(x)=2(x-1)^2-3~, find ~f(-2)~ then ~f(2)~.",
  "fnMap",[2,-1,-3,1,-2,1],[15,-1],"Compute the inside bracket before squaring.",
  "At −2 the bracket is −3, giving ~2(9)-3=15~.","At 2 the bracket is 1, giving ~2-3=-1~.","ordered");
ask("Evaluate exactly","The mapping ~p:x\\mapsto 2x^3-1~ acts on ~-3/2~. Give its image as a fraction.",
  "fnMap",[2,0,-1,2,-3,2],"-31/4","Cube both numerator and denominator.",
  "~(-3/2)^3=-27/8~.","Multiply by 2 and subtract 1 to get ~-27/4-1=-31/4~.");
ask("The input for a given image","For ~q(x)=7-4x~, solve ~q(x)=-15~.",
  "rrRule",[-4,7,-15,0],5.5,"Subtract 7 from the required image.",
  "~-4x=-22~.","Divide by −4 to get ~x=5.5~.");
ask("Chain at zero","For ~p(x)=x+6~ and ~q(x)=3-x^2~, find ~qp(0)~.",
  "fnChain",[1,6,-1,3,1,0,0],-33,"Use the output of p as the input to q.",
  "~p(0)=6~.","Then ~q(6)=3-36=-33~.");
ask("Reverse the same chain","For ~p(x)=x+6~ and ~q(x)=3-x^2~, find ~pq(0)~.",
  "fnChain",[1,6,-1,3,1,0,1],9,"This time q acts first.",
  "~q(0)=3~.","Substitute into p to get ~p(3)=3+6=9~.");

section("Summary · check a rule",rules,4,[12,15],"Verify by returning to the original quantity. Check signs and units after rearrangement.",
  ["Weight on a scale","A 7 kg load and three identical objects weigh 31 kg. Solve ~7+3m=31~ to find 8 kg. Check by adding all four masses."]);
ask("Balance the prices","Three small flags and a $15 stand cost as much as seven identical small flags and a $3 holder. Find the price of one flag in dollars.",
  "lnBalance",[3,15,7,3,1,1],3,"Both expressions represent the same total.",
  "~3p+15=7p+3~ gives ~4p=12~.","The price is $3. Each purchase costs $24.");
ask("Reverse the average","The average of x and 17 is m. Enter the rule for x in terms of m.",
  "lnClear",[1,17,2,0,11,1,1],"2m-17","Recover the total first.",
  "Since ~2m=x+17~, subtract 17.","This gives ~x=2m-17~.","expression");
ask("Extended · positive parameter","Given ~Q=5r^2+8~ for ~r>0~, calculate r at ~Q=253~.",
  "rrSquare",[0,49,1],7,"Remove 8 and divide by 5 before taking the root.",
  "~r^2=245/5=49~.","The positive parameter is 7. The negative branch breaks the restriction.");
ask("An adjusted measurement","A device uses ~T=4(a-b)+9~. Calculate T when ~a=-2~ and ~b=-5~.",
  "rrRule",[4,9,21,0],21,"Keep the negative b inside brackets.",
  "~a-b=-2-(-5)=3~.","Then ~T=4(3)+9=21~.");

section("Summary · reverse a mapping",inverse,5,[16,20],"Distinguish a function value from an inverse value. A point and its reflection exchange coordinates.",
  ["Swap the entries","The point (−3, 5) on a one-to-one map gives (5, −3) on its inverse. Neither sign changes."]);
ask("Endpoints and a turn","On ~-2\\le x\\le3~, let ~f(x)=(x+1)^2-2~. Give the least and greatest outputs in order.",
  "fnWindow",[-1,-2,-2,3],[-2,14],"Compare endpoints with the vertex.",
  "The vertex at −1 gives the least image, −2. At −2 the image is −1.","The other endpoint gives ~4^2-2=14~, the greatest image.","ordered");
ask("Swap inputs and outputs","Let ~g(x)=2x+5~. Give ~g(-4)~ then ~g^{-1}(-3)~.",
  "fnMirror",[2,5,-4,0,0,0],[-3,-4],"Exchange the coordinates after finding the image.",
  "~g(-4)=-8+5=-3~.","The inverse takes −3 back to −4.","ordered");
ask("A linear inverse","For ~k(x)=11-5x~, enter an expression for ~k^{-1}(x)~.",
  "rrRule",[-5,11,1,0],"(11-x)/5","Make the input the subject of y = 11 − 5x.",
  "~5x=11-y~ gives ~x=(11-y)/5~.","Rename the argument to get ~(11-x)/5~.","expression");
ask("Back through a square","For ~s(x)=x^2+8~ with ~x\\le0~, give ~s^{-1}(33)~.",
  "fnMirror",[1,8,-5,1,2,1],-5,"Keep the branch that returns a non-positive value.",
  "Solve ~x^2=25~.","Only −5 is permitted in the original domain.");
ask("Two rules in reverse","Let ~f(x)=x-3~ and ~g(x)=4x+2~. Find ~(gf)^{-1}(30)~.",
  "fnChain",[1,-3,4,2,0,10,0],10,"Undo g before f.",
  "Solve ~4t+2=30~, giving ~t=7~.","Now ~x-3=7~, so the input is 10.");

section("Exam-style · quantities",model,5,[21,22],"Build one equation from each story. Explain which solutions represent actual quantities.",
  ["Seats on two decks","There are 8 more seats upstairs than downstairs. With 52 in total, ~2x+8=52~ gives 22 downstairs and 30 upstairs."]);
ask("Two different ticket prices","A concert sells 26 tickets for $152. Tickets cost either $5 or $7. Give the number of $5 tickets followed by the number of $7 tickets.",
  "lnBalance",[2,0,0,22,10,1],[15,11],"Find the extra income above selling every ticket at $5.",
  "For x higher-price tickets, ~5(26-x)+7x=152~. This reduces to ~2x=22~.","There are 11 at $7 and 15 at $5. Check ~75+77=152~.","ordered");
ask("A shared delivery","A first order has four crates plus a $27 delivery fee. A second has seven crates plus a $6 fee. Their costs agree. Give the price per crate and each total in dollars.",
  "lnBalance",[4,27,7,6,3,1],[7,55],"Use the same variable for each identical crate.",
  "~4x+27=7x+6~ gives ~3x=21~.","Each crate costs $7. Both bills are $55.","ordered");
ask("Two pricing rules","A designer uses ~p=6n-5~. Find n for ~p=43~. Extended check. Another design costs ~q=n^2-21~. Find the positive n giving the same value of 43. Give the two n-values in order.",
  "rrRule",[6,-5,43,0],[8,8],"Reverse the linear rule first. For the other rule isolate the square.",
  "~n=(43+5)/6=8~.","For the other design ~n^2=64~. Only the positive 8 is required.","ordered");

section("Exam-style · two machines",composite,5,[24,26],"Use the output of the first operation as the argument of the second. To go backwards undo the operations in reverse order.",
  ["A composite expression","For ~f(x)=2x-1~ and ~g(x)=x+5~, ~fg(x)=2(x+5)-1=2x+9~."]);
const chain="Let ~u(x)=3x+4~ and ~v(x)=2-x~. ";
ask("First u, then v",chain+"Find ~vu(3)~.",
  "fnChain",[3,4,-1,2,0,3,0],-11,"Write u(3) before evaluating v.",
  "~u(3)=13~.","The result is ~v(13)=2-13=-11~.");
ask("First v, then u",chain+"Find ~uv(3)~.",
  "fnChain",[3,4,-1,2,0,3,1],1,"Find the image under v first.",
  "~v(3)=-1~.","Now ~u(-1)=-3+4=1~.");
ask("Compare coefficients",chain+"Write ~uv(x)=ax+b~. Give a then b.",
  "fnChain",[3,4,-1,2,0,2,1],[-3,10],"Expand 3 times the entire expression for v.",
  "~u(v(x))=3(2-x)+4~.","Collect terms to give ~-3x+10~.","ordered");
ask("Starting input",chain+"Find x when ~vu(x)=13~.",
  "fnChain",[3,4,-1,2,0,-5,0],-5,"Which input to v gives 13?",
  "We need ~u(x)=2-13=-11~.","Solving ~3x+4=-11~ gives −5.");

section("Exam-style · turning point",range,6,[28,30,32],"Link an equation to a horizontal level or a second graph. Test any restrictions on the roots.",
  ["Two equal images","For ~f(x)=(x-2)^2~, the values −1 and 5 are each 3 from 2, so both give 9."]);
const turn="Let ~q(x)=(x-2)^2-9~. ";
ask("Turn and read",turn+"Give the x-coordinate of the turning point and its image.",
  "eqCross",[-1,5,1,2,0],[2,-9],"The square is smallest at zero.",
  "The bracket is zero when ~x=2~.","Then ~q(2)=-9~. The turning point is (2, −9).","ordered");
ask("Intercepts of q",turn+"Find every real root of ~q(x)=0~.",
  "eqCross",[-1,5,1,1,0],[-1,5],"Set the square equal to 9.",
  "~x-2=3~ or ~x-2=-3~.","Add 2 to each possibility, obtaining 5 and −1.");
ask("A line meets q",turn+"Find both inputs where ~q(x)=x+1~.",
  "eqCross",[-1,6,1,2,0],[-1,6],"Expand q and collect the terms on one side.",
  "~x^2-4x-5=x+1~ gives ~x^2-5x-6=0~.","Factor as ~(x-6)(x+1)=0~. The inputs are −1 and 6.");
ask("Shift the input",turn+"Enter an expression for ~q(t+2)~.",
  "fnMap",[1,0,-9,1,5,1],"t^2-9","Substitute t + 2 for the variable before simplifying.",
  "~((t+2)-2)^2-9~ has bracket t.","The expression is ~t^2-9~.","expression");
ask("Restrict the shifted square",turn+"Choose the inverse rule on the branch ~x\\ge2~, with inverse domain ~x\\ge-9~.",
  "eqCross",[-1,5,1,6,0],"~2+\\sqrt{x+9}~","On this branch the bracket x − 2 is non-negative.",
  "From ~y+9=(x-2)^2~ get ~x-2=\\sqrt{y+9}~.","Restoring 2 and exchanging argument names gives ~2+\\sqrt{x+9}~.",
  ["~2-\\sqrt{x+9}~","~2+\\sqrt{x+9}~","~\\sqrt{x}+11~"]);

section("Exam-style · decide the domain",quadratics,5,[34,36,37],"Check that a denominator survives both operations. Distinguish an excluded input from a root.",
  ["A point missing from the graph","The expression ~1/(x-2)~ has no value at 2. A graph can approach this input without including it."]);
ask("A fraction as an argument","Use ~r(x)=9/(x+1)~ to calculate ~r(1/2)~.",
  "fnMap",[9,1,0,3,1,2],6,"Simplify the denominator first.",
  "~1/2+1=3/2~.","Then ~9\\div(3/2)=6~.");
ask("Blocked by a denominator","For ~f(x)=2x+6~ and ~g(x)=5/x~, which input must be excluded from ~gf~?",
  "fnChain",[2,6,5,0,3,-3,0],"−3","The inside image must be non-zero.",
  "The expression is ~5/(2x+6)~.","The denominator vanishes at −3.",["0","−3","3"]);
ask("Allowed image","Calculate ~gf(-2)~ for ~f(x)=2x+6~, ~g(x)=5/x~.",
  "fnChain",[2,6,5,0,3,-2,0],"5/2","Check the denominator before dividing.",
  "At −2 the first image is 2.","Then ~g(2)=5/2~.");
ask("Prescribed result","For ~f(x)=2x+6~, ~g(x)=5/x~, solve ~gf(x)=1/2~.",
  "fnChain",[2,6,5,0,3,2,0],2,"Find the denominator needed to give one half.",
  "~5/(2x+6)=1/2~ requires ~2x+6=10~.","Thus ~x=2~, which is permitted.");
ask("Integer partners","Two integers differ by 5. Their product is 126. Give all possible values of the smaller integer.",
  "eqCross",[-14,9,1,0,0],[-14,9],"Try signed pairs.",
  "~x(x+5)=126~ gives ~(x-9)(x+14)=0~.","The possible pairs are 9 and 14 or −14 and −9. Both satisfy the conditions.");

section("Timed · signs",roots,3,[38,39],"Test the original formula before accepting a result from squaring.",
  ["One false candidate","From ~\\sqrt{x}-4=-6~, the isolated root would be −2. Squaring produces 4, but ~\\sqrt{4}-4=-2~, so the equation has no solution."]);
ask("Isolate the radical","Make x the subject of ~y=2\\sqrt{x}+1~. Which option includes the correct restriction?",
  "rrRoot",[2,1,9,0],"~x=(y-1)^2/4,\\ y\\ge1~","The square root before squaring cannot be negative.",
  "~\\sqrt{x}=(y-1)/2~ needs ~y\\ge1~.","Squaring gives ~x=(y-1)^2/4~.",
  ["~x=(y-1)^2/4,\\ y\\ge1~","~x=(y-1)^2/2,\\ y\\ge1~","~x=(y-1)^2/4,\\ y\\le1~"]);
ask("Choose every root","A signed displacement s obeys ~s^2+7=43~. Which list gives every possible s?",
  "rrSquare",[7,43,0],"−6 and 6","Check both signs.",
  "Subtracting 7 gives ~s^2=36~.","Both −6 and 6 work because the displacement is signed.",["6 only","−6 and 6","−18 and 18"]);

section("Timed · two orders",composite,4,[43,44],"Track the order when moving between a function value and a quadratic equation.",
  ["From gf to an equation","If ~f(x)=x-1~ and ~g(x)=x^2~, the equation ~gf(x)=4~ means ~(x-1)^2=4~. Solve it to get −1 and 3."]);
const timed="Use ~f(x)=x+3~ and ~g(x)=x^2-1~. ";
ask("Time trial A",timed+"Calculate ~gf(-5)~.",
  "fnChain",[1,3,1,-1,1,-5,0],3,"Find f first.",
  "~f(-5)=-2~.","Now ~g(-2)=4-1=3~.");
ask("Time trial B",timed+"Calculate ~fg(-5)~.",
  "fnChain",[1,3,1,-1,1,-5,1],27,"Calculate the square before adding 3.",
  "~g(-5)=24~.","Then ~f(24)=27~.");
ask("Roots in the first order",timed+"Find all x satisfying ~gf(x)=15~.",
  "eqCross",[-7,1,1,-3,0],[-7,1],"Isolate the square of the inside function.",
  "~(x+3)^2=16~, hence ~x+3=\\pm4~.","Subtract 3 from each signed value. The solutions are −7 and 1.");
ask("Roots in the reverse order",timed+"Find all x satisfying ~fg(x)=18~.",
  "eqCross",[-4,4,1,1,0],[-4,4],"Simplify x² − 1 + 3 first.",
  "~x^2+2=18~ gives ~x^2=16~.","Both −4 and 4 work.");
ask("Find an inverse domain",timed+"Restrict g to ~x\\ge0~. What is the domain of its inverse?",
  "fnMirror",[1,-1,0,1,1,0],"~x\\ge-1~","Find the range of g on this branch.",
  "At 0 the image is −1 and thereafter it increases without bound.","The inverse accepts every value from −1 upwards.",["~x\\ge0~","~x\\ge-1~","~x\\le-1~"]);
ask("Undo the chain",timed+"Restrict g to non-negative inputs. Find the non-negative x with ~fg(x)=51~.",
  "fnChain",[1,3,1,-1,1,7,1],7,"Undo the addition of 3 before reversing the square.",
  "The required intermediate image is ~51-3=48~.","Now ~x^2=49~. The restriction gives 7.");

section("Timed · repeat a rule",branch,3,[47,49],"A repeated function uses the previous output as the next input. Check whether the first step preserves the domain.",
  ["Iteration","For ~p(x)=2x~, starting at 3 gives 6 then 12. Two applications give ~4x~, different from squaring the output."]);
ask("One application","For ~s(x)=x^2~ calculate ~s(-3/2)~.",
  "fnMap",[1,0,0,1,-3,2],"9/4","Square the full fraction.",
  "The numerator becomes 9.","The denominator becomes 4, giving ~9/4~.");
ask("Repeat the power","For ~s(x)=x^2~ calculate ~ss(-3)~.",
  "fnMap",[1,0,0,1,-3,1],81,"Feed the image back into s.",
  "The first image is 9.","Square again. The result is ~9^2=81~.");
ask("Compare two powers","For ~s(x)=x^2~ what is the rule for ~ss(x)~?",
  "fnMap",[1,0,0,1,2,1],"~x^4~","Apply the square to the entire first result.",
  "~s(s(x))=(x^2)^2~.","Multiplying the exponents gives 4.",["~2x^2~","~x^3~","~x^4~"]);
ask("A missing sign condition","Which domain makes ~s(x)=x^2~ reversible by the principal square root?",
  "fnMirror",[1,0,4,1,0,0],"~x\\ge0~","The principal square root returns non-negative values.",
  "For negative x, ~\\sqrt{x^2}=-x~.","Restrict to ~x\\ge0~ so ~\\sqrt{x^2}=x~ throughout.",["All real x","~x\\ge0~","~x\\le0~"]);

section("Timed · boundary test",bounds,2,[50],"Solve the linear inequality and check inclusion of both endpoints.",
  ["Check equality","If ~0<2x\\le6~, then ~0<x\\le3~. The integer solutions are 1, 2 and 3."]);
ask("Admissible integers","For ~p(x)=2x+3~, list every integer x with ~-1<p(x)\\le7~.",
  "iqBetween",[-4,4,0,1,0],[-1,0,1,2],"Remove the constant everywhere, then divide all three terms by 2.",
  "~-4<2x\\le4~ becomes ~-2<x\\le2~.","The left endpoint is open and the right closed. The integers are −1, 0, 1 and 2.");

section("Exit check",model,4,[51,52,53],"Set up, rearrange and follow a chain. Verify all three answers.");
ask("Exit · the original mass","After removing 18 g from a sample, the remainder is divided into three equal 24 g portions. Find the original mass in g.",
  "lnClear",[1,-18,3,0,24,1,1],90,"Recombine the portions first.",
  "~(m-18)/3=24~ gives ~m-18=72~.","Add 18 to get 90 g.");
ask("Exit · make x the subject","Rearrange ~y=7(2x+1)~. Enter x in terms of y.",
  "lnExpand",[7,2,1,1,0,35,1],"(y-7)/14","Expand first or divide by 7.",
  "~y=14x+7~ gives ~14x=y-7~.","Divide the whole difference by 14 to get ~x=(y-7)/14~.","expression");
ask("Exit · Extended inverse","For ~f(x)=2x+1~ and ~g(x)=x-6~, give ~gf(4)~ then ~(gf)^{-1}(7)~.",
  "fnChain",[2,1,1,-6,0,4,0],[3,6],"Simplify the composite before reversing.",
  "~gf(x)=2x-5~, so ~gf(4)=3~.","Solve ~2x-5=7~ to get ~x=6~.","ordered");

export const mappingReviewDeck=assemble(course[125],groups,cards,{model:"fnChain",seed:[1,3,1,-1,1,2,0]},{
  hook:"Does changing the order of two operations always change the result? Test a pair, then justify your prediction with a rule.",
  objective:"Select an equation or a formula, interpret its solutions and verify a composite or inverse on the allowed domain.",
  success:"I can construct and check a model, keep valid roots and justify the order and restrictions of a function rule.",
  codes:"C2.1 / E2.1 · C2.5 / E2.5 · E2.5 · E2.13 · C2.6 / E2.6",
  homework:"Write a fee problem and a perimeter problem that lead to the same equation. For Extended, give a quadratic and a linear function, compare both composites, and restrict the quadratic so it has an inverse.",
  examples,notes:[
    ["Core route","Use the perimeter part of Q1, Q2–4, Q12–13, Q15, Q21–22 and Q51–52. For the inequality skill in Q50 replace p(x) by its stated expression."],
    ["Equations","State a unit and build two equal quantities. Substitute the result into the original conditions."],
    ["Formulae","Reverse the order of operations. Collect a repeated subject and check any quantity you divide by."],
    ["Extended · signs","Choose both signs for an unrestricted square with a positive target. A principal square root is non-negative."],
    ["Extended · mappings","Read the inner rule first. A composite is valid only if each step is defined."],
    ["Extended · inverse","Restrict a branch if needed. The inverse swaps domain and range. Check both compositions."]
  ]
});
