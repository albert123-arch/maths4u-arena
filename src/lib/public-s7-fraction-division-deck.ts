import {assemble,type Model} from "./public-lesson";
import {lowerLessons} from "./public-lower-lessons";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<Model>();
const reader="lower-0862-s7-calculating-fractions";

section("How many groups fit?",reader,10,[1,2,3,4,5],"Interpret a quotient as a number of complete groups and a fraction of another group.",
  ["Read a strip","How many quarters fit in three eighths? Each quarter is two eighths. Three eighths contain one full pair and one of the two pieces for another pair. So ~\\frac38\\div\\frac14=1\\frac12~."]);
ask("Count sixths","How many one-sixth lengths fit exactly into ~\\frac56~ of a metre? Enter the number of lengths.","frDivide",[5,6,1,6],5,
  "The given pieces already use the same unit.","There are five sixths available. Each group takes one sixth.","Five groups fit. Check ~5\\times\\frac16=\\frac56~.");
ask("A partial group","A bottle contains ~\\frac56~ litre. Each cup holds ~\\frac13~ litre. Enter the number of full cups, then the fraction of the next cup that can be filled.","frDivide",[5,6,1,3],[2,"1/2"],
  "Write a cupful in sixths.","Each cup needs two sixths. Two full cups use four sixths, leaving one sixth.","One sixth is half of a cup, so the quotient is ~2\\frac12~.","ordered");
ask("Less than a full group","A piece of clay weighs ~\\frac38~ kg. A model needs ~\\frac58~ kg. What fraction of the required amount is available? Give the answer in simplest form.","frDivide",[3,8,5,8],"3/5",
  "Compare three pieces with five pieces of the same size.","One full group needs five eighths. Only three eighths are available.","The available amount is three fifths of a full group.","simplest");
ask("Compare equal parts","Work out ~\\frac7{10}\\div\\frac3{10}~. Enter the number of complete groups and the fraction of the next group.","frDivide",[7,10,3,10],[2,"1/3"],
  "How many groups of three fit into seven?","Two groups use six tenths. One tenth remains.","A full group uses three tenths, so one tenth is a third of a group.","ordered");
ask("Exact bundles","A rope ~\\frac34~ m long is cut into lengths of ~\\frac18~ m. How many lengths are obtained without waste?","frDivide",[3,4,1,8],6,
  "Use eighths for both lengths.","~3/4=6/8~. One piece is one eighth.","Six pieces fit exactly.");

section("Choose a common unit",reader,11,[6,7,8,10,11],"Compare two fractions in equal pieces and check the answer by multiplication.",
  ["Why the units cancel","For ~\\frac23\\div\\frac45~, fifteenths give 10 pieces divided by 12 pieces. This is ~10/12=5/6~ of a group. You can multiply both amounts by 15 without changing how many groups fit."]);
ask("Take twelfths","For ~\\frac34\\div\\frac16~, enter the number of twelfths available, the number per group and the quotient as an improper fraction.","s7DivisionRoutes",[3,4,1,6,1],[9,2,"9/2"],
  "Use the same denominator for both fractions.","Three quarters is nine twelfths and one sixth is two twelfths.","Divide 9 by 2 to get ~9/2~ groups. The estimate is between four and five.","ordered");
ask("A share of a share","Find ~\\frac25\\div\\frac34~ as a fraction in lowest terms. Should your answer be above or below one?","s7DivisionRoutes",[2,5,3,4,1],"8/15",
  "Compare the dividend with the divisor before calculating.","Two fifths is smaller than three quarters, so less than one group fits.","In twentieths the amounts are 8 and 15. The quotient is ~8/15~.","simplest");
ask("Count fifteenths","Find ~\\frac45\\div\\frac23~. Give the answer as an improper fraction in lowest terms.","frDivide",[4,5,2,3],"6/5",
  "Find the number of fifteenths in each amount.","There are 12 fifteenths available. Each group uses 10.","The quotient is ~12/10=6/5~. It is just above one.","simplest");
ask("A whole and part of another","How many ~\\frac38~ litre servings can ~\\frac78~ litre supply? Enter the number of full servings and the fraction of one more serving.","frDivide",[7,8,3,8],[2,"1/3"],
  "One eighth of a litre is not one eighth of a serving.","Two complete servings use six eighths of a litre.","The remaining eighth is one third of the three eighths needed for a serving.","ordered");
