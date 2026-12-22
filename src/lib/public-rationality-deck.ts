import {assemble,course} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";
import type {RationalityModel} from "./public-rationality-tools";

const {groups,cards,examples,section,ask}=lessonCards<RationalityModel>();
const recurring="fdp-recurring",finite="fdp-terminating-decimals",roots="surds-exact-roots";
const block="rnBlock",divide="rnDivide",end="rnEnd",root="rnRoot",between="rnBetween",pattern="rnPattern";

section("Extended · read recurring notation",recurring,6,[2,5,8],"A single dot marks one repeated digit. Two dots mark the first and last digits of the recurring block. The lab uses a bar across that same block.",
  ["A fixed digit then a block","~0.4\\dot2\\dot5=0.4252525\\ldots~. Multiplying by 10 puts the fixed digit before the decimal point. Multiplying by 1000 moves one full block further. Both tails now start with 25."]);
ask("Where does the dot belong?","The decimal is ~0.31\\dot6~. Which digit occupies the eighth decimal place?",block,[0,31,6,1],6,
  "Only the last digit is dotted.","The first two digits are 3 and 1. Every digit from place 3 onwards is 6.","The eighth digit is 6.");
ask("Identify the expansion","Which decimal expansion represents ~0.2\\dot7\\dot4~?",block,[0,2,74,2],"0.2747474…",
  "The digit 2 is outside the recurring block.","Write 2 once, then 74 repeatedly.","This gives 0.2747474… .",["0.2742742…","0.2777444…","0.2747474…","0.2744444…"]);
ask("Count the places","For ~0.5\\dot10\\dot8~, enter the number of fixed decimal digits, then the length of the repeating block.",block,[0,5,108,3],"1,3",
  "The dots include the digits between them.","There is one fixed digit, 5. The block is 108.","The lengths are 1 and 3.","ordered");
ask("Choose two rows","Let ~x=0.\\dot2\\dot8~. Which pair of expressions aligns the decimal tails exactly?",block,[0,-1,28,2],"100x and x",
  "The block is two digits long.","100x = 28.2828… and x = 0.2828… .","The tails are identical after shifting by two places.",["10x and x","100x and 10x","100x and x"]);
ask("First remove the fixed part","For ~x=0.3\\dot6\\dot1~, select the pair with identical decimal tails.",block,[0,3,61,2],"1000x and 10x",
  "Move the 3 past the decimal point first.","10x = 3.6161… . Move the point two further places to get 1000x = 361.6161… .","Subtract 10x from 1000x.",["100x and x","1000x and 10x","100x and 10x","10x and x"]);
ask("A distant digit","In ~0.\\dot70\\dot9~, the three-digit block 709 repeats forever. Find the digit at decimal place 102.",block,[0,-1,709,3],9,
  "Divide the place number by the block length.","102 = 34 × 3, so the digit is the final digit of 709.","The third digit is 9.");
ask("A zero in the block","The decimal is ~0.\\dot0\\dot7~. Find the digit in the 50th decimal place.",block,[0,-1,7,2],7,
  "The block has two digits, including the zero.","Odd places carry 0 and even places carry 7.","The 50th place is even, so the digit is 7.");
ask("A reliable reason","Long division returns to a non-zero remainder seen earlier, using the same divisor. Why does the decimal now repeat?",divide,[2,7,6],"A repeated remainder fixes every later digit",
  "The next step uses only the current remainder and the divisor.","Multiplying the same remainder by 10 and dividing by the same number produces the same digit and next remainder.","All later steps repeat in the same order.",["Every decimal with six digits repeats","A repeated remainder fixes every later digit","A repeated quotient digit alone proves a cycle"]);

section("Extended · align a whole block",recurring,6,[12,14],"Write two multiples of x with exactly the same tail. Subtract, solve and reduce the fraction.",
  ["A two-digit cycle","For ~x=0.\\dot5\\dot4~, write 100x = 54.5454… . Subtract x to obtain 99x = 54. Divide and simplify to 6/11."]);
