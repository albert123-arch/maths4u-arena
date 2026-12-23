import {assemble,type Model} from "./public-lesson";
import {lowerLessons} from "./public-lower-lessons";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<Model>();
const reader="lower-0862-s7-fraction-links",calc="lower-0862-s7-calculating-fractions";

section("Getting started · one whole",reader,6,[1,3,5,8],"Count equal intervals, compare like units and find equivalent names.",
  ["One strip, two labels","Cut a strip into four equal parts and shade three. Halve every part. The shaded length is still the same, so ~\\frac34=\\frac68~."]);
ask("Post numbers","A route has 12 equal intervals. A is four intervals from the start and B is nine. Give each position as a fraction of the route in order. Use a slash for a fraction.","s7FractionRoad",[12,4,9,1],["1/3","3/4"],
  "Count the gaps between the posts.","A is ~4/12=1/3~ of the way. B is ~9/12=3/4~.","The two fractions use the same route as their whole.","ordered");
ask("Between two markers","On a track split into ten equal sections, flags A and B mark the third and eighth divisions from zero. What fraction of the track separates them? Give a fraction in lowest terms.","s7FractionRoad",[10,3,8,2],"1/2",
  "Subtract the two positions before simplifying.","The distance covers five sections out of ten.","~\\frac5{10}=\\frac12~ of the track.","simplest");
ask("How much ribbon?","Two ribbons have the same length. One is cut into thirds and the other into sixths. Which claims are true?","eqSplit",[2,1,2],"Two thirds match four sixths|One third matches two sixths",
  "Split every third into two equal pieces.","Each third contains two sixths, so two thirds contain four sixths.","One sixth is shorter than one third when both wholes are the same length.",["Two thirds match four sixths","One third matches two sixths","One sixth is longer than one third"]);
ask("Make fifteenths","Complete ~\\frac35=\\frac{n}{15}~. Enter n.","eqMissing",[3,5,15],9,
  "Find the factor from 5 to 15.","Each fifth splits into three fifteenths.","Three groups of three give nine fifteenths.");
ask("Split into twenty-fourths","Express ~\\frac58~ and ~\\frac23~ in twenty-fourths. Enter the two numerators in order. Which fraction is greater?","eqCompare",[5,8,2,3],[15,16],
  "How many twenty-fourths fit in an eighth? In a third?","The first fraction becomes ~15/24~. The second becomes ~16/24~.","Two thirds is greater by ~1/24~.","ordered");
ask("Reverse a split","A strip has 18 of its 30 equal pieces painted. Give the painted fraction in lowest terms.","eqFactor",[18,30,3],"3/5",
  "Find a factor of both 18 and 30.","Both share a factor of 6.","Dividing both by 6 gives ~3/5~. No greater common factor remains.","simplest");
ask("Common length","How many twelfths have the same length as ~\\frac34~ of a metre? How many twelfths remain to make one metre? Enter both counts in order.","eqMissing",[3,4,12],[9,3],
  "One quarter is three twelfths.","Three quarters use nine twelfths.","There are three twelfths left to make twelve.","ordered");
ask("Hundred-square check","Colour 36 cells on a ten-by-ten grid. Give the fraction in lowest terms, its decimal and the percentage number without the percent sign, in order.","eqHundred",[36,1],["9/25",.36,36],
  "Each small square is one hundredth.","Divide 36 and 100 by 4 to get ~9/25~.","The same coloured part is 0.36 of the grid or 36%.","ordered");

section("Pack, trade and share",calc,8,[9,12,13,15,17],"Rebuild wholes, estimate mixed sums and simplify a share of an amount.",
  ["Trade equal pieces","Eleven quarters make two wholes with three quarters over. For a mixed answer in three boxes enter 2, 3 and 4 in that order."]);
ask("Pack fifths","You have 17 pieces, each one fifth of a bar. Enter the number of whole bars and the number of pieces left over.","eqMixed",[17,5],[3,2],
  "Bundle five pieces at a time.","Fifteen fifths make three bars.","Two fifths remain. Check ~3\\times5+2=17~.","ordered");
