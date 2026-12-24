import {assemble,type Model} from "./public-lesson";
import {lowerLessons} from "./public-lower-lessons";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<Model>();
const reader="lower-0862-s8-place-value-rounding";

section("Left and right of zero",reader,10,[1,3,5,7,8],"Use equal units and read the line from left to right. A greater distance from zero has different effects on the two sides.",
  ["Compare the negatives","~\\frac38<\\frac12~. Reflect both positions in zero. Now ~-\\frac38>-\\frac12~ because the first point is closer to zero."]);
const signs=["<","=",">"];
ask("Sixths and thirds","Choose the sign for ~\\frac56\\;\\square\\;\\frac23~.","s8SignedLine",[5,6,2,3,0],">",
  "Express both values in sixths.","Two thirds is four sixths.","Five sixths lies one sixth to the right, so ~\\frac56>\\frac23~.",signs);
ask("Reflect in zero","Choose the sign for ~-\\frac56\\;\\square\\;-\\frac23~.","s8SignedLine",[-5,6,-2,3,0],"<",
  "Which negative point is farther left?","The numbers are ~-5/6~ and ~-4/6~.","The smaller numerator on this common scale is −5, giving ~-5/6<-2/3~.",signs);
ask("Two labels at one point","Which sign relates ~-\\frac{12}{18}~ on the left to ~-\\frac23~ on the right?","s8SignedLine",[-12,18,-2,3,1],"=",
  "Cancel a shared factor, retaining the negative sign.","Dividing 12 and 18 by 6 gives 2 and 3.","Both numbers mark the same point, so use equality.",signs);
ask("A twelfth grid","Write ~-\\frac34~ and ~-\\frac23~ in twelfths. Give the signed numerators in the original order.","s8SignedLine",[-3,4,-2,3,0],[-9,-8],
  "Keep each sign when multiplying both parts of a fraction.","Multiply the parts of the first fraction by 3 and the second by 4.","The signed numerators are −9 and −8. The first point is farther left.","ordered");
ask("Near zero","Order ~\\frac18~ and ~-\\frac16~ from least to greatest. Enter the fractions.","s8SignedLine",[1,8,-1,6,0],["-1/6","1/8"],
  "Locate zero before comparing the denominators.","The negative point lies to the left of zero and the positive point lies to its right.","In increasing order the pair is ~-1/6,\\ 1/8~.","ordered");
ask("Rate of descent","Two changes in height are ~-\\frac7{10}~ m and ~-\\frac34~ m. Give the smaller signed change followed by the greater.","s8SignedLine",[-7,10,-3,4,1],["-3/4","-7/10"],
  "Write both changes in twentieths of a metre.","The values are ~-14/20~ and ~-15/20~.","The more negative value is smaller, so the order is ~-3/4,\\ -7/10~.","ordered");
ask("Straddling one","Give ~1\\frac16~ and ~\\frac{11}{10}~ in increasing order as fractions.","s8SignedLine",[7,6,11,10,1],["11/10","7/6"],
  "Compare the parts above one whole.","One sixth exceeds one tenth, so the mixed number is larger.","Write ~1\\frac16=7/6~. The smaller fraction is ~11/10~, then comes ~7/6~.","ordered");
ask("A negative unit fraction","A is ~-1/7~ and B is ~-1/5~. Which marker is closer to zero?","s8SignedLine",[-1,7,-1,5,1],"A",
  "Compare the positive distances.","One seventh is a smaller piece than one fifth of the same whole.","So A is closer to zero and represents the greater signed value.",["A","B","Equal distances"]);

section("Give an exact comparison",reader,7,[9,11,12,15],"Use common denominators or cross-products. When denominators are positive, multiplying by both preserves the inequality.",
  ["A close pair","For ~5/7~ and ~7/10~, compare ~5\\times10=50~ with ~7\\times7=49~. Their difference on a seventieth grid is one tick, so ~5/7>7/10~."]);
ask("Compare on a 35-part scale","Give the numerators of ~\\frac47~ and ~\\frac35~ over the common denominator 35, in order.","s8SignedLine",[4,7,3,5,1],[20,21],
  "Multiply each numerator by the other denominator.","~4\\times5=20~ and ~3\\times7=21~.","The fractions are 20 and 21 thirty-fifths. The second is larger.","ordered");
