import {assemble,course,type Model} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<Model>();

section("Plan a makers’ fair","intro-algebra-letters",6,[1,4],"Define the quantity and build a rule that keeps the units consistent.",
  ["A fixed cost","A stall costs $16 to rent and each display hook costs $3. If h hooks are bought, the total is ~16+3h~ dollars. At ~h=0~ the rent remains."]);
ask("Print a programme","A printer charges $9 to set up a job and $2 per programme. Write the total cost in dollars for n programmes.","feeGraph",[6,2,9],"9+2n",
  "Separate the amount paid once from the amount paid per copy.",
  "The variable cost is ~2n~ dollars.","Add the fixed $9 once to obtain ~9+2n~.","expression");
ask("Two kinds of pass","A family buys three adult passes costing a dollars each and five student passes costing s dollars each. Which rules give the total in dollars?","tickets",[8,5,3,5],"3a + 5s|5s + 3a",
  "Match the number of people to each price.","Adults contribute ~3a~ and students contribute ~5s~.","Either order gives the same total. Charging each person both prices would overcount.",["3a + 5s","3s + 5a","5s + 3a","8(a + s)"]);
ask("Store the tokens","Eight identical bags each contain x tokens. There are also five loose tokens. A volunteer counts 77 tokens altogether. How many are in each bag?","bags",[7,8,5],9,
  "Put the loose tokens aside.","The eight bags account for ~77-5=72~ tokens.","Each bag holds ~72/8=9~ tokens.");
ask("Share the profit","A stall takes p dollars and pays a single $15 fee. Three students share what remains equally. Write one student’s share in dollars.","shareBar",[60,-15,3],"(p-15)/3",
  "Remove the fee before making the three shares.","The amount left is ~p-15~ dollars.","The whole difference is shared, giving ~\\frac{p-15}{3}~ dollars each.","expression");
ask("Sticks for the signs","Make a row of n adjacent square frames from sticks. Neighbours share a side. The first frame takes four sticks. Write the number of sticks for one row.","tileTrain",[4,1],"3n+1",
  "How many new sticks does the next frame need?","Each of the remaining ~n-1~ frames adds three sticks.","The total is ~4+3(n-1)=3n+1~ for positive whole n.","expression");
ask("Find a fair price","Four game turns at x dollars each plus a $6 entry charge cost $34. Find x.","equalPans",[5,4,6,34],7,
  "Take the entry charge from both sides of the balance.","The four turns cost ~34-6=28~ dollars.","Each turn costs ~28/4=7~ dollars.");

// 7–12
section("Test the rules","intro-algebra-substitution",7,[7,10,12],"Substitute signed inputs, preserve precision and identify a missing output.",
  ["Check a credit","A change of ~2x-7~ dollars for ~x=-3~ gives ~2(-3)-7=-13~. The sign indicates a decrease of $13."]);
ask("A printing invoice","A banner order costs $6.80 plus $1.35 per strip. Find the price of 12 strips in dollars. Give exactly two decimal places.","unitBill",[12,1.35,6.8],"23.00",
  "The fixed cost appears only once.","The strips cost ~12\\times1.35=16.20~ dollars.","The invoice is $16.20 + $6.80 = $23.00.","precision");
ask("A cold sensor","A sensor reports ~4-3x~ when its input is x. Find its output at ~x=-2.5~.","plugIn",[-2.5,-3,4],11.5,
  "There are two negative signs in the product.","The variable part is ~(-3)(-2.5)=7.5~.","Adding 4 gives 11.5.");
ask("Test the score rule","A game gives ~2x^2+3x-4~ points. Calculate the score for ~x=-4~.","quadInput",[-4,2,3,-4],16,
  "Square the complete negative input.","The square term is ~2(-4)^2=32~ and the linear term is −12.","The score is ~32-12-4=16~ points.");
ask("Fill a score table","For ~y=x^2-2x-3~, give the outputs at ~x=-1~, ~x=0~ and ~x=1~ in that order.","valueTable",[0,1,-2,-3],[0,-3,-4],
  "Calculate each row separately.","At −1 the output is ~1+2-3=0~. At zero the result is −3.","At 1 the output is ~1-2-3=-4~.","ordered");