ask("Trade eighths","Write ~\\frac{29}{8}~ as a mixed number. Enter its whole part, numerator and denominator in order.","eqMixed",[29,8],[3,5,8],
  "Find the largest multiple of 8 below 29.","Twenty-four eighths give three wholes. Five eighths are left.","The mixed number is ~3\\frac58~.","ordered");
ask("A smaller remainder","Write ~\\frac{32}{12}~ as a mixed number in simplest form. Enter the whole part, numerator and denominator.","eqMixed",[32,12],[2,2,3],
  "First remove two full groups of twelve.","After removing 24 pieces, 8 twelfths remain.","Simplify ~8/12~ to ~2/3~. The answer is ~2\\frac23~.","ordered");
ask("Unpack sevenths","A length is ~4\\frac27~ metres. Enter the total number of seventh-metre pieces in it.","eqMixed",[28,7],30,
  "Count all the pieces in the four wholes first.","Four metres give 28 sevenths.","Two more give 30 sevenths in total.");
ask("Trade while adding","Estimate ~1\\frac34+2\\frac12~, then find the exact sum. Enter the whole part, numerator and denominator of the simplified mixed answer.","frCommon",[7,4,5,2,0],[4,1,4],
  "Make quarters. Decide if the fractional parts pass one whole.","Expect just over 4. The whole parts give 3 and ~3/4+2/4=5/4~.","Trade four quarters for a whole to get ~4\\frac14~.","ordered");
ask("Convince a partner","Estimate ~1\\frac56+1\\frac23~ and show why it is less than 4. Enter the exact mixed answer as whole part, numerator, denominator.","frCommon",[11,6,5,3,0],[3,1,2],
  "Both addends are less than 2. Convert the thirds to sixths.","The answer is below 4. The fractional parts give ~5/6+4/6=9/6~.","This adds one whole and one half to the two wholes, giving ~3\\frac12~.","ordered");
ask("Share a tray","Find ~\\frac38~ of 56 counters. Enter the size of one equal group, then the number of counters in three groups.","frScale",[3,8,56],[7,21],
  "Divide by eight before multiplying.","Each eighth contains ~56\\div8=7~ counters.","Three eighths contain 21 counters.","ordered");
ask("Find all the tiles","Five ninths of a collection contain 35 tiles. Find one ninth and the whole collection, in that order.","frRecover",[5,4,35],[7,63],
  "Five groups contain 35, not the whole nine.","One group contains seven tiles.","All nine groups contain ~9\\times7=63~ tiles.","ordered");
ask("Critique a shortcut","To find ~\\frac7{12}~ of 84, a learner divides 84 by 7 then multiplies by 12. Identify the correct divisor, the multiplier and the result in that order.","frScale",[7,12,84],[12,7,49],
  "The denominator counts the equal groups.","First divide 84 by 12 to get 7. Take seven groups to get 49.","The suggested shortcut gives 144, larger than the whole. A positive proper fraction of 84 must be smaller than 84.","ordered");

section("Check the reference whole",reader,4,[19,20],"Compare areas and journeys only after identifying the whole.",
  ["A quarter of what?","A quarter of 36 km is 9 km. A quarter of 20 km is 5 km. Equal fractions of different wholes need not be equal distances."]);
ask("One equal part","A sheet with area 72 square centimetres is divided into nine pieces of equal area. Enter the fraction represented by one piece and its area in square centimetres.","frScale",[1,9,72],["1/9",8],
  "Use the number of equal pieces as the denominator.","One piece is one ninth of the sheet.","~72\\div9=8~ square centimetres.","ordered");
ask("Four equal-area panels","A rectangle is split into four equal panels. Each panel has six equal cells. The shaded cell counts are 1, 2, 3 and 4. What fraction of the whole rectangle is shaded? Give it in lowest terms.","eqFactor",[10,24,2],"5/12",
  "Count equal cells across all four panels.","There are 24 equal cells in all, ten shaded.","~10/24=5/12~. The four panels have the same area, so their cells have equal area.","simplest");