ask("One repeated digit","Write ~0.\\dot2~ as a fraction in lowest terms.",block,[0,-1,2,1],"2/9",
  "Use 10x and x.","10x = 2.222… and x = 0.222… . Subtract to obtain 9x = 2.","Therefore x = 2/9.","simplest");
ask("Seven forever","Convert ~0.\\dot7~ to a fraction in its simplest form.",block,[0,-1,7,1],"7/9",
  "Move the decimal point one place.","10x − x = 7.777… − 0.777… = 7.","Then 9x = 7 and x = 7/9.","simplest");
ask("A common factor","Convert ~0.\\dot4\\dot5~ to a fraction in lowest terms.",block,[0,-1,45,2],"5/11",
  "Shift by the length of the repeating block.","100x − x = 45 gives x = 45/99.","Divide by 9 to obtain 5/11.","simplest");
ask("Keep the zero","Write ~0.\\dot0\\dot4~ as a fraction in lowest terms.",block,[0,-1,4,2],"4/99",
  "A leading zero occupies a place in the block.","The decimal is 0.040404… . Multiplying by 100 gives 4.040404… .","99x = 4, so x = 4/99.","simplest");
ask("A block of thirty-one","Find the exact value of ~0.\\dot3\\dot1~ as a fraction in lowest terms.",block,[0,-1,31,2],"31/99",
  "The tail repeats every two places.","The aligned subtraction is 31.3131… − 0.3131… = 31.","Thus 99x = 31 and x = 31/99.","simplest");
ask("A three-digit block","Express ~0.\\dot12\\dot3~ as a fraction in lowest terms.",block,[0,-1,123,3],"41/333",
  "The digits 123 form one block.","1000x − x = 123, so x = 123/999.","Divide both parts by 3 to obtain 41/333.","simplest");
ask("An unexpected simplification","Find a fraction in lowest terms for ~0.\\dot03\\dot7~.",block,[0,-1,37,3],"1/27",
  "Write 037 as a three-place block.","1000x − x = 37 gives 37/999.","Since 999 = 37 × 27, the fraction is 1/27.","simplest");
ask("More than one","Convert ~1.8\\dot3~ to an improper fraction in lowest terms.",block,[1,8,3,1],"11/6",
  "The whole number moves with the other digits.","100x = 183.333… and 10x = 18.333… . Subtract to get 90x = 165.","Reduce 165/90 by 15 to obtain 11/6.","simplest");

section("Extended · a fixed part first",recurring,6,[19,22],"Move all the fixed digits to the left of the decimal point, then move one entire block. Subtract the smaller multiple from the larger.",
  ["Repetition starts late","Let ~x=0.41\\dot8~. Then 100x = 41.888… and 1000x = 418.888… . Subtracting gives 900x = 377, so x = 377/900."]);
ask("A familiar sixth","Show by subtraction what ~0.1\\dot6~ equals. Enter the fraction in lowest terms.",block,[0,1,6,1],"1/6",
  "Align 10x and 100x.","The subtraction gives 90x = 16 − 1 = 15.","The fraction 15/90 reduces to 1/6.","simplest");
ask("One fixed digit","Convert ~0.4\\dot2~ to a fraction in lowest terms.",block,[0,4,2,1],"19/45",
  "The 4 appears only once.","100x − 10x = 42 − 4 = 38.","Reduce 38/90 to 19/45.","simplest");
ask("Two digits after the fixed digit","Write ~0.2\\dot1\\dot8~ as a fraction in its simplest form.",block,[0,2,18,2],"12/55",
  "Choose multiples that both end with .181818… .","1000x − 10x = 218 − 2, giving x = 216/990.","Divide by 18 to get 12/55.","simplest");
ask("Two fixed digits","Write ~0.14\\dot6~ as a fraction in lowest terms.",block,[0,14,6,1],"11/75",
  "Move 14 past the decimal point before moving one more place.","1000x − 100x = 146 − 14 = 132.","132/900 reduces to 11/75.","simplest");
