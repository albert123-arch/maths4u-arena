import {assemble,course} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";
import type {SequencesModel} from "./public-sequences-tools";

const {groups,cards,examples,section,ask}=lessonCards<SequencesModel>();
const patterns="sequences-patterns",linear="sequences-linear-nth",powers="sequences-simple-powers";
const higher="sequences-higher-differences",exponential="sequences-exponential",combined="sequences-combined-sequences";
const walk="sqWalk",pair="sqPair",line="sqLine",find="sqFind",diff="sqDiff",ratio="sqRatio",build="sqBuild",index="sqIndex",mix="sqMix";

section("A fixed change",patterns,4,[1,4],"Compare neighbours by subtraction. Use the same signed step going forwards and its opposite going backwards.",
  ["Crossing zero","In 9, 5, 1, −3 the change is −4. One more step gives −7. To recover the term before 9, add 4 and get 13."]);
ask("First three predictions","Continue 6, 11, 16, 21 by the same addition. Enter the next three terms in order.",walk,[6,1,5,4],[26,31,36],
  "Subtract 6 from 11.","Every gap is +5. Add 5 to 21 to get 26.","Two more steps give 31 and 36.","ordered");
ask("Below zero","A sequence starts 26, 19, 12, 5. Keep the same difference. What are the next three terms?",walk,[26,1,-7,4],[-2,-9,-16],
  "The signed difference is the next term minus the previous term.","19 − 26 = −7. Stepping from 5 by −7 gives −2.","Continue subtracting 7 for −9 and −16.","ordered");
ask("Missing middle term","A constant-step sequence contains consecutive terms −2, ?, 14. Find the missing number.",walk,[-2,1,8,2],6,
  "Count the gaps between the known terms.","The change of 16 covers two equal steps. Each step is 8.","Adding 8 to −2 gives 6.");
ask("Two empty spaces","The first four terms are −5, ?, ?, 16. The difference is constant. Fill both spaces in order.",walk,[-5,1,7,1],[2,9],
  "Four terms have three gaps.","The change of 21 is shared equally between three steps. The step is 7.","−5 + 7 = 2 and 2 + 7 = 9.","ordered");
ask("Recover the starting point","A sequence adds 9 each time and its fourth term is 22. Find the first term.",walk,[22,1,-9,1],-5,
  "Go backwards once for each gap.","There are three gaps between the first and fourth terms.","Subtract 3 × 9 from 22 to get −5.");
ask("A shrinking measurement","Compare a changing step. A strip measures 6 cm. Each new strip is half as long as the previous one. After 6 and 3, enter the next two lengths in centimetres.",walk,[6,10,0,2],"3/2,3/4",
  "Halving is a repeated operation even though the differences change.","Half of 3 is 3/2.","Half of 3/2 is 3/4.","ordered");
ask("Before the displayed terms","Three consecutive terms immediately before 1, 5, 9 are missing. The change is constant. Enter the three missing terms from earliest to latest.",walk,[1,1,-4,1],[-11,-7,-3],
  "Go back in steps of four, then reverse your list.","Immediately before 1 comes −3, then −7 and then −11 going backwards.","In forward order the terms are −11, −7, −3.","ordered");
ask("A signed step","Which description fits every neighbouring pair in 15, 9, 3, −3, −9?",walk,[15,1,-6,4],"A constant difference of −6",
  "Test the step that crosses zero.","Each term equals the previous term minus 6, including 3 − 6 = −3.","The common difference is −6.",["A constant difference of 6","A constant difference of −6","Divide by 3","Multiply by −1"]);

section("Multiply or divide",patterns,4,[11,17],"Test a common multiplier on every pair. A short list alone does not determine a unique continuation.",
  ["Check the sign","From 5 to −15 the multiplier is −3. From −15 to 45 it is again −3. The next term under this rule is −135."]);
ask("Tripling output","Continue 2, 6, 18 with the same multiplier. Give the next three values.",walk,[2,6,0,3],[54,162,486],
  "Divide each term by the one before.","6 ÷ 2 = 18 ÷ 6 = 3. Multiply 18 by 3 to get 54.","Next come 162 and 486.","ordered");
ask("Halve again","The sequence 80, 40, 20, 10 keeps the same multiplier. Enter the next three terms.",walk,[80,10,0,4],"5,5/2,5/4",
  "The multiplier is less than 1.","Divide 10 by 2 to get 5.","Continue halving for 5/2 and 5/4.","ordered");
ask("Alternate signs","Continue 6, −12, 24 with a constant multiplier. Enter the next three terms.",walk,[6,3,0,3],[-48,96,-192],
  "Divide signed numbers.","The ratio is −12 ÷ 6 = −2. Check that −12 × (−2) = 24.","The next terms are −48, 96 and −192.","ordered");
ask("A missing factor","The second term of a sequence with constant multiplier 4 is 12. Find the first term.",walk,[12,12,0,1],3,
  "Undo multiplication by four.","Four times the first term gives 12.","The first term is 12 ÷ 4 = 3.");
ask("Back and forth","Which operation repeated from 7 generates 7, −7, 7, −7, 7?",walk,[7,4,0,1],"Multiply by −1",
  "One operation must work in both directions.","Subtracting 14 works only from 7 to −7.","Multiplying by −1 changes the sign and keeps the size each time.",["Subtract 14","Add 14","Multiply by −1","Divide by 7"]);
ask("Find both neighbours","The second term is 6 and the fifth term is −48. The constant multiplier is negative. Find the third and fourth terms in order.",walk,[-3,3,0,2],[-12,24],
  "Three multiplications take 6 to −48.","The cube of the multiplier is −48 ÷ 6 = −8. Its cube root is −2.","The next two terms after 6 are −12 and 24.","ordered");
