import {assemble,type Model} from "./public-lesson";
import {lowerLessons} from "./public-lower-lessons";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<Model>();
const reader="lower-0862-s9-number-types";

const sets="s8NumberSets",root="s9SignedRoot",law="s9RadicalLaw",grid="s9RootCards",figure="s9RootFigure";
const rational="Rational",irrational="Irrational",outside="Outside the real numbers";
const types=[rational,irrational,outside],families=["Natural","Integer",rational,irrational,"Real"];
section("Read the whole decimal rule",reader,10,[1,5,8,9],
  "A rational number is a quotient of integers with a non-zero denominator. Its decimal terminates or eventually repeats. Division can only have finitely many remainders. A repeated remainder forces a repeated tail. Every real number outside this family is irrational. Here the natural numbers start at 1.",
  ["A recurring tail","Let ~x=0.1\\overline{6}~. Then ~100x-10x=16.666\\ldots-1.666\\ldots=15~. Hence ~x=15/90=1/6~. This same subtraction works with any fixed repeating block."]);
ask("Every family that fits","Select all the sets containing ~-48/6~.",sets,[-48,6,0],"Integer|Rational|Real",
  "Divide before placing the point.","The quotient is −8. It is a negative integer and equals ~-8/1~.","It belongs to the integers, the rationals and the reals. The natural numbers here start at 1.",families);
ask("Finite places","Write 0.0375 as a fraction in lowest terms. Explain why its four decimal places cannot make it irrational.","rnEnd",[15,400], "3/80",
  "Write the final digit in the ten-thousandths column.","The exact fraction is ~375/10000~.","Divide both integers by 125 to get ~3/80~. A finite decimal always has a power of ten as a possible denominator.");
ask("The zero boundary","Choose all the sets here containing ~0/13~. Use the lesson convention for natural numbers.",sets,[0,13,0],"Integer|Rational|Real",
  "The restriction on a fraction concerns its denominator.","Zero is an integer. The expression gives a valid ratio because 13 is non-zero.","It is rational and real. It lies below the first natural number in this convention.",families);
ask("A permanent rhythm","After the decimal point, write a 7 followed by two zeros, then repeat that three-digit block forever. Classify the number.","rnPattern",[7,2,0,4],rational,
  "Write a bar over the smallest repeating block.","The number is ~0.\\overline{700}~.","Subtracting x from 1000x gives 700. Thus ~x=700/999~ is rational.",types);
ask("A rhythm that changes","Start with a 7 after the decimal point. Put one zero between the first two sevens, two between the next two and keep increasing the gap by one forever. Classify the number and rule out any fixed period.","rnPattern",[7,1,1,5],irrational,
  "Imagine a repeating block of length 50. Could it contain a 7 and still leave a gap of 100 zeros?","Sevens keep appearing, so the expansion cannot terminate. Any repeating tail must include a 7 in its repeating block.","The gaps eventually exceed every proposed block length. There is no recurring tail. The number is irrational.",types);
ask("A sign under control","Evaluate ~\\sqrt{(-11)^2}~. Why does the root symbol give just one result?","s8UndoPower",[-11,2,0],11,
  "Square before taking the principal root.","The square is 121. Both 11 and −11 solve ~x^2=121~.","The square root symbol selects the non-negative solution, 11.");
ask("An exact decimal root","Compute ~\\sqrt{0.49}~ exactly. Give its value as a decimal.","rnRoot",[49,100,1],0.7,
  "Convert the decimal under the root to hundredths.","We have ~\\sqrt{49/100}=7/10~.","The root is exactly 0.7. Squaring gives 0.49.");
ask("Catch the remainder","Use long division on ~5/13~. How many digits form the shortest repeating block? Find the first time the starting remainder returns.","rnDivide",[5,13,2],6,
  "Begin at 5 and record the remainder after each step.","After multiplying by ten and dividing, the successive remainders are 11, 6, 8, 2, 7 and 5.","The first return is after six digits. The block is 384615.");
ask("Trap a root","Find the consecutive tenths strictly enclosing ~\\sqrt{37}~. Enter the lower one first. Explain why the root is irrational. As a further test, bracket the cube root of 37 between consecutive integers on paper.","rnBetween",[37,59,62],[6,6.1],
  "Test tenths close to 6 by squaring.","We have ~6^2=36<37<37.21=6.1^2~.","The interval is (6.0, 6.1). The integer 37 is a non-square, so its square root is irrational. For the extension, ~3^3<37<4^3~ puts ~\\sqrt[3]{37}~ between 3 and 4.","ordered");

