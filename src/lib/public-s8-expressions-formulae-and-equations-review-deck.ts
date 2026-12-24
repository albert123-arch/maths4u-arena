import {assemble,type Model} from "./public-lesson";
import {lowerLessons} from "./public-lower-lessons";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<Model>();
const reader="lower-0862-s8-expressions",equations="lower-0862-s8-equations-intervals";

section("Translate before calculating",reader,10,[1,2,3,4],"Say what each letter represents. Check the order of operations and undo a formula to recover its input.",
  ["Shared cost","Two friends share the cost of three rolls at p credits each and a single 5-credit delivery. Each pays ~(3p+5)/2~. If each pays 16, double the payment, subtract five and divide by three. The roll price is nine."]);
ask("A club buys paint","A club orders x tins at 7 credits each and pays 9 credits for delivery. Four teams split the bill equally. Write one team's share in terms of x.","s8Route",[5,7,9,4,0,0],"(7x+9)/4",
  "Put the full bill into a bracket first.","The tins cost ~7x~. One delivery makes ~7x+9~.","Each team pays ~\\frac{7x+9}{4}~.","expression");
ask("Two machine readings","A logger uses ~y=3x^2-2x+5~. Give y at ~x=-2~ and then at ~x=3~.","s8Substitute",[-2,3,2,-2,5,0],[21,26],
  "Square the input with its sign inside brackets.","At −2, the value is ~3(4)+4+5=21~.","At three, the value is ~3(9)-6+5=26~.","ordered");
ask("Rebuild an input rule","A sensor displays ~d=6t-11~. Make t the subject and enter the right side in terms of d.","s8Route",[4,6,-11,1,0,0],"(d+11)/6",
  "The final subtraction must be undone first.","Adding eleven gives ~d+11=6t~.","Divide the entire sum by six to obtain ~t=(d+11)/6~.","expression");
ask("Run the rule both ways","A game uses ~p=4(s+7)~. Give p for ~s=5~ and then s for ~p=80~.","s8Route",[5,4,7,1,1,0],[48,13],
  "Evaluate the bracket first on the way forward.","For input five the score is ~4(12)=48~.","In reverse, ~s=80/4-7=13~.","ordered");

section("Check each product",reader,10,[5,6,7,8],"Expand to compare expressions, then reverse the paths to identify the highest common factor.",
  ["Compare coefficients","The expansion ~3x(2x-5)=6x^2-15x~ has two products. Checking ~x=1~ catches a wrong sign. Multiplying out every term verifies the whole expression."]);
ask("Distribute a negative factor","Expand ~-4(3x-8)~ and collect the terms.","s8Products",[-4,0,3,1,-8,0,0],"-12x+32",
  "Both signs are affected.","The product with ~3x~ is ~-12x~. Negative four times negative eight is 32.","Combining gives ~-12x+32~.","collected");
ask("Keep the cube","Expand and simplify ~5x(2x^2-7)~.","s8Products",[5,1,2,2,-7,0,0],"10x^3-35x",
  "Count how many copies of x occur in each product.","Multiply ~5x~ by ~2x^2~ to obtain ~10x^3~.","The second product is ~-35x~, giving ~10x^3-35x~.","collected");
ask("Extract the full factor","Factorise ~24x^2+42x~ fully.","s8Products",[6,1,4,1,7,0,1],"6x(4x+7)",
  "Find the common number and then the common power.","Both terms contain ~6x~. Division leaves ~4x~ and 7.","The product is ~6x(4x+7)~. The bracket has no further common factor.","factorised");
ask("Two common copies of x","Factorise ~35x^3-20x^2~ completely.","s8Products",[5,2,7,1,-4,0,1],"5x^2(7x-4)",
  "Compare the two indices before taking out x.","The coefficients share five and both powers contain ~x^2~.","Taking out ~5x^2~ leaves ~7x-4~, giving ~5x^2(7x-4)~.","factorised");

section("Choose the correct relationship",equations,5,[9,10],"Separate a single solution of an equation from a range of possible values.",
  ["A fee or a limit","A fixed fee of three plus two per visit costs 17 for seven visits. The equation ~2x+3=17~ finds that number. The budget ~2x+3\\le17~ also permits fewer non-negative visits."]);
ask("One shared output","Two outputs are ~9x-4~ and ~5x+26~. Give x when the outputs agree and then the shared value.","lnBalance",[9,-4,5,26,6,1],[7.5,63.5],
  "Compare the variable parts first.","Their equality gives ~4x=30~, so x is 7.5.","Both calculations give 63.5, including the subtraction on the left.","ordered");