ask("Scale a photograph","The first print is 40 cm wide. Each later print is half the width of the previous one. Find the widths of prints three and four, in order.",walk,[40,10,0,1],[10,5],
  "Print one already has its stated width.","The widths start 40, 20, 10.","Print four has width 5 cm. Enter 10 then 5.","ordered");
ask("Identify the multiplier","The successive terms 2, −6, 18, −54 are generated by one multiplication. Find the multiplier.",walk,[2,2,0,1],-3,
  "Divide the second term by the first.","−6 ÷ 2 = −3.","Check the other pairs. −6 × (−3) = 18 and 18 × (−3) = −54.");
ask("Only two terms","A list begins 6, 12. What can be concluded about its third term if no rule is specified?",walk,[6,1,6,2],"It could be 18 by addition or 24 by doubling",
  "Compare +6 with ×2 in the lab.","Adding six repeatedly gives 6, 12, 18. Doubling gives 6, 12, 24.","Both match the data. More information is needed for a unique answer.",["It must be 18","It must be 24","It could be 18 by addition or 24 by doubling"]);

section("Changing steps",patterns,4,[18,23],"Recognise square, cube, triangle and Fibonacci-type patterns. Say what changes and which earlier terms you need.",
  ["Two starting terms","Start with 3 and 8. Adding the previous two gives 11, then 8 + 11 = 19, then 11 + 19 = 30."]);
ask("Use two terms","Starting with 2 and 5, add the previous two terms each time. The list begins 2, 5, 7, 12. Give the next three terms.",pair,[2,5,4],[19,31,50],
  "Use a moving pair.","7 + 12 = 19. Use 12 and 19 to get 31.","The third new term is 19 + 31 = 50.","ordered");
ask("An earlier term","A sequence adds the previous two terms. Its second and third terms are 7 and 6. Find its first term.",pair,[-1,7,2],-1,
  "The first two terms sum to 6.","If the first term is x, then x + 7 = 6.","Subtract 7 to obtain x = −1.");
ask("Rising differences","The terms start 5, 8, 12, 17. Increase the difference by 1 on every step. Enter the next two terms.",build,[3,1,5],[23,30],
  "Read the differences 3, 4, 5. The triangle in the lab also adds a row that grows by one each time.","The next differences are 6 and 7.","17 + 6 = 23 and 23 + 7 = 30.","ordered");
ask("Square stages","A pattern uses 4, 9, 16 and 25 dots in successive square arrays. Increase each side length by one dot each time. Give the next two counts.",index,[2,1,0,5],[36,49],
  "The last square is five dots wide.","The next squares have sides 6 and 7.","Their counts are 6² = 36 and 7² = 49.","ordered");
ask("Cubic list","The list of positive perfect cubes begins 1, 8, 27, 64. Enter the next two cubes.",index,[3,1,0,4],[125,216],
  "Which integer cubed gives 64?","64 = 4³, so use 5 and 6 next.","5³ = 125 and 6³ = 216.","ordered");
ask("Rows of dots","Rows contain 1, 2, 3, 4 and 5 dots. The whole triangle now contains 15 dots. Add three further rows one at a time. Enter the three new totals.",build,[3,1,5],[21,28,36],
  "Keep each earlier row.","Add 6 to 15 to get 21, then add 7 to get 28.","The eighth row gives 28 + 8 = 36.","ordered");
ask("Explain the change","The terms 3, 6, 11, 18, 27 follow the rule n² + 2, starting at n = 1. What happens to the difference from one term to the next?",diff,[1,0,2,2,3],"Add two to the previous difference",
  "Subtract successive terms to list the gaps.","The differences are 3, 5, 7 and 9.","Each difference is two larger than the previous one.",["The difference stays at three","Add two to the previous difference","Multiply the previous difference by two"]);
ask("Negative starting pair","Starting at −4, 3, each new term is the sum of its two predecessors. Find the next three terms in order.",pair,[-4,3,2],[-1,2,1],
  "Include the minus sign in the first sum.","−4 + 3 = −1. Then 3 + (−1) = 2.","Finally −1 + 2 = 1.","ordered");

section("From position to term",linear,5,[26,28],"For a linear sequence multiply the position n by the common difference. Adjust by a constant so the rule works at n = 1.",
  ["The first term is not the offset","For 8, 14, 20, 26 the step is 6. The list 6n starts at 6, so add 2. The rule 6n + 2 gives 26 at n = 4."]);
ask("Build a rule","Find the nth term of the linear sequence 9, 13, 17, 21, … . Give an expression in n.",line,[4,5,1],"4n+5",
  "Start with four times the position.","The step is 4. At n = 1 the value of 4n is 4, five short of 9.","Add 5. Check 4 × 4 + 5 = 21.","expression");
ask("Offset below zero","Find the nth term of the linear sequence 2, 9, 16, 23, … .",line,[7,-5,1],"7n-5",
  "Compare the first term with the common difference.","The list increases by 7. Subtract 5 from 7 to start at 2.","The rule is 7n − 5. It gives 23 when n = 4.","expression");
ask("A decreasing line","The sequence 17, 12, 7, 2, … continues with a constant difference. Give its nth term in n.",line,[-5,22,1],"22-5n",
  "Try a negative coefficient of n.","The step is −5. For −5n + b to start at 17, b must equal 22.","The rule 22 − 5n gives 12 at position 2.","expression");