ask("Can the sides meet?","A sign is to have sides ~x+1~, ~2x~ and ~3x+1~ cm. At ~x=4~, is an ordinary triangle possible?","triangleSides",[5,8,13],"No, the shorter sides add to the longest",
  "Try the triangle inequality after substituting.","The lengths are 5, 8 and 13 cm. The shorter lengths add to 13.","The sides would lie on a line. A triangle needs a strict inequality.",["Yes, every length is positive","No, the shorter sides add to the longest","No, two lengths are equal"]);
ask("An impossible average","A screen displays ~\\frac{18}{x-4}~. Give the forbidden input, then the displayed value at ~x=1~.","excluded",[1,4,18],[4,-6],
  "Inspect the denominator for each requested input.","The denominator vanishes at x = 4.","At 1 the denominator is −3, giving ~18/(-3)=-6~.","ordered");

// 13–18
section("Read the operation","manipulation-collect-like-terms",7,[13,16],"Recognise which terms can combine and which factors multiply.",
  ["Two different instructions","~4xy+2yx=6xy~ because xy and yx are the same product. In ~4xy\\times2yx~, count the factors to obtain ~8x^2y^2~."]);
ask("Sort the labels","Which terms can be collected with ~6xy^2~?","termMatch",[9,8],"~y^2x~|~-3yxy~",
  "The term needs one x and two copies of y.","Reorder the factors of ~y^2x~ and ~-3yxy~.","Both have the part ~xy^2~. A second x would change the group.",["~y^2x~","~xy~","~-3yxy~","~yx^2~"]);
ask("Keep the credit signs","Simplify ~-5x+8y-3x-10y~.","termLanes",[-5,8,-3,-10],"-8x-2y",
  "Form a separate total for each letter.","The x coefficient is ~-5-3=-8~ and the y coefficient is ~8-10=-2~.","The result is ~-8x-2y~.","collected");
ask("A missing delivery","A stock record reads ~9x-4x+kx=2x~ for all x. What is the signed coefficient k?","zeroPairs",[9,-4,0],-3,
  "Reduce the first two groups.","They contribute ~5x~, so ~5+k=2~.","The last group must be ~-3x~, hence ~k=-3~.");
ask("Product on the back","Simplify ~(-2x^2y)(-5xy)~.","factorStack",[2,1,1,1],"10x^3y^2",
  "Count the signs before the letters.","The coefficient is 10. There are three copies of x and two of y.","The product is ~10x^3y^2~.","collected");
ask("A cancellation trap","For ~x\\ne0~, a pupil says ~\\frac{6x^2+8x}{2x}=3x+8~. What is the correct expression?","splitTerms",[3,4,2],"3x+4",
  "Divide both terms by the entire denominator.","The first quotient is ~3x~. The second quotient is ~8x/(2x)=4~.","The corrected expression is ~3x+4~ for non-zero x.","collected");
ask("A removable gap","If ~\\frac{9(x+5)}{x+5}~ is replaced by the number 9, at which x does the replacement give an extra value?","missingPoint",[9,-5,1],-5,
  "Find where the original denominator becomes zero.","Cancellation is valid when ~x+5\\ne0~.","The original expression has no value at −5. The constant alone would give 9 there.");

// 19–24
section("Measure the stand","manipulation-single-brackets",7,[19,22],"Use a boundary or an area to decide how to distribute a factor.",
  ["A border","A board with sides ~x+6~ and ~2x~ has perimeter ~2(x+6)+4x=6x+12~. The 6 is included on two edges."]);
ask("The side panels","Two identical edging strips are each ~3x+4~ cm long. A third strip is ~x+5~ cm long. Give their total length in collected form.","distribute",[2,3,4,1],"7x+13",
  "Double the whole first length.","Use ~2(3x+4)+x+5=6x+8+x+5~.","The total is ~7x+13~ cm.","collected");
ask("Cut down a display","A board is ~x~ cm wide and 8 cm high. Trim 3 cm from its width, where ~x>3~. Write the new area in square centimetres without brackets.","cutStrip",[8,11,-3],"8x-24",
  "The height stays fixed.","The new width is ~x-3~ cm.","The new area is ~8(x-3)=8x-24~ square centimetres.","collected");
ask("Compare two orders","Four display kits cost ~x+6~ dollars each. Two premium kits cost ~x+11~ dollars each. Subtract the premium total from the first total.","joinRows",[4,6,-2,11],"2x+2",
  "The second multiplier is −2.","Expand ~4(x+6)-2(x+11)=4x+24-2x-22~.","Collect to get ~2x+2~ dollars.","collected");