ask("A mixed decimal","For ~x=2.3\\dot0\\dot8~, find 990x, then give x as a fraction. Enter both values in order.",block,[2,3,8,2],"2285,457/198",
  "The repeated block is 08, including its zero.","1000x − 10x = 2308 − 23 = 2285.","Thus x = 2285/990 = 457/198.","ordered");
ask("The recurring nines boundary","Let ~x=0.\\dot9~. Find x exactly using aligned subtraction.",block,[0,-1,9,1],1,
  "Do not replace the recurring tail with a finite string.","10x = 9.999… . Subtracting x gives 9x = 9.","The recurring decimal equals 1 exactly.");
ask("Find the first error","A pupil sets ~x=0.6\\dot4\\dot2~ and writes 100x − x = 64. Which statement explains the error?",block,[0,6,42,2],"The tails after the decimal points do not match",
  "Write several digits of both rows.","100x = 64.242424… whereas x = 0.642424… . Those fractional parts differ.","Use 1000x − 10x = 642 − 6 = 636 instead.",["The tails after the decimal points do not match","The digit 6 also repeats","Every recurring decimal must be multiplied by 10 only"]);

section("Extended · reverse the division",recurring,6,[24,30],"Follow the remainder at each division step. The first repeated remainder identifies which digits will cycle.",
  ["A cycle after a fixed digit","For 7/12, dividing 70 by 12 gives 5 remainder 10. Next, 100 gives 8 remainder 4 and 40 gives 3 remainder 4. The digit 3 repeats, so the exact result is ~0.58\\dot3~."]);
ask("Read a remainder","In the long division for 5/12, enter the first decimal digit and then the remainder just after that digit.",divide,[5,12,1],[4,2],
  "Divide 50 by 12.","Four copies of 12 use 48.","The first digit is 4 and the remainder is 50 − 48 = 2.","ordered");
ask("One recurring digit after a prefix","Choose the correct exact decimal for 7/15.",divide,[7,15,1],"~0.4\\dot6~",
  "Divide 70 by 15 and then use the remainder.","70 gives 4 remainder 10. Now 100 gives 6 remainder 10.","The same remainder 10 keeps returning, so only 6 repeats.",["~0.\\dot4\\dot6~","~0.4\\dot6~","0.46","~0.\\dot6~"]);
ask("A two-place cycle","Divide 4 by 11. Enter the first two decimal digits as separate numbers, then the shortest period.",divide,[4,11,1],[3,6,2],
  "The initial remainder is 4.","40 gives 3 remainder 7. Then 70 gives 6 remainder 4.","The original remainder returns after two digits, so the digits are 3, 6 and the period is 2.","ordered");
ask("A non-repeating start","The exact decimal for 5/18 begins 0.277… . Give the number of decimal digits before repetition begins, then the repeated digit.",divide,[5,18,2],[1,7],
  "Compare the remainders after each quotient digit.","50 gives 2 remainder 14 and 140 gives 7 remainder 14.","The single fixed digit is 2, followed by recurring 7.","ordered");
ask("The period of sevenths","Use remainders to find the smallest number of digits in the repeating block of 3/7.",divide,[3,7,3],6,
  "Start at remainder 3 and look for its first return.","The new remainders are 2, 6, 4, 5, 1 and then 3.","The decimal digits 428571 repeat in a block of six.");
ask("Which notation is exact?","Divide 13 by 27 and select the exact recurring notation.",divide,[13,27,1],"~0.\\dot48\\dot1~",
  "Use 130, then 220, then 40 in the division.","These give digits 4, 8 and 1 with remainders 22, 4 and 13.","The starting remainder 13 returns. All of 481 repeats.",["0.481","~0.48\\dot1~","~0.\\dot48\\dot1~","~0.4\\dot8\\dot1~"]);
ask("Locate a distant decimal digit","The fraction 5/7 has repeating block 714285. Find its 80th digit after the decimal point.",divide,[5,7,6],1,
  "Group the decimal places into sixes.","80 = 13 × 6 + 2. After thirteen complete blocks use the second digit.","The second digit of 714285 is 1.");

