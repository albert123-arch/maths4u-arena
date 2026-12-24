import {assemble,type Model} from "./public-lesson";
import {lowerLessons} from "./public-lower-lessons";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<Model>();
const reader="lower-0862-s8-place-value-rounding";

section("Where does counting start?",reader,8,[1,3,4,6,8,10],"Locate the first non-zero digit. Separate a digit from its place value, including when several zeros come first.",
  ["Find the first place","In 0.00604 the first significant digit is six, in the thousandths column. Its contribution is 0.006. The zero between six and four counts as the second significant figure."]);
ask("A large distance","For 72418 give the first significant digit and the value contributed by it.","sigStart",[72418,0],[7,70000],
  "Locate the leftmost non-zero digit.","Seven occupies ten-thousands.","Seven lots of 10000 give 70000.","ordered");
ask("A digit after the point","In 0.406 give the first significant digit and its contribution.","sigStart",[406,3],[4,.4],
  "Skip the units zero.","Four is in tenths.","Four tenths have value 0.4.","ordered");
ask("A small mass","In 0.00081 give the first significant digit and the value of its place, meaning one unit of that column.","sigStart",[81,5],[8,.0001],
  "Count the decimal places up to eight.","Eight is first and is four places after the point.","One unit of that column is a ten-thousandth, or 0.0001.","ordered");
ask("A zero between digits","In 30607 give the second and fourth significant digits, in order.","sigLens",[30607,0,4],[0,0],
  "Count from three and include internal zeros.","The first four digits are 3, 0, 6, 0.","Both the second and fourth entries are zero.","ordered");
ask("Zero at the end","The measured length 0.0520 m is written to a stated precision. Give its number of decimal places and then its number of significant figures.","sigLens",[520,4,3],[4,3],
  "Count from the point for decimal places and from the five for significant figures.","There are four digits after the point.","The digits 5, 2 and the final written zero give three significant figures.","ordered");
ask("Two kinds of zero","In 0.00903 give the second significant digit and the value contributed by the third.","sigStart",[903,5],[0,.00003],
  "Begin at nine.","The middle zero counts as the second significant figure.","The three is five places after the point, so contributes 0.00003.","ordered");
ask("Locate the cut","For 58196 rounded to three significant figures, give the final digit kept before rounding and the next digit.","sigLens",[58196,0,3],[1,9],
  "Keep three digits from the left.","The retained block is 581.","Its final digit is one and the next digit nine controls rounding.","ordered");
ask("A cut in the fractional part","For 13.058 rounded to four significant figures give the last retained digit before rounding and the deciding digit.","sigLens",[13058,3,4],[5,8],
  "Keep the zero following the point in the count.","The retained digits are 1, 3, 0, 5.","The five is followed by the deciding eight.","ordered");
ask("Place of a small result","For 0.07341 to two significant figures give the number of decimal places to keep and the deciding digit.","s8CutCompare",[7341,5,2,0],[3,4],
  "Start at the seven, then count to three.","The second significant figure is three in thousandths. Keep three decimal places.","The digit after the cut is four.","ordered");
ask("Choose the correct scale","For 860542 to two significant figures, give the value of one unit in the last retained place and the deciding digit.","sigLens",[860542,0,2],[10000,0],
  "The two retained digits are eight and six.","The six is in ten-thousands. Each unit there is 10000.","The next digit is zero, so the retained digits stay unchanged.","ordered");

section("Keep the scale of an integer",reader,7,[11,13,15,17,19],"Round from the original number each time. Keep zeros that preserve the size of an integer.",
  ["A place worth a hundred","At three significant figures 68537 has its last retained digit in hundreds. The next digit three leaves 685 hundreds unchanged. Write 68500. Writing 685 would make the number one hundred times too small."]);
ask("Two estimates of attendance","Round 3482 to one significant figure and then to two significant figures.","sigLens",[3482,0,2],[3000,3500],
  "Use 3482 again for the second cut.","The four after three leaves three thousands.","The eight after four raises 34 hundreds to 35 hundreds, giving 3500.","ordered");