ask("Distant value","A sequence starts 3, 11, 19, 27 and continues with a constant difference. Find its 80th term.",line,[8,-5,4],635,
  "Count the number of steps from position 1.","The change from term 1 to term 80 is 79 × 8 = 632.","Add the first value 3 to get 635.");
ask("Check the first position","A learner gives 5n + 12 as the rule for 12, 17, 22, 27, … . Select every expression giving the correct linear sequence.",line,[5,7,1],"5n + 7|12 + 5(n − 1)",
  "Substitute 1 first. Each expression must also have step 5.","5n + 12 starts at 17. The correct rule must start one step earlier.","5n + 7 and 12 + 5(n − 1) both simplify to the required rule.",["5n + 12","5n + 7","12 + 5(n − 1)","12n + 5"]);
ask("A first term of zero","The linear sequence 0, 6, 12, 18, … starts at position 1. Find the nth term.",line,[6,-6,1],"6n-6",
  "A first value of zero still has position 1.","There are n − 1 steps of size 6 from the first term.","The expression is 6(n − 1) = 6n − 6.","expression");
ask("Whole row of negatives","Find a rule in n for the linear sequence −7, −10, −13, −16, … .",line,[-3,-4,1],"-3n-4",
  "A step of −3 gives the coefficient of n.","At the first position, −3 must become −7, so subtract 4.","The nth term is −3n − 4.","expression");
ask("Given two positions","A linear sequence has term 4 equal to 25 and term 10 equal to 67. Find its nth term.",line,[7,-3,4],"7n-3",
  "Find the rise over six steps.","The step is (67 − 25) ÷ (10 − 4) = 7. At n = 4, 7n is 28.","Subtract 3 to obtain 25, so the rule is 7n − 3.","expression");
ask("Marathon markers","A path has marker 1 at 14 m, then a marker every 11 m. Find the distance in metres from the start to marker 45.",line,[11,3,1],498,
  "There are fewer gaps than markers.","The 44 gaps contribute 44 × 11 = 484 m.","The final position is 14 + 484 = 498 m.");

section("Does a number occur?",linear,4,[39],"Set the nth term equal to the target. A position must be a positive integer. Interpret an impossible solution in words.",
  ["One check is enough","For the rule 6n + 1, the target 100 would require n = 99/6 = 16.5. The values at 16 and 17 are 97 and 103, so the list skips 100."]);
ask("A target on the line","Which position of the sequence with nth term 9n − 7 contains the value 164?",find,[9,-7,164],19,
  "Undo the subtraction before dividing.","Solve 9n − 7 = 164, so 9n = 171.","The position is n = 19.");
ask("A number in the gap","A sequence has nth term 8n + 3. Is 122 a term?",find,[8,3,122],"No, the required position is between 14 and 15",
  "Try the two neighbouring whole positions.","The equation gives n = 119/8 = 14.875.","The terms 115 and 123 lie either side of 122. A fractional position is invalid.",["Yes, at position 15","No, the required position is between 14 and 15","Yes, at position 14"]);
ask("An integer that fails","A sequence begins at n = 1 with rule 4n + 15. Why is 15 missing?",find,[4,15,15],"The equation gives position zero",
  "Substitute the target into the rule.","4n + 15 = 15 gives 4n = 0.","The required n is 0 and the first permitted index is 1.",["The equation gives position zero","The equation has no real solution","Fifteen is the first term"]);
ask("Negative target","Find the position of −46 in the sequence with nth term 20 − 6n.",find,[-6,20,-46],11,
  "Keep the sign of the coefficient.","20 − 6n = −46 gives −6n = −66.","Divide by −6 to obtain n = 11.");
ask("First term above a boundary","The nth term is 12n − 7. Find the smallest position for which the term is greater than 125.",find,[12,-7,125],12,
  "An exact match does not meet a strict inequality.","12n − 7 > 125 means n > 11.","Position 11 gives 125. Position 12 gives 137 and is the first above 125.");
ask("Last positive term","The nth term of a sequence is 38 − 4n. Enter the position of the last positive term, then its value.",find,[-4,38,0],[9,2],
  "Solve the strict inequality for n.","38 − 4n > 0 means n < 9.5. The last permitted position is 9.","At position 9 the value is 38 − 36 = 2.","ordered");
ask("Choose every member","Select all the numbers belonging to the sequence 11n − 4 for positive integer n.",find,[11,-4,73],"7|73|106",
  "Add four, then test for a positive multiple of eleven.","7, 73 and 106 give positions 1, 7 and 10.","−4 requires zero and 74 gives a fractional position.",["−4","7","73","74","106"]);
ask("Two matching entries","At which position do the linear sequences 3n + 8 and 5n − 14 have the same term?",find,[2,-22,0],11,
  "Set the two expressions equal.","3n + 8 = 5n − 14 reduces to 2n = 22.","They meet at n = 11, with value 41.");
ask("Count the terms","A sequence starts at 5 and increases by 6. How many terms have value at most 200?",find,[6,-1,200],33,
  "Include the first value and any exact endpoint.","The rule is 6n − 1. The inequality 6n − 1 ≤ 200 gives n ≤ 33.5.","Positions 1 through 33 qualify. Term 33 is 197 and the next is 203.");
ask("A fixed value","A sequence is defined by a zero step and first value −3. Which positive positions give −3?",find,[0,-3,-3],"Every positive integer",
  "Write the position rule before solving.","The nth term is 0n − 3 = −3.","Every permitted position gives the same value.",["Only 1","No position","Every positive integer"]);