ask("Two roads","Two riders have each completed three fifths of their own road. One road is 15 km long and the other 25 km. Which claim is correct?","s7FractionRoad",[5,3,5,3],"The second rider has travelled 6 km further",
  "Change the kilometres per interval from 3 to 5.","Three fifths of 15 km is 9 km. Three fifths of 25 km is 15 km.","The second rider has travelled 6 km further. The same share does not mean the same distance.",["They have travelled equally far","The second rider has travelled 6 km further","The first rider has travelled 6 km further"]);

section("Compare equal parts",reader,9,[21,22,24,27,30],"Check for equality before choosing the direction of an inequality.",
  ["Exact comparison","To compare ~\\frac56~ and ~\\frac79~, use eighteenths. The numerators become 15 and 14, so ~\\frac56>\\frac79~. No decimal rounding is needed."]);
ask("The next digit","For ~\\frac13~ the first three decimal digits are 333. Enter the fourth digit and the remainder after that digit when dividing 1 by 3.","s7DigitRace",[1,3,3,10,3,0],[3,1],
  "A remainder of 1 becomes 10 tenths in the next column.","Each time, 10 divided by 3 gives digit 3 with remainder 1.","The same remainder returns, so the next digit is 3 again.","ordered");
ask("Four cards, one order","Cards 1 to 4 show ~3/4, 2/3, 7/10, 5/8~ respectively. Enter the card numbers in increasing order of value.","s7OrderPack",[1,2,0],[4,2,3,1],
  "Use a common denominator of 120.","In card order the numerators are 90, 80, 84 and 75.","From least to greatest they are 75, 80, 84 and 90, so the card order is 4, 2, 3, 1.","ordered");
ask("A division that ends","Divide 3 by 8. Enter the third digit after the decimal point and the remainder after that digit.","s7DigitRace",[3,8,37,100,2,0],[5,0],
  "Follow the remainders 3, 6 and 4.","The third step divides 40 by 8 to give 5 with no remainder.","The fraction equals 0.375 exactly. Further decimal places would be zeros.","ordered");
ask("Equal or unequal?","Select every true comparison. Use a hundred-square grid to check the decimal pairs.","eqHundred",[42,1],"0.42 = 21/50|3/10 ≠ 0.03|0.42 > 2/5",
  "Convert each value to hundredths.","The values 0.42 and 21/50 both mean 42 hundredths. Three tenths is 30 hundredths, not 3.","Two fifths means 40 hundredths and is below 0.42. The 42 shaded squares do not make 42 tenths.",["0.42 = 21/50","3/10 ≠ 0.03","0.42 > 2/5","0.42 = 42/10"]);
ask("Same denominator","Put ~7/15, 2/15, 11/15~ in increasing order. Enter just the three numerators in that order.","eqCompare",[7,15,2,15],[2,7,11],
  "All the parts are the same size.","Compare the counts of fifteenths.","Since ~2<7<11~, the order is ~2/15<7/15<11/15~.","ordered");
ask("Same numerator","Order ~5/9, 5/12, 5/7~ from least to greatest. Enter only their denominators in order.","eqCompare",[5,9,5,12],[12,9,7],
  "Which pieces are smallest when the same whole is divided into more parts?","Twelfths are smaller than ninths and ninths are smaller than sevenths.","Taking five each gives ~5/12<5/9<5/7~.","ordered");
ask("Close to half","Compare ~5/11~ and ~6/13~ by writing both over 143. Enter their numerators in the original order, then the positive difference of these numerators.","eqCompare",[5,11,6,13],[65,66,1],
  "Multiply the first fraction by 13 over 13 and the second by 11 over 11.","The numerators become 65 and 66.","The second fraction is larger by just ~1/143~.","ordered");