ask("Round a population","Round 71684 to two and to three significant figures, in that order.","sigLens",[71684,0,2],[72000,71700],
  "Locate thousands first, then hundreds.","Six raises 71 thousands to 72 thousands.","Eight raises 716 hundreds to 717 hundreds.","ordered");
ask("Retain the internal zero","For 50723 give the answers to two and to three significant figures respectively.","sigLens",[50723,0,2],[51000,50700],
  "The zero is the second significant digit.","Seven raises 50 thousands to 51 thousands.","At three figures the next digit two leaves 507 hundreds unchanged.","ordered");
ask("Exactly halfway","Round 6350 to two significant figures. Give the place unit used and the rounded value.","roundLine",[6350,2],[100,6400],
  "Two significant figures reach hundreds here.","The adjacent multiples of 100 are 6300 and 6400.","The number is halfway. By the rounding convention take the upper multiple, 6400.","ordered");
ask("Just below halfway","For 6349 to two significant figures give the rounded value and the distance from that value.","roundLine",[6349,2],[6300,49],
  "Compare the distances from 6300 and 6400.","The gaps are 49 and 51.","The nearer multiple is 6300, at distance 49.","ordered");
ask("The digits stay in place","Give 205704 to three and to four significant figures.","sigLens",[205704,0,3],[206000,205700],
  "At three figures keep 205. At four keep 2057.","The seven after 205 raises it to 206 thousands.","The zero after 2057 gives 205700.","ordered");
ask("Placeholders count for size","A learner rounds 82736 to three significant figures and writes 827. What should the answer be?","sigLens",[82736,0,3],82700,
  "The seven represents hundreds.","The next digit three keeps the seven.","Write 827 hundreds as 82700.");
ask("Round a ticket count","Which result shows 45021 rounded to one significant figure?","sigLens",[45021,0,1],"50000",
  "The digit immediately after four decides.","Five or above rounds up.","The leading four becomes five in ten-thousands, giving 50000.",["40000","45000","50000"]);
ask("Compare two reports","A report gives 382000 for a count of 381562. Give the number of significant figures used to get this result, then the count rounded to two significant figures.","sigLens",[381562,0,3],[3,380000],
  "Which cut could raise 381 to 382?","The five after 381 rounds the thousands, giving three significant figures.","Keeping only 38 gives 380000 because the next digit is one.","ordered");

section("Carry across a nine",reader,10,[20,22,23,25,27,29,31],"Let a carry pass through consecutive nines. Show the requested precision with final decimal zeros.",
  ["Cross the units boundary","To round 0.998 to two significant figures start with 99 hundredths. The eight raises this to 100 hundredths. The first significant digit moves to units. Write 1.0 for two significant figures."]);
ask("A change in the hundreds","Round 1963 to two and three significant figures.","sigLens",[1963,0,2],[2000,1960],
  "Watch what happens when 19 increases by one.","The six raises 19 hundreds to 20 hundreds.","The next cut keeps 196 tens, giving 1960.","ordered");
ask("A larger power of ten","Give 99846 to two significant figures and then to three.","sigLens",[99846,0,2],[100000,99800],
  "Keep all the placeholder zeros.","The eight raises 99 thousands to 100 thousands.","The next cut keeps 998 hundreds because the following four is small.","ordered");
ask("Through two nines","For 79951 give the rounded numbers to two and to three significant figures.","sigLens",[79951,0,3],[80000,80000],
  "Two different cuts can lead to the same value.","To two figures, 79 thousands rounds to 80 thousands.","To three, 799 hundreds rounds to 800 hundreds. Both are 80000.","ordered");
ask("A one becomes two","Report 1.997 to two and three significant figures. Include the required zeros.","sigLens",[1997,3,3],["2.0","2.00"],
  "Count the figures again after the carry.","The first cut raises 19 tenths to 20 tenths, written 2.0.","The second raises 199 hundredths to 200 hundredths, written 2.00.","precision");