section("Compare with squares and cubes",powers,4,[49],"Compare the terms with familiar powers of their positions. Check a proposed rule at more than one position.",
  ["A scaled square","The terms 5, 11, 21, 35 exceed 2n² by 3 at every shown position. Assuming this form continues, the nth term is 2n² + 3."]);
ask("Subtract the squares","The sequence 6, 9, 14, 21, … follows a square-number rule with a constant added. Give its nth term.",diff,[1,0,5,2,1],"n^2+5",
  "Compare with 1, 4, 9, 16.","Each value is five more than the corresponding square.","The rule is n² + 5.","expression");
ask("Twice the square","Find a rule of the form ~an^2+b~ for −1, 5, 15, 29, … .",diff,[2,0,-3,2,1],"2n^2-3",
  "The first difference between consecutive squares is 3.","The change of 6 from −1 to 5 is twice 3. Compare the sequence with 2, 8, 18, 32.","Subtract 3 from each doubled square. The rule is 2n² − 3.","expression");
ask("A falling square sequence","A rule of the form ~an^2+b~ gives 19, 16, 11, 4, … . Find the nth term.",diff,[-1,0,20,2,2],"20-n^2",
  "Add each square to its matching term.","19 + 1 = 16 + 4 = 11 + 9 = 20.","Subtract n² from 20 to obtain 20 − n².","expression");
ask("Where is 199?","The nth term is 3n² + 7. Which position gives 199?",diff,[3,0,7,2,4],8,
  "Isolate the square first.","3n² = 192 gives n² = 64.","Only the positive root is a valid position, so n = 8.");
ask("Shift a cubic","The terms 5, 12, 31, 68, … differ from the positive cubes by one fixed amount. Find the nth term.",diff,[1,0,4,3,1],"n^3+4",
  "Write 1, 8, 27 and 64 underneath the terms.","Every listed term exceeds its cube by 4.","The rule is n³ + 4.","expression");
ask("Scale the cubes","A sequence of the form ~an^3+b~ begins 1, 15, 53, 127. Find its nth term.",diff,[2,0,-1,3,1],"2n^3-1",
  "Compare the first change with 8 − 1.","The first increase of 14 is twice the cube increase of 7. Double the cubes to get 2, 16, 54, 128.","Subtract 1 to give 2n³ − 1.","expression");
ask("A term far along","A sequence has nth term 4n² − 11. Find its twentieth term.",diff,[4,0,-11,2,20],1589,
  "Square the position before multiplying.","20² = 400 and 4 × 400 = 1600.","Subtract 11 to get 1589.");
ask("Cubes with a ceiling","The nth term is 30 − n³. Give the last positive term and then the first negative term.",diff,[-1,0,30,3,3],[3,-34],
  "Which consecutive cubes lie on either side of 30?","The neighbouring cubes are 27 and 64.","Subtract to get 30 − 27 = 3 and 30 − 64 = −34.","ordered");
ask("Spot the false check","A learner proposes 3n² + 2 for 5, 14, 29, 49. Enter the first position where it fails and the value predicted there.",diff,[3,0,2,2,1],[4,50],
  "Test each position, starting at 1.","The rule gives 5, 14 and 29 at positions 1, 2 and 3.","At position 4 it predicts 3 × 16 + 2 = 50 instead of 49.","ordered");
ask("Compare two power lists","At position 6, by how much does n³ + 2 exceed 2n² + 2?",index,[3,1,2,6],144,
  "The equal offsets cancel.","At n = 6 the values are 218 and 74.","Subtract 74 from 218 to get 144.");

section("Fractions and repeated factors",exponential,4,[55,59],"Read the numerator and denominator separately. For a constant multiplier, count the multiplications from position 1. The exponential rules extend the Core patterns.",
  ["A multiplier of three","For 4, 12, 36, … the first value is 4. At position n there have been n − 1 multiplications by 3. The rule is ~4\\times 3^{n-1}~."]);
ask("Two moving parts","The numerators in 3/5, 5/8, 7/11, 9/14, … rise by 2. The denominators rise by 3. Find the eighth term.",ratio,[2,1,3,2,4],"17/26",
  "Count seven changes from the first fraction.","The numerator is 3 + 7 × 2 = 17. The denominator is 5 + 7 × 3 = 26.","The eighth fraction is 17/26.");
ask("Match the fraction rule","A sequence begins 2/3, 3/5, 4/7, 5/9. Both the numerator and denominator continue linearly as displayed. Select the nth term.",ratio,[1,1,2,1,1],"(n + 1)/(2n + 1)",
  "Test the top and bottom rules separately.","The top is one more than the position. The bottom is one more than twice the position.","The rule is ~(n+1)/(2n+1)~.",["(n + 1)/(2n − 1)","2n/(3n)","(n + 1)/(2n + 1)"]);
ask("Simplification hides a rule","The unreduced terms are 2/4, 4/6, 6/8, 8/10. Both parts continue with the same step of two. Give the term at position 11 in simplest form.",ratio,[2,0,2,2,4],"11/12",
  "Build the original term before simplifying.","The term at 11 is 22/24.","Divide both parts by 2 to obtain 11/12.","simplest");
ask("Exponential position","The nth term is ~7\\times2^{n-1}~. Find the seventh term.",walk,[7,5,0,7],448,
  "At position seven the exponent is six.","Six doublings give the multiplier 2⁶ = 64.","7 × 64 = 448.");
ask("Choose a power rule","Select every expression generating 9, 27, 81, 243, … with common multiplier 3.",walk,[9,6,0,1],"~9\\times3^{n-1}~|~3^{n+1}~",
  "At position 1 the term must equal 9.","The starting term is 9 = 3² and there are n − 1 further factors of 3.","Adding exponents gives ~9\\times3^{n-1}=3^{n+1}~.",
  ["~9\\times3^n~","~9\\times3^{n-1}~","~3^{n+1}~","~3^{2n}~"]);
