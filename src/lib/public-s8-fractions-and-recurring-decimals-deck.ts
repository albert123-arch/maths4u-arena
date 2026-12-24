import {assemble,type Model} from "./public-lesson";
import {lowerLessons} from "./public-lower-lessons";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<Model>();
const reader="lower-0862-s8-fraction-calculations",compare="lower-0862-s8-place-value-rounding",calculate="lower-0862-s8-decimals-percentages";

section("Compare on one scale",compare,5,[1,4,6],"Rewrite the fractions in a shared unit. Give numerators in the order asked for.",
  ["Make comparable pieces","To compare ~\\frac34~ and ~\\frac58~, write the first as ~\\frac68~. It lies one eighth to the right of ~\\frac58~."]);
ask("Two race markers","Two runners have covered ~\\frac35~ and ~\\frac7{10}~ of a course. Give the two numerators when both fractions are written in tenths.","eqCompare",[3,5,7,10],[6,7],
  "Split each fifth in two.","Three fifths is six tenths. The second runner is already measured in tenths.","The numerators are 6 and 7. The second runner is one tenth ahead.","ordered");
ask("On a twelfth grid","Express ~\\frac23~ and ~\\frac34~ in twelfths. Give the numerators in that order.","eqCompare",[2,3,3,4],[8,9],
  "Choose the number of twelfths in one third and one quarter.","There are four twelfths in a third and three in a quarter.","Multiply to get ~2\\times4=8~ and ~3\\times3=9~ twelfths.","ordered");
ask("A shared tick","Mark ~\\frac58~ and ~\\frac{15}{24}~ on a line divided into 24 equal intervals per unit. Give the two tick numbers from zero.","eqCompare",[5,8,15,24],[15,15],
  "Each eighth spans three intervals.","Five eighths spans ~5\\times3=15~ intervals.","The second marker is also at tick 15. The two fractions are equal.","ordered");
ask("Pass one whole","On a scale of sixths, give the tick numbers for ~1\\frac13~ and ~\\frac76~ in that order, counting from zero.","eqCompare",[4,3,7,6],[8,7],
  "Locate 1 at the sixth tick.","A further third is two more sixths, taking the first marker to 8.","The second is at 7, so the mixed number lies one sixth farther right.","ordered");
ask("A very close pair","Write ~\\frac56~ and ~\\frac45~ over a denominator of 30. Give the resulting numerators in order.","eqCompare",[5,6,4,5],[25,24],
  "Find how many thirtieths make each original part.","Five sixths gives ~5\\times5=25~ thirtieths.","Four fifths gives ~4\\times6=24~ thirtieths. The difference is just one thirtieth.","ordered");
ask("Decimal on the line","Write ~0.65~ and ~\\frac7{10}~ in twentieths. Enter the numerators in that order.","eqCompare",[13,20,7,10],[13,14],
  "Simplify 65 hundredths.","Divide both parts of ~65/100~ by 5 to obtain ~13/20~.","Double both parts of ~7/10~ to get ~14/20~.","ordered");

section("Check the fractional parts",reader,5,[7,9],"Use the same whole for each fraction. Simplify before entering a numerator and denominator.",
  ["Compare a difference","~\\frac56-\\frac14=\\frac{10}{12}-\\frac3{12}=\\frac7{12}~. The numerator and denominator have no common factor above 1."]);
ask("A piece of ribbon","A ribbon is ~\\frac78~ m long. A maker uses ~\\frac14~ m. Give the numerator and denominator of the remaining length in metres in lowest terms.","frCommon",[7,8,1,4,1],[5,8],
  "Count all pieces in eighths.","One quarter equals two eighths. Subtract the numerators to obtain five eighths.","The length is ~5/8~ m. Enter 5 then 8.","ordered");
ask("Exchange a whole","Find ~3\\frac15-1\\frac35~. Give the whole part and then the numerator of the remaining fifths.","frCommon",[16,5,8,5,1],[1,3],
  "Trade a whole for five fifths.","Write ~3\\frac15~ as two wholes and six fifths. Remove one whole and three fifths.","One whole and three fifths remain. Enter 1 then 3.","ordered");