ask("A small carry","Write 0.03996 to two and to three significant figures, showing accuracy.","sigLens",[3996,5,3],["0.040","0.0400"],
  "Start at three in hundredths.","Two figures round 39 to 40 thousandths. Write 0.040.","Three figures round 399 to 400 ten-thousandths. Write 0.0400.","precision");
ask("Just below one","Give 0.9992 to two and to three significant figures.","sigLens",[9992,4,2],["1.0","0.999"],
  "At the first cut the third nine triggers a carry.","The first result reaches one, written 1.0.","At the second cut the two leaves 0.999 unchanged.","precision");
ask("Crossing ten","Give 9.996 to two and to three significant figures.","sigLens",[9996,3,3],["10","10.0"],
  "Identify the new first place after rounding.","Both results reach ten. With two figures stop at units and write 10.","With three figures show the tenths place too, giving 10.0.","precision");
ask("Keep the final zero","Write 6.304 to two and to three significant figures.","sigLens",[6304,3,3],["6.3","6.30"],
  "The two cuts end in tenths and hundredths.","At two figures the zero leaves 6.3.","At three figures the four keeps the hundredths zero. Write 6.30.","precision");
ask("A midpoint near a tenth","Write 0.0995 to two and to three significant figures.","sigLens",[995,4,2],["0.10","0.0995"],
  "The first cut is exactly halfway to the next value.","Rounding 99 thousandths upwards reaches a tenth. Show two figures as 0.10.","All three original significant digits give 0.0995.","precision");
ask("An internal zero survives","Report 0.02046 to two and three significant figures.","sigLens",[2046,5,3],["0.020","0.0205"],
  "Start at two and count the zero that follows it.","At two figures the four leaves the last retained zero in place.","At three figures six raises the four to five. The answers are 0.020 and 0.0205.","precision");
ask("Different last places","Give 48.953 to three and four significant figures.","sigLens",[48953,3,3],["49.0","48.95"],
  "The five after nine triggers a carry at the first cut.","The first answer is 49.0, showing the retained tenths place.","Keeping four figures ends at hundredths. Three leaves 48.95.","precision");
ask("A zero before a nine","Write 3.0098 to three and four significant figures.","sigLens",[30098,4,3],["3.01","3.010"],
  "Count both internal zeros.","At three figures the nine raises the hundredths zero to one.","At four figures the eight raises the nine, carrying to the previous column. Write 3.010.","precision");

section("Same count, same result?",reader,9,[32,33,35,36,38,40,42],"Conjecture when the rules agree. Test particular values, then support a conclusion with examples and a counterexample.",
  ["Two different starting marks","For 0.03481 the first significant figure is three. Two significant figures give 0.035. Two decimal places end in hundredths and give 0.03. With 0.3481, both cuts end in hundredths and both give 0.35."]);
ask("Start in tenths","Report 0.617 to two significant figures and then to two decimal places.","s8CutCompare",[617,3,2,0],["0.62","0.62"],
  "Where does each count begin?","The first significant figure is in tenths, the first decimal place.","Both rules keep through hundredths. The seven raises the one, giving 0.62.","precision");
ask("Start in hundredths","Report 0.0617 to two significant figures and then to two decimal places.","s8CutCompare",[617,4,2,0],["0.062","0.06"],
  "Shift the point without changing the digit order.","Two significant figures retain six and one, with seven deciding. This gives 0.062.","Two decimal places stop at six and the next one leaves 0.06.","precision");
ask("Start in units","Give 6.174 to two significant figures and two decimal places respectively.","s8CutCompare",[6174,3,2,0],["6.2","6.17"],
  "The first count includes the units digit.","To two significant figures the seven gives 6.2.","To two decimal places the four gives 6.17.","precision");
ask("Zeros in a measurement","Write 0.005064 to three significant figures, then to three decimal places.","s8CutCompare",[5064,6,3,0],["0.00506","0.005"],
  "Keep the internal zero in the significant count.","The significant digits five, zero, six are followed by four. Write 0.00506.","The third decimal place holds five followed by zero. Write 0.005.","precision");