ask("Scale both quantities","Calculate ~\\frac59\\div\\frac23~ by multiplying both fractions by 9. Enter the resulting whole numbers in order, then the quotient as a fraction.","s7DivisionRoutes",[5,9,2,3,1],[5,6,"5/6"],
  "Scaling both numbers by the same factor preserves their ratio.","The two scaled numbers are 5 and 6.","~5\\div6=5/6~. Check ~5/6\\times2/3=5/9~.","ordered");
ask("A convenient divisor","Calculate ~\\frac7{12}\\div\\frac5{18}~ using thirty-sixths. Enter the answer as a fraction in lowest terms.","s7DivisionRoutes",[7,12,5,18,1],"21/10",
  "Thirty-six is divisible by both denominators.","Seven twelfths gives 21 thirty-sixths. Five eighteenths gives 10 thirty-sixths.","The answer ~21/10~ is just above two groups.","simplest");

section("Why use the reciprocal?",reader,12,[12,13,14,16,17,19],"Scale the divisor to one and judge which method is simplest for a particular calculation.",
  ["Make one group","For ~\\frac57\\div\\frac34~, multiply both quantities by ~4/3~. The divisor becomes 1. The numerator becomes ~5/7\\times4/3=20/21~. Dividing this by 1 keeps the same value. Only the divisor was turned over to form the multiplier."]);
ask("Find the multiplier","To divide ~\\frac35~ by ~\\frac47~, enter the multiplier that turns the divisor into 1 and then the quotient, both as fractions.","s7DivisionRoutes",[3,5,4,7,3],["7/4","21/20"],
  "Find the reciprocal of four sevenths.","~4/7\\times7/4=1~. Apply the same multiplier to the dividend.","~3/5\\times7/4=21/20~. Check that this is slightly above one.","ordered");
ask("Simplify the product","Calculate ~\\frac59\\div\\frac{10}{21}~. Give the fraction in lowest terms.","s7DivisionRoutes",[5,9,10,21,3],"7/6",
  "Multiply by the reciprocal of ten twenty-firsts.","The new product is ~5/9\\times21/10~.","Cancel 5 with 10 and 21 with 9. The result is ~7/6~.","simplest");
ask("Check by multiplying","Calculate ~\\frac4{15}\\div\\frac89~. Enter the quotient and then the result of multiplying your quotient by the divisor.","s7DivisionRoutes",[4,15,8,9,3],["3/10","4/15"],
  "Use the reciprocal of eight ninths.","~4/15\\times9/8=36/120=3/10~.","Multiply back to get ~3/10\\times8/9=4/15~, the original dividend.","ordered");
ask("Compare matching numerators","Calculate ~\\frac7{15}\\div\\frac79~. Give the simplest fraction.","s7DivisionRoutes",[7,15,7,9,3],"3/5",
  "Notice the matching sevens after turning over the divisor.","~7/15\\times9/7=9/15~.","The quotient is ~3/5~. The smaller first fraction gives a result below one.","simplest");
ask("Another route through scaling","Divide ~\\frac58~ by ~\\frac3{10}~. First multiply both amounts by 10. Enter the new dividend as a fraction, the new divisor and the quotient as a fraction.","s7DivisionRoutes",[5,8,3,10,2],["25/4",3,"25/12"],
  "Ten times the divisor is 3.","The dividend becomes ~50/8=25/4~. The divisor becomes 3.","Divide the new dividend by 3 to obtain ~25/12~. The reciprocal method gives the same result.","ordered");
ask("Which steps are valid?","For ~\\frac56\\div\\frac34~, choose every calculation giving the same quotient. Explain why the remaining one fails.","s7DivisionRoutes",[5,6,3,4,1],"10 ÷ 9|5/6 × 4/3|20/6 ÷ 3",
  "Try common units, then scaling by 4, then multiplying by the reciprocal.","Common twelfths give 10 divided by 9. Scaling both quantities by 4 gives 20/6 divided by 3.","The reciprocal method uses 5/6 times 4/3. Turning over the dividend instead would reverse the quotient.",["10 ÷ 9","5/6 × 4/3","20/6 ÷ 3","6/5 × 3/4"]);