ask("Paint two widths","A banner has height ~3x~ and width ~2x+5y~. Write its area in expanded form.","letterSpread",[3,2,5,1,1],"6x^2+15xy",
  "Use the height in both products.","The first part has area ~3x\\times2x=6x^2~.","The second has area ~15xy~, giving ~6x^2+15xy~.","collected");
ask("A missed term","A learner writes ~-3(2x-y+4)=-6x+3y+4~. By how much is this proposed result greater than the correct expansion?","threeTerms",[-3,2,-1,4,3],16,
  "Compare just the constant terms.","The correct expansion ends in ~(-3)4=-12~.","The proposed constant is 4, so the difference is ~4-(-12)=16~.");
ask("Perimeter from a diagram","A rectangular frame has sides ~2x~ and ~4x+3~ cm. Its perimeter is 90 cm. Find x.","edgeSum",[2,4,3,5],7,
  "Walk around the frame, then solve the resulting equation.","The perimeter is ~4x+8x+6=12x+6~. Set this equal to 90.","Subtract 6 and divide by 12 to get ~x=7~. The sides 14 and 31 have perimeter 90.");

// 25–30
section("Challenge a claim","manipulation-double-brackets",7,[25,28],"Test a proposed identity and justify the correct coefficients.",
  ["Look for the mixed cells","The product ~(x+8)(x-2)~ gives ~x^2-2x+8x-16=x^2+6x-16~. A test at zero checks only the constant."]);
ask("A longer noticeboard","A panel has dimensions ~x+9~ by ~x-2~ with ~x>2~. Give its expanded area.","expandGrid",[1,9,1,-2,1],"x^2+7x-18",
  "Include both mixed products.","The four products are ~x^2~, ~9x~, ~-2x~ and ~-18~.","Collect them to get ~x^2+7x-18~.","collected");
ask("A square border","A square sign of side x receives a border 2 cm wide on all four sides. If x is measured in centimetres, simplify the area of the border alone.","expandGrid",[1,4,1,4,3],"8x+16",
  "Each overall side gains 2 cm at both ends.","The new area is ~(x+4)^2=x^2+8x+16~.","Subtract the original area ~x^2~ to get ~8x+16~ square centimetres.","collected");
ask("Recover a lost coefficient","Find a if ~(2x+3)(x-5)=2x^2+ax-15~ for all x.","expandGrid",[2,3,1,-5,3],-7,
  "Look at the two products with exactly one x.","They give ~3x~ and ~-10x~.","Their total is ~-7x~, so a is −7.");
ask("A convenient but weak test","A claim reads ~(x-3)(x+7)=x^2+10x-21~. Which listed values of x disprove it?","testIdentity",[-3,7,10,0],"−1|1|2",
  "Compare the variable coefficients before trying the values.",
  "The product has middle term ~4x~. The proposed expression has ~10x~.",
  "Their difference is ~-6x~. Every listed input except zero disproves the claim.",["−1","0","1","2"]);
ask("When the mixed term vanishes","Which value of b makes the linear term disappear from ~(3x+4)(3x+b)~?","expandGrid",[3,4,3,1,2],-4,
  "Set the sum of the two linear coefficients to zero.","The coefficient is ~3b+12~.","Solving ~3b+12=0~ gives ~b=-4~.");
ask("Extended · Two colours of tile","Expand and simplify ~(x+3y)(2x-5y)~.","pairVariables",[1,3,2,-5,1],"2x^2+xy-15y^2",
  "Keep the mixed products together.","The terms are ~2x^2~, ~6xy~, ~-5xy~ and ~-15y^2~.","The mixed coefficient is 1, giving ~2x^2+xy-15y^2~.","collected");

// 31–36
section("Choose an index law","indices-ii-products-quotients",7,[31,34,36],"Identify the operation before acting on the exponents.",
  ["Look for the operation","~p^4p^2=p^6~ but ~(p^4)^2=p^8~. In ~p^4+p^2~ the two terms have different powers and cannot be collected."]);