ask("A decreasing ratio","A sequence starts at 81 and each term is one third of the previous one. Give its sixth term.",walk,[81,11,0,4],"1/3",
  "There are five divisions between terms 1 and 6.","The first five values are 81, 27, 9, 3 and 1.","Dividing once more gives 1/3.");
ask("Power in reverse","A sequence starts at 5 and doubles at every step. At which position does 640 occur?",walk,[5,5,0,2],8,
  "Divide out the first value.","640 ÷ 5 = 128 = 2⁷. This represents seven doublings.","Including the first term gives position 8.");

section("Extended · successive differences",higher,4,[65],"Subtract consecutive terms and repeat. A quadratic with leading coefficient a has constant second difference 2a. For a cubic the third difference is 6a.",
  ["Subtract the square part","For 6, 13, 24, 39 the first differences are 7, 11, 15. Second differences are 4, so subtract 2n². The remainder 4, 5, 6, 7 is n + 3. The rule is 2n² + n + 3."]);
ask("Work through two rows","A quadratic sequence starts 4, 12, 24, 40, 60. Give its first two first differences and then the constant second difference.",diff,[2,2,0,2,1],[8,12,4],
  "Each difference uses the next value minus the current value.","The first two gaps are 12 − 4 = 8 and 24 − 12 = 12.","The difference between the gaps is 4, which continues across the row of second differences.","ordered");
ask("Remove the leading term","A quadratic sequence starts 7, 16, 29, 46, 67. Find its nth term.",diff,[2,3,2,2,1],"2n^2+3n+2",
  "Find the second difference and halve it.","The gaps are 9, 13, 17, 21. Their change is 4, so subtract 2n².","The remainders 5, 8, 11, 14, 17 give 3n + 2. Add back 2n² to get 2n² + 3n + 2.","expression");
ask("A negative second difference","A quadratic list begins 9, 12, 13, 12, 9. Find the rule in n.",diff,[-1,6,4,2,1],"-n^2+6n+4",
  "The first differences are 3, 1, −1, −3.","The second difference is −2, so the square coefficient is −1. Add n² to the terms.","This leaves 10, 16, 22, 28, 34 or 6n + 4. The rule is −n² + 6n + 4.","expression");
ask("A third row","A cubic sequence begins 3, 13, 35, 75, 139. Find the constant third difference and the coefficient of n³, in order.",diff,[1,3,-1,3,1],[6,1],
  "Use all five terms to check two third differences.","The first differences are 10, 22, 40, 64. The next row is 12, 18, 24.","Both third differences equal 6. Divide by 6 to obtain a leading coefficient of 1.","ordered");
ask("Residual after cubes","A cubic sequence starts 6, 18, 54, 126, 246. Find its nth term.",diff,[2,-2,6,3,1],"2n^3-2n+6",
  "Calculate differences until the row is constant.","First differences are 12, 36, 72, 120. Second differences are 24, 36, 48. Third differences are 12, giving coefficient 2.","Subtract 2n³. The remainder 4, 2, 0, −2, −4 gives 6 − 2n. Hence the rule is 2n³ − 2n + 6.","expression");
ask("Extend a quadratic table","A quadratic sequence begins 2, 13, 30, 53. Use differences to find its fifth and sixth terms.",diff,[3,2,-3,2,1],[82,117],
  "The first differences are 11, 17 and 23.","Increase by 6 to find the next two gaps, 29 and 35.","53 + 29 = 82 and 82 + 35 = 117.","ordered");

section("Extended · link two sequences",combined,4,[72],"Combine terms at the same position. Use differences or ratios to identify the parts and test the result.",
  ["Pair corresponding terms","Sequence A has rule n² and B has rule 3n − 2. The sum has rule n² + 3n − 2. At n = 4 it is 16 + 10 = 26."]);
ask("Sum of two lists","The nth terms of two sequences are 4n − 3 and 2n + 8. Find an expression for the sum of the terms at position n.",mix,[4,4,2,5,1],"6n+5",
  "Match both terms at the same n.","Add the n terms to get 6n. The constants give −3 + 8 = 5.","The rule is 6n + 5.","expression");
ask("A square minus a line","Subtract the nth term of 5n − 4 from the nth term of 2n² + 1. Give an expression in n.",mix,[1,2,-5,5,2],"2n^2-5n+5",
  "Use brackets around the whole second expression.","2n² + 1 − (5n − 4) becomes 2n² + 1 − 5n + 4.","Collect the constants to obtain 2n² − 5n + 5.","expression");
ask("A hidden doubling pattern","The term at position n is ~2^n+3n~. Give the fourth and fifth terms, in order.",mix,[3,1,3,0,4],[28,47],
  "Read 2 to the power n separately from three times n.","At 4, the value is 16 + 12 = 28.","At 5, the value is 32 + 15 = 47.","ordered");
ask("Undo the extra term","A sequence begins 5, 9, 15, 25, 43. Subtract 2n + 1 at each position. Find the first three terms of the sequence left over.",mix,[3,1,2,1,1],[2,4,8],
  "The added line contributes 3, 5 and 7 at the first positions.","Subtract to get 5 − 3 = 2, 9 − 5 = 4 and 15 − 7 = 8.","These are successive powers of 2.","ordered");