ask("Part of a panel","Three quarters of a panel is blue. One third of that blue part is striped. Give the numerator and denominator of the striped fraction of the whole in lowest terms.","frProduct",[3,4,1,3],[1,4],
  "The second fraction acts on the blue part.","Multiply ~\\frac34\\times\\frac13=\\frac3{12}~.","Cancel 3 to obtain ~1/4~ of the whole.","ordered");
ask("Two shaded directions","Shade two thirds of the height and three fifths of the width of a rectangle. Give the numerator and denominator of the overlap as a simplified fraction of the area.","frProduct",[2,3,3,5],[2,5],
  "Imagine a grid with three rows and five columns.","The overlap covers six of fifteen equal cells.","Divide both parts of ~6/15~ by 3 to obtain ~2/5~.","ordered");

section("Share one whole",calculate,4,[11,14],"Use division to share a quantity and check the result by multiplying back.",
  ["Share a fraction","Share ~\\frac35~ of a litre equally between two cups. Each gets ~\\frac35\\div2=\\frac3{10}~ of a litre. Two shares add to the original amount."]);
ask("Three equal portions","Share ~\\frac78~ kg equally between three packs. Give the numerator and denominator of one pack’s mass in kilograms in lowest terms.","frDivide",[7,8,3,1],[7,24],
  "A third of the original amount goes in each pack.","Dividing by 3 gives ~7/(8\\times3)=7/24~.","Multiplying ~7/24~ by 3 returns ~7/8~.","ordered");
ask("Four equal cups","Four cups share ~1\\frac12~ litres equally. Give one share as a fraction of a litre in lowest terms, numerator first.","frDivide",[3,2,4,1],[3,8],
  "Express the total as three halves.","Divide each half into four equal pieces. Each piece is an eighth.","Each cup gets three pieces, so its share is ~3/8~ litre.","ordered");
ask("Six pieces from a strip","A strip ~\\frac9{10}~ m long is cut into six equal pieces. Give the numerator and denominator of one length in metres in lowest terms.","frDivide",[9,10,6,1],[3,20],
  "Multiply the denominator by the number of pieces, then simplify.","Each piece measures ~9/60~ m.","Cancel a factor of 3 to obtain ~3/20~ m.","ordered");
ask("Complete a third bar","Three display bars must each total one whole. The unfinished third bar already covers ~\\frac38~ and ~\\frac14~ in separate sections. How many more eighths will fill it?","frCommon",[3,8,1,4,0],3,
  "First count the occupied eighths.","The marked parts occupy ~3/8+2/8=5/8~.","The remaining ~8/8-5/8=3/8~ needs three eighths.");

section("Follow the remainders",reader,10,[15,17,19,21,23,28],"Record each quotient digit and the remainder it leaves. Stop when the remainder is zero or a non-zero remainder returns.",
  ["Zero or a loop?","For ~\\frac16~, dividing 10 by 6 gives digit 1 and remainder 4. Dividing 40 by 6 gives digit 6 and remainder 4 again. The same input will always give the same digit, so ~\\frac16=0.1\\dot6~. Only the 6 repeats."]);
ask("One division step","Write ~\\frac45~ as a decimal. What remainder tells you to stop? Enter the decimal value.","rnDivide",[4,5,1],0.8,
  "There are 40 tenths in four wholes.","~40\\div5=8~ with zero remainder.","The quotient is exactly 0.8. A zero remainder ends the division.");
ask("A terminating pair","What decimal is exactly equal to ~\\frac7{20}~?","rnDivide",[7,20,2],0.35,
  "Start with ~70\\div20~.","The first digit is 3 with 10 left. Then ~100\\div20=5~ exactly.","The two digits give 0.35. A check is ~35/100=7/20~.");