ask("Draw the possible inputs","A device accepts a signal x from −3.5 inclusive up to, but excluding, 4. Draw its line and choose its interval.","s8Range",[-3.5,4,1,0,-3.5,0],"−3.5 ≤ x < 4",
  "A filled circle keeps equality.","Start with a filled circle at −3.5 and finish with a ring at four.","Shade between the points, giving ~-3.5\\le x<4~.",["−3.5 < x ≤ 4","−3.5 ≤ x < 4","−3.5 ≤ x ≤ 4"]);

section("Model a display frame",equations,12,[11,12,13,14,15],"Move between a drawing, a formula and an equation. Use an interval to select whole measurements.",
  ["An adjustable frame","A frame has width w and height ~2w+1~ cm. Its perimeter in cm is ~P=2(w+2w+1)=6w+2~. If the perimeter is 38 cm then ~w=6~. The height is 13 cm and ~2(6+13)=38~."]);
ask("Read a fractional dimension","A panel is w cm wide. Its height is three quarters of its width plus 5 cm. Express the height in terms of w.","s8Frame",[12,3,4,5,0],"3w/4+5",
  "The five centimetres are added after the scaling.","Three quarters of the width is ~3w/4~.","The full height is ~3w/4+5~ cm.","expression");
ask("Two different measures","A panel of width 16 cm has height ~3w/4+5~ cm where w is its width in cm. Give the perimeter in cm and area in square cm.","s8Frame",[16,3,4,5,0],[66,272],
  "Work out the height and keep it for both calculations.","The height is ~12+5=17~ cm. Twice the sum of the dimensions is 66 cm.","The area is ~16\\times17=272~ square cm.","ordered");
ask("A rule for any width","The width is w cm and height is ~3w/4+5~ cm. Form an expression for the perimeter in cm using w.","s8Frame",[8,3,4,5,0],"7w/2+10",
  "Each dimension appears twice.","The perimeter is ~2w+2(3w/4+5)~.","Combining widths gives ~7w/2+10~.","expression");
ask("Reverse a perimeter","The perimeter of a panel in cm is ~7w/2+10~. It measures 80 cm. Give the width w and the height in cm.","s8Frame",[12,3,4,5,0],[20,20],
  "Subtract ten before multiplying by two.","The equality gives ~7w/2=70~, hence ~w=20~.","Half the perimeter is 40 cm. Removing the width leaves a height of 20 cm.","ordered");
ask("A building restriction","Plates must have whole widths w in cm with ~5.5<w\\le9~. Give the count of widths and the largest possible height in cm if ~h=3w/4+5~.","s8Both",[5.5,9,0,1,8,0],[4,11.75],
  "Check the endpoints, then consider how height changes with width.","The widths are 6, 7, 8 and 9. The positive coefficient makes height increase.","At nine the height is ~27/4+5=11.75~ cm.","ordered");

section("Critique and improve",reader,11,[16,17,18,19,20],"Use a counterexample to reject an error and then give a repair that works for every input.",
  ["An incomplete argument","A learner says ~2(3x+4)=6x+4~. Try zero to get 8 and 4. The error is leaving the second term unscaled. Distribute to both terms to get ~6x+8~."]);
ask("A misleading test input","Someone claims ~3x(x+4)=3x^2+4x~ after testing zero. Give the left and right values when ~x=2~.","s8Products",[3,1,1,1,4,0,0],[36,20],
  "One input can disprove an identity.","The original gives ~6(2+4)=36~. The claim gives ~3(4)+8=20~.","The missing factor three on the second product causes the difference.","ordered");
ask("A sign error to repair","A pupil writes ~-2x(3-x)= -6x-2x^2~. Enter the corrected expansion in collected form.","s8Products",[-2,1,-1,1,3,0,0],"2x^2-6x",
  "Multiply two negatives in the quadratic term.","The product with three gives ~-6x~. The product with ~-x~ gives ~2x^2~.","The corrected expression is ~2x^2-6x~.","collected");
ask("Equivalent yet unfinished","A pupil writes ~18x^3+30x^2=3x(6x^2+10x)~. Improve the product by taking out the highest common factor.","s8Products",[6,2,3,1,5,0,1],"6x^2(3x+5)",
  "Look for a further common factor in the bracket.","The original bracket still contains ~2x~ in each term.","Move that outside with ~3x~, giving ~6x^2(3x+5)~.","factorised");
ask("A disputed inverse","Two rules are proposed to reverse ~y=5x+8~. Which one returns x for every input?","s8Route",[3,5,8,1,0,0],"(y − 8) ÷ 5",
  "Start at the output. Undo the final operation first.","Remove eight from y to leave five times x.","Divide the difference by five. For y equal to 23 this returns three.",["y ÷ 5 − 8","(y − 8) ÷ 5"]);