ask("Compare at the same position","Find the smallest positive integer n for which ~2^n~ is greater than ~5n~.",mix,[3,1,-5,0,1],5,
  "Look for the first positive value of the difference.","At n = 1, 2, 3, 4 the powers 2, 4, 8, 16 are all below 5, 10, 15, 20.","At n = 5, 32 exceeds 25. This is the first such position.");
ask("Terms in a quotient","The rule is ~(3n-1)/(n+4)~. Find the position of the value 2.",ratio,[3,-1,1,4,1],9,
  "Multiply both sides by the positive denominator.","3n − 1 = 2(n + 4) gives 3n − 1 = 2n + 8.","Hence n = 9. The fraction is 26/13 = 2.");
ask("A square and a cube","The nth term of A is n³ and the nth term of B is n². Find the sum of the two terms at position 5, then the difference A minus B there.",index,[3,1,0,5],[150,100],
  "Use the same position for both powers.","The values are 125 and 25 at position 5.","Their sum is 150 and their difference is 100.","ordered");

section("Build a growing row",linear,4,[75,79],"Use a diagram to explain the coefficient of n and the fixed end pieces. Count shared sides only once.",
  ["Joining frames","One square frame uses four sticks. Joining a second frame along one whole side adds three sticks. A row of n frames needs 4 + 3(n − 1) = 3n + 1 sticks."]);
ask("Read the joins","Four unit squares share sides in a straight row. Each side uses one stick. Give the number of sticks and the number of sides shared between neighbours.",build,[1,1,4],[13,3],
  "Count the top, bottom and vertical sticks separately.","There are four top, four bottom and five vertical sticks, giving 13.","Three of the vertical sticks are shared.","ordered");
ask("Explain the fixed end","A row of n squares has n top sticks, n bottom sticks and n + 1 vertical sticks. Give the total as a formula in n.",build,[1,1,5],"3n+1",
  "Add all three counts.","n + n + (n + 1) includes each stick once.","The simplified rule is 3n + 1.","expression");
ask("Unused sticks","A student has 80 sticks and uses as many as possible to form a straight row of complete unit squares sharing sides. Give the number of squares and the number of unused sticks.",build,[1,1,7],[26,1],
  "Set aside one end stick, then count groups of three.","After one end stick, 79 sticks remain. These make 26 complete groups of three.","The row uses 3 × 26 + 1 = 79 sticks, leaving 1.","ordered");
ask("Add a gap","A row of 11 joined squares is split into two separate straight rows, still using 11 complete squares. How many extra sticks are needed if each row must have both ends closed?",build,[1,1,6],1,
  "Which shared side stops being shared?","A single row has one fixed end contribution in 3n + 1. Two rows have two such contributions.","One extra stick replaces the lost shared side.");
ask("Table seats","A straight row of square tables has one seat on each exposed edge. There are no seats along joined edges. Write the number of seats for n tables.",build,[2,1,4],"2n+2",
  "Count the long sides and the two ends.","The long sides give n seats each. Together the two ends give two more.","This gives 2n + 2 seats.","expression");
ask("A dinner for thirty","Tables are joined in one straight row with one seat on each exposed edge. How many square tables provide exactly 30 seats?",build,[2,1,8],14,
  "Remove the two end seats from the total.","The remaining 28 seats are shared equally along the two sides.","There must be 14 tables.");
ask("Two rows at a party","There are 18 square tables. Compare one straight row of all 18 with three separate straight rows of six. Each exposed edge seats one person. How many more seats do the three rows provide?",build,[2,1,6],4,
  "Each separate row has two end seats.","A single row seats 38. Three rows each seat 14, for a total of 42.","The increase is 42 − 38 = 4 seats.");
ask("Explain an impossible total","A straight row of square tables seats one person on each exposed edge. Which totals are impossible for any positive whole number of tables? Select all that apply.",build,[2,1,3],"2|19|31",
  "The formula is 2n + 2. Think about parity and the smallest value.","Every total is even and the smallest is 4.","Two is too small, while 19 and 31 are odd. The other totals are possible.",["2","4","18","19","31"]);
ask("Compare rows","At what positive position n does a row of n joined squares use exactly as many sticks as there are seats around a row of n square tables? Use one stick per unit edge and one seat per exposed table edge.",build,[2,1,1],1,
  "Set the two counts equal.","3n + 1 = 2n + 2 gives n = 1.","At that position the two counts are both 4.");

section("Arrays and borders",combined,4,[89],"Look for rectangles, paired triangles and edges. Explain the rule geometrically before simplifying it.",
  ["A rectangle with a strip","An array n dots high and n + 2 dots wide consists of an n by n square and two extra columns. Both n(n + 2) and n² + 2n count it."]);
ask("Pair two triangles","A triangular array has rows of 1 through 7 dots. Two copies fit into a 7 by 8 rectangle. Find the number of dots in one copy.",build,[3,1,7],28,
  "The rectangle contains both copies.","There are 7 × 8 = 56 dots in the pair.","One copy contains 56 ÷ 2 = 28 dots.");
ask("Next layer","A dot triangle has n rows containing 1, 2, …, n dots. Select every correct expression for its total.",build,[3,1,5],"n(n + 1)/2|(n² + n)/2",
  "Two copies can form one rectangle.","The rectangle has n rows and n + 1 columns, so one triangle has n(n + 1)/2 dots.","Expanding the numerator gives the equivalent expression (n² + n)/2.",["n²/2","n(n + 1)/2","(n² + n)/2","n(n − 1)/2"]);
ask("Evaluate a rectangle","At stage n a rectangle has n rows of n + 3 dots. Find its number of dots at stage 12.",build,[4,3,5],180,
  "Use the rule beyond the displayed diagram.","At stage 12 the width is 15.","There are 12 × 15 = 180 dots.");