ask("An equal pair","For ~\\frac{12}{18}=\\frac{n}{27}~, enter n and then the numerator of the simplest form of either fraction.","eqMissing",[12,18,27],[18,2],
  "Divide both 12 and 18 by 6 first.","The simplest form is ~2/3~.","Multiplying both by 9 gives ~18/27~, so n is 18 and the reduced numerator is 2.","ordered");
ask("Use the gap to one","Both ~7/8~ and ~9/10~ are close to one. Enter the amount each is short of one, in that order, as fractions.","eqCompare",[7,8,9,10],["1/8","1/10"],
  "Subtract each numerator from its denominator.","The gaps are one eighth and one tenth.","A tenth is smaller than an eighth. The smaller gap belongs to the larger fraction, ~9/10~.","ordered");
ask("Check with fortieths","Which of ~3/5~ and ~5/8~ is greater? Enter the greater fraction first and the exact positive difference second.","eqCompare",[3,5,5,8],["5/8","1/40"],
  "Write both shares in fortieths.","~3/5=24/40~ and ~5/8=25/40~.","Five eighths is greater by one fortieth.","ordered");

section("Compare whole parts first",reader,10,[31,32,34,36,39],"Separate the whole and fractional parts before comparing mixed numbers.",
  ["Compare only what differs","For ~2\\frac16~ and ~2\\frac15~, the two wholes match. A fifth is larger than a sixth, so the second mixed number is greater."]);
ask("Which clue settles it?","Compare ~1\\frac{11}{12}~ and ~2\\frac1{10}~. Which reason is enough to decide their order?","eqCompare",[23,12,21,10],"The first is below 2 and the second above 2",
  "Place both numbers relative to 2.","The first has one whole and less than one more. The second has two wholes and a positive extra part.","The first is smaller even though its fractional part is larger.",["The first has a larger numerator","The first is below 2 and the second above 2","The larger denominator always wins"]);
ask("Between one and two","Cards 1 to 4 show ~1\\frac23, 1\\frac34, 1\\frac12, 1\\frac45~. Enter card numbers from least to greatest.","s7OrderPack",[2,4,0],[3,1,2,4],
  "Use sixtieths for the fractional parts.","The numerators of the parts over 60 are 40, 45, 30 and 48.","The order is 3, 1, 2, 4.","ordered");
ask("Separate the wholes","Cards 1 to 4 are ~9/4, 11/6, 13/5, 17/8~. Enter card numbers in increasing order.","s7OrderPack",[3,2,0],[2,4,1,3],
  "Only one card lies below 2.","Card 2 is ~1\\frac56~. The others are 2 plus one quarter, three fifths and one eighth respectively.","Order the remaining parts as ~1/8<1/4<3/5~, giving 2, 4, 1, 3.","ordered");
ask("A narrow lead","Cards 1 to 4 are ~2\\frac34,2\\frac23,2\\frac57,2\\frac12~. Enter their numbers in increasing order of value.","s7OrderPack",[4,3,0],[4,2,3,1],
  "Compare the fractional parts in eighty-fourths.","The numerators are 63, 56, 60 and 42.","Card 4 is smallest. Cards 2, 3 and 1 follow in that order.","ordered");
ask("A faulty rule","A learner says ~2\\frac15>2\\frac13~ because 5 is larger than 3. What is the best correction?","eqCompare",[11,5,7,3],"One fifth is smaller than one third of the same whole",
  "Compare one equal whole cut in two different ways.","Dividing into more equal pieces makes each piece smaller.","Both whole parts are 2, so the smaller fifth gives the smaller mixed number.",["Always compare the denominators alone","One fifth is smaller than one third of the same whole","Both have numerator 1 so the values are equal"]);
ask("Largest first","Cards 1 to 4 show ~7/8, 5/6, 17/20, 4/5~. Enter the card numbers in decreasing order.","s7OrderPack",[5,2,0],[1,3,2,4],
  "Order in 120ths, then start at the largest.","The four numerators are 105, 100, 102 and 96.","Read from 105 down to 96. The order is 1, 3, 2, 4.","ordered");