ask("Three possible instructions","Which expressions are equal to ~x^8~ for all non-zero x?","nestedPower",[1,4,2],"~x^5x^3~|~(x^4)^2~|~x^9/x~",
  "Decide which of addition, subtraction or multiplication applies to each pair of indices.",
  "The product gives ~5+3~, the power gives ~4\\times2~, and the quotient gives ~9-1~.",
  "All three are 8. Adding two fourth powers gives ~2x^4~.",["~x^5x^3~","~x^4+x^4~","~(x^4)^2~","~x^9/x~"]);
ask("A coefficient gets cubed","Simplify ~(-3x^2)^3~.","nestedPower",[-3,2,3],"-27x^6",
  "Repeat the entire contents of the bracket three times.","Three factors of −3 give −27. The x index is ~2\\times3=6~.","The result is ~-27x^6~.","collected");
ask("Two bases in one fraction","For non-zero x and y, write ~\\frac{x^6y^3}{x^2y^7}~ as ~x^m y^n~. Give m and n in order.","twinIndices",[6,3,2,7,1],[4,-4],
  "Subtract matching indices, always top minus bottom.","For x, ~6-2=4~.","For y, ~3-7=-4~. This gives the pair 4 and −4.","ordered");
ask("Division by a reciprocal","Calculate ~3^{-1}\\div3^{-4}~.","indexMove",[-1,-4,1],27,
  "Subtracting a negative index increases the result.","The new index is ~-1-(-4)=3~.","Hence the value is ~3^3=27~.");
ask("A tempting cancellation","For ~x\\ne0~, simplify ~\\frac{8x^5}{2x^2}~.","cancelPowers",[5,2],"4x^3",
  "The index difference belongs to x alone.","Divide the numbers to get 4. Cancel two copies of x.","The result is ~4x^3~.","collected");
ask("An invisible condition","Which value of t stops ~(t-6)^0~ from being covered by the non-zero base rule?","minusScope",[0,0,1],6,
  "Identify the entire base.","The base is ~t-6~. Set it equal to zero.","The exceptional input is ~t=6~.");

// 37–42
section("Real roots · Extended","indices-ii-algebraic-fractional",7,[37,41],"Use a root, a power and a reciprocal in a justified order.",
  ["Three operations","For ~125^{-2/3}~, take a cube root to get 5, square to get 25 and invert for ~1/25~. The input is positive."]);
ask("Decide the root first","Evaluate ~625^{3/4}~ by finding a root before raising to a power.","fractionRoute",[5,4,3],125,
  "Use 4 for the root order.","The positive fourth root of 625 is 5.","Cube it to get 125.");
ask("The reciprocal step","Find ~216^{-2/3}~ as a fraction in lowest terms.","fractionRoute",[6,3,-2],"1/36",
  "Deal with the negative sign after finding the positive power.","The cube root is 6. Its square is 36.","The reciprocal is ~1/36~.","simplest");
ask("A negative input","Which of these give a real result for ~x=-32~?","rootDomain",[-32,5,-2],"~\\sqrt[5]{x}~|~\\sqrt{x^2}~",
  "Check the sign of the complete expression under each root.",
  "The real fifth root of −32 is −2 and ~\\sqrt{(-32)^2}=32~.",
  "The square root and fourth root of −32 have no real value.",["~\\sqrt{x}~","~\\sqrt[5]{x}~","~\\sqrt[4]{x}~","~\\sqrt{x^2}~"]);
ask("A square beneath a square root","For ~x>0~, simplify ~\\sqrt{49x^6}~.","fractionRoute",[7,2,1],"7x^3",
  "Find a positive expression whose square is the radicand.","The square root of 49 is 7. The positive square root of ~x^6~ is ~x^3~ for positive x.","The result is ~7x^3~.","collected");
ask("Rebuild the input","For positive t, ~t^{2/3}=25~. Find t.","fractionRoute",[5,3,2],125,
  "The positive cube root of t has square 25.","The cube root must be 5.","Cubing gives ~t=125~. Check that ~5^2=25~.");
ask("A reciprocal with a root","Which condition on x is needed for ~1/\\sqrt{x-3}~ to be a real number?","rootDomain",[0,2,0],"x > 3",
  "The root must be real and the denominator non-zero.","An input of 3 gives a zero denominator. Smaller inputs give a negative radicand.","Only ~x>3~ satisfies both conditions.",["x ≥ 3","x > 3","x ≠ 3","x < 3"]);