ask("A narrow lead","Compare ~\\frac79~ with ~\\frac{10}{13}~. Enter the two numerators over 117 in the order shown.","s8SignedLine",[7,9,10,13,1],[91,90],
  "Use ~9\\times13=117~.","The two products are ~7\\times13=91~ and ~10\\times9=90~.","The first fraction is larger by exactly ~1/117~.","ordered");
ask("Reverse a close pair","Write ~-\\frac79~ and ~-\\frac{10}{13}~ from greatest to least.","s8SignedLine",[-7,9,-10,13,1],["-10/13","-7/9"],
  "On a 117-part grid, compare the signed numerators.","The fractions are ~-91/117~ and ~-90/117~.","The greater is ~-10/13~ because −90 is greater than −91. Next is ~-7/9~.","ordered");
ask("A tempting shortcut","A learner says the larger denominator always gives the smaller positive fraction. Which comparison disproves the claim?","s8SignedLine",[5,8,1,4,0],"5/8 > 1/4",
  "Find a larger denominator that comes with a larger value.","One quarter equals two eighths. Five eighths is greater.","The denominator rose from 4 to 8 but the fraction increased. Equal positive numerators would be needed for the proposed rule.",["1/8 < 1/4","5/8 > 1/4","2/7 < 2/5"]);
ask("Below minus one","Give ~-\\frac{11}{8}~ and ~-\\frac43~ from least to greatest.","s8SignedLine",[-11,8,-4,3,1],["-11/8","-4/3"],
  "Use a denominator of 24.","The numerators become −33 and −32.","The smaller value is ~-11/8~ followed by ~-4/3~.","ordered");
ask("A symmetrical pair","Markers are placed at ~-\\frac35~ and ~\\frac35~. Give their midpoint and then the distance between them.","s8SignedLine",[-3,5,3,5,0],[0,"6/5"],
  "Each marker is three fifths from zero.","The midpoint of an opposite pair is zero.","The distance is ~3/5+3/5=6/5~.","ordered");
ask("A negative interval","Find the smaller endpoint of the interval between ~-\\frac12~ and ~-\\frac56~, then give its length.","s8SignedLine",[-1,2,-5,6,1],["-5/6","1/3"],
  "Use sixths and move from left to right.","The lower endpoint is ~-5/6~. The other endpoint is ~-3/6~.","The difference is ~2/6=1/3~.","ordered");

section("Fractions meet decimals",reader,9,[16,18,19,22,24],"Decide whether to convert to a decimal, turn a decimal into a fraction or use a benchmark.",
  ["Avoid rounding early","To compare ~0.67~ and ~\\frac23~, multiply both by 300. The results are 201 and 200. The decimal is larger by exactly ~1/300~."]);
ask("An exact decimal","Choose the sign in ~0.625\\;\\square\\;\\frac58~.","s8SignedLine",[5,8,5,8,0],"=",
  "Multiply 0.625 by 8.","The result is exactly 5.","Dividing back gives ~0.625=5/8~.",signs);
ask("A rounded third","Choose the sign in ~0.33\\;\\square\\;\\frac13~.","s8SignedLine",[33,100,1,3,1],"<",
  "Write 0.33 as a fraction over 100.","The cross-products are ~33\\times3=99~ and ~1\\times100=100~.","The decimal is slightly smaller than one third.",signs);
ask("A negative rounded third","Which sign makes ~-0.33\\;\\square\\;-\\frac13~ correct?","s8SignedLine",[-33,100,-1,3,1],">",
  "Look for the marker nearer to zero.","Use a common denominator of 300. The numerators are −99 and −100.","Since −99 is greater, ~-0.33>-1/3~.",signs);
ask("Tenths and eighths","Give ~0.6~ and ~\\frac58~ in increasing order. Use their exact values.","s8SignedLine",[6,10,5,8,0],[0.6,"5/8"],
  "Compare 0.600 and the exact decimal for five eighths.","Five eighths is 0.625.","The order is ~0.6,\\ 5/8~.","ordered");
ask("Just past a half","Give ~\\frac{11}{20}~ and ~0.54~ from greatest to least.","s8SignedLine",[11,20,54,100,1],["11/20",0.54],
  "Use hundredths.","Eleven twentieths is 55 hundredths. The decimal is 54 hundredths.","The greater value is ~11/20~, followed by 0.54.","ordered");