ask("Equal values with different writing","Give 7.0001 to three significant figures and then to three decimal places.","s8CutCompare",[70001,4,3,0],["7.00","7.000"],
  "A value may coincide even at different precisions.","Three significant figures finish at hundredths, giving 7.00.","Three decimal places finish at thousandths, giving 7.000.","precision");
ask("Create a number from cards","The cards show 40.0695. Round to three significant figures and then to three decimal places.","s8Shuffle",[0,2,3,0,0],["40.1","40.070"],
  "Find both cuts before rounding.","For significant figures keep 4, 0, 0. The next six gives 40.1.","For three decimal places the last five raises the nine, producing 40.070.","precision");
ask("Rotate one card","Move the leading four of 40.0695 to the far right. Put the point after the first card to form 0.06954. Give the numbers to two significant figures and then to two decimal places.","s8Shuffle",[1,1,2,0,0],["0.070","0.07"],
  "The two rules finish in different columns.","Two significant figures raise 69 thousandths to 70 thousandths. Write 0.070.","Two decimal places raise six hundredths to seven, written 0.07.","precision");
ask("Reverse the pack","Read 400695 backwards and place the point after the first digit to form 5.96004. Give it to two significant figures and two decimal places.","s8Shuffle",[0,1,2,1,0],["6.0","5.96"],
  "The first cut is after the nine.","Six raises 5.9 to 6.0 for two significant figures.","For two decimal places, zero leaves 5.96 unchanged.","precision");
ask("Always, sometimes or never?","For a given positive number, rounding to two significant figures and to two decimal places gives the same numerical value. How often is this true?","s8CutCompare",[354,3,2,0],"Sometimes",
  "Compare 0.354 and 3.54.","Both rules give 0.35 for 0.354. For 3.54 they give 3.5 and 3.54.","The matching example and the counterexample show that it is sometimes true.",["Always","Sometimes","Never"]);
ask("Guarantee a common cut","In which range does every positive number have its first significant figure in tenths so the cuts always coincide?","s8CutCompare",[5247,4,2,0],"0.1 ≤ x < 1",
  "Locate a non-zero tenths digit with zero units.","The first significant figure must be in the first decimal place.","This holds from 0.1 inclusive to one exclusive.",["0 < x < 0.1","0.1 ≤ x < 1","1 ≤ x < 10"]);
ask("Invent a reverse question","Select every number that rounds to 50 to one significant figure.","roundLine",[45,1],"45|49.8|54.9",
  "Examine both halfway points.","Values from 45 inclusive to 55 exclusive round to 50.","Thus 45, 49.8 and 54.9 work. At 55 the result becomes 60.",["44.9","45","49.8","54.9","55"]);

section("Report a measurement",reader,10,[43,44,46,48,50,52,53,55],"Choose a precision suited to the question. Keep the measured values during calculation, then round the result once.",
  ["An area estimate and a report","A sheet measures 2.43 m by 1.52 m. Rounding the lengths to one figure gives an estimate of ~2\\times2=4~ square metres. The original product is 3.6936 square metres, so the report to two significant figures is 3.7 square metres."]);
ask("What does the last zero say?","Which length shows the value 4.5 m written to three significant figures?","sigLens",[45,1,3],"4.50 m",
  "Count from the four.","A zero after the five explicitly shows the hundredths column.","The requested writing is 4.50 m.",["4.5 m","4.50 m","4.500 m"]);
ask("Two reports of one jump","A jump measures 5.462 m. Give the length to two and three significant figures in metres.","sigLens",[5462,3,2],["5.5","5.46"],
  "Check the six for the first report and the two for the second.","Six rounds four tenths up to five.","Two leaves the six hundredths. The lengths are 5.5 and 5.46 m.","precision");
ask("A liquid sample","The measured volume is 0.80173 litre. Give the reports to two and four significant figures in litres.","sigLens",[80173,5,2],["0.80","0.8017"],
  "The zero between eight and one counts.","At two figures the following one keeps the zero. Write 0.80.","At four figures the following three keeps the seven. Write 0.8017.","precision");