section("Terminating decimals",finite,6,[34,38],"A fraction in lowest terms terminates exactly when its denominator has no prime factors other than 2 and 5. A denominator of 1 gives an integer.",
  ["Reduce before testing","The denominator of 21/60 includes a factor of 3, but 21/60 reduces to 7/20. Multiplying by 5/5 gives 35/100, so the decimal terminates."]);
ask("Find an exact decimal","Write 17/40 as a decimal.",end,[17,40],0.425,
  "Multiply the numerator and denominator by 25.","The equivalent denominator is 1000. Multiply 17 by 25 to get 425.","425/1000 = 0.425.");
ask("Count decimal places","How many decimal places are needed to write 13/32 exactly, with no unnecessary trailing zeros?",end,[13,32],5,
  "Write 32 as a power of 2.","The fraction is reduced and 32 = 2⁵. The smallest power of ten divisible by 32 is 10⁵.","The result 0.40625 has five decimal places.");
ask("Two primes in the base","Find the minimum number of decimal places needed for 7/200.",end,[7,200],3,
  "Factorise 200 into twos and fives.","200 = 2³ × 5² divides 1000 but does not divide 100.","7/200 = 35/1000 = 0.035, requiring three places.");
ask("After cancellation","Which fractions can be written as terminating decimals? Select all that apply.",end,[21,56],"21/56|18/45|14/35",
  "Reduce every fraction before looking at the denominator.","The three terminating fractions reduce to 3/8, 2/5 and 2/5.","The others reduce to 1/6 and 5/12. Both denominators still have a factor of 3.",["21/56","5/30","18/45","25/60","14/35"]);
ask("Keep or lose the factor seven","The fraction 63/140 is simplified. Enter the reduced denominator and the minimum number of decimal places needed, in that order.",end,[63,140],[20,2],
  "Use the common factor 7.","The fraction becomes 9/20, which has denominator 20.","It equals 45/100 = 0.45, so two places are needed.","ordered");
ask("A whole-number result","Write 156/12 as a decimal using as few decimal places as possible. Enter the value and the number of required decimal places.",end,[156,12],[13,0],
  "Check whether the division is exact.","156 ÷ 12 = 13 exactly.","The reduced denominator is 1 and no decimal places are needed.","ordered");
ask("Choose the numerator","What is the smallest positive integer k such that k/90 has a terminating decimal expansion?",end,[1,90],9,
  "All factors other than 2 and 5 must cancel.","The denominator is 2 × 3² × 5. Both factors of 3 must cancel.","The least suitable numerator is 9, giving 1/10.");
ask("Vary the numerator","A proper fraction has denominator 28 before simplification and a positive numerator. How many possible numerators give a terminating decimal?",end,[7,28],3,
  "Factorise 28 and consider numerators from 1 to 27.","The denominator 2² × 7 needs its factor 7 removed.","The possible numerators are 7, 14 and 21, giving three possibilities.");
ask("Compare the lengths","Give the minimum numbers of decimal places needed for 3/125 and 9/80, in that order.",end,[9,80],[3,4],
  "Compare the largest exponents of 2 and 5 in the two reduced denominators.","125 = 5³, so 3/125 = 0.024 has three places.","80 = 2⁴ × 5, so 9/80 = 0.1125 has four places.","ordered");

section("Rational or irrational?",finite,5,[40,43,47],"A rational number is a ratio of integers with a non-zero denominator. Its decimal terminates or eventually repeats. An endless decimal alone does not settle its type.",
  ["A rule can be non-recurring","In 0.1010010001… each successive gap between ones gains one zero forever. The gaps grow without bound. No fixed block can keep repeating while the ones continue to return after longer gaps."]);