ask("Across a whole","Place ~1.08~ and ~\\frac{13}{12}~ in increasing order.","s8SignedLine",[108,100,13,12,1],[1.08,"13/12"],
  "Compare the parts after 1.","~0.08=2/25~. Compare this with ~1/12~ using ~2\\times12=24<25~.","The decimal is smaller, so the order is ~1.08,\\ 13/12~.","ordered");
ask("Beneath the surface","Two depths relative to the surface are ~-0.45~ m and ~-\\frac49~ m. Give the lower position and then the higher position.","s8SignedLine",[-45,100,-4,9,1],[-0.45,"-4/9"],
  "Use the same positive denominator for the two signed values.","Convert ~-0.45=-9/20~. In 180ths the numerators are −81 and −80.","The lower position is ~-0.45~ m. The higher is ~-4/9~ m.","ordered");
ask("A point and a gap","Convert ~0.32~ and ~\\frac13~ to fractions with denominator 75. Give the numerators in that order.","s8SignedLine",[32,100,1,3,1],[24,25],
  "Cancel the hundredths first.","~0.32=8/25=24/75~.","One third equals ~25/75~. The gap is one seventy-fifth.","ordered");
ask("A false tie","Two measurements are ~\\frac56~ m and ~0.83~ m. Give the smaller measurement followed by the exact difference, in metres.","s8SignedLine",[5,6,83,100,1],[0.83,"1/300"],
  "Use a denominator of 300 to avoid rounding.","~5/6=250/300~ while ~0.83=249/300~.","The shorter length is 0.83 m. The difference is ~1/300~ m.","ordered");

section("Include the correct endpoints",reader,9,[25,27,29,31,34],"Distinguish a strict inequality from one that allows equality. Use a fine enough grid to count the possible solutions.",
  ["One closed end","If ~\\frac12<x\\leq0.8~, the tenths that fit are 0.6, 0.7 and 0.8. The left endpoint is excluded, while the right endpoint is allowed."]);
ask("Open at both ends","Give the least and greatest tenths strictly between ~\\frac14~ and ~\\frac34~.","s8Between",[1,4,3,4,10],[0.3,0.7],
  "Write the endpoints as 0.25 and 0.75.","The first tenth above 0.25 is 0.3.","The last tenth below 0.75 is 0.7.","ordered");
ask("One inclusive end","For ~\\frac25<x\\leq\\frac7{10}~, enter the smallest and largest possible tenths.","s8SignedLine",[2,5,7,10,1],[0.5,0.7],
  "Read each inequality sign separately.","The lower end 0.4 is excluded, so the first tenth is 0.5.","The upper end 0.7 is included, so it is the last tenth.","ordered");
ask("Count with a missing point","Take the hundredths satisfying ~0.32\\leq x\\leq0.38~ and ~x\\ne0.35~. Give the count before removing 0.35 and the count after.","s8SignedLine",[32,100,38,100,1],[7,6],
  "Count both endpoints once.","The integer hundredths run from 32 through 38. There are ~38-32+1=7~.","Remove one point to leave six.","ordered");
ask("A lower bound below zero","Find the least and greatest tenths that satisfy ~-\\frac34\\leq x<-0.4~.","s8SignedLine",[-3,4,-4,10,1],[-0.7,-0.5],
  "The lower endpoint is −0.75.","The first tenth to the right is −0.7.","The final tenth strictly before −0.4 is −0.5.","ordered");
ask("Two directions","Find the smallest and largest tenths for which ~x\\geq-0.2~ and ~x\\leq\\frac13~.","s8SignedLine",[-2,10,1,3,0],[-0.2,0.3],
  "The first condition allows equality.","The lower endpoint −0.2 is a tenth and is included.","The greatest tenth at or below one third is 0.3.","ordered");
ask("Between two fifths","Find the first and last whole numerators n for which ~\\frac25<\\frac n{20}<\\frac35~.","s8Between",[2,5,3,5,20],[9,11],
  "Express the bounds in twentieths.","The condition becomes ~8<n<12~.","The possible numerators are 9, 10 and 11. Enter 9 and 11.","ordered");