ask("Convert before rounding","A seed has mass 0.03648 g. Give its mass to three significant figures in grams, then in milligrams.","sigLens",[3648,5,3],["0.0365","36.5"],
  "A gram contains one thousand milligrams.","The eight produces 0.0365 g.","The original is 36.48 mg. Three significant figures give 36.5 mg.","precision");
ask("A route report","A path is 8037 m long. Give its length to three significant figures in metres and then in kilometres.","sigLens",[8037,0,3],[8040,8.04],
  "Keep the zero in the hundreds place.","The seven rounds 803 tens to 804 tens, or 8040 m.","Dividing by 1000 gives 8.04 km.","ordered");
ask("Length versus area","A tile measures 3.24 cm by 2.16 cm. Give the area estimate from lengths to one significant figure and then the actual area to three significant figures, in square cm.","s8AreaPrecision",[324,216,1,0],["6","7.00"],
  "Use the original measurements for the second answer.","The estimate is ~3\\times2=6~. The original product is 6.9984.","The nine after the third significant figure causes a carry to 7.00 square cm.","precision");
ask("A panel with a short edge","A panel measures 4.75 cm by 0.82 cm. Give the area using lengths to one significant figure, then the area from the original lengths to two significant figures.","s8AreaPrecision",[475,82,1,0],["4","3.9"],
  "The short length rounds to tenths.","Rounding lengths gives ~5\\times0.8=4~ square cm.","The actual product is 3.895 square cm, giving 3.9 square cm to two figures.","precision");
ask("Rounding a square","A square has side 2.49 m. Give its area in square metres using the side rounded to two significant figures, then the original area rounded to two significant figures.","s8AreaPrecision",[249,249,2,0],["6.25","6.2"],
  "The first calculation uses 2.5. The second keeps 2.49.","The rough product is ~2.5^2=6.25~.","The original area is 6.2001 square metres, giving 6.2 to two significant figures.","precision");
ask("An early rounding trap","A duration is 4.449 seconds. Give it directly to one decimal place, then via two decimal places followed by one.","roundRace",[4449,3,1],["4.4","4.5"],
  "Use the original value for the direct cut.","Direct rounding reads the second four after the point and gives 4.4.","The extra step produces 4.45, an artificial midpoint that rounds to 4.5.","precision");
ask("Difference in a record","For a distance of 82.46 m, give its value to two significant figures and the absolute difference from the original in metres.","sigLens",[8246,2,2],[82,.46],
  "The second significant digit is in units.","The deciding four leaves 82 m.","The recorded value is 0.46 m below the original.","ordered");
ask("Check an area claim","A rectangle is 6.4 cm by 3.4 cm. A pupil rounds both lengths to one significant figure then multiplies. How does this compare with the exact product?","s8AreaPrecision",[640,340,1,0],"It is an underestimate",
  "Decide whether each positive factor went up or down.","Both lengths round down. The estimate is ~6\\times3=18~.","The actual area is 21.76 square cm, greater than 18.",["It is an overestimate","It is exact","It is an underestimate"]);
ask("Match the requested unit","A reading is 0.01996 kg. Report the mass in kg to two significant figures.","sigLens",[1996,5,2],"0.020",
  "Begin at the one and carry through the nine.","The next nine makes the result two hundredths.","Show two figures by writing 0.020 kg.","precision");
ask("Choose the procedure","The task asks for a calculated area to three significant figures. Which method best avoids premature rounding?","s8AreaPrecision",[467,139,3,0],"Use the original lengths and round the product",
  "Compare the exact product with the product of approximate lengths.","Early changes to each factor can accumulate in the product.","Keep both measurements until the area is found. Round the final value once.",["Round both lengths to whole units","Use the original lengths and round the product","Round the area to four figures and then to three"]);

section("Estimate, then check",reader,12,[56,58,60,62,64,66,68,70,71],"Round each input to one significant figure. Check the scale, compare with the actual value and explain the direction of the error.",
  ["A quotient with two changes","For ~182\\div29~, use ~200\\div30\\approx6.7~. The numerator rose and so did the divisor. These changes work in opposite directions. Calculating ~182\\div29\\approx6.28~ confirms the estimate is high."]);