section("A display is evidence of size",reader,9,[10,12,14,16],
  "For a non-negative integer n, its square root is rational exactly when n is a square. If a fraction in lowest terms squares to an integer, its squared denominator must be 1, since the squared numerator and denominator still have no common factor. So a rational square root of an integer must itself be an integer. The word surd describes a root that remains irrational.",
  ["A short screen","The calculator may show 2.646 for ~\\sqrt7~. The displayed decimal is ~2646/1000~, but 7 lies strictly between 4 and 9. The original root is irrational. Changing the display length cannot change the exact number."]);
ask("Rounded to a whole number","A display set to zero decimal places shows 8 for ~\\sqrt{65}~. Classify the exact starting value.",root,[65,0,0],irrational,
  "Square the rounded value.","The square of 8 is 64, and ~64<65<81~.","The root of 65 is irrational even though the rounded display shows an integer.",types);
ask("Can a multiplier rescue it?","Classify ~5\\sqrt{13}~. Explain how dividing a proposed rational answer by 5 tests your claim.",law,[25,13,1,0,0],irrational,
  "Five is non-zero and rational.","The square root of 13 is irrational. If the product were rational, dividing it by 5 would be rational.","That would make ~\\sqrt{13}~ rational, which is impossible.",types);
ask("Reduce the fraction first","Classify ~\\sqrt{98/50}~ after simplifying the fraction under the radical.","rnRoot",[98,50,2],rational,
  "Look for a common factor in 98 and 50.","The fraction reduces to ~49/25~. Both parts are perfect squares.","The positive root is ~7/5~. Inspecting the unreduced numbers alone can mislead.",types);
ask("Real but beyond fractions","Which entries lie on the real number line but cannot be written as fractions of integers? Select all that fit. Use the fact that π is irrational.",root,[27,4,0],"π|√27",
  "A root of a positive number is real. Test whether its radicand is a square.","The terminating number 3.142 is rational and ~\\sqrt{36}=6~. The number 27 lies strictly between 25 and 36.","Both π and ~\\sqrt{27}~ are irrational real numbers.",["π","3.142","√27","√36"]);
ask("Below zero inside","Classify ~\\sqrt{-16}~ in the real number system. Try squaring both 4 and −4 before answering.",root,[-16,2,0],outside,
  "Which sign is possible when a real number is squared?","Both candidates square to 16. Every real square is non-negative.","There is no real square root of −16. The labels rational and irrational describe real numbers only.",types);
ask("A sign outside","Classify ~-\\sqrt{81}~ and compare it with a root containing a negative number.",law,[81,1,1,1,0],rational,
  "Locate the minus sign.","The non-negative root of 81 is 9. Negate the result to obtain −9.","The answer equals ~-9/1~, a rational number.",types);
ask("A recurring root value","Write ~\\sqrt{25/81}~ as a fraction in simplest form. Predict whether its decimal terminates.","rnRoot",[25,81,3],"5/9",
  "Use the square root of each part.","The exact value is ~5/9~.","Long division gives ~0.\\overline{5}~. A recurring decimal can still be the exact value of a square root.");
ask("A deliberate cancellation","Classify ~\\sqrt{50}\\div\\sqrt2~ without approximating either input. Why is this useful evidence about dividing irrational numbers?",law,[50,2,2,0,0],rational,
  "Bring the positive quotient under a single root.","The expression equals ~\\sqrt{50/2}=\\sqrt{25}=5~.","The result is rational even though both inputs are irrational.",types);

const pack="The cards are A = ~\\sqrt2~, B = ~\\sqrt3~, C = ~\\sqrt8~, D = ~\\sqrt{12}~, E = ~\\sqrt{18}~. ";
section("Make a complete list",reader,10,[18,19,22,24],
  "Use a two-way table. Pair different cards, multiply their values and count reversed pairs once. Classify each cell by checking the product under the radical. Different selections can give the same value, so keep the list of pairs separate from the list of answers.",
  ["Two different counts","Three cards ~\\sqrt5,\\sqrt{20},\\sqrt{45}~ produce ~\\sqrt{100},\\sqrt{225},\\sqrt{900}~. The products are 10, 15 and 30. Listing only later partners in each row proves that all three selections have been tried."]);