ask("Compare four improper fractions","Cards 1 to 4 show ~17/10,8/5,23/12,15/8~. Enter the numbers of the least and greatest cards, in that order.","s7OrderPack",[6,3,0],[2,3],
  "Subtract one whole from every card.","The remaining parts are ~7/10,3/5,11/12,7/8~. The least is ~3/5~.","The greatest is ~11/12~ because it is only one twelfth short of one. Cards 2 and 3 are the extremes.","ordered");
ask("Track the middle two","Cards 1 to 4 are ~21/8,8/3,51/20,13/5~. Enter the card numbers in positions two and three after sorting from least to greatest.","s7OrderPack",[9,1,0],[4,1],
  "Write all values as 2 plus a proper fraction.","The extra parts are ~5/8,2/3,11/20,3/5~. In 120ths these are 75, 80, 66 and 72.","The sorted order is 3, 4, 1, 2. The two middle cards are 4 and 1.","ordered");
ask("Three names for one share","On a hundred grid, 44 squares are shaded. Give the decimal, the percentage number without the percent sign and the simplest fraction in order. Compare the share with ~\\frac9{20}~.","eqHundred",[44,3],[.44,44,"11/25"],
  "Read hundredths, then simplify by 4.","The share is 0.44 or 44%. The fraction simplifies from ~44/100~ to ~11/25~.","Nine twentieths is 45 hundredths, so the shaded share is smaller.","ordered");

section("When can we stop comparing?",reader,6,[40,42,43,45],"Use whole-number bounds and the first different place to avoid unnecessary work.",
  ["A useful shortcut","The first digit of ~7/9~ after the decimal point is 7. The first digit of ~5/8~ is 6. That already tells us ~7/9>5/8~. No further digits are needed."]);
ask("No division needed","Which statement compares ~17/8~ and ~19/10~ without long division?","eqCompare",[17,8,19,10],"17/8 is above 2 and 19/10 is below 2",
  "Compare each numerator with twice its denominator.","Seventeen is greater than 16 while 19 is less than 20.","The first fraction exceeds two and the second falls below it.",["19/10 wins because 19 is larger","17/8 is above 2 and 19/10 is below 2","Both are exactly 2"]);
ask("A mixed number and a decimal","Compare ~2\\frac38~ and 2.37. Enter the exact decimal of the mixed number, then the positive difference.","s7DigitRace",[19,8,237,100,2,0],[2.375,.005],
  "Match the two whole parts first.","Three eighths is 0.375, so the first value is 2.375.","Subtract 2.370 to get 0.005. Cutting off after two places hides the difference.","ordered");
ask("Do equal displays prove a tie?","Two fractions are ~5/12~ and ~21/50~. Both display 0.42 when rounded to two decimal places. Which conclusion is correct?","s7DigitRace",[5,12,21,50,2,1],"5/12 is smaller",
  "Compare the exact products instead of rounded displays.","Compare ~5\\times50=250~ and ~21\\times12=252~.","The common denominator is 600. The first is smaller by ~2/600~.",["They must be equal","5/12 is smaller","21/50 is smaller"]);
ask("The deciding column","Compare ~7/16~ with ~11/25~ by revealing digits without rounding. Enter the first decimal place number where they differ, then the digits there in the given order.","s7DigitRace",[7,16,11,25,1,0],[2,3,4],
  "Start with tenths as place 1.","The expansions are 0.4375 and 0.4400. Both start with 4 tenths.","The hundredths digits are 3 and 4. Place 2 decides the order.","ordered");
ask("Same hundredths","Find the first different decimal place in ~3/8~ and ~37/100~ without rounding. Give the place number, then the two digits there in order.","s7DigitRace",[3,8,37,100,2,0],[3,5,0],
  "Add a trailing zero to 0.37.","Compare 0.375 with 0.370.","The third place is the first difference. The digits are 5 and 0.","ordered");