ask("Two factors up","Estimate ~28\\times49~ using one significant figure per factor. Give the estimate and the exact product.","estimateFactors",[28,49,1],[1500,1372],
  "Compare each value with the next ten.","The estimate is ~30\\times50=1500~.","The exact product is ~28(50-1)=1372~. Both factors went up.","ordered");
ask("Two factors down","Estimate ~62\\times34~ using one significant figure per factor. Give the estimate and the amount it falls short.","estimateFactors",[62,34,1],[1800,308],
  "Round to tens for both numbers.","The estimate is ~60\\times30=1800~.","The original product is 2108. The gap is ~2108-1800=308~.","ordered");
ask("Match the estimate","Which calculation has estimate 2400 when each input is rounded to one significant figure?","estimateFactors",[58,42,1],"58 × 42",
  "Look for rounded factors of 60 and 40.","The calculation with 58 and 42 rounds to these factors.","The alternatives give ~50\\times40=2000~ and ~70\\times40=2800~.",["52 × 42","58 × 42","67 × 39"]);
ask("A decimal product","For ~5.8\\times0.32~, give the estimate from rounding each factor to one significant figure and then the exact result.","estimateFactors",[5.8,.32,1],[1.8,1.856],
  "The decimal factor rounds to 0.3.","The estimate is ~6\\times0.3=1.8~.","The exact calculation is ~58\\times32/1000=1.856~.","ordered");
ask("Estimate a quotient","For ~624\\div19.5~ give the estimate from one significant figure per number and the exact quotient.","estimateFactors",[624,1,19.5],[30,32],
  "Round 624 down and 19.5 up.","The estimate is ~600\\div20=30~.","Check that ~19.5\\times32=624~. The exact quotient is 32.","ordered");
ask("A smaller denominator","For ~482\\div42~, rounding each input to one significant figure gives which type of estimate?","estimateFactors",[482,1,42],"High",
  "Consider numerator and denominator separately.","The numerator increases to 500. The denominator decreases to 40.","Both changes raise the quotient. The estimate 12.5 is high.",["Low","Exact","High"]);
ask("Division by a small number","Use one significant figure for each input of ~7.68\\div0.24~. Give the estimate and the exact quotient.","estimateFactors",[7.68,1,.24],[40,32],
  "A fifth fits five times into one.","The estimate is ~8\\div0.2=40~.","The exact calculation is ~768\\div24=32~.","ordered");
ask("Check a decimal point","A calculator shows 0.028 for ~0.69\\times0.41~. Give the estimate using one significant figure per input and the exact product.","estimateFactors",[.69,.41,1],[.28,.2829],
  "A product near three tenths is expected.","The estimate is ~0.7\\times0.4=0.28~.","The product of 69 and 41 is 2829. Four decimal places give 0.2829.","ordered");
ask("A division card","Choose the estimate of ~792\\div41~ after rounding both inputs to one significant figure.","estimateFactors",[792,1,41],"20",
  "Use one non-zero digit in each rounded integer.","The rounded inputs are 800 and 40.","Their quotient is 20.",["2","20","200"]);
ask("A product and quotient","For ~19\\times41\\div5.1~, round all inputs to one significant figure. Give the estimated numerator and estimated answer.","estimateFactors",[19,41,5.1],[800,160],
  "Multiply the two rounded factors first.","The numerator estimate is ~20\\times40=800~.","Divide by five to get 160.","ordered");
ask("Pack a display","A display uses 31 rows with 18 tiles per row. Give the tile estimate using one significant figure for each input and the actual number needed.","estimateFactors",[31,18,1],[600,558],
  "Round one factor down and the other up.","The estimate is ~30\\times20=600~.","The exact requirement is ~30\\times18+18=558~.","ordered");