ask("Pick the rational numbers","Select every rational number.",pattern,[5,1,0,5],"−12|0.125|~0.\\dot5~|~\\sqrt{49}~",
  "Test for an integer, a fraction or a decimal that terminates or repeats.","−12 is an integer, 0.125 = 1/8 and the repeated 5 gives 5/9.","The square root of 49 is 7. The square root of 5 is irrational.",["−12","0.125","~0.\\dot5~","~\\sqrt{49}~","~\\sqrt5~"]);
ask("A finite string","Write the finite decimal 0.303 as a fraction in lowest terms.",end,[303,1000],"303/1000",
  "There is no continuation mark. Count all three decimal places.","The final 3 is in the thousandths position. The numerator is 303.","There are no factors of 2 or 5 in the numerator, so 303/1000 is reduced.","simplest");
ask("A short block repeated","A decimal repeats the block 300 forever, starting immediately after the point. Which claim is correct?",pattern,[3,2,0,5],"It is rational because its recurring block is fixed",
  "The zeros belong to the repeating block just as the other digits do.","A fixed three-digit block gives a fraction with denominator 999 before cancellation.","The value is 300/999. Its recurring expansion is rational.",["It is irrational because it never ends","It is rational because its recurring block is fixed","It must equal 0.300"]);
ask("Increasing gaps","Write a 7, then one zero, then a 7, then two zeros, then a 7, then three zeros, continuing with one extra zero each time after the decimal point. Classify the result.",pattern,[7,1,1,5],"Irrational",
  "Could any fixed-length block keep supplying the sevens?","The number of zeros between sevens grows without bound. A fixed block with a seven would bound those gaps.","The decimal neither ends nor eventually repeats, so it is irrational.",["A terminating rational number","A recurring rational number","Irrational"]);
ask("A tempting display","A display shows 1.41421356 with no information about rounding. Which statement is justified?",root,[2,1,3],"The displayed finite decimal is rational, but the original number may be irrational",
  "Separate the written approximation from its possible source.","The finite string is an integer divided by a power of ten.","An irrational number such as √2 can round to this display.",["The original number must be rational","The original number must be irrational","The displayed finite decimal is rational, but the original number may be irrational"]);
ask("A fixed prefix","The exact decimal 0.812121212… repeats the block 12 after one fixed digit. Which type is it?",block,[0,8,12,2],"Rational and non-terminating",
  "Ignore the first decimal digit when looking for the repeating tail.","An eventually repeating expansion is rational. Here 1000x − 10x = 812 − 8.","The non-zero block 12 continues forever, so it does not terminate.",["Rational and terminating","Rational and non-terminating","Irrational"]);
ask("A finite start then zeros","A decimal begins 0.245 and every later digit is zero. Express the value as a fraction in lowest terms.",end,[245,1000],"49/200",
  "Trailing zeros do not change the value.","Write 245/1000 and divide both parts by 5.","This gives 49/200. The numerator has no further factor 2 or 5.","simplest");
ask("A rule is not enough","A pupil says every decimal generated by a rule must be rational. Which example disproves this?",pattern,[2,1,1,5],"Twos separated by one, two, three and then ever more zeros",
  "A rule can create gaps that never settle to a fixed cycle.","Repeating 20 and adding only trailing zeros both produce rational numbers.","In the growing-gap example twos keep returning but the gaps grow without limit. It is irrational.",["Repeating 20 forever","Writing 2 and then only zeros","Twos separated by one, two, three and then ever more zeros"]);
ask("A rational non-integer","Which values are rational but not integers? Select all that apply.",end,[27,8],"−3/8|27/8|0.04",
  "An integer is rational, but this question excludes integers.","The fractions −3/8 and 27/8 are not whole numbers. The finite decimal 0.04 is 1/25.","Zero is an integer and π is irrational.",["−3/8","0","27/8","0.04","~\\pi~"]);

section("Square roots and exact values",roots,6,[49,52,56],"For a non-negative integer, a square root is rational exactly when the integer is a perfect square. For fractions, reduce first and test both parts.",
  ["The fraction matters","~\\sqrt{12/27}=\\sqrt{4/9}=2/3~. Neither original number was a perfect square. Reducing the fraction changed what needed checking."]);