ask("Signed numerators","Find the smallest and largest integers n satisfying ~-\\frac23<\\frac n{12}<-\\frac14~.","s8Between",[-2,3,-1,4,12],[-7,-4],
  "Both sides are negative. Multiply by positive 12.","The interval becomes ~-8<n<-3~.","The first allowable integer is −7 and the last is −4.","ordered");
ask("Change the grid","Count grid points strictly between ~\\frac13~ and ~\\frac12~ first with denominator 6 and then with denominator 12.","s8Between",[1,3,1,2,6],[0,1],
  "Press Double the denominator after checking sixths.","The endpoints are neighbouring sixths, so there is no sixth strictly inside.","The endpoints become ~4/12~ and ~6/12~. There is one interior twelfth, ~5/12~.","ordered");
ask("A point exactly in the middle","Find the midpoint of ~0.45~ and ~0.55~, then the distance from that midpoint to either endpoint.","s8SignedLine",[45,100,55,100,1],[0.5,0.05],
  "Use the average, then check the gap on each side.","The midpoint is ~(0.45+0.55)/2=0.5~.","The distance to either end is ~0.55-0.5=0.05~.","ordered");
ask("Grid around zero","Give the least and greatest numerators n such that ~-0.21<\\frac n{10}<0.31~.","s8Between",[-21,100,31,100,10],[-2,3],
  "Multiply the interval by ten.","Now ~-2.1<n<3.1~.","Starting from the left, the first integer is −2. The last integer is 3.","ordered");
ask("An endpoint that counts","Which are the first and last whole numerators n for ~0.5\\leq\\frac n8<0.9~?","s8SignedLine",[1,2,9,10,1],[4,7],
  "Multiply both bounds by 8.","The condition is ~4\\leq n<7.2~.","Include 4. The last whole numerator below 7.2 is 7.","ordered");

section("Order the cards",reader,7,[36,37,39,41],"Use exact values to settle a close result. Give card numbers only where requested.",
  ["Look beyond the screen","~\\frac47=0.571428\\ldots~ is just above 0.57. A two-place display could hide the difference. A common denominator shows ~400/700>399/700~."]);
ask("First card set","Card 1 is ~\\frac34~, card 2 is ~0.7~ and card 3 is ~\\frac45~. Enter the card numbers from least to greatest.","s8StepCards",[1,1,0],[2,1,3],
  "Use hundredths and keep each card number attached.","The values of cards 1, 2 and 3 are 75, 70 and 80 hundredths.","Their increasing order is 2, 1, 3.","ordered");
ask("A negative set","Card 1 is ~-\\frac13~, card 2 is ~-0.3~ and card 3 is ~-\\frac7{20}~. Enter the card numbers from least to greatest.","s8StepCards",[2,2,0],[3,1,2],
  "Use sixtieths to keep the thirds exact.","Cards 1, 2 and 3 have numerators −20, −18 and −21 over 60.","Reading from the left gives card 3, card 1, then card 2.","ordered");
ask("The middle card","Card 1 is ~\\frac58~, card 2 is ~0.62~ and card 3 is ~\\frac23~. Which card number lies strictly between the others?","s8StepCards",[3,2,0],1,
  "Write all three to at least three decimal places.","The three values begin 0.625, 0.620 and 0.666… .","The order is 2, 1, 3. Card 1 is in the middle.");
ask("Compare shooting rates","Team A scores 9 of 15 shots. Team B scores 13 of 20. Give their success percentages in order.","dataCompare",[9,6,13,7],[60,65],
  "The model uses Yes for a score and No for a miss.","~9/15=3/5=60\\%~.","~13/20=65\\%~. The larger fraction belongs to B.","ordered");
ask("Rates with different totals","A team wins 14 of 20 matches and another wins 18 of 25. Give their rates as decimals in order.","dataCompare",[14,6,18,7],[0.7,0.72],
  "Count wins as Yes and all other matches as No.","~14/20=7/10=0.7~.","~18/25=72/100=0.72~. The second rate is higher by two percentage points.","ordered");
ask("A third and two decimals","Order ~0.33~, ~\\frac13~ and ~0.34~ from least to greatest. Enter their exact values.","rnDivide",[1,3,1],[0.33,"1/3",0.34],
  "Write 0.33 as 0.330… and compare the third decimal place.","Dividing 10 by 3 repeatedly gives 3 and remainder 1. Thus ~1/3=0.333\\ldots~.","The order is ~0.33<1/3<0.34~.","ordered");