ask("Which answer is plausible?","Three results are proposed for ~5.7\\times39.8~. Use an estimate to select the plausible result.","estimateFactors",[5.7,39.8,1],"226.86",
  "Six times forty gives the approximate size.","The estimate is 240. Only one option is of that size.","The exact check ~5.7(40-0.2)=228-1.14=226.86~ agrees.",["22.686","226.86","2268.6"]);
ask("Same answer after rounding?","Give the estimate with one significant figure per input and then the exact value for ~36\\div1.8~.","estimateFactors",[36,1,1.8],[20,20],
  "Both numbers change in the same ratio.","The estimate is ~40\\div2=20~.","The exact value is ~360\\div18=20~. Equal scale factors cancel.","ordered");
ask("How close is it?","Estimate ~4.7\\times21~ with one significant figure for each factor. Give the estimate and the absolute error.","estimateFactors",[4.7,21,1],[100,1.3],
  "Compare with the original calculation.","The estimate is ~5\\times20=100~. The product is ~94+4.7=98.7~.","Subtracting gives a gap of 1.3.","ordered");
ask("Can the direction be known?","One positive factor is rounded up and another down. What can be deduced about the product from those directions alone?","estimateFactors",[4.7,21,1],"It can be high or low",
  "Compare 4.7 times 21 with 4.9 times 24.","Both pairs give 100 when the factors are rounded to one figure.","The actual products are 98.7 and 117.6. The same estimate lies above one and below the other.",["It must be high","It must be low","It can be high or low"]);
ask("Return to the unrounded value","A learner rounds 6.449 first to three significant figures and then to two. Give the correct direct answer to two significant figures.","sigLens",[6449,3,2],"6.4",
  "Decide using the digit immediately after the second figure in 6.449.","The four in hundredths leaves the four in tenths unchanged.","Direct rounding gives 6.4. Going through 6.45 would incorrectly give 6.5.","precision");

section("Exit · scale and accuracy",reader,4,[72,73,74],"Handle a carry, distinguish the two cuts and check a quotient.");
ask("Exit · show all figures","Round 0.07997 to three significant figures.","sigLens",[7997,5,3],"0.0800",
  "Carry the seven through both nines.","The number rounds to eight hundredths.","Write 0.0800 to show all three significant figures.","precision");
ask("Exit · two different cuts","Write 0.04672 to two significant figures and then to two decimal places.","s8CutCompare",[4672,5,2,0],["0.047","0.05"],
  "The first significant figure appears in hundredths.","Two significant figures keep through thousandths. The seven gives 0.047.","Two decimal places keep through hundredths. The six gives 0.05.","precision");
ask("Exit · a quick quotient","Estimate ~238\\div4.76~ using one significant figure for each input, then give the exact result.","estimateFactors",[238,1,4.76],[40,50],
  "Use 200 and five.","The estimate is ~200\\div5=40~.","Check ~4.76\\times50=238~, so the exact answer is 50.","ordered");

export const significantRoundingDeck=assemble(lowerLessons[102],groups,cards,{model:"s8CutCompare",seed:[617,4,2,0]},{
  hook:"Two reports use the number two for accuracy. When will two decimal places and two significant figures give the same answer?",
  objective:"Round integers and decimals to significant figures, preserve the intended precision and check calculations by estimation.",
  success:"I can locate the deciding digit, justify written zeros and give evidence for when two rounding rules agree or disagree.",
  codes:"8Np.02 · TWM.03 · TWM.01 · TWM.04",
  homework:"Rearrange the six digit cards and choose a point position. Make two examples where the two cuts agree and two where they disagree. Exchange your examples and explain what controls the result.",
  examples,notes:[
    ["Start","Count significant figures from the first non-zero digit. Decimal places start just after the point."],
    ["Decide","For positive numbers a deciding digit of five or more increases the last retained place."],
    ["Carry","Follow a carry through all the nines and count the figures again."],
    ["Report","Preserve integer place value with placeholders. Show final decimal zeros for the accuracy requested."],
    ["Estimate","Round the inputs for a quick check. For a final calculation keep the original values and round the result once."]
  ]
});