ask("Sort the table","A table contains ~\\sqrt{64}~, ~\\sqrt{63}~, ~-2.45~, ~0.\\overline{12}~, ~\\pi/3~ and ~\\sqrt{1/4}~. Enter the counts of rational numbers and irrational numbers, in that order.",root,[63,2,0],[4,2],
  "Check every entry exactly, including the bar over 12.","The values 8, −2.45, ~12/99~ and ~1/2~ are rational.","The non-square root ~\\sqrt{63}~ and the non-zero rational multiple ~\\pi/3~ are irrational. The counts sum to six.","ordered");
ask("Start the grid",pack+"How many unordered pairs of different cards are possible? Show how to count without repetitions.",grid,[1,2,0],10,
  "Only consider cards later in the list than your first card.","A has four later partners, B has three, C has two and D has one.","This gives ~4+3+2+1=10~ selections. Every pair occurs once.");
ask("Row A",pack+"Select all partners for A that give a rational product.",grid,[1,3,0],"C|E",
  "Test whether twice the partner’s radicand is a square.","The four radicands are 6, 16, 24 and 36.","Only 16 and 36 are squares. They come from C and E.",["B","C","D","E"]);
ask("Count selections",pack+"How many different unordered pairs have rational products? Use no card twice within a pair.",grid,[2,4,0],4,
  "After A, check B against C, D and E, then finish the remaining rows.","A works with C and E. B works with D. C works with E.","AC, AE, BD and CE are the four successful pairs. Their radicands are 16, 36, 36 and 144.");
ask("Count values",pack+"List all the distinct rational products from two different cards. Enter each value once.",grid,[3,5,0],[4,6,12],
  "Keep the two ways to make the same product together.","AC gives 4. AE and BD both give 6. CE gives 12.","The distinct values are 4, 6 and 12. Counting pairs would give four.");
ask("Irrational outcomes",pack+"How many distinct irrational products arise from two different cards? Use the radicands to prove your list is complete.",grid,[4,5,0],5,
  "List the six unsuccessful pairs from the whole-number test.","AB, AD, BC, BE, CD and DE give radicands 6, 24, 24, 54, 96 and 216.","Only 24 repeats. All five remaining radicands are non-squares and their positive roots are distinct.");
ask("Force a repeat",pack+"Two different pairs both give ~\\sqrt{24}~. Select the two pair labels. Explain why order cannot give a third.",grid,[1,4,0],"AD|BC",
  "Look for two products equal to 24 under the radical.","We have ~2\\times12=3\\times8=24~. Neither factor uses 18.","AD and BC work. Reversing either product only reorders its factors.",["AB","AD","AE","BC","BD","CE"]);

section("Measure exactly",reader,11,[25,28,30,32],
  "For non-negative a and b, ~\\sqrt a\\sqrt b=\\sqrt{ab}~ because both sides are non-negative with the same square. Combine before rounding. Bracket a non-square between consecutive squares. For a triangular half of a rectangle, divide its area by 2.",
  ["A tile cut across","Sides ~\\sqrt6~ cm and ~\\sqrt{24}~ cm make a rectangle of area ~\\sqrt{144}=12~ cm². A straight cut between opposite corners gives two triangles each of area 6 cm². Irrational lengths can enclose rational areas."]);
ask("A narrow interval","Between which consecutive positive integers does ~\\sqrt5\\times\\sqrt{11}~ lie? Enter smaller then larger.",law,[5,11,1,0,0],[7,8],
  "Square the positive product.","Its square is ~5\\times11=55~.","Since ~49<55<64~, the product is between 7 and 8.","ordered");
ask("Exact landing","Find the integer equal to ~\\sqrt{14}\\times\\sqrt{56}~.",law,[14,56,1,0,0],28,
  "Write 56 as four times 14.","The product is ~\\sqrt{4\\times14^2}~.","The positive square root gives ~2\\times14=28~.");
ask("A radical over a radical","Classify ~\\sqrt{54}/\\sqrt6~. State its value in your working.",law,[54,6,2,0,0],rational,
  "Both roots are positive.","The square of the quotient is ~54/6=9~.","The positive quotient is 3 and so is rational.",types);
ask("Choose a partner","Find the least positive integer n for which ~\\sqrt{45}\\sqrt n~ is rational. Prove that a smaller n cannot work.",law,[45,1,1,0,0],5,
  "Which prime in 45 is left without a partner?","We have ~45=3^2\\times5~. To make every prime exponent even, n must include at least one factor of 5.","The least possibility is 5 and it gives ~\\sqrt{225}=15~.");
