import {assemble,course,type Model} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<Model>();
const double="manipulation-double-brackets",common="manipulation-common-factors",linear="equations-linear";
const simple="equations-formulae",advanced="equations-advanced-formulae",model="equations-model",recurring="fdp-recurring";

// 1–18 · Mixed review
section("Read the operation",double,8,[1,2,4],"Decide whether the task asks for a value, an expansion or a coefficient.",
  ["Trace two signs","For ~2(3x-5)-4(x-7)~, the final product is +28. The expansion ~6x-10-4x+28~ simplifies to ~2x+18~."]);
ask("A signed expansion","Expand and simplify ~6(2x-7)-5(3x-4)~.","exRows",[6,2,-7,-5,3,-4,2],"-3x-22",
  "Attach the subtraction sign to the multiplier 5.","The products are ~12x-42-15x+20~.","The linear terms give −3x and the constants give −22. The answer is ~-3x-22~.","collected");
ask("An inner subtraction","Find the coefficient of x in ~-3[4x-2(3x-5)]~.","exNest",[-3,4,-2,3,-5,1],6,
  "Collect inside the square brackets first.","The inside becomes ~4x-6x+10=-2x+10~.","Multiplying by −3 gives ~6x-30~. The coefficient is 6.");
ask("Two products, one difference","Expand and simplify ~(x+7)(x-2)-(x+1)(x-5)~.","exCancel",[7,-2,1,-5,1,2],"9x-9",
  "Leave the second expansion in a bracket.","The difference is ~x^2+5x-14-(x^2-4x-5)~.","The squared terms cancel. Collect to get ~9x-9~.","collected");
ask("A sign error","A learner gives ~6x^2-11x+10~ for ~(3x-5)(2x-2)~. Which single change repairs the answer?","expandGrid",[3,-5,2,-2,3],"Change −11x to −16x",
  "Check the two cross-products.","The cross-products are −6x and −10x. The constant is +10.","The correct expansion is ~6x^2-16x+10~.",["Change +10 to −10","Change −11x to −16x","Change 6x² to 5x²"]);

section("Solve and verify",linear,9,[5,7,8],"Clear whole brackets or denominators and check the solution in both original sides.",
  ["A quick check","Solve ~5(x+1)=2x+14~. This gives ~3x=9~, so ~x=3~. The original sides are ~5(4)=20~ and ~2(3)+14=20~."]);
ask("Opposite directions","Solve ~17-3x=5x+49~.","lnMove",[-3,17,5,49,1],-4,
  "Collect the x terms on one side.","Subtract 5x and then 17 to get ~-8x=32~.","The solution is −4. Both sides equal 29.");
ask("A pair of brackets","Solve ~3(2x-1)=5(x+2)~.","lnExpand",[3,2,-1,5,1,2,1],13,
  "Use six x terms on the left and five on the right.","Expanding gives ~6x-3=5x+10~.","Subtract 5x and add 3. The answer is 13 and the common value is 75.");
ask("An exact solution","Solve ~\\frac{3x+4}{5}=\\frac{2x-1}{4}~. Give the exact answer.","lnClear",[3,4,5,2,-1,4,1],"-21/2",
  "Multiply both sides by 20.","We get ~4(3x+4)=5(2x-1)~, so ~2x=-21~.","Thus ~x=-21/2~. Both original fractions equal ~-11/2~.");
ask("An equation with no x left","Which conclusion follows from ~6(2x-1)=12x+3~?","lnExpand",[6,2,-1,1,12,3,1],"There is no solution",
  "Compare the coefficients after expanding.","The new statement is ~12x-6=12x+3~.","This would require ~-6=3~, which is false for every x.",["Only zero works","All real x work","There is no solution"]);

section("Factorise completely",common,8,[9,10,12],"Extract every shared number and letter. Check by multiplying back.",
  ["Inspect what remains","For ~12x^2-18x~, removing 3x leaves ~4x-6~, still divisible by 2. The full product is ~6x(2x-3)~."]);
ask("A common power","Factorise fully ~24x^3+40x^2~.","facPower",[24,40,0,2],"8x^2(3x+5)",
  "Combine the HCF of 24 and 40 with two copies of x.","Divide each term by ~8x^2~ to obtain 3x and 5.","The result is ~8x^2(3x+5)~.","factorised");
ask("Both letters matter","Factorise fully ~18x^2y-27xy^2~.","facXY",[18,27,1,1,1],"9xy(2x-3y)",
  "The terms share both x and y.","The HCF of the numbers is 9. Remove ~9xy~.","The two quotients give ~9xy(2x-3y)~.","factorised");