ask("One more column","Find the exact decimal value of ~\\frac58~.","rnDivide",[5,8,2],0.625,
  "Multiply each non-zero remainder by ten before continuing.","50 gives digit 6 and remainder 2. Then 20 gives digit 2 and remainder 4.","The last division ~40\\div8~ gives 5 and remainder 0. The result is 0.625.");
ask("A return after one step","For ~\\frac29~, which digit repeats forever after the decimal point?","rnDivide",[2,9,1],2,
  "The division begins with remainder 2.","~20=2\\times9+2~. The remainder has returned to 2.","Every new digit is therefore 2 and ~\\frac29=0.\\dot2~.");
ask("Identify the repeating digit","In ~\\frac56=0.8333\\ldots~, which single digit needs a dot?","rnDivide",[5,6,1],3,
  "Compare the first two remainders.","~50=8\\times6+2~ and ~20=3\\times6+2~.","Remainder 2 keeps producing 3. Write ~0.8\\dot3~ with the dot over 3 only.");
ask("A leading zero","How many digits are in the shortest recurring block of ~\\frac1{11}=0.090909\\ldots~?","rnDivide",[1,11,2],2,
  "The first zero after the point is a digit too.","The first division gives 0 with remainder 10. The second gives 9 with remainder 1.","Remainder 1 restarts the division. The block 09 has length 2.");
const column="Give the next quotient digit and the new remainder, in order. ";
ask("Start with four","Calculate the first decimal step of ~4\\div7~. "+column,"rnDivide",[4,7,1],[5,5],
  "Use the largest multiple of 7 that does not exceed 40.","~5\\times7=35~ and ~6\\times7=42~ is too large.","~40=5\\times7+5~. Both the digit and the remainder are 5.","ordered");
ask("Carry a five","The first step of ~4\\div7~ leaves 5. "+column,"rnDivide",[4,7,2],[7,1],
  "Bring the remainder into the hundredths column.","The new dividend is 50. Seven groups of 7 use 49.","~50=7\\times7+1~. The quotient starts 0.57.","ordered");
ask("A zero inside the block","In ~1\\div13~, the first decimal digit comes from dividing 10 by 13. "+column,"rnDivide",[1,13,1],[0,10],
  "A digit can be zero even though the division must continue.","Thirteen does not fit into 10 even once.","~10=0\\times13+10~. Keep the zero and carry 10 to the next column.","ordered");
ask("After the zero","The first decimal digit of ~\\frac1{13}~ is 0 with remainder 10. "+column,"rnDivide",[1,13,2],[7,9],
  "This column uses 100 as the dividend.","~7\\times13=91~ and ~8\\times13=104~.","~100=7\\times13+9~. The first two digits are 07.","ordered");
ask("Watch the last column","For ~\\frac3{16}~, the quotient begins 0.187 and the remainder is 8. "+column,"rnDivide",[3,16,3],[5,0],
  "Multiply 8 by ten.","~80=5\\times16+0~.","The digit 5 completes 0.1875. The remainder is zero.","ordered");
ask("A repeating pair of digits","Give the first two digits after the decimal point in ~\\frac4{11}~, one per box.","rnDivide",[4,11,1],[3,6],
  "Start with 40 and keep the first remainder.","~40=3\\times11+7~ and ~70=6\\times11+4~.","The first two digits are 3 and 6. The return to 4 starts the block again.","ordered");
ask("A fixed part first","For ~\\frac7{12}=0.58333\\ldots~, how many decimal digits come before the repetition and how many are in the shortest repeating block?","rnDivide",[7,12,3],[2,1],
  "Start counting just after the decimal point.","The remainders after 5, 8 and 3 are 10, 4 and 4.","The fixed digits are 58 and the block is 3. The lengths are 2 and 1.","ordered");
ask("Six different steps","The remainders for ~\\frac17~ begin at 1 and continue 3, 2, 6, 4, 5, 1. Give the length of the shortest repeating block and its first digit.","rnDivide",[1,7,5],[6,1],
  "Count how many divisions are needed to return to 1.","The six divisions produce digits 1, 4, 2, 8, 5 and 7.","The block 142857 has six digits, starting with 1.","ordered");