ask("Extra columns","An array at stage n has n rows, each containing four more dots than the number of rows. Give the total as an expression in n.",build,[4,4,4],"n^2+4n",
  "Split off four columns.","A square accounts for n² dots. The four columns each contain n dots.","The total is n² + 4n.","expression");
ask("A thickening array","A rectangle at stage n has n rows and n + 2 columns. How many more dots are there at stage 8 than at stage 7?",build,[4,2,7],17,
  "Compute both totals or count the new column and row.","The totals are 7 × 9 = 63 and 8 × 10 = 80.","The increase is 17 dots.");
ask("A hollow square","A border has n + 2 dots along each side, including both corners. Give the total number of distinct dots as a rule in n.",build,[5,1,4],"4n+4",
  "Set aside all four corners.","Between the corners there are n dots on each of four edges.","Count 4n edge dots and four corners to obtain 4n + 4.","expression");
ask("Find the stage from a border","The perimeter of a square array has 84 distinct dots. Each side has n + 2 dots, including both endpoints. Find n.",build,[5,1,6],20,
  "Using all four side totals counts every corner twice.","There are 4(n + 2) − 4 = 4n + 4 distinct dots.","4n + 4 = 84 gives n = 20.");
ask("Cross and border","A cross has one centre dot and four arms of n dots each. A square border has n + 2 dots per side including the corners. By how many dots does the border exceed the cross at the same stage?",build,[6,1,5],3,
  "Write each total with four groups of n.","The border has 4n + 4 dots and the cross has 4n + 1.","Subtracting cancels the variable parts and leaves 3.");

section("Extended · read a subscript",combined,4,[92,96],"The small number below the letter identifies a position. Distinguish a change in position from a change in value.",
  ["Next term or next number?","If ~T_n=3n+2~, then ~T_4=14~ and ~T_5=17~. Adding one to the value gives ~T_4+1=15~. The expression ~T_{4+1}~ asks for 17."]);
ask("Two different instructions","Let ~T_n=4n-3~. Find ~T_6~, ~T_{6+1}~ and ~T_6+1~, in that order.",index,[1,4,-3,6],[21,25,22],
  "Identify exactly where the plus sign appears.","The first two subscripts are 6 and 7. Their values are 21 and 25.","Adding 1 to the sixth value gives 22.","ordered");
ask("Skip one place","If ~A_n=2n^2+1~, calculate ~A_5-A_3~.",index,[2,2,1,3],32,
  "Find the two terms before subtracting.","The fifth term is 2 × 25 + 1 = 51. The third is 2 × 9 + 1 = 19.","The difference is 32.");
ask("A subscript with a product","For ~B_n=7-2n~, write ~B_{3n}~ as an expression in n.",index,[1,-2,7,3],"7-6n",
  "Replace the position by 3n.","The expression becomes 7 − 2(3n).","This simplifies to 7 − 6n.","expression");
ask("A subscript with a sum","For ~U_n=5n+9~, give an expression in n for ~U_{n+2}~.",index,[1,5,9,2],"5n+19",
  "Replace n by the whole bracket n + 2.","5(n + 2) + 9 = 5n + 10 + 9.","The result is 5n + 19.","expression");
ask("Neighbouring squares","Let ~T_n=n^2+4~. Find an expression for ~T_{n+1}-T_n~.",index,[2,1,4,3],"2n+1",
  "Expand the square of n + 1 first.","The difference is ~(n+1)^2+4-(n^2+4)~.","The n² terms and constants 4 cancel, leaving 2n + 1.","expression");
ask("Previous position","For ~V_n=3n^2-2~ and ~n>1~, give an expression for ~V_{n-1}~.",index,[2,3,-2,4],"3n^2-6n+1",
  "Use brackets before squaring.","The new expression is ~3(n-1)^2-2~.","Expand to obtain 3n² − 6n + 3 − 2 = 3n² − 6n + 1.","expression");
ask("A double index","If ~P_n=n^2~, which expression is always equal to ~P_{2n}~ for positive integers n?",index,[2,1,0,2],"~4P_n~",
  "The entire position is squared.","~P_{2n}=(2n)^2=4n^2~.","This is four times ~P_n~.",["~2P_n~","~P_n+2~","~4P_n~","~P_n^2~"]);
ask("Use a recursion","A sequence has ~R_1=4~ and ~R_{n+1}=R_n+7~. Enter ~R_2~, ~R_3~ and ~R_4~.",walk,[4,1,7,1],[11,18,25],
  "Use the previous value each time.","Start at 4 and add 7 to reach 11, then 18.","Adding 7 again gives 25.","ordered");
ask("Sum of neighbours","A sequence satisfies ~F_1=1~, ~F_2=4~ and ~F_{n+2}=F_{n+1}+F_n~. Find ~F_6~.",pair,[1,4,2],23,
  "Generate one new position at a time.","After 1 and 4 come 5 and 9.","The fifth term is 14 and the sixth is 14 + 9 = 23.");

section("Extended · work backwards",higher,4,[102],"Use given terms to form equations. Verify the resulting rule and reject indices that do not belong to the sequence.",
  ["Two unknown constants","For ~T_n=an^2+b~, the conditions ~T_1=6~ and ~T_2=15~ give a + b = 6 and 4a + b = 15. Subtraction gives a = 3, then b = 3."]);
ask("Choose the allowed index","For ~T_n=2n^2-5~, which position gives 93?",index,[2,2,-5,4],7,
  "The index starts at 1.","2n² − 5 = 93 gives n² = 49.","Although the equation has two roots, only n = 7 is a position.");
