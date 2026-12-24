import {assemble,type Model} from "./public-lesson";
import {lowerLessons} from "./public-lower-lessons";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<Model>();
const reader="lower-0862-s8-decimals-percentages",fraction="lower-0862-s8-fraction-calculations";

section("Find the easy calculation",reader,6,[1,3,4,5],"Look for a whole, a repeated factor or a useful cancellation. Explain why your first step is allowed.",
  ["A whole in disguise","For ~\\frac5{11}\\times18+\\frac6{11}\\times18~, factor out 18. The two fractions add to 1, so the total is 18. This is the distributive law."]);
ask("A complete pair","Find ~\\frac7{12}+\\frac5{12}~ mentally.","s8JoinTerms",[7,5,12,1,1,0],1,
  "Keep the common unit.","Seven twelfths and five twelfths total twelve twelfths.","Twelve of those pieces make one whole.");
ask("A shared factor","Calculate ~\\frac38\\times17+\\frac58\\times17~.","s8JoinTerms",[3,5,8,17,1,0],17,
  "Read 17 as a common factor.","Group the two fractions to make ~3/8+5/8=1~.","The result is ~1\\times17=17~.");
ask("Reorder a sum","Find ~\\frac5{13}+\\frac34+\\frac8{13}~.","s8JoinTerms",[5,8,13,1,1,0],"7/4",
  "Which pair shares a denominator?","The two thirteenths terms sum to one whole.","Add the remaining three quarters. The total is ~1\\frac34=7/4~.");
ask("Use a reciprocal early","Evaluate ~16\\div\\frac89~ by cancelling before multiplying.","s8MakeGroups",[16,8,9,0],18,
  "Replace division by the fraction with multiplication by its reciprocal.","~16\\times9/8=(16/8)\\times9~.","The small calculation ~2\\times9~ gives 18.");
ask("Respect the order","Which operation comes first in ~\\frac25+\\frac35\\times4~?","s8ChangeBrackets",[2,3,5,4,0,0],"Multiply three fifths by four",
  "Look for any brackets that would change the order.","Multiplication takes priority over addition in this expression.","Find ~12/5~ before adding ~2/5~. The result is ~14/5~.",["Add the fractions","Multiply three fifths by four","Multiply two fifths by four"]);

section("Group the useful pair",reader,8,[6,8,10,12,15],"Give the requested subtotal before the final answer. If a term moves, keep its sign with it.",
  ["Keep the signs","In ~\\frac7{10}-\\frac13+\\frac3{10}~, bring the two positive tenths together. The result is ~1-1/3=2/3~. Keep the minus sign on one third."]);
const pair="Give the sum of the two terms with matching denominators, then the total.";
ask("An extra fifth","Calculate ~\\frac29+\\frac15+\\frac79~. "+pair,"s8JoinTerms",[2,7,9,1,1,0],[1,"6/5"],
  "Move the ninths together.","~2/9+7/9=1~.","Adding the fifth gives ~1+1/5=6/5~.","ordered");
ask("Two whole units","Calculate ~\\frac75+\\frac13+\\frac35~. "+pair,"s8JoinTerms",[7,3,5,1,1,0],[2,"7/3"],
  "A useful pair may give more than one whole.","The fifths make ~10/5=2~.","Adding one third gives ~7/3~.","ordered");
ask("An awkward term between","In ~\\frac47-\\frac38+\\frac37~, add the two positive terms. Give their subtotal and the final answer.","s8JoinTerms",[4,3,7,1,1,0],[1,"5/8"],
  "Keep minus three eighths attached to its sign.","The sevenths give ~4/7+3/7=1~.","Then ~1-3/8=5/8~.","ordered");
ask("A whole and a half","For ~\\frac56+\\frac15+\\frac46~, give the sum of the sixths, then the total in lowest terms.","s8JoinTerms",[5,4,6,1,1,0],["3/2","17/10"],
  "Simplify the nine sixths first.","~9/6=3/2~.","~3/2+1/5=15/10+2/10=17/10~.","ordered");