ask("Which square roots are rational?","Select all the rational values.",root,[121,1,0],"~\\sqrt{121}~|~\\sqrt0~|~\\sqrt{0.49}~",
  "Look for an exact square with an integer or fractional root.","The roots of 121, 0 and 0.49 are 11, 0 and 0.7.","Neither 27 nor 98 is a square, so their square roots are irrational.",["~\\sqrt{121}~","~\\sqrt{27}~","~\\sqrt0~","~\\sqrt{0.49}~","~\\sqrt{98}~"]);
ask("A fractional square","Find the exact value of ~\\sqrt{81/100}~.",root,[81,100,1],"9/10",
  "Find the positive square roots of the numerator and denominator.","The numerator is 9² and the denominator is 10².","The root is 9/10.");
ask("Cancel a shared factor","Evaluate ~\\sqrt{75/48}~ as a fraction in lowest terms.",root,[75,48,1],"5/4",
  "Reduce by 3 first.","75/48 = 25/16, which is the square of 5/4.","The positive square root is 5/4.","simplest");
ask("A decimal inside a root","Evaluate ~\\sqrt{1.44}~ exactly.",root,[144,100,0],1.2,
  "Express 1.44 as a fraction with square denominator.","Write 1.44 as 144/100. Both parts are perfect squares.","The root is 12/10 = 1.2.");
ask("A rational root with endless digits","Evaluate ~\\sqrt{16/81}~ as a fraction in lowest terms.",root,[16,81,2],"4/9",
  "A repeating decimal can represent an exact fraction.","The positive roots of 16 and 81 are 4 and 9.","The fraction 4/9 is exact despite its endless decimal expansion.","simplest");
ask("Just below a square","Between which consecutive whole numbers does ~\\sqrt{195}~ lie? Enter the lower and upper bounds in order.",root,[195,1,0],[13,14],
  "Compare squares with 195.","13² = 169 and 14² = 196.","169 < 195 < 196 implies 13 < √195 < 14.","ordered");
ask("Do not decide too early","Is ~\\sqrt{50/18}~ rational? Select the correct reason.",root,[50,18,1],"Yes, the fraction reduces to 25/9",
  "Reduce the fraction before you examine its parts.","Cancel 2 to obtain 25/9.","Its positive square root is 5/3, a rational number.",["No, 50 is not a square","No, 18 is not a square","Yes, the fraction reduces to 25/9"]);
ask("Count the exceptions","For how many integers n from 1 to 60 inclusive is ~\\sqrt n~ irrational?",root,[60,1,0],53,
  "Count square integers up to 60.","The squares are 1, 4, 9, 16, 25, 36 and 49. The next is 64.","There are 60 − 7 = 53 non-squares with irrational roots.");

section("Reason exactly",roots,6,[57,61],"Check an expression after simplifying it. Decide whether a proposed argument proves the claim or gives only a rounded estimate.",
  ["Two irrational factors","~\\sqrt3~ is irrational but ~\\sqrt3\\times\\sqrt3=3~. An operation on irrational numbers can produce a rational result."]);
ask("Perfect square or not?","A learner writes √72 = 8.49 exactly. Select all the true statements.",root,[72,1,2],"8.49 is a rounded value|The exact root is irrational",
  "Check the adjacent hundredths by squaring.","8.48² = 71.9104 and 8.49² = 72.0801. Also 8.485² = 71.995225, so √72 is above the rounding midpoint.","It rounds to 8.49. It is irrational because 72 is not a square.",["8.49 is a rounded value","8.49² = 72","The exact root is irrational"]);
ask("Remove a square","Calculate ~(\\sqrt{13})^2+4~ exactly.",root,[13,1,1],17,
  "Use the defining property of a square root.","The square of √13 is exactly 13.","13 + 4 = 17.");
ask("An opposite pair","Find the exact sum of ~5+\\sqrt7~ and ~5-\\sqrt7~.",root,[7,1,1],10,
  "Combine like terms before estimating.","The two copies of √7 have opposite signs and cancel.","The remaining sum is 5 + 5 = 10.");