ask("Two tenths as boundaries","Give consecutive tenths enclosing ~\\sqrt7\\sqrt{10}~. Enter lower then upper and justify both inequalities.","rnBetween",[70,80,89],[8.3,8.4],
  "The square of the product is 70.","We have ~8.3^2=68.89~ and ~8.4^2=70.56~.","Since 70 lies strictly between them, 8.3 and 8.4 enclose the product.","ordered");
ask("A rectangular banner","A rectangle has sides ~\\sqrt{10}~ m and ~\\sqrt{40}~ m. Give its area in m² as an exact number.",figure,[10,40,0,0],20,
  "Multiply before estimating either length.","The area is ~\\sqrt{10\\times40}=\\sqrt{400}~ m².","The positive root is 20, so the area is rational.");
ask("A half that stays irrational","A right triangle has legs ~\\sqrt7~ cm and ~\\sqrt{15}~ cm. Classify its area measured in cm².",figure,[7,15,1,0],irrational,
  "Use the legs as base and perpendicular height.","The area is ~\\sqrt{105}/2~. The integer 105 lies strictly between 100 and 121.","If the area were rational, doubling it would make ~\\sqrt{105}~ rational. That contradicts the square test.",types);
ask("A second triangular panel","A right triangle has perpendicular sides ~\\sqrt{18}~ cm and ~\\sqrt{32}~ cm. Give its exact area in cm².",figure,[18,32,1,0],12,
  "Find the area of two matching triangles together.","The matching rectangle has area ~\\sqrt{18\\times32}=\\sqrt{576}=24~ cm².","One triangle has area ~24/2=12~ cm².");
ask("A square on a surd","A square has side ~\\sqrt{29}~ mm. Which measurements are rational in the matching mm or mm² units? Choose all that fit.",figure,[29,29,0,0],"Area",
  "Test the side, four sides, the squared side and the diagonal separately.","The side is irrational, so the perimeter ~4\\sqrt{29}~ is irrational. The diagonal is ~\\sqrt{58}~, also irrational.","The area is ~\\sqrt{29}\\sqrt{29}=29~ mm². Only this measurement is rational.",["Side","Perimeter","Area","Diagonal"]);

const verdict=["Always rational","Always irrational","Could be either"];
section("Convince a sceptic",reader,13,[34,35,37,38,39,42],
  "Test simple cases first. One counterexample overturns a claim about every number. For ‘could be either’, supply a witness for each result. For ‘always’, give a general argument. All divisors must be non-zero.",
  ["A useful reversal","Suppose x is irrational and ~3x~ is rational. Dividing that proposed rational result by 3 would make x rational, a contradiction. But replacing 3 by 0 breaks the argument because division by zero is impossible."]);
ask("Divide two fractions","A rational number is divided by a non-zero rational number. Give a verdict for all choices. Explain it using fractions.",law,[4,9,2,0,0],"Always rational",
  "Replace both numbers by ratios of integers.","For integers a, b, c and d with b, c and d non-zero, the quotient is ~\\frac{a}{b}\\div\\frac{c}{d}=\\frac{ad}{bc}~.","The denominator is non-zero and both parts are integers, so the quotient is always rational.",verdict);
ask("Shift an irrational","Add a rational number to an irrational number. What can you guarantee about the sum?",law,[2,9,0,0,0],"Always irrational",
  "Undo the addition.","If the sum were rational, subtracting the rational addend would leave a rational number.","That would make the original irrational addend rational, a contradiction. The sum is always irrational.",verdict);
ask("Divide by a rational","An irrational number is divided by a non-zero rational number. Classify all possible results.",law,[11,16,2,0,0],"Always irrational",
  "Multiply the supposed result by its divisor.","A rational quotient times a rational divisor would be rational.","That product must give the original irrational number. The quotient therefore has to be irrational.",verdict);
ask("Two irrational addends","Two irrational numbers are added. Give a verdict and justify it with suitable examples.",law,[5,5,0,1,0],"Could be either",
  "Try changing just the sign of the second input.","The sum ~\\sqrt5+(-\\sqrt5)=0~ is rational.","But ~\\sqrt5+\\sqrt5=2\\sqrt5~ is irrational. Both outcomes occur.",verdict);
ask("Two irrational factors","Investigate the product of two irrational numbers. Which verdict survives? In your working test whether dividing one by the other admits the same verdict.",law,[3,5,1,0,0],"Could be either",
  "Try identical roots and then different roots.","The products ~\\sqrt3\\sqrt3=3~ and ~\\sqrt3\\sqrt5=\\sqrt{15}~ show both types.","Division also gives both types. The first root divided by itself is 1. The quotient ~\\sqrt3/\\sqrt5=\\sqrt{15}/5~ is irrational.",verdict);