ask("Four small fractions","Cards 1 to 4 are ~2/7,3/10,5/18,4/15~. Enter their numbers in increasing order.","s7OrderPack",[7,1,0],[4,3,1,2],
  "Use a common denominator of 630 or reveal two digits without rounding.","In 630ths the numerators are 180, 189, 175 and 168.","The order is 4, 3, 1, 2. The first two digits after the point are 26, 27, 28 and 30 in that order.","ordered");

section("Follow the remainders",reader,8,[46,47,49,52],"Use division to explain a repeating block. Treat repeating digits as an extension to terminating decimal work.",
  ["Watch for a repeated remainder","For ~2/11~, 20 divided by 11 gives digit 1 with remainder 9. Next 90 gives digit 8 with remainder 2. That is the original remainder, so 18 repeats."]);
ask("Close to a third","Cards 1 to 4 show ~1/3~, 0.33, 0.34 and 0.333. Enter their numbers in increasing order.","s7OrderPack",[8,1,0],[2,4,1,3],
  "Write four digits after the decimal point, including any zeros.","The expansions begin 0.3333, 0.3300, 0.3400 and 0.3330.","The recurring third is above both finite strings of threes but below 0.34. The order is 2, 4, 1, 3.","ordered");
ask("Which division ends?","Choose all fractions whose decimal expansion terminates.","s7DigitRace",[3,8,2,3,3,0],"3/8|7/20",
  "Test each fraction by continuing the division.","Three eighths gives 0.375 and seven twentieths gives 0.35. Both reach a zero remainder.","Two thirds repeats 6 and one eleventh repeats 09.",["3/8","2/3","7/20","1/11"]);
ask("A repeating pair","For ~4/11~, enter the first two decimal digits separately, then the remainder after the second digit.","s7DigitRace",[4,11,36,100,1,0],[3,6,4],
  "Divide 40 by 11, then use the remainder to make the next number.","Forty gives digit 3 with remainder 7. Seventy gives digit 6 with remainder 4.","The original remainder 4 returns, so the pair 36 repeats.","ordered");
ask("The fifth place","Find the fifth and sixth digits after the decimal point in ~5/6~. Enter them separately.","s7DigitRace",[5,6,83,100,2,0],[3,3],
  "Look for a first digit followed by a repeating part.","Fifty divided by 6 gives 8 with remainder 2. Then 20 gives 3 with remainder 2 again.","After the first digit every digit is 3, including places five and six.","ordered");
ask("Predict a distant digit","The decimal for ~7/11~ starts 0.636363… . Give the digits at positions 19 and 20 after the point.","s7DigitRace",[7,11,63,100,2,0],[6,3],
  "Check whether each position is odd or even.","The remainder repeats after the pair 63. Every odd position has digit 6.","Even positions have digit 3. The requested pair is 6 then 3.","ordered");
ask("A zero within the pattern","Divide 1 by 11. Enter the first, second and seventh digits after the point in order.","s7DigitRace",[1,11,9,100,2,0],[0,9,0],
  "Ten is smaller than eleven. Keep the first zero.","The repeating block is 09 because 100 gives 9 with remainder 1.","Odd positions have 0. The digits are 0, 9 and 0.","ordered");
ask("Exact or approximate?","Which statement explains why ~2/3~ is different from 0.667?","s7DigitRace",[2,3,667,1000,3,1],"0.667 is a rounded value above 2/3",
  "Turn off rounding and look at the third digit.","Two thirds is 0.666… . Its third digit is 6, compared with 7 in 0.667.","Rounding gives a useful approximation but the exact fraction is smaller.",["Both show 0.667 so they are equal","0.667 is a rounded value above 2/3","2/3 ends after three digits"]);

section("Recover the order",reader,5,[53,55],"Use a decisive digit or an exact comparison to reconstruct unknown positions.",
  ["Test a boundary","To decide whether ~2/7~ exceeds 0.28, compare ~2\\times100~ with ~28\\times7~. Since 200 exceeds 196, the fraction is greater."]);