section("Find a fraction in the gap",reader,7,[42,44,46,47],"Use exact remainders to separate nearby decimals. Build a finer scale where necessary.",
  ["A midpoint always fits","Between ~3/8~ and ~4/8~, double the denominator. The endpoints become ~6/16~ and ~8/16~, so ~7/16~ is strictly between them."]);
ask("Bracket two thirds","Give the consecutive hundredths immediately below and above ~\\frac23~.","rnDivide",[2,3,1],[0.66,0.67],
  "The quotient begins with repeated sixes.","~2/3=0.6666\\ldots~. The hundredth below is 0.66.","One hundredth farther on is 0.67, so ~0.66<2/3<0.67~.","ordered");
ask("Bracket a negative","Give the consecutive hundredths immediately below and above ~-\\frac5{11}~.","rnDivide",[5,11,2],[-0.46,-0.45],
  "Divide the positive fraction first, then reflect the interval in zero.","The magnitude ~5/11=0.4545\\ldots~ lies between 0.45 and 0.46.","Negating reverses the order, so ~-0.46<-5/11<-0.45~.","ordered");
ask("A mixed-sign set","Cards 1, 2 and 3 show ~-\\frac35~, ~0~ and ~-\\frac58~ respectively. Give the card numbers in increasing order.","s8StepCards",[4,1,0],[3,1,2],
  "Locate zero and compare the two negatives.","The negative values are −0.6 and −0.625. The second of these lies farther left.","The order is 3, 1, 2.","ordered");
ask("A value above one","Which card lies between ~1.16~ and ~1.18~? Card 1 shows ~7/6~, card 2 shows ~1.15~ and card 3 shows ~6/5~. Give its number.","s8StepCards",[5,2,0],1,
  "Check the endpoints before choosing the middle value.","~7/6=1.1666\\ldots~, while the other cards are 1.15 and 1.2.","Only card 1 lies in the stated open interval.");
ask("Three close values","Cards 1, 2 and 3 show ~3/7~, ~0.44~ and ~5/12~. Give their numbers in increasing order.","s8StepCards",[6,0,0],[3,1,2],
  "Compare the two fractions first with denominator 84.","~5/12=35/84<36/84=3/7~.","Also ~3/7<11/25=0.44~ since 75 is less than 77. The order is 3, 1, 2.","ordered");
ask("Between two negative cards","Card 1 shows ~-7/9~, card 2 shows ~-0.78~ and card 3 shows ~-3/4~. Enter the numbers of the cards at the left and right ends, in that order.","s8StepCards",[7,3,0],[2,3],
  "Extend the decimals past the hundredths place.","Card 1 is ~-0.777\\ldots~, card 2 is −0.780 and card 3 is −0.750.","The first in increasing order is 2 and the last is 3. Card 1 lies between them.","ordered");

section("Set a target rate",reader,7,[48,50,52,54],"Use the total number of attempts to set the denominator. Check strict and inclusive bounds before counting the possibilities.",
  ["Twelve to sixteen","A player wants a success rate strictly above ~3/5~ and below ~4/5~ in 20 attempts. For the number x of successes this means ~12<x<16~. Possible scores are 13, 14 and 15."]);
ask("A passing interval","A practice target is strictly between ~\\frac12~ and ~\\frac34~ of 20 shots. Enter the smallest and largest numbers of successful shots that meet it.","s8Between",[1,2,3,4,20],[11,14],
  "Multiply both endpoints by 20.","The number of successes must be strictly between 10 and 15.","It can be 11, 12, 13 or 14. The extremes are 11 and 14.","ordered");
ask("Better than one rival","Two archers hit ~\\frac35~ and ~\\frac7{10}~ of their targets. A third shoots 40 times. Give the smallest and largest hit counts that put the third archer strictly between them.","s8Between",[3,5,7,10,40],[25,27],
  "Convert both rates to fortieths.","The other archers’ rates correspond to 24 and 28 hits out of 40.","The integers in the open gap are 25, 26 and 27. Give 25 and 27.","ordered");