ask("Two unknowns","The sequence ~T_n=an^2+b~ has ~T_2=17~ and ~T_4=53~. Find a and b, in order.",diff,[3,0,5,2,2],[3,5],
  "Write one equation for each subscript.","4a + b = 17 and 16a + b = 53. Subtraction gives 12a = 36.","So a = 3 and b = 17 − 12 = 5.","ordered");
ask("Cubic constants","Let ~C_n=an^3+b~. Given ~C_1=6~ and ~C_3=58~, enter a and b in order.",index,[3,2,4,1],[2,4],
  "The cube of 3 is 27.","The equations are a + b = 6 and 27a + b = 58. Subtract to get 26a = 52.","Thus a = 2 and b = 4.","ordered");
ask("Is there enough information?","You know only that ~L_n=an+b~ and ~L_5=31~. Select every possible pair (a, b).",line,[6,1,5],"(6, 1)|(5, 6)|(7, −4)",
  "Substitute each pair into 5a + b.","The pairs (6, 1), (5, 6) and (7, −4) all give 31.","The pair (7, 4) gives 39. A single condition does not fix both constants.",["(6, 1)","(5, 6)","(7, 4)","(7, −4)"]);
ask("Which term is a cube away?","A sequence has ~C_n=n^3+9~. Which position contains 352?",index,[3,1,9,3],7,
  "Subtract the offset before taking a root.","n³ = 352 − 9 = 343.","Since 7³ = 343, the required position is 7.");
ask("Linear and reciprocal parts","For ~T_n=an+b/n~, the first two terms are 8 and 10. Find a and b, in order.",ratio,[0,4,1,0,1],[4,4],
  "Write a + b = 8 and 2a + b/2 = 10. Use the fraction lab for the b/n part once you know b.","Double the second equation to get 4a + b = 20. Subtract the first to get 3a = 12.","Therefore a = 4 and b = 4. Check the second term, 8 + 2 = 10.","ordered");
ask("A shifted position","For ~S_n=6n-7~, solve ~S_{k+2}=77~ for the positive integer k.",find,[6,5,77],12,
  "First find the subscript of the term 77.","6(k + 2) − 7 = 77 gives 6(k + 2) = 84, so k + 2 = 14.","Hence k = 12.");
ask("A zero in the list","The nth term is ~n^2-5n-14~. Find the position of the zero term.",diff,[1,-5,-14,2,3],7,
  "Factorise the quadratic and test both roots.","~n^2-5n-14=(n-7)(n+2)~. The two roots are 7 and −2.","Only the positive integer 7 is an index.");
ask("First strict exceedance","For the rule ~T_n=3n^2+2~, find the first position with ~T_n>245~. Give the position and the term, in order.",index,[2,3,2,8],[10,302],
  "Check equality before moving to the next position.","3n² + 2 > 245 implies n² > 81. At n = 9 the term is exactly 245.","The first possible position is 10, giving 302.","ordered");

section("Exit check",linear,7,[110,111,112],"Explain a direct rule, use a diagram and locate a term from a nonlinear sequence.");
ask("Exit · a signed rule","Give the nth term of the linear sequence 11, 7, 3, −1, … .",line,[-4,15,1],"15-4n",
  "Start with the common difference.","The difference is −4. At position 1, −4 needs an offset of 15 to give 11.","The rule is 15 − 4n.","expression");
ask("Exit · count the corners","A square border has n + 2 dots along each side, including the corners. How many distinct border dots does stage 14 contain?",build,[5,1,4],60,
  "Each corner is on two sides.","Each side contains 16 dots. The four side counts total 64.","Remove four duplicate corners to obtain 60.");
ask("Exit · find the position","A sequence has ~T_n=2n^2+3~. What is the position of the term 291?",index,[2,2,3,3],12,
  "Isolate n².","2n² = 288 gives n² = 144.","The position must be positive, so n = 12.");

export const sequencesDeck=assemble(course[47],groups,cards,{model:build,seed:[2,1,3]},{
  hook:"Three square tables in a line have eight seats. Could you predict the number for 100 tables without drawing the entire room?",
  objective:"Continue a pattern, link positions and values and explain rules for linear, quadratic, cubic and exponential sequences.",
  success:"I can justify a rule using steps, differences or the parts of a shape. I can test a position and explain why an index must be a positive integer.",
  codes:"C2.7 / E2.7 · C1.1 / E1.1",
  homework:"Draw stages 1, 2 and 3 of a growing pattern of your own. Label the part that changes. Write and check a rule for position n. Name a number your sequence skips and justify your choice. For a challenge, add a second pattern and describe the combined rule.",
  examples,
  notes:[
    ["Position","The first position is n = 1 unless another convention is stated. A term is the value at a position. In ~T_n~, the subscript is the position."],
    ["Two kinds of rule","A term-to-term rule uses earlier values. A direct rule uses the position. A few terms can fit several patterns, so state the pattern you are assuming."],
    ["Linear","With first term a and fixed difference d, there are n − 1 steps to reach the nth term. Its value is ~a+(n-1)d~."],
    ["Special lists","Square and cube numbers are n² and n³. Triangular numbers count rows of lengths 1 to n. A Fibonacci-type rule adds the previous two terms."],
    ["Extended · differences","For a quadratic the second difference is twice the leading coefficient. For a cubic the third difference is six times the leading coefficient. Subtract the leading part and analyse what remains."],
    ["Extended · ratios","With first term a and non-zero multiplier r, ~T_n=ar^{n-1}~. Multiplying by a negative number can reverse the sign each time."]
  ]
});