ask("A product with a rational result","Find the exact value of ~\\sqrt6\\times\\sqrt{24}~.",root,[144,1,0],12,
  "Combine the non-negative radicands.","The product is the square root of 6 × 24 = 144.","The positive square root of 144 is 12.");
ask("A shift by three","Which argument proves that ~3+\\sqrt5~ is irrational?",root,[5,1,2],"If the sum were rational, subtracting 3 would make √5 rational",
  "Try assuming the sum is rational.","Subtracting one rational number from another gives a rational result.","This would make √5 rational, which is impossible because 5 is not a perfect square.",
  ["Its first few digits look irregular","If the sum were rational, subtracting 3 would make √5 rational","It lies between two integers"]);
ask("One counterexample","Which example disproves the statement that the sum of any two irrational numbers is irrational?",root,[11,1,1],"~\\sqrt{11}+(-\\sqrt{11})~",
  "Look for two irrational inputs whose sum is rational.","Both √11 and −√11 are irrational.","Their sum is 0, which is rational. An example with a rational input would not test the claim.",["~\\sqrt{11}+1~","~\\sqrt{11}+\\sqrt{11}~","~\\sqrt{11}+(-\\sqrt{11})~"]);
ask("Make the radicand a square","Find the smallest positive integer k for which ~\\sqrt{18k}~ is rational.",root,[18,1,0],2,
  "Look for the next square that is a multiple of 18.","18 = 2 × 3² is not a square. Multiplying by 2 gives 36.","The smallest k is 2 because √36 = 6.");
ask("A rational average","Find the mean of ~8+\\sqrt{10}~ and ~2-\\sqrt{10}~.",root,[10,1,1],5,
  "Add the exact expressions first.","The root terms cancel. The sum is 8 + 2 = 10.","Divide by 2 to obtain a mean of 5.");

section("Strict bounds",roots,6,[68,72],"For non-negative numbers, squaring preserves order. Check every strict endpoint separately. Near a boundary, a rounded display can be misleading.",
  ["Between tenths","To test ~3.1<\\sqrt{10}<3.2~, compare 3.1² = 9.61 and 3.2² = 10.24 with 10. Both inequalities are strict."]);
ask("Pin down a root","Find consecutive tenths between which ~\\sqrt{19}~ lies. Give the smaller value first.",between,[19,43,44],"4.3,4.4",
  "Square the suggested tenths.","4.3² = 18.49 and 4.4² = 19.36.","Since 18.49 < 19 < 19.36, the bounds are 4.3 and 4.4.","ordered");
ask("Find every allowed radicand","Find all integers n satisfying ~2.5<\\sqrt n<3~.",between,[7,25,30],[7,8],
  "Both bounds are positive so square them.","The interval becomes 6.25 < n < 9.","Only 7 and 8 qualify. The endpoint 9 is excluded.");
ask("Count the irrational numbers","How many integers n give an irrational square root strictly between 4 and 5?",between,[20,40,50],8,
  "The endpoint squares are excluded.","The possible radicands are integers 17 to 24 inclusive.","All eight are non-squares and give irrational roots.");
ask("A very narrow window","Select all the numbers strictly between 1.4 and 1.5.",between,[2,14,15],"~\\sqrt2~|29/20",
  "Compare the square root by squaring the two endpoints.","1.4² = 1.96 and 1.5² = 2.25, so √2 is strictly inside. Also 29/20 = 1.45.","7/5 and 3/2 equal endpoints, so they are excluded.",["7/5","~\\sqrt2~","29/20","3/2"]);
ask("Test the endpoint","A pupil claims ~5<\\sqrt{36}<6~. Why does the test fail?",between,[36,50,60],"The root equals the excluded upper endpoint",
  "Check whether the upper comparison is strict.","The positive square root of 36 is exactly 6.","The upper inequality would require 6 < 6, which is false.",["The root equals the excluded upper endpoint","The root is below 5","Squaring is invalid for positive numbers"]);