ask("Pair the negative terms","For ~3-\\frac5{12}-\\frac7{12}~, give the total amount taken away and then the amount remaining.","s8JoinTerms",[5,7,12,1,1,0],[1,2],
  "Both fractions are removed from the same starting amount.","Subtracting twice removes ~5/12+7/12=1~ altogether.","The remainder is ~3-1=2~.","ordered");
ask("A subtraction in the middle","For ~\\frac{11}8-\\frac15-\\frac38~, give the difference between the eighths and then the final answer.","frCommon",[11,8,3,8,1],[1,"4/5"],
  "Move the negative three eighths beside the first term.","~11/8-3/8=8/8=1~.","Subtracting the remaining fifth leaves ~4/5~.","ordered");
ask("One decimal term","Calculate ~\\frac3{10}+0.45+\\frac7{10}~. Give the fraction-pair subtotal and the final value as a decimal.","s8JoinTerms",[3,7,10,1,1,0],[1,1.45],
  "Pair the fractions on either side.","The tenths sum to 1.","The total is ~1+0.45=1.45~.","ordered");
ask("Break one into parts","In ~1-\\frac27-\\frac37~, give the fraction removed and then the fraction left.","s8JoinTerms",[2,3,7,1,1,0],["5/7","2/7"],
  "Write one whole as seven sevenths.","The removal is ~2/7+3/7=5/7~.","Two sevenths remain.","ordered");
ask("Complete two pairs","Use ~\\frac38+\\frac5{12}+\\frac58+\\frac7{12}~. Give the sum of the eighths and the total of all four terms.","s8JoinTerms",[3,5,8,1,1,0],[1,2],
  "Make one pair for each denominator.","The eighths make one whole. The twelfths make another.","The entire sum is 2.","ordered");
ask("Change to friendly units","For ~\\frac14+\\frac7{20}+\\frac34~, give the sum of the quarters and then the total as a decimal.","s8JoinTerms",[1,3,4,1,1,1],[1,1.35],
  "Pair the quarter terms before converting to decimals.","The quarters total 1 and ~7/20=0.35~.","The final result is 1.35.","ordered");

section("Cancel before multiplying",fraction,6,[16,18,20,21],"Identify a factor shared by a numerator and a denominator. Divide both by that factor.",
  ["Reduce early","For ~\\frac{14}{15}\\times\\frac5{21}~, cancel 7 between 14 and 21 and cancel 5 between 5 and 15. What remains is ~\\frac23\\times\\frac13=\\frac29~."]);
ask("Cancel an eight","Work out ~\\frac38\\times24~. Give the factor left from 24 after cancelling 8, then the product.","frProduct",[3,8,24,1],[3,9],
  "Divide 24 by the whole denominator.","~24/8=3~.","The three remaining groups of three give 9.","ordered");
ask("A common ten","Find ~\\frac9{20}\\times30~. Divide 30 and 20 by 10. Give the denominator left from 20 and the final product.","frProduct",[9,20,30,1],[2,"27/2"],
  "Reduce the ratio of 30 to 20 first.","The ratio reduces to ~3/2~. The denominator is 2.","The product is ~9\\times3/2=27/2~.","ordered");
ask("A product of three","In ~\\frac37\\times\\frac59\\times14~, give the product of the first and last factors, then the answer.","frProduct",[3,7,14,1],[6,"10/3"],
  "Multiplication lets you rearrange all three factors.","~14\\times3/7=6~.","~6\\times5/9=30/9=10/3~.","ordered");
ask("Two cancellations","Calculate ~\\frac{15}{22}\\times\\frac{11}{25}~. Give the remaining numerator from 15 after cancelling 5 and the simplified product.","frProduct",[15,22,11,25],[3,"3/10"],
  "Pair 15 with 25 and 11 with 22.","The first pair gives ~3/5~ and the second gives ~1/2~.","Multiply the reduced fractions to get ~3/10~.","ordered");
ask("Divide a product","Evaluate ~\\frac7{12}\\times18\\div7~. Give the multiplier of 18 once the sevens cancel, then the result.","frProduct",[1,12,18,1],["1/12","3/2"],
  "Dividing by 7 multiplies the product by one seventh.","~7/12\\times1/7=1/12~.","~18/12=3/2~.","ordered");