ask("Measure a leftover","A container holds ~\\frac{11}{12}~ kg of rice. One bag takes ~\\frac29~ kg. Enter the number of full bags and the fraction of the next bag that the rest would fill.","frDivide",[11,12,2,9],[4,"1/8"],
  "Measure both amounts in thirty-sixths.","The supply is 33 pieces and each bag takes 8. Four bags consume 32 pieces.","The remaining piece is one eighth of a bag, even though its mass is one thirty-sixth of a kilogram.","ordered");
ask("A hundred-square test","Shade 84 cells of a hundred square. A group is 56 cells. Enter the number of complete groups, the remaining cells and the exact quotient as a fraction. Express the calculation as division of two decimals.","s7HundredGroups",[84,56,0],[1,28,"3/2"],
  "How much of a 56-cell group is the remainder?","One full group leaves ~84-56=28~ cells. That is half of another group.","~0.84\\div0.56=84/56=3/2~. The two decimal quantities use the same hundredth unit.","ordered");

section("Test a divisor",reader,11,[20,21,22,23,24],"Check a missing side, predict a result and test a claim with an example.",
  ["An inverse check","A rectangle has area ~2/5~ square metres and width ~4/5~ m. Its length is ~2/5\\div4/5=1/2~ m. The product of the two side lengths gives the original area."]);
ask("A missing side","A rectangle covers ~\\frac38~ of a square metre and is ~\\frac34~ m wide. Find its length in metres, then enter the product of length and width in square metres. Give both as fractions.","s7DivisionRoutes",[3,8,3,4,3],["1/2","3/8"],
  "Divide the area by the known length.","~3/8\\div3/4=3/8\\times4/3=1/2~ m.","Multiply ~1/2\\times3/4=3/8~ square metres. The dimensions are consistent.","ordered");
ask("Change the group size","Keep ~3/4~ fixed. Divide it first by ~1/2~ and then by ~1/4~. Enter the two quotients and the factor by which the quotient changes.","s7QuotientLine",[3,4,1,2,0],["3/2",3,2],
  "A quarter-size group is half as big as a half-size group.","Three quarters contains one and a half half-units, or three quarter-units.","The quotient doubles because the group size halves.","ordered");
ask("Which answer is possible?","Without doing a full calculation, decide which interval contains ~\\frac78\\div\\frac35~.","s7QuotientLine",[7,8,3,5,0],"Between 1 and 2",
  "Compare one group and two groups with the amount available.","Three fifths fits once into seven eighths, but twice three fifths is greater than 1.","The quotient is between 1 and 2. Its exact value is ~35/24~.",["Below 1","Between 1 and 2","Between 2 and 3","Exactly 3"]);
ask("A misleading slogan","A pupil says division always makes a positive number smaller. Which calculation gives a counterexample?","s7QuotientLine",[2,3,1,3,0],"2/3 ÷ 1/3",
  "Try groups smaller than one unit.","Two thirds divided by one third equals 2. This exceeds two thirds.","Dividing by a positive number below one increases a positive dividend.",["2/3 ÷ 2","2/3 ÷ 1/3","2/3 ÷ 3"]);
ask("One of each","For a fixed positive dividend, what happens as the positive divisor increases? Test several group sizes with the same amount.","s7QuotientLine",[4,5,2,5,0],"The quotient decreases",
  "Think of filling cups from the same jug.","The same supply fills fewer large cups than small cups. For example, four fifths fills two groups of two fifths.","It fills only one group of four fifths. Increasing the divisor reduces the quotient.",["The quotient increases","The quotient decreases","The quotient stays fixed"]);

section("Compare division cards",reader,10,[25,26,27,28],"Sort quotients by size, explain the crossing at one and choose a useful method.",
  ["Compare with one","A quotient is above 1 when the dividend exceeds the positive divisor. It is below 1 when the dividend is smaller. Equal positive quantities give a quotient of exactly 1."]);
ask("One amount, three divisors","Cards 1, 2 and 3 divide ~2/3~ by ~1/2~, ~3/4~ and ~1/3~ respectively. Enter the card numbers in order of increasing quotient.","s7QuotientLine",[2,3,1,2,0],[2,1,3],
  "Find the largest group size first.","Three quarters is the largest divisor, so card 2 has the smallest quotient. One third is the smallest divisor.","The quotients in order are ~8/9~, ~4/3~, 2, giving card order 2, 1, 3.","ordered");