ask("Across the units point","For ~\\frac{17}{6}~, find the whole part and the single recurring digit in order.","rnDivide",[17,6,2],[2,3],
  "Divide 17 by 6 before bringing down any zeros.","There are two wholes with remainder 5. The next division gives 8 with remainder 2.","Remainder 2 repeatedly produces 3. Thus ~17/6=2.8\\dot3~.","ordered");

section("Predict before you divide",reader,11,[30,31,33,36,41,45],"Reduce the fraction first. Test whether its denominator divides a power of ten.",
  ["Why the denominator matters","A terminating decimal can be written over 10, 100 or a higher power of ten. These have only 2 and 5 as prime factors. For ~\\frac{21}{60}=\\frac7{20}~, the factor 3 disappears. The reduced denominator 20 divides 100, so the decimal ends."]);
const types=["Terminating","Recurring"];
ask("A power of two","Before dividing, decide which type of decimal represents ~\\frac{13}{32}~.","rnEnd",[13,32],"Terminating",
  "Try to make the denominator a power of ten.","The denominator is ~2^5~. Multiplying both parts by ~5^5~ makes the denominator ~10^5~.","So the decimal terminates. Its exact value is 0.40625.",types);
ask("Remove the shared three","Reduce ~\\frac{21}{48}~. Enter the reduced numerator and denominator in order, then predict the decimal type.","rnEnd",[21,48],[7,16],
  "Check whether both parts are multiples of 3.","Divide 21 and 48 by 3 to get 7 and 16.","The denominator ~16=2^4~ divides 10000. The decimal terminates.","ordered");
ask("The factor left behind","Will ~\\frac7{30}~ terminate or recur?","rnEnd",[7,30],"Recurring",
  "Reduce before testing the factors.","There is no common factor above 1. The denominator contains ~2\\times3\\times5~.","The factor 3 prevents a power of ten from clearing the denominator. The decimal recurs.",types);
ask("Same denominator, new numerator","What type of decimal represents ~\\frac9{30}~?","rnEnd",[9,30],"Terminating",
  "The numerator now contains a factor of 3.","Cancelling 3 gives ~3/10~.","The decimal is exactly 0.3. The original denominator alone was misleading.",types);
ask("Check a prediction","For ~\\frac{18}{45}~, give the reduced denominator and the minimum number of decimal places needed for an exact decimal.","rnEnd",[18,45],[5,1],
  "Divide by the greatest common factor first.","A factor of 9 cancels to leave ~2/5~.","The denominator is 5. The decimal 0.4 ends after one place.","ordered");
ask("All the elevenths","Which statement holds for every fraction ~n/11~ with an integer n from 1 to 10?","rnEnd",[8,11],"All have recurring decimals",
  "Which numerators could cancel a factor of 11?","None of the ten proper numerators is a multiple of the prime 11.","The denominator always retains 11, so every one of these fractions recurs.",["All have recurring decimals","Only the even numerators terminate","All have terminating decimals"]);
ask("A mixed denominator","For ~\\frac{15}{72}~, find the reduced denominator and then what remains of that denominator after removing every factor of 2 and 5.","rnEnd",[15,72],[24,3],
  "Cancel 3 before stripping out factors.","~15/72=5/24~. Now ~24=2^3\\times3~.","Removing the three factors of 2 leaves 3. That predicts a recurring decimal.","ordered");
ask("Enough powers of ten","Consider ~\\frac{17}{40}~. Give the minimum number of decimal places and then the numerator when written over 1000.","rnEnd",[17,40],[3,425],
  "Forty divides 1000 but does not divide 100.","Since ~40=2^3\\times5~, the smallest suitable power of ten is ~10^3~.","Multiply top and bottom by 25. The numerator is ~17\\times25=425~.","ordered");