ask("Rational between roots","Find the only number with exactly one decimal place strictly between ~\\sqrt8~ and 3.",between,[8,28,29],2.9,
  "Compare 2.8² and 2.9² with 8.","2.8² = 7.84 and 2.9² = 8.41. Hence 2.8 < √8 < 2.9.","The only tenth above √8 and below 3 is 2.9.");
ask("A denominator inside the root","Find the consecutive tenths either side of ~\\sqrt{13/2}~. Enter them in ascending order.",root,[13,2,1],"2.5,2.6",
  "Use 13/2 = 6.5.","2.5² = 6.25 and 2.6² = 6.76, with 6.5 between them.","The two tenths are 2.5 and 2.6.","ordered");
ask("An irrational example","Find the smallest positive integer n such that ~\\sqrt n~ is irrational and ~6.1<\\sqrt n<6.5~.",between,[38,61,65],38,
  "Square both endpoints and check the first available integer.","The strict range is 37.21 < n < 42.25, so the first integer is 38.","The number 38 lies between consecutive squares 36 and 49. Its square root is irrational.");

section("Exit check",finite,7,[73,74,75],"Align a repeating tail, test a reduced denominator and justify an interval.");
ask("Exit · fixed and recurring","Extended. Write ~0.5\\dot8~ as a fraction in lowest terms.",block,[0,5,8,1],"53/90",
  "Align the eights in 100x and 10x.","100x − 10x = 58 − 5, so 90x = 53.","The exact fraction is 53/90.","simplest");
ask("Exit · denominator test","A fraction is 42/120. Give its reduced denominator and the minimum number of decimal places needed to write it exactly.",end,[42,120],[20,2],
  "Divide by the highest common factor.","42/120 = 7/20 after dividing both parts by 6.","The denominator is 20. The decimal 0.35 needs two places.","ordered");
ask("Exit · strict bounds","Find every integer n such that ~3.6<\\sqrt n<4~.",between,[14,36,40],[13,14,15],
  "Square the positive bounds.","The inequality becomes 12.96 < n < 16.","The integers are 13, 14 and 15.");

export const rationalityDeck=assemble(course[48],groups,cards,{model:pattern,seed:[1,1,1,6]},{
  hook:"Two decimal strings have an obvious rule. One repeats a block and the other inserts a longer row of zeros each time. Can both be written as fractions?",
  objective:"Distinguish rational from irrational numbers and justify strict bounds. For Extended, convert recurring decimals to and from fractions.",
  success:"I can give exact evidence for my classification and use aligned subtraction or repeated remainders to prove a conversion.",
  codes:"C1.1 / E1.1 · C1.4 / E1.4 · C1.5 / E1.5",
  homework:"Find two positive proper fractions with denominator 42, one terminating and the other recurring. Explain the difference. Find an irrational number between 2.7 and 2.8 by testing squares. For Extended, use long division to find the recurring block and turn it back into a fraction.",
  examples,
  notes:[
    ["Rational","A rational number can be written as a fraction of integers with a non-zero denominator. All integers and terminating decimals are rational."],
    ["Decimal type","After cancellation, a denominator with prime factors only 2 and 5 divides a power of ten. Any other prime factor forces a recurring decimal. An integer has denominator 1."],
    ["Extended · recurring notation","One dot marks one recurring digit. A dot at each end of a block marks every digit in that block. A bar over the whole block is another way to show the same repetition."],
    ["Extended · conversion","Move the fixed part past the point. Shift a further whole block, then subtract the two expressions. Reverse the conversion by long division. Repeated remainders force the same later digits."],
    ["Irrational","An irrational decimal never ends or settles into a repeating block. A finite calculator display cannot prove irrationality."],
    ["Roots","For a non-negative integer, the square root is rational exactly when the integer is a perfect square. Positive bounds can be compared by squaring. Endpoints are excluded in a strict inequality."]
  ]
});