ask("A pair of equal results","Which calculations have quotient ~3/2~? Choose all that work and give a quick check.","s7DivisionRoutes",[3,5,2,5,1],"3/5 ÷ 2/5|3/4 ÷ 1/2",
  "Multiply each divisor by one and a half and see whether you get the dividend.","Three fifths contains one and a half groups of two fifths. Three quarters contains one and a half halves.","Reversing the first division gives ~2/3~. Three eighths divided by one half gives ~3/4~.",["3/5 ÷ 2/5","2/5 ÷ 3/5","3/4 ÷ 1/2","3/8 ÷ 1/2"]);
ask("Cross one","Divide ~5/8~ by ~4/8~, ~5/8~ and ~6/8~, in that order. Enter the three exact quotients. Explain why the middle answer is special.","s7QuotientLine",[5,8,4,8,0],["5/4",1,"5/6"],
  "Each amount is already in eighths.","The divisions are ~5\\div4~, ~5\\div5~ and ~5\\div6~.","The quotients are ~5/4~, 1 and ~5/6~. At equal amounts exactly one group fits.","ordered");
ask("Which method saves work?","You need ~\\frac{17}{24}\\div\\frac{13}{24}~. Which method reads the quotient directly without multiplying large numbers?","s7DivisionRoutes",[17,24,13,24,1],"Compare counts of twenty-fourths",
  "The denominators already match.","Both quantities are made of twenty-fourths. Compare 17 parts with 13 parts to obtain ~17/13~.","Multiplying by the reciprocal is valid too, but the common unit is already visible.",["Divide 24 by 24 and stop","Compare counts of twenty-fourths","Multiply the denominators and leave the numerators unchanged"]);

section("Exit check",reader,6,[29,30,31],"Check one exact division, one partial group and a judgement about size.");
ask("Exit · check the reciprocal","Evaluate ~\\frac7{10}\\div\\frac{14}{15}~. Enter a fraction in lowest terms.","s7DivisionRoutes",[7,10,14,15,3],"3/4",
  "Multiply by fifteen fourteenths.","~7/10\\times15/14=105/140~.","Cancel the common factor 35 to get ~3/4~.","simplest");
ask("Exit · count groups","A hundred square has 72 cells marked. Each group needs 30 cells. Enter the number of full groups and the fraction of another group formed by the remaining cells.","s7HundredGroups",[72,30,0],[2,"2/5"],
  "Use the size of a group as the denominator of the leftover share.","Two complete groups use 60 cells. Twelve cells remain.","The fraction of another group is ~12/30=2/5~.","ordered");
ask("Exit · decide before calculating","Which is greater, one or ~\\frac49\\div\\frac58~? Enter the exact quotient in lowest terms to support your decision.","s7QuotientLine",[4,9,5,8,0],"32/45",
  "Four ninths is below one half and five eighths is above one half.","The dividend is smaller than the divisor, so the quotient is below one.","~4/9\\times8/5=32/45~. One is greater.","simplest");

export const fractionDivisionDeck=assemble(lowerLessons[35],groups,cards,{model:"s7HundredGroups",seed:[84,56,0]},{
  hook:"A cup holds a third of a litre. There are five sixths of a litre in the jug. Is the water left after filling two cups one sixth of a cup or half a cup?",
  objective:"Estimate and divide proper fractions, explain partial groups and choose between common units, scaling and multiplication by a reciprocal.",
  success:"I can say what the remainder is a fraction of, explain why the reciprocal method works and verify the quotient by multiplication.",
  codes:"7Nf.03 · 7Nf.04 · TWM.07",
  homework:"Choose two fractions with denominator 10. Use a hundred square to show their quotient, including part of a group. Solve it by three methods and justify the easiest one. Change the denominator of one fraction and review your choice.",
  examples,notes:[
    ["Meaning","Divide the amount available by the size of one group. A remainder must be compared with a full group."],
    ["Common units","Rewrite both amounts using equal pieces. Divide their counts. This is especially quick when the denominators already match."],
    ["Scaling","Multiplying both dividend and divisor by the same non-zero factor preserves the quotient."],
    ["Reciprocal","For positive fractions, ~\\frac ab\\div\\frac cd=\\frac ab\\times\\frac dc~. The multiplier turns the divisor into one."],
    ["Estimate","Compare the amount with the size of one or two groups. Smaller positive groups mean more of them can fit."],
    ["Check","The quotient multiplied by the divisor must recover the dividend. Include the correct unit in a measurement problem."]
  ]
});