ask("Check before trusting a screen","A calculator shows 0.272727 for ~\\frac3{11}~. Is the exact value terminating or recurring?","s8DigitLens",[3,11,6,0],"Recurring",
  "Check the reduced denominator instead of counting displayed places.","The fraction still has denominator 11.","It must recur. The block 27 repeats beyond the six places shown.",types);
ask("Cancel a large common factor","Reduce ~\\frac{42}{70}~. Give the reduced denominator and the exact decimal in order.","rnEnd",[42,70],[5,0.6],
  "Both numbers are divisible by 14.","Cancelling 14 gives ~3/5~.","The denominator is 5 and the exact value is 0.6.","ordered");
ask("Find all the endings","Which of these fractions have a terminating decimal? Choose every correct card.","rnEnd",[9,24],"9/24|7/35",
  "Test each fraction after cancelling.","~9/24=3/8~ and ~7/35=1/5~ both terminate.","The others reduce to ~1/6~ and ~2/9~. Each retains a factor of 3.",["9/24","5/30","7/35","8/36"]);
ask("Disprove a general rule","A learner says that if a unit fraction recurs, all its positive proper multiples recur. Which fraction disproves this using twelfths?","rnEnd",[1,12],"3/12",
  "Look for a numerator that removes the factor 3.","The unit fraction ~1/12~ recurs, but ~3/12=1/4~.","The multiple equals 0.25. The other options keep a factor of 3 below the line.",["1/12","3/12","5/12","7/12"]);
ask("A new denominator","Which decimal type represents ~\\frac{27}{75}~?","rnEnd",[27,75],"Terminating",
  "Reduce by 3 first.","The fraction is ~9/25~ and the denominator is ~5^2~.","Multiply by ~4/4~ to see ~36/100=0.36~.",types);
ask("How many places?","Give the reduced denominator of ~\\frac{28}{160}~ and the minimum number of decimal places needed.","rnEnd",[28,160],[40,3],
  "Compare the powers of 2 and 5 after reduction.","Cancelling 4 leaves ~7/40~. The denominator contains three factors of 2 and one of 5.","Three places are needed. Indeed, ~7/40=0.175~.","ordered");
ask("Find a hidden seven","For ~\\frac{45}{126}~, give the reduced denominator and the prime factor that remains after removing all factors of 2 and 5 from it.","rnEnd",[45,126],[14,7],
  "Try the common factor 9.","~45/126=5/14~ and ~14=2\\times7~.","The factor 7 survives, so the decimal recurs.","ordered");
ask("Defend the test","Why must a reduced fraction with denominator 125 have a terminating decimal?","rnEnd",[41,125],"125 divides a power of ten",
  "Try the denominator 1000.","~125\\times8=1000~. Multiply the numerator by 8 as well.","That gives an exact fraction over a power of ten, so at most three places are needed.",["Every odd denominator works","125 divides a power of ten","Any three-digit denominator works"]);

section("Place the dots",reader,10,[46,47,49,51,54,56],"Count decimal places from one just after the point. Mark the shortest block starting as early as possible.",
  ["Where does the cycle start?","For ~\\frac1{12}=0.083333\\ldots~, the third digit starts the repeat. Write ~0.08\\dot3~. For ~\\frac1{11}=0.090909\\ldots~, mark both ends of 09 as ~0.\\dot0\\dot9~."]);
const ends="Give the first and last decimal positions of the shortest repeating block, starting at its earliest occurrence. Use the same position twice for a single digit.";
ask("A recurring six","For ~0.166666\\ldots~ the 6 repeats. "+ends,"s8DotCheck",[1,3,1,1],[2,2],
  "The first decimal place is occupied by 1.","The cycle starts at position 2 and contains only 6.","Write ~0.1\\dot6~. Both ends refer to position 2.","ordered");
ask("Keep the zero","For ~0.090909\\ldots~ the pair 09 repeats. "+ends,"s8DotCheck",[1,6,2,2],[1,2],
  "Omitting the zero would turn the repeating part into a run of nines.","The first 0 after the point starts the repeating pair. The 9 at position 2 ends it.","Write ~0.\\dot0\\dot9~. The positions are 1 and 2.","ordered");