ask("Do the endpoints agree?","A learner says ~x<3~ and ~x\\le2~ always describe the same real numbers. Select every counterexample.","s8Ray",[3,0,0,2.25],"2.25|2.75",
  "A counterexample passes just one of the two tests.","The rules agree at two and at three. They disagree for every value strictly between.","Both 2.25 and 2.75 pass only the first test.",["2","2.25","2.75","3"]);

section("Switch representations",equations,6,[21,22,23],"Find a relationship from a story, isolate a variable and justify the solution against the conditions.",
  ["Same perimeter","A square of side x cm has the same perimeter as a rectangle with sides 4 cm and 10 cm. The condition is ~4x=2(4+10)~, so x is seven. A direct perimeter check gives 28 cm for each."]);
ask("An age gap stays fixed","Friends are seven years apart. Four years from now their ages will total 41. Give their ages now, younger first.","s8Age",[10,7,4,0],[13,20],
  "Both ages change by four.","Writing the younger age as x gives ~2x+7+8=41~, so ~2x=26~.","The ages are 13 and 20. Later 17 and 24 sum to 41.","ordered");
ask("An angle condition","A ray splits a right angle into two parts. One is 6° more than three times the other. Give the smaller and larger measures in degrees.","s8AnglePair",[16,3,6,1,0],[21,69],
  "Draw a total of 90° and mark x for the smaller angle.","The equation ~4x+6=90~ leaves ~4x=84~.","The smaller angle is 21°. The other is ~3(21)+6=69~ degrees.","ordered");
ask("Fixed and variable amounts","The same price can be written ~2x+21~ or ~6x+3~. Give x and the price.","s8MatchSides",[2,21,6,3,2,0],[4.5,30],
  "The extra variable amount must offset the smaller fixed charge.","The equation leaves ~4x=18~, so x is 4.5.","Both rules give 30. The model compares the two totals as widths.","ordered");

section("Exit · explain each decision",equations,6,[24,25,26],"Write a formula, justify a factorisation and link a strict inequality to its integer solutions.");
ask("Exit · the right order","A store adds 6 to the price x before multiplying the sum by three. Write the resulting expression in expanded form.","s8Route",[5,3,6,1,1,0],"3x+18",
  "The extra six is part of the amount tripled.","Start with ~3(x+6)~.","The expanded expression is ~3x+18~.","collected");
ask("Exit · factor check","Take out the highest common factor from ~28x^3-42x^2+14x~.","s8ThreeTerms",[28,-42,14,1,7,0],"14x(2x^2-3x+1)",
  "Look for a factor in all three terms.","The highest common numerical factor is 14. The smallest power shared is x.","Divide each term to get ~14x(2x^2-3x+1)~.","factorised");
ask("Exit · two conditions","An integer n must satisfy ~-3<n~ and ~2n+1\\le7~. Give the greatest possible n and the number of possibilities.","s8Both",[-3,3,0,1,2,0],[3,6],
  "Turn the second comparison into an upper limit.","Remove one and halve to get ~n\\le3~. Combine it with the strict lower test.","The integers −2 through 3 give six possibilities, ending at three.","ordered");

export const algebraCheckpointDeck=assemble(lowerLessons[99],groups,cards,{model:"s8Products",seed:[3,1,1,1,4,0,0]},{
  hook:"Two expressions agree at zero. How could one more trial expose an error, and what would prove they agree for every input?",
  objective:"Connect expressions, formulae, equations and inequalities through a design problem and a review of algebraic arguments.",
  success:"I can choose a representation, defend each transformation and improve a partial or incorrect solution.",
  codes:"8Ae.01 · 8Ae.02 · 8Ae.03 · 8Ae.04 · 8Ae.05 · 8Ae.06 · 8Ae.07 · TWM.07 · TWM.08",
  homework:"Create an adjustable rectangle with a fractional height rule. Find its perimeter rule and solve for a chosen perimeter. Give a partner an incorrect expansion and ask for a counterexample and a repair.",
  examples,notes:[
    ["Represent","An expression gives a value. A formula links variables. An equation can fix an unknown."],
    ["Reverse","Undo the last operation first and keep grouped terms together."],
    ["Distribute","Track signs and add powers of matching bases in a product."],
    ["Factorise","Remove all common factors and check by expanding."],
    ["Test","One failure disproves a universal claim. A valid algebraic argument explains every case."],
    ["Intervals","Test equality at both ends before listing allowed integers."]
  ]
});