// 43–46
section("Reason from the notation · Extended","indices-ii-common-base-equations",6,[43,45],"Decide when matching indices is valid and when terms must be added first.",
  ["A sum is different","Two copies of ~2^x~ add to ~2\\times2^x=2^{x+1}~. Multiplying those same powers instead gives ~2^{2x}~."]);
ask("A sum of equal powers","Solve ~2^x+2^x=64~.","sameBase",[2,1,1,0,6,1],5,
  "Factor out a copy of the common power.","The sum is ~2\\times2^x=2^{x+1}~. The target is ~2^6~.","Match ~x+1=6~ to get ~x=5~. Check ~32+32=64~.");
ask("The same target, a product","Solve ~2^x\\times2^x=64~.","sameBase",[2,2,0,0,6,1],3,
  "The operation has changed. Add the two exponents.","The left side is ~2^{2x}~.","Match ~2x=6~ to obtain ~x=3~. Check ~8\\times8=64~.");
ask("A common base after rewriting","Solve ~27^{x-1}=9^{x+1}~.","sameBase",[3,3,-3,2,2,0],5,
  "Use base 3 on both sides.","The indices become ~3(x-1)~ and ~2(x+1)~.","Solving ~3x-3=2x+2~ gives ~x=5~. Both original sides then equal ~3^{12}~.");
ask("Catch the outside multiplier","A learner solves ~4\\times4^x=4^8~ by writing ~4x=8~. What is the correct value of x?","sameBase",[4,1,1,0,8,2],7,
  "The outside 4 is one copy of the base.","Write the product as ~4^1\\times4^x=4^{1+x}~.","Match ~1+x=8~ and obtain ~x=7~.");

// 47–49
section("Exit check","manipulation-double-brackets",6,[47,48,49],"Build a rule, collect a product and test a signed power.");
ask("Exit · Price rule","A workshop charges $7 to join and $4 for each of h hours. A $5 discount applies once. Write the simplified cost in dollars.","feeGraph",[3,4,2],"4h+2",
  "Combine the two fixed amounts.","The net fixed cost is ~7-5=2~ dollars.","The hourly part is ~4h~, giving ~4h+2~ dollars.","collected");
ask("Exit · Look for the middle term","Simplify ~(3x+2)(x-4)~.","expandGrid",[3,2,1,-4,2],"3x^2-10x-8",
  "Track both mixed products.","The products are ~3x^2~, ~2x~, ~-12x~ and ~-8~.","The linear coefficient is −10. The result is ~3x^2-10x-8~.","collected");
ask("Exit · Check the sign","For ~a=-2~, find the value of ~3a^{-2}~ as a fraction in lowest terms.","reciprocalRamp",[2,-2],"3/4",
  "The power belongs to a. The coefficient stays outside.",
  "Squaring −2 gives 4, so the negative index gives ~1/4~.","The coefficient multiplies the fraction, giving ~3/4~.","simplest");

export const algebraReviewDeck=assemble(course[13],groups,cards,{model:"feeGraph",seed:[4,2,9]},{
  hook:"A team is pricing tickets, making signs and checking a score display. Which quantities are fixed, and which can you vary?",
  objective:"Select a method for a worded problem, keep the signs and restrictions, and justify an algebraic claim.",
  success:"I can explain my choice of method, give a simplified answer and test it against the original situation.",
  codes:"C2.1 / E2.1 · C2.2 / E2.2 · C2.4 / E2.4 · C2.5 / E2.5 · Extended E2.3",
  homework:"Design two price plans that charge the same amount for six activities but different amounts for five. Give both rules, a test table and the difference after ten activities. Extended challenge: explain when a sum of equal powers can be written as one power of the same base.",
  examples,
  notes:[
    ["Define the variable","Name its unit and any restrictions. A fixed cost still applies at zero units unless the question says otherwise."],
    ["Substitute","Enclose negative inputs in brackets. For a fraction, test the denominator before dividing."],
    ["Collect or multiply?","Match the complete letter part before adding coefficients. In products count each letter separately."],
    ["Model the bracket","Use strips for a single bracket, rows for two separate groups and a four-cell grid for a pair of factors."],
    ["Choose an index law","Use addition for products of like bases, subtraction for quotients and multiplication for a power raised to a power."],
    ["Extended checks","Use positive bases to interpret rational indices. To compare exponents, first establish equal positive bases other than 1."]
  ]
});