ask("One fixed digit","Consider ~\\frac1{22}=0.0454545\\ldots~. "+ends,"s8DotCheck",[1,9,1,2],[2,3],
  "Try reading the digits after the initial zero in pairs.","The tenths digit 0 is fixed. Then 45 repeats.","Write ~0.0\\dot4\\dot5~. The marks go at positions 2 and 3.","ordered");
ask("Six digits in a loop","Consider ~\\frac27=0.285714285714\\ldots~. "+ends,"s8DotCheck",[2,4,1,3],[1,6],
  "Look for the first full return of the digits 285714.","The block starts with 2 at position 1 and ends with 4 at position 6.","There are no earlier repeated blocks. Write ~0.\\dot2 8571\\dot4~.","ordered");
ask("Read a dot","Which expansion is represented by ~0.4\\dot2~?","s8DotCheck",[38,13,2,2],"0.422222…",
  "A single dot marks one digit only.","The 4 occurs once in the tenths place.","The 2 repeats from the hundredths place, so the digits start 0.422222 and continue with twos.",["0.424242…","0.422222…","0.442442…"]);
ask("The first marked pair","For ~\\frac2{27}=0.074074\\ldots~, enter the two digits that carry dots, in left-to-right order.","s8DotCheck",[2,10,1,2],[0,4],
  "Write the shortest block, including any initial zero.","The recurring block is 074.","Mark its first and last digits as ~0.\\dot0 7\\dot4~. Enter 0 then 4.","ordered");
ask("A block beginning later","In ~\\frac7{15}=0.466666\\ldots~, enter the fixed digit then the repeating digit.","s8DotCheck",[7,8,1,2],[4,6],
  "The first division of 70 by 15 leaves 10.","The next division of 100 by 15 gives 6 and leaves 10 again.","The first digit is 4. The cycle is the single digit 6, giving ~0.4\\dot6~.","ordered");
ask("Recover two places","Write out ~0.\\dot3 5\\dot1~. Give the fourth and the eighth decimal digits.","s8DotCheck",[13,11,1,3],[3,5],
  "The middle digit between two dots repeats with them.","The digits run 351, 351, 351 and so on.","Position 4 starts the second block with 3. Position 8 is the middle of the third block, so it is 5.","ordered");
ask("Cut off or round?","A four-place screen shows ~\\frac23~. Give the decimal cut off after four places and then the decimal rounded to four places.","s8DigitLens",[2,3,4,0],[0.6666,0.6667],
  "Write one more 6 than the display can show.","Cutting off keeps the first four digits as 0.6666.","The fifth 6 raises the last kept digit, giving 0.6667. Neither display is exact.","ordered");
ask("An exact-looking result","A short screen shows 0.142857 for ~\\frac17~. Why can you be certain the fraction has more digits?","s8DigitLens",[1,7,6,0],"The non-zero starting remainder returns",
  "Check the remainder after the six digits.","~142857\\times7=999999~. One is left from a million.","That remainder restarts the division. The display omits another copy of the block.",["Six places always mean a recurring decimal","The non-zero starting remainder returns","All fractions less than one recur"]);
ask("Two fixed places","For ~\\frac5{12}=0.416666\\ldots~, give the decimal position of the first recurring digit and then that digit.","s8DotCheck",[5,7,1,2],[3,6],
  "The digits 4 and 1 occur before the run of sixes.","The start is the third decimal place.","The recurring digit is 6. Write ~0.41\\dot6~.","ordered");
ask("An eight-place screen","The decimal for ~\\frac17~ repeats 142857. Enter its seventh and eighth digits after the point.","rnDivide",[1,7,6],[1,4],
  "The sixth place is the end of a block.","At the seventh place the block restarts.","The next pair is 1 and 4, the first two digits of 142857.","ordered");