ask("A negative factor","Find ~-\\frac{12}{35}\\times\\frac{21}8~. Give the reduced positive ratio ~21/35~ and the signed product.","frProduct",[-12,35,21,8],["3/5","-9/10"],
  "Simplify the two positive ratios, carrying one minus sign.","~21/35=3/5~ and ~12/8=3/2~.","One negative factor makes the product ~-(3/5)(3/2)=-9/10~.","ordered");

section("One multiplication instead of two",reader,9,[22,24,27,30,33],"Look for the same factor in both products. Collect it and combine what is left.",
  ["Collect a fractional factor","In ~\\frac49\\times\\frac{13}7+\\frac{14}9\\times\\frac{13}7~, both terms contain ~13/7~. Collect to get ~\\frac{18}9\\times\\frac{13}7=\\frac{26}7~."]);
const collect="Give the sum of the coefficients of the shared factor, then the total.";
ask("Seven equal strips","For ~\\frac27\\times31+\\frac57\\times31~, use 31 as the shared factor. "+collect,"s8JoinTerms",[2,5,7,31,1,0],[1,31],
  "Keep 31 outside a single bracket.","~2/7+5/7=1~.","One copy of 31 gives 31.","ordered");
ask("The factor moves","For ~19\\times\\frac{11}{16}+\\frac5{16}\\times19~, collect 19. "+collect,"s8JoinTerms",[11,5,16,19,1,0],[1,19],
  "The order of factors in a product can change.","Collect 19 to leave ~11/16+5/16=1~.","Multiply by 19 to get 19.","ordered");
ask("A shared fraction","For ~\\frac49\\times\\frac{17}6+\\frac59\\times\\frac{17}6~, collect ~17/6~. "+collect,"s8JoinTerms",[4,5,9,17,6,0],[1,"17/6"],
  "The method works with a fractional factor too.","The coefficients add to ~9/9=1~.","One copy of ~17/6~ is ~17/6~.","ordered");
ask("More than a whole","For ~\\frac7{10}\\times13+\\frac{13}{10}\\times13~, collect 13. "+collect,"s8JoinTerms",[7,13,10,13,1,0],[2,26],
  "How many whole units do the tenths make?","The total coefficient is ~20/10=2~.","Two copies of 13 give 26.","ordered");
ask("A half in the bracket","For ~\\frac1{12}\\times18+\\frac5{12}\\times18~, collect 18. "+collect,"s8JoinTerms",[1,5,12,18,1,0],["1/2",9],
  "Reduce the total coefficient.","~1/12+5/12=6/12=1/2~.","Half of 18 is 9.","ordered");
ask("A useful subtraction","In ~\\frac{12}5\\times23-\\frac75\\times23~, give the coefficient of 23 after collecting and then the result.","frCommon",[12,5,7,5,1],[1,23],
  "Keep the subtraction inside the bracket.","The difference ~12/5-7/5~ is one.","Multiplying this by 23 gives 23.","ordered");
ask("Change one denominator","In ~\\frac56\\times28+\\frac23\\times28~, collect 28. "+collect,"s8JoinTerms",[5,4,6,28,1,0],["3/2",42],
  "Express both coefficients in sixths.","~5/6+4/6=9/6=3/2~.","Three halves of 28 give 42.","ordered");
ask("One mixed coefficient","In ~1\\frac14\\times\\frac7{11}+\\frac34\\times\\frac7{11}~, collect ~7/11~. "+collect,"s8JoinTerms",[5,3,4,7,11,0],[2,"14/11"],
  "Change the mixed number to quarters.","~5/4+3/4=8/4=2~.","The total is ~2\\times7/11=14/11~.","ordered");
ask("Find the missing share","~\\frac5{18}\\times29+x\\times29=29~. Give ~x~ and the value of ~29x~.","s8JoinTerms",[5,1,18,29,1,0],["13/18","377/18"],
  "The coefficients must add to one. Try Make one whole.","~x=1-5/18=13/18~.","The second term is ~29\\times13/18=377/18~.","ordered");