ask("Two allowable totals","A team needs a success fraction strictly between ~\\frac23~ and ~\\frac56~ in 18 attempts. Give the two possible numbers of successes, smaller first.","s8Between",[2,3,5,6,18],[13,14],
  "The denominator 18 is divisible by both 3 and 6.","The endpoints give 12 and 15 successes out of 18.","Excluding both endpoints leaves 13 and 14.","ordered");
ask("A narrow target","Can a score out of ten be strictly between ~\\frac35~ and ~\\frac7{10}~?","s8Between",[3,5,7,10,10],"No",
  "Count the available whole scores.","The condition requires a score strictly above 6 and below 7.","There is no integer between them. With 20 attempts, 13 successes would fit.",["Yes","No"]);
ask("Double the attempts","A rate must be strictly between 0.6 and 0.7. For 20 attempts and then 40 attempts, how many distinct success counts fit?","s8Between",[6,10,7,10,20],[1,3],
  "Test the original grid and then double its denominator.","For 20 attempts only 13 works, between 12 and 14.","For 40 attempts the counts 25, 26 and 27 work, giving three possibilities.","ordered");
ask("Include the record","A runner must meet or exceed a success rate of ~\\frac7{12}~ but stay below ~\\frac58~ in 48 trials. Give the smallest and largest qualifying numbers of successes.","s8SignedLine",[7,12,5,8,1],[28,29],
  "Read the lower bound as inclusive.","The lower target is ~48\\times7/12=28~. Equality is allowed.","The upper target is 30, excluded. The two possible totals are 28 and 29.","ordered");
ask("Uncover the centre","The two visible cards are ~\\frac7{12}~ and ~\\frac58~. A hidden value is strictly between them and can be written with denominator 5. Which numerator is hidden?","s8StepCards",[8,0,0],3,
  "Try successive fifths near 0.6.","The endpoints are ~70/120~ and ~75/120~. Three fifths equals ~72/120~.","Only the numerator 3 works. Reveal the model’s middle card to check.");

section("Exit · give an exact reason",reader,4,[55,56,57],"Compare negatives, check equality and locate a fraction between two bounds.");
ask("Exit · two negative values","Choose the sign in ~-0.7\\;\\square\\;-\\frac23~.","s8SignedLine",[-7,10,-2,3,1],"<",
  "Use thirtieths.","The signed numerators over 30 are −21 and −20.","The decimal is farther left, so ~-0.7<-2/3~.",signs);
ask("Exit · equality allowed","Which of the following are at least ~\\frac34~? Choose every correct card.","s8StepCards",[9,1,0],"0.75|4/5",
  "At least includes equality.","The boundary is exactly 0.75. Also ~4/5=0.8~ lies above it.","~11/15=0.7333\\ldots~ falls below it. Choose 0.75 and 4/5.",["11/15","0.75","4/5"]);
ask("Exit · one number between","Find the numerator n of the only fraction ~n/24~ strictly between ~\\frac14~ and ~\\frac13~.","s8Between",[1,4,1,3,12],7,
  "Double the grid denominator from 12 to 24.","The endpoints become ~6/24~ and ~8/24~.","The only integer numerator between 6 and 8 is 7.");

export const lineOrderingDeck=assemble(lowerLessons[118],groups,cards,{model:"s8SignedLine",seed:[-7,9,-39,50,0]},{
  hook:"Two markers look as though they share a position. Will a closer view show a gap, or can you prove they are equal?",
  objective:"Order positive and negative fractions and decimals, interpret strict and inclusive inequalities, and find exact values between bounds.",
  success:"I can compare signed quantities without rounding away a difference, explain the direction of an inequality and find a finer fraction grid.",
  codes:"8Nf.06",
  homework:"Make five decimal cards and five fraction cards satisfying ~-0.6<x\\leq0.75~. Include an equal pair. Ask a partner to order them and then make a new fraction strictly between two distinct neighbours.",
  examples,notes:[
    ["Order","On a number line, greater values are to the right. Reflecting a pair in zero reverses its order."],
    ["Compare","With positive denominators, compare the numerators after choosing a shared denominator."],
    ["Bounds","~<~ and ~>~ exclude equality. The symbols ~\\leq~ and ~\\geq~ include it. The symbol ~\\ne~ excludes one value."],
    ["Gap","Subtract the lower value from the higher. Their average lies strictly between distinct values."],
    ["Precision","Use exact fractions when rounded screens agree. Increase the denominator to find more points in a gap."]
  ]
});