ask("A later digit","The shortest block of ~\\frac5{11}~ is 45. Give the thirteenth and twentieth digits after the point.","s8DotCheck",[5,6,1,2],[4,5],
  "Which digit occupies the odd positions?","The first, third and all other odd positions have digit 4. Even positions have 5.","Position 13 is odd and position 20 is even. Enter 4 then 5.","ordered");
ask("Which zero repeats?","For ~\\frac1{90}=0.011111\\ldots~, give the number of fixed decimal digits and then the position of the single dot.","s8DotCheck",[1,13,1,1],[1,2],
  "The digit 0 immediately after the point belongs to the fixed part.","The digit 1 begins at the second decimal place and repeats.","There is one fixed digit. Write ~0.0\\dot1~ with the dot at position 2.","ordered");

section("Minutes as fractions of an hour",reader,5,[60,62],"Use sixty minutes per hour. Check whether the fraction of an hour ends or recurs.",
  ["Twenty minutes","~20/60=1/3~ of an hour, so 20 minutes is ~0.\\dot3~ hours. A display of 0.33 hours would be only 19.8 minutes."]);
ask("A short walk","A walk lasts 10 minutes. Express the duration as a fraction of an hour in simplest form. Give its denominator and then the recurring digit in the decimal hours.","s8DigitLens",[10,60,5,0],[6,6],
  "Divide 10 by 60.","~10/60=1/6=0.1666\\ldots~.","The reduced denominator is 6. The repeating digit also happens to be 6.","ordered");
ask("A quarter and more","A train waits for 25 minutes. Give the reduced denominator of the fraction of an hour and then the first decimal place where the repetition begins.","s8DigitLens",[25,60,7,0],[12,3],
  "Cancel a factor of 5.","~25/60=5/12=0.41666\\ldots~.","The denominator is 12 and the 6 starts at position 3.","ordered");
ask("A forty-minute session","Convert 40 minutes to hours. Give the recurring digit and then the duration rounded to two decimal places in hours.","s8DigitLens",[40,60,2,1],[6,0.67],
  "Simplify by dividing 40 and 60 by 20.","~40/60=2/3=0.\\dot6~ hours.","The digit is 6. The third decimal place rounds 0.66 up to 0.67 hours.","ordered");
ask("A recording that ends","A demonstration takes 27 minutes. Give the reduced denominator of its fraction of an hour and then the exact number of hours as a decimal.","s8DigitLens",[27,60,2,0],[20,0.45],
  "Cancel the shared factor 3.","~27/60=9/20~. Only factors of 2 and 5 remain in 20.","The denominator is 20. Multiplying by ~5/5~ gives ~45/100=0.45~ hours.","ordered");

section("Challenge a calculator claim",reader,6,[64,65,67,68],"Use a remainder, a reduced fraction or a check by multiplication to distinguish a rounded display from an exact result.",
  ["Matching screens","At two decimal places ~\\frac16~ and ~\\frac{17}{100}~ both round to 0.17. The first is a little smaller because ~1\\times100<17\\times6~."]);
ask("A cycle inside one whole","For ~\\frac{14}{11}~, give the first two decimal digits after the point, in order.","rnDivide",[14,11,1],[2,7],
  "Remove one whole to leave remainder 3.","~30=2\\times11+8~ and ~80=7\\times11+3~.","The remainder returns to 3. The two digits are 2 and 7, giving ~1.\\dot2\\dot7~.","ordered");
ask("Same screen, different values","Round ~\\frac16~ and ~\\frac{17}{100}~ to two decimal places. Give both screen readings in order.","s8DigitLens",[1,6,2,1],[0.17,0.17],
  "Use the third decimal digit of the first fraction.","The first value is 0.1666… and rounds to 0.17.","The second is exactly 0.17. Equal rounded displays can hide a difference.","ordered");
ask("A false denominator rule","A student says every fraction with denominator 30 in its original form recurs. Which numerator from 1, 7, 12 and 13 gives a counterexample?","rnEnd",[12,30],12,
  "Look for the factor of 30 that is neither 2 nor 5.","The numerator must cancel 3. Of the four candidates only 12 can do that.","~12/30=2/5=0.4~ is a terminating decimal.");