ask("Two negative products","For ~-\\frac38\\times16-\\frac78\\times16~, collect positive 16. Give the signed coefficient and the result.","s8JoinTerms",[3,7,8,16,1,0],["-5/4",-20],
  "Use the model for the magnitudes. Both terms are negative.","~(-3-7)/8=-10/8=-5/4~.","Multiply by 16 to get ~-20~.","ordered");
ask("Collect in two stages","For ~\\frac59\\times15+\\frac79\\times15-\\frac39\\times15~, give the coefficient of 15 after the first two terms and the final value of the expression.","s8JoinTerms",[5,7,9,15,1,0],["4/3",15],
  "Combine the positives before subtracting.","The first pair gives a coefficient of ~12/9=4/3~.","The third term reduces this to ~9/9=1~. The expression equals 15.","ordered");
ask("Two measurements","A printer uses ~3/8~ of a 12 m roll and ~5/12~ of another 12 m roll. Give the total in rolls, then in metres.","s8JoinTerms",[9,10,24,12,1,0],["19/24","19/2"],
  "A shared roll length lets you add the fractions before scaling.","~3/8+5/12=9/24+10/24=19/24~ of a roll.","Multiplying by 12 gives ~19/2~ metres.","ordered");

section("Change the unit",fraction,8,[34,36,38,41,43],"Choose a useful unit before you count groups. Check the operation by multiplying back.",
  ["A length in small pieces","A 5 m strip makes ~3/8~ m bands. In eighths of a metre the strip measures 40. This gives ~40/3=13\\frac13~ band lengths, so 13 complete bands."]);
ask("Thirds and ninths","Two colours cover a whole tile. Blue covers ~2/3~. Give the number of blue ninths and the number of remaining ninths.","s8JoinTerms",[2,1,3,9,1,0],[6,3],
  "Each third contains three ninths.","The blue area is ~2\\times3=6~ ninths.","The remaining area is ~9-6=3~ ninths.","ordered");
ask("Reverse the partition","A board is made of equal slats. Five slats form ~5/14~ of the board. What fraction consists of the other slats?","s8JoinTerms",[5,9,14,1,1,0],"9/14",
  "The whole board contains fourteen slats.","Subtract five slats from fourteen.","Nine of the fourteen slats remain. Their fraction is ~9/14~.");
ask("An unpainted strip","A wall has ~3/10~ painted green and a separate ~2/5~ painted red. Give the fraction painted and the fraction left bare.","s8JoinTerms",[3,4,10,1,1,0],["7/10","3/10"],
  "Use tenths of a wall for both patches.","The total painted is ~3/10+4/10=7/10~.","The bare fraction is ~10/10-7/10=3/10~.","ordered");
ask("A clock face","Practice fills ~1/4~ of an hour and a talk fills another ~1/3~. Give the total fraction of the hour used and the number of minutes left.","s8JoinTerms",[3,4,12,1,1,0],["7/12",25],
  "Read the twelve equal intervals on a clock. Each interval lasts five minutes.","The two activities take ~3/12+4/12=7/12~ of the hour.","Five intervals remain. That is ~5\\times5=25~ minutes.","ordered");
ask("Cut the cable","For ~9\\div\\frac34~, give the number of quarters in 9, then the number of three-quarter lengths.","s8MakeGroups",[9,3,4,0],[36,12],
  "Count in quarters first.","There are ~9\\times4=36~ quarters.","Each length takes three of them, so there are ~36/3=12~ lengths.","ordered");
ask("Small jars","Pour 12 litres into jars holding ~4/5~ litre each. Give the total number of fifths and the number of jars filled.","s8MakeGroups",[12,4,5,0],[60,15],
  "Change the units from litres to fifths of a litre.","~12\\times5=60~ fifths are available.","~60/4=15~ jars are filled.","ordered");
ask("A group left over","Group 7 kg in portions of ~2/3~ kg. Give the complete portion count and then the unused mass in kg.","s8MakeGroups",[7,2,3,0],[10,"1/3"],
  "Count pairs of thirds and check the unit of the remainder.","Twenty-one thirds give ten pairs with one third left.","There are 10 complete portions. The unused mass is ~1/3~ kg.","ordered");