ask("A bracket in common","Factorise fully ~6x(x+2)-8(x+2)~.","facBracket",[6,8,2,2,1],"2(x+2)(3x-4)",
  "Treat x+2 as one shared factor.","Take out ~x+2~. The other factor is ~6x-8=2(3x-4)~.","The full factorisation is ~2(x+2)(3x-4)~.","factorised");
ask("Extended · Look again","Factorise fully ~7x^3-112x~.","facSquares",[7,1,4],"7x(x-4)(x+4)",
  "The remaining expression is a difference of two squares.","Extracting ~7x~ leaves ~x^2-16~.","The complete product is ~7x(x-4)(x+4)~.","factorised");

section("Use a formula",simple,7,[13,15],"Identify what is known, then undo the operations in the right order.",
  ["Keep the difference together","If ~y=9x+b~, subtract b from each side. Divide the whole difference by 9 to get ~x=(y-b)/9~."]);
ask("Which comes first?","For ~y=7(x+3)~, give x in terms of y. Write the expression for x.","rrRule",[7,3,42,1],"y/7-3",
  "Undo the last multiplication first.","Dividing by 7 gives ~y/7=x+3~.","The required expression is ~y/7-3~.","expression");
ask("A missing height","A triangular panel has base 18 cm and area 72 cm². Use ~A=bh/2~ to find its height in centimetres.","rrTriangle",[18,8,30,0],8,
  "First isolate the product bh.","We have ~bh=2A=144~.","The height is ~144/18=8~ cm.");
ask("Choose a rearrangement","For ~y=3x+b~, which expressions give x?","rrRule",[3,-8,13,0],"~\\frac{y-b}{3}~|~\\frac y3-\\frac b3~",
  "Undo the addition of b.","After subtracting b, ~3x=y-b~.","Divide both terms by 3. The two correct expressions differ only in how the fraction is written.",["~\\frac{y-b}{3}~","~y-\\frac b3~","~\\frac{y+b}{3}~","~\\frac y3-\\frac b3~"]);

section("Extended · An equation for a decimal",recurring,6,[16,18],"Shift a repeating block and subtract matching decimal tails to find an exact fraction.",
  ["Match the tails","Let ~x=0.\\overline{23}~. Then ~100x=23.\\overline{23}~. Subtraction gives ~99x=23~, so ~x=23/99~."]);
ask("A pair of repeating digits","Convert ~0.\\overline{72}~ to a fraction in lowest terms.","pcRecurring",[7,2,-1],"8/11",
  "Two digits repeat. Shift the decimal point by two places.","With ~x=0.\\overline{72}~, subtract x from 100x to get ~99x=72~.","Reduce ~72/99~ by 9 to obtain ~8/11~.","simplest");
ask("Do not shift the wrong part","For ~x=0.4\\overline{7}~, which subtraction removes the recurring tail?","pcRecurring",[-1,7,4],"~100x-10x~",
  "Make the fixed digit part of the integer before comparing tails.","The two values are ~47.777\\ldots~ and ~4.777\\ldots~.","Their difference is 43. Therefore ~90x=43~.",["~10x-x~","~100x-x~","~100x-10x~"]);
ask("A fixed first digit","Write ~0.2\\overline{18}~ as a fraction in lowest terms.","pcRecurring",[1,8,2],"12/55",
  "Compare 1000x and 10x.","The difference gives ~990x=218-2=216~.","Divide 216 and 990 by 18 to obtain ~12/55~.","simplest");

// 19–25 · Original exam-style tasks
section("Model a decision",model,9,[19,20,22],"Use an unknown, solve and interpret the answer with the original conditions.",
  ["Choose a variable","Two shelves hold 46 books. The lower shelf holds 8 more. With x on the upper shelf, ~2x+8=46~ gives 19 above and 27 below."]);
ask("A booking fee","A group pays $89 for a workshop. The fee is $17 per group plus $6 per participant. Find the number of participants.","lnMachine",[6,17,89,0],12,
  "Pay the fixed fee once.","The equation is ~17+6x=89~, so ~6x=72~.","There are 12 participants. Their fees add to $72 before the booking charge.");
ask("Equal costs","A van costs $29 plus $5 per hour. Another costs $53 plus $2 per hour. Find the hours when the costs agree, then the common cost in dollars.","lnBalance",[5,29,2,53,6,1],[8,69],
  "The two cost expressions use the same number of hours.","Equating them gives ~5x+29=2x+53~, hence ~3x=24~.","At 8 hours the cost is ~29+5(8)=69~ dollars. The second van also costs $69.","ordered");
ask("Two paths along a fence","Two routes are equally long. The first uses five lengths of ~(x+3)~ m and the second uses three lengths of ~(2x-1)~ m. Find x.","lnExpand",[5,1,3,3,2,-1,1],18,
  "The total route lengths determine the equation.","Use ~5(x+3)=3(2x-1)~. This gives ~5x+15=6x-3~.","Hence ~x=18~. Both route lengths are 105 m.");