ask("Between two hundredths","Find the two consecutive hundredths that lie immediately below and above ~5/12~. Enter the lower and upper decimals.","s7DigitRace",[5,12,42,100,3,0],[.41,.42],
  "Reveal the thousandths digit.","The fraction begins 0.4166… .","It is above 0.41 but below 0.42.","ordered");
ask("Look past the tie","Compare ~3/7~ with 0.428 without rounding. Enter the number of the first different decimal place, then the two digits in that place in the stated order.","s7DigitRace",[3,7,428,1000,3,0],[4,5,0],
  "Write the finite decimal with an extra zero.","Three sevenths begins 0.428571… . The other value is 0.4280.","Place 4 shows 5 against 0. Three sevenths is larger.","ordered");
ask("Two hidden cards","Four cards show ~3/7~, 0.43, ~4/9~ and 0.4. After sorting from least to greatest the first card is 0.4 and the last is ~4/9~. Choose the middle pair in order.","s7OrderPack",[11,1,0],"3/7 then 0.43",
  "Compare three sevenths with 43 hundredths exactly.","~3\\times100=300~ and ~43\\times7=301~, so three sevenths is smaller.","The middle pair is ~3/7~ and 0.43. Rounding both to two places would hide the result.",["0.43 then 3/7","3/7 then 0.43","They are equal"]);

section("Exit check",reader,4,[56,57,58],"Order a set, interpret a grid and decide whether two decimals really agree.");
ask("Exit · four labels","Cards 1 to 4 are ~3/8~, 0.4, ~7/20~ and 0.36. Enter the card numbers in increasing order.","s7OrderPack",[12,4,0],[3,4,1,2],
  "Use thousandths throughout.","The values are 0.375, 0.400, 0.350 and 0.360.","The order is 3, 4, 1, 2.","ordered");
ask("Exit · a shaded square","A grid shows 28 coloured cells out of 100. Give the simplest fraction, decimal and percentage number without a percent sign, in order.","eqHundred",[28,3],["7/25",.28,28],
  "Divide both parts of 28/100 by 4.","The simplified fraction is ~7/25~.","Twenty-eight hundredths is 0.28 or 28%.","ordered");
ask("Exit · a short display","A calculator cuts off both ~1/6~ and 0.166 after three decimal places. Which is larger?","s7DigitRace",[1,6,166,1000,3,0],"1/6",
  "Continue one more place without rounding.","The values begin 0.1666 and 0.1660.","The fourth digit makes one sixth the larger number.",["1/6","0.166","They are equal"]);

export const orderingFractionsDeck=assemble(lowerLessons[32],groups,cards,{model:"s7OrderPack",seed:[8,1,0]},{
  hook:"Two cards look identical when a calculator shows three places. How could you find out whether the fractions behind them really match?",
  objective:"Compare fractions, mixed numbers, decimals and percentages using the same whole, common parts and exact place-value reasoning.",
  success:"I can justify an order using =, ≠, < and >, explain an apparent decimal tie and distinguish a terminating division from one that repeats.",
  codes:"7Nf.01 · 7Nf.06 · 7Nf.02 · 7Nf.04 · TWM.04 · TWM.07",
  homework:"Shade fewer than 50 cells on a hundred grid. Label the share in three ways. Make six pairs of fractions and decimals including two ties. Use = or ≠ first and then < or > for each unequal pair. Include one pair that ties after rounding and justify the exact order.",
  examples,notes:[
    ["Whole","Fraction bars are comparable only when the reference whole is clear. Mark zero and one before placing fractions."],
    ["Equal names","Multiply or divide numerator and denominator by the same positive whole number when making equivalent fractions."],
    ["Order","For common denominators compare numerators. For a fixed positive numerator the larger denominator gives the smaller fraction."],
    ["Mixed numbers","Compare wholes first. If the wholes match, compare only the fractional parts. Trade full groups before simplifying."],
    ["Terminating decimals","A zero remainder ends the division. A decimal in hundredths also gives the percentage number."],
    ["Extra challenge","A repeated non-zero remainder starts the same division steps again. Matching rounded values do not establish equality."]
  ]
});