ask("A rational diagonal","A right triangle has leg lengths ~\\sqrt{11}~ and ~\\sqrt{38}~ in centimetres. Find the hypotenuse length in cm.",figure,[11,38,2,0],7,
  "Add the squared lengths.","By Pythagoras the hypotenuse squared is ~11+38=49~.","The length is ~\\sqrt{49}=7~ cm.");
ask("A one-unit change","Change the squared lengths of the legs to 11 and 39 cm². Classify the new hypotenuse length in cm.",figure,[11,39,2,0],irrational,
  "Check the new sum against the previous square.","The new length is ~\\sqrt{11+39}=\\sqrt{50}~ cm.","The integer 50 is strictly between 49 and 64, so the length is irrational.",types);
ask("Combine like roots","Simplify ~\\sqrt{75}-\\sqrt{12}=k\\sqrt3~ and find the integer k.",law,[75,12,0,1,0],3,
  "Find square factors in both radicands.","The terms are ~5\\sqrt3~ and ~2\\sqrt3~.","The difference is ~3\\sqrt3~, so k is 3.");
ask("A tempting shortcut","A student replaces ~\\sqrt8+\\sqrt{18}~ by ~\\sqrt{26}~. Find the square of the correct sum to disprove the step.",law,[8,18,0,0,0],50,
  "Express each term as a multiple of the same root.","The sum is ~2\\sqrt2+3\\sqrt2=5\\sqrt2~.","Squaring gives ~25\\times2=50~. The proposed answer has square 26, so the sum cannot equal it.");

section("Exit check",reader,7,[43,44,45],
  "Use exact evidence. Identify a recurring decimal, reason from lengths and overturn a general claim with a specific example.");
ask("Exit · A returning block","Write ~0.\\overline{27}~ as a fraction in lowest terms.","rnBlock",[0,-1,27,2],"3/11",
  "Move the decimal point two places.","Subtracting x from 100x leaves ~99x=27~.","So ~x=27/99=3/11~.");
ask("Exit · Two different tests","A rectangle has sides ~\\sqrt{20}~ cm and ~\\sqrt5~ cm. Enter its area in cm² followed by the length of its diagonal in cm.",figure,[20,5,0,0],[10,5],
  "The area uses a product. The diagonal uses a sum of squares.","Area is ~\\sqrt{100}=10~ cm².","The diagonal is ~\\sqrt{20+5}=5~ cm. Both are rational.","ordered");
ask("Exit · Find a counterexample","Someone says the quotient of different irrational square roots is always irrational. Which numerator over ~\\sqrt7~ disproves the claim? Choose one.",law,[14,7,2,0,0],"√63",
  "Divide the radicands first. Which quotient is a perfect square?","The available radicand ratios are 2, 3, 9 and 10.","Only 9 is a square. Thus ~\\sqrt{63}/\\sqrt7=3~ gives the required counterexample.",["√14","√21","√63","√70"]);

export const rationalTypes9Deck=assemble(lowerLessons[194],groups,cards,{model:root,seed:[65,0,0]},{
  hook:"A screen shows 8. Could the exact answer be irrational? How could you prove it without asking for more digits?",
  objective:"Distinguish rational and irrational numbers using decimal rules, exact fractions, square tests and operations with radicals.",
  success:"I can organise every pair, check an exact length and decide whether a claim needs an example, a counterexample or a general argument.",
  codes:"9Ni.01 · 9Ni.04",
  homework:"Choose four different irrational square roots of whole numbers below 30 so that exactly two of the six pair products are rational. Submit a complete pair table and justify every classification. Then change one card to make exactly three products rational.",
  examples,notes:[
    ["Rational","A ratio of integers with a non-zero denominator has a terminating or eventually recurring decimal."],
    ["Irrational","The exact expansion is infinite without an eventually repeating block. Display digits alone cannot prove this."],
    ["Square test","For an integer n at least zero, its square root is rational precisely when n is a perfect square."],
    ["Same root","For non-negative a and b, multiply roots using ~\\sqrt a\\sqrt b=\\sqrt{ab}~. There is no matching general rule for addition."],
    ["Evidence","Use examples to test. For a universal claim give a proof or supply a counterexample."]
  ]
});