ask("Cancel first or split first?","For ~15\\div\\frac56~, give the value of ~15/5~ and the result of the whole division.","s8MakeGroups",[15,5,6,0],[3,18],
  "Multiplying by the reciprocal gives the same group count as splitting fifteen wholes into sixths.","~15\\times6/5=(15/5)\\times6~. The first factor is 3.","Multiply 3 by 6 to get 18.","ordered");
ask("Share the remainder","Divide 8 by ~3/5~. Give the exact quotient and the fraction of the final group that is available.","s8MakeGroups",[8,3,5,0],["40/3","1/3"],
  "How many fifths short of a full fourteenth group are you?","Forty fifths make ~40/3=13\\frac13~ groups of three.","The leftover fifth fills one of the three spaces in a group, or ~1/3~ of that group.","ordered");
ask("A smaller cutter","Compare cutting a 10 m length into ~5/6~ m pieces with using ~5/9~ m pieces. Give the two piece counts in that order.","s8MakeGroups",[10,5,6,0],[12,18],
  "In the model change just the denominator.","First ~10\\times6/5=12~ pieces.","Then ~10\\times9/5=18~ shorter pieces fit.","ordered");

section("Estimate, then check the display",fraction,5,[44,46,49],"Keep an exact fraction until the last operation. Identify the first operation before using a calculator.",
  ["Keep a recurring value","~4\\div\\frac37=28/3~. A screen showing 9.33 has rounded the quotient. For three copies use ~3\\times28/3=28~ exactly."]);
ask("A rounded screen","A calculator shows 6.67 for ~20/3~ to two decimal places. What is three times the exact fraction?","s8DigitLens",[20,3,2,1],20,
  "Use the original entry.","The display has rounded six and two thirds.","In ~3\\times20/3~, the threes cancel. The answer is 20.");
ask("Divide before adding","Find ~2+6\\div\\frac34~. Give the quotient, then the final value.","s8MakeGroups",[6,3,4,0],[8,10],
  "Apply the division to 6 first.","~6\\times4/3=8~.","Add 2 to get 10.","ordered");
ask("A sum in brackets","Calculate ~(2+6)\\div\\frac34~. Give the bracket value, then the exact quotient.","s8MakeGroups",[8,3,4,0],[8,"32/3"],
  "The brackets specify the dividend.","Add 2 to 6 to get 8.","~8\\times4/3=32/3~.","ordered");
ask("A subtraction after division","Evaluate ~24-14\\div\\frac78~. Give the number subtracted and the difference.","s8MakeGroups",[14,7,8,0],[16,8],
  "Calculate the size of the removed part first.","~14\\times8/7=16~.","The difference is ~24-16=8~.","ordered");
ask("Multiply and divide","For ~12\\div\\frac89\\times\\frac23~, give the result after division, then the final answer.","s8MakeGroups",[12,8,9,0],["27/2",9],
  "Multiplication and division have equal priority. Work from left to right.","~12\\times9/8=27/2~.","~27/2\\times2/3=9~.","ordered");
ask("Which is larger?","Compare ~A=9\\div\\frac35-4~ and ~B=(9-4)\\div\\frac35~. Which has the greater value?","s8MakeGroups",[9,3,5,0],"Expression A",
  "Locate the subtraction in each calculation.","~A=15-4=11~. For B, divide 5 by ~3/5~ to get ~25/3~.","Eleven is greater than eight and one third, so A is greater.",["Expression A","Expression B","They are equal"]);
ask("Repair the order","A student found ~6+3\\div\\frac35=15~. What is the correct value of the expression as written?","s8MakeGroups",[3,3,5,0],11,
  "A total of 15 would need brackets around the sum.","Divide ~3~ by ~3/5~ to get ~3\\times5/3=5~.","Add 6 last to get 11.");

section("Steps along a path",fraction,4,[51,53],"Turn repeated addition into one product. Distinguish the number of jumps from the number of positions.",
  ["Count the jumps","Start with ~2/7~. Add ~3/7~ at each brick. Brick 6 is five jumps away, so its value is ~2/7+5\\times3/7=17/7~."]);