ask("The first digit repeats later","A learner writes ~\\frac16=0.\\dot1\\dot6~. What decimal does that notation actually describe?","s8DotCheck",[16,14,1,2],"0.161616…",
  "The two dots enclose a complete block.","With both digits marked, the block is 16.","The written number equals ~16/99~. For ~1/6~ only the 6 should be marked.",["0.166666…","0.161616…","0.111666…"]);
ask("Can a longer display settle it?","A display of ~\\frac38~ reads 0.375000. Which evidence proves that the exact decimal terminates?","rnDivide",[3,8,3],"The third step leaves remainder zero",
  "A finite display cannot show every possible later place.","Dividing 30, then 60, then 40 by 8 produces 3, 7 and 5, with final remainder 0.","The zero remainder proves there is nothing left. Extra zeroes on the screen do not change 0.375.",["The display has six places","The third step leaves remainder zero","The numerator is odd"]);
ask("Choose the exact value","Which fraction is exactly equal to ~0.\\dot7\\dot2~?","s8DotCheck",[8,6,1,2],"8/11",
  "Compare the repeating block with the quotient digits.","Dividing 80 by 11 gives digit 7 and remainder 3. Dividing 30 by 11 gives digit 2 and remainder 8.","The initial remainder has returned, so ~8/11=0.727272\\ldots~. The fraction ~72/100~ would end.",["72/100","7/9","8/11"]);

section("Exit · exact or approximate?",reader,4,[70,71,72],"Reduce first, place the dots and check an approximate value.");
ask("Exit · reduce and decide","Which decimal type represents ~\\frac{33}{120}~?","rnEnd",[33,120],"Terminating",
  "Cancel the factor of 3.","~33/120=11/40~. Only factors of 2 and 5 remain in the denominator.","The decimal is exactly 0.275, so it terminates.",types);
ask("Exit · place both dots","For ~\\frac5{22}=0.2272727\\ldots~, give the positions of the first and last digits of the shortest recurring block beginning as early as possible.","s8DotCheck",[5,9,1,2],[2,3],
  "Look carefully at the two adjacent digits 2.","The first 2 is fixed. After it, 27 repeats.","Write ~0.2\\dot2\\dot7~ with dots at positions 2 and 3.","ordered");
ask("Exit · compare the display","A calculator rounds ~\\frac79~ to three decimal places. What decimal does it show?","s8DigitLens",[7,9,3,0],0.778,
  "Write down four decimal digits before rounding.","The exact value is ~0.\\dot7~. The fourth decimal digit is 7.","Increase the third digit to 8. The displayed value is 0.778.");

export const cycleDigitsDeck=assemble(lowerLessons[117],groups,cards,{model:"s8DigitLens",seed:[5,6,4,1]},{
  hook:"A calculator says 0.8333. Which remainder would tell you whether that was the end of the answer?",
  objective:"Recognise fractions equivalent to recurring decimals, place dots over the repeating digits and explain the limits of a calculator display.",
  success:"I can follow the remainders, reduce a fraction before predicting the decimal type and distinguish a fixed prefix from the recurring block.",
  codes:"8Nf.01 · 8Nf.06 · 8Nf.02 · 8Nf.03 · 8Nf.04",
  homework:"Make a table for one divided by each integer from 2 to 12. Predict whether each ends, record its remainder trail and mark recurring digits. Check the displays. Find a numerator that changes the prediction for twelfths.",
  examples,notes:[
    ["Division","Multiply the current remainder by ten. Record a digit and carry the new remainder."],
    ["End or repeat","A zero remainder stops the division. A repeated non-zero remainder restarts the same cycle."],
    ["Denominator","Reduce first. A decimal terminates exactly when the denominator divides a power of ten."],
    ["Dots","Place a dot over a single recurring digit or over the two ends of a repeating block. Keep leading zeros."],
    ["Display","A short screen can round or cut off digits. Test the exact fraction before deciding."]
  ]
});