ask("A rectangular sign","A rectangle has side lengths ~(x+9)~ cm and ~(x-3)~ cm with ~x>3~. Give the expanded area in square centimetres.","expandGrid",[1,9,1,-3,2],"x^2+6x-27",
  "Use a product for area.","Multiply to obtain ~x^2-3x+9x-27~.","Collect the middle terms to give ~x^2+6x-27~.","collected");

section("Extended · Check the restrictions",advanced,8,[23,24,25],"Check a proposed input in the original fraction or root before accepting it.",
  ["Return to the denominator","If ~y=(x+4)/(x+2)~ and ~y=2~, multiplication gives ~2x+4=x+4~ and ~x=0~. The original denominator is 2, so the answer is allowed."]);
ask("A fractional reading","A model uses ~y=\\frac{4x+3}{x-2}~. Find x when ~y=7~.","rrCollect",[4,3,-2,7],"17/3",
  "Exclude x = 2 before clearing the denominator.","The equation becomes ~7x-14=4x+3~, so ~3x=17~.","Thus ~x=17/3~. Substitution gives ~(77/3)/(11/3)=7~.");
ask("Inside the square root","For ~y=\\sqrt{3x}-4~ with ~y\\ge-4~, give the expression for x in terms of y.","rrRoot",[3,-4,5,1],"(y+4)^2/3",
  "Move the 4 before squaring.","Now ~y+4=\\sqrt{3x}~, so ~(y+4)^2=3x~.","Division gives ~x=(y+4)^2/3~. The condition makes the left side before squaring non-negative.","expression");
ask("Cancel with care","A student cancels ~x-6~ in ~y=\\frac{3x-18}{x-6}~. Which description gives the original rule completely?","rrCollect",[3,-18,-6,3],"~y=3~ for all ~x\\ne6~",
  "The original denominator is part of the rule.","Factor the numerator as ~3(x-6)~.","Cancellation is valid only for ~x\\ne6~. At 6 the original quotient is undefined.",["~y=3~ for every real x","~y=3~ for all ~x\\ne6~","~y=3~ only when ~x=6~"]);

section("Exit check",linear,5,[26,27,28],"Check an equation, factorise a product and rearrange a formula independently.");
ask("Exit · Both sides","Solve ~4(1-2x)=3x+26~.","lnExpand",[4,-2,1,1,3,26,1],-2,
  "Distribute to both terms on the left.","After expanding, ~4-8x=3x+26~. Hence ~-11x=22~.","The solution is −2. Both original sides equal 20.");
ask("Exit · Full product","Factorise fully ~35x^2-49x~.","facPower",[35,49,1,1],"7x(5x-7)",
  "Take the HCF of the numbers and the shared x.","The common factor is 7x. The quotients are 5x and −7.","The factorisation is ~7x(5x-7)~.","factorised");
ask("Exit · Change the subject","Given ~y=11-2x~, write the expression for x in terms of y.","rrRule",[-2,11,5,0],"(11-y)/2",
  "Place the 2x term on the right.","Add 2x and subtract y to obtain ~11-y=2x~.","Divide both sides by 2 to get ~x=(11-y)/2~.","expression");

export const equationsReviewDeck=assemble(course[36],groups,cards,{model:"lnBalance",seed:[5,29,2,53,6,1]},{
  hook:"Two companies offer different fixed fees and hourly rates. Can you predict which is cheaper without knowing the number of hours? Find out where the decision changes.",
  objective:"Choose whether to expand, factorise, solve or change the subject. Use an equation to explain a calculation and check the interpretation.",
  success:"I can choose a method from the question, show exact working and check the result by substitution, expansion or an original restriction.",
  codes:"C2.1 / E2.1 · C2.2 / E2.2 · C2.5 / E2.5 · E1.4",
  homework:"Design two hire plans with the same cost after six hours. Give the equation, solve it and test which plan costs less at four and eight hours. Explain the effect of each fixed fee.",
  examples,
  notes:[
    ["Expand","Carry a minus through the entire product being subtracted. Collect terms with matching variable parts."],
    ["Solve","Use reversible operations and test each candidate in the original equation."],
    ["Factorise","Remove all common numerical and variable factors. Check the remaining bracket and multiply back."],
    ["Change the subject","Undo operations in reverse order. If the subject occurs more than once, collect those terms and factor out the subject."],
    ["Recurring decimals","Shift to create matching infinite tails, subtract the equations and simplify the resulting exact fraction."],
    ["Restrictions","Exclude zero denominators before cancellation. An isolated principal root must be non-negative. Check measurements and units."]
  ]
});