ask("An uphill path","The first brick is labelled ~-3/8~. Add ~5/8~ on each move. Give the values on bricks 4 and 8, in that order.","s8BrickPath",[-3,5,8,1],["3/2",4],
  "Predict each value, then reveal the next brick to check.","Brick 4 is three jumps away. Its value is ~(-3+3\\times5)/8=12/8=3/2~.","Brick 8 needs seven jumps. Its value is ~(-3+7\\times5)/8=32/8=4~.","ordered");
ask("One jump missing","A path begins with ~4/9~ and ends on brick 6 at ~19/9~. What fraction is added at every step?","s8BrickPath",[4,1,9,6],"1/3",
  "Find the change across five equal gaps.","The total increase is ~19/9-4/9=15/9~.","Divide by five to get ~3/9=1/3~ per jump.");
ask("Return to zero","Start at ~15/7~ and subtract ~3/7~ at each move. Give the number of moves to zero and the number of the brick that displays zero.","s8BrickPath",[15,-3,7,1],[5,6],
  "The first brick counts as a position before any moves.","It takes ~15/3=5~ moves to remove all fifteen sevenths.","Zero is on brick ~1+5=6~.","ordered");

section("Which operation comes first?",reader,9,[54,57,60,63,65],"Compare two paths through the same numbers. Explain which term changes when brackets move.",
  ["A different dividend","~\\frac13+\\frac23\\div2=\\frac13+\\frac13=\\frac23~. With brackets, ~(\\frac13+\\frac23)\\div2=1/2~. Division now affects the first third as well."]);
const both="Give the value as written and then the value when brackets enclose the sum.";
ask("Double which term?","~\\frac27+\\frac57\\times2~. "+both,"s8ChangeBrackets",[2,5,7,2,0,0],["12/7",2],
  "In the first case double just five sevenths.","~2/7+10/7=12/7~.","Doubling the entire sum gives ~1\\times2=2~.","ordered");
ask("Multiply by five","~\\frac38+\\frac18\\times5~. "+both,"s8ChangeBrackets",[3,1,8,5,0,0],[1,"5/2"],
  "Compare five times one eighth with five times four eighths.","Without brackets ~3/8+5/8=1~.","With brackets ~4/8\\times5=5/2~.","ordered");
ask("A result above one","~\\frac76+\\frac56\\times3~. "+both,"s8ChangeBrackets",[7,5,6,3,0,0],["11/3",6],
  "Keep sixths throughout.","First ~7/6+15/6=22/6=11/3~.","With brackets multiply ~12/6~ by three to get 6.","ordered");
ask("Divide by three","~\\frac49+\\frac69\\div3~. "+both,"s8ChangeBrackets",[4,6,9,3,1,0],["2/3","10/27"],
  "In which calculation do you divide all ten ninths?","The first gives ~4/9+2/9=6/9=2/3~.","With brackets ~10/9\\div3=10/27~.","ordered");
ask("Share in four","~\\frac25+\\frac35\\div4~. "+both,"s8ChangeBrackets",[2,3,5,4,1,0],["11/20","1/4"],
  "Change to twentieths for the first calculation.","~2/5+3/20=8/20+3/20=11/20~.","With brackets, a whole divided by four gives ~1/4~.","ordered");
ask("Divide an improper fraction","~\\frac{13}{10}+\\frac7{10}\\div5~. "+both,"s8ChangeBrackets",[13,7,10,5,1,0],["36/25","2/5"],
  "Find a common denominator for tenths and fiftieths.","Without brackets ~65/50+7/50=72/50=36/25~.","With brackets the sum is two. Dividing by five gives ~2/5~.","ordered");
ask("Four calculation cards","Let ~a=2/9~, ~b=7/9~. Which card gives exactly one third? A is ~a+b\\times3~, B is ~(a+b)\\times3~, C is ~a+b\\div3~, D is ~(a+b)\\div3~.","s8ChangeBrackets",[2,7,9,3,0,0],"Card D",
  "Find the whole first. Toggle the two controls to compare all four cards.","A gives ~23/9~ and B gives 3. C gives ~6/27+7/27=13/27~.","D gives ~(2/9+7/9)/3=1/3~.",["Card A","Card B","Card C","Card D"]);
ask("The missing multiplier","~(\\frac5{12}+\\frac7{12})\\times k=8~. Find ~k~.","s8ChangeBrackets",[5,7,12,2,0,1],8,
  "Simplify the bracket before looking for the multiplier.","The bracket equals 1.","One times the multiplier is eight, so ~k=8~.");
ask("A different multiplier","~\\frac5{12}+\\frac7{12}\\times k=\\frac{47}{12}~. Find ~k~.","s8ChangeBrackets",[5,7,12,2,0,0],6,
  "Subtract the unchanged five twelfths.","~(7/12)k=42/12~.","The ratio of 42 to 7 gives ~k=6~.");
ask("How much larger?","How much larger is ~(\\frac58+\\frac38)\\times5~ than ~\\frac58+\\frac38\\times5~?","s8ChangeBrackets",[5,3,8,5,0,0],"5/2",
  "Only the number of copies of the first fraction changes.","The first expression has four extra copies of ~5/8~.","The difference is ~4\\times5/8=20/8=5/2~.");
ask("A smaller quotient","How much smaller is ~(\\frac37+\\frac47)\\div3~ than ~\\frac37+\\frac47\\div3~?","s8ChangeBrackets",[3,4,7,3,1,1],"2/7",
  "Only the first term changes. Compare its two contributions.","The first contribution falls from ~3/7~ to ~1/7~ when the sum is divided.","The difference is ~3/7-1/7=2/7~.");
ask("A shortcut that always works","For positive fractions ~a,b~ and a positive integer ~n~, which expression always equals ~na+nb~?","s8JoinTerms",[3,5,11,7,1,0],"Multiply the sum by n",
  "Look for the number of copies of each term.","Expanding ~n(a+b)~ gives n copies of each fraction.","The total is ~na+nb~ for every permitted choice.",["Add a to n times b","Multiply the sum by n","Multiply a by n and add b"]);

section("Exit · defend your method",fraction,5,[66,67,68],"Choose an efficient strategy, check the operation order and explain a pattern.");
ask("Exit · common factor","Work out ~\\frac7{15}\\times26+\\frac8{15}\\times26~ mentally.","s8JoinTerms",[7,8,15,26,1,0],26,
  "Read the two shares as parts of the same whole.","Collect 26 to get ~(7/15+8/15)\\times26~.","The shares total one, giving 26.");
ask("Exit · correct the grouping","Calculate ~\\frac34+\\frac14\\div3~.","s8ChangeBrackets",[3,1,4,3,1,0],"5/6",
  "There are no brackets around the sum.","A quarter divided by three is ~1/12~.","Add ~9/12+1/12=10/12=5/6~.");
ask("Exit · a distant brick","Brick 1 is ~5/12~. Add ~7/12~ each time. Without drawing every brick, find the value on brick 14.","s8BrickPath",[5,7,12,1],8,
  "How many gaps lead to brick 14?","There are 13 jumps, so the value is ~5/12+13\\times7/12~.","This gives ~96/12=8~.");

export const fractionStrategies8Deck=assemble(lowerLessons[122],groups,cards,{model:"s8JoinTerms",seed:[5,6,11,18,1,0]},{
  hook:"Two products look awkward. Can you find a whole hiding inside their sum and replace both multiplications with one?",
  objective:"Simplify exact fraction calculations using grouping, cancellation and the distributive law. Explain how brackets affect the order of operations.",
  success:"I can choose a shortcut, justify it with an equivalent calculation and check my answer using a different route.",
  codes:"8Nf.04",
  homework:"Make a path starting at three fifths and ending at four on brick 11. Find the constant step. Write two calculations using the same fractions and operation signs in which moving brackets changes the result. Explain why.",
  examples,notes:[
    ["Pairs","Look for terms with the same denominator. When you reorder additions, keep each term with its sign."],
    ["Factors","~ac+bc=(a+b)c~. Use ~ac-bc=(a-b)c~ for a difference."],
    ["Cancel","Reduce factors in a product. In a sum, collect any common factor before cancelling."],
    ["Priority","Brackets come first. Multiply and divide from left to right before adding and subtracting from left to right."],
    ["Jumps","Brick n is the first value plus ~n-1~ equal steps."]
  ]
});
