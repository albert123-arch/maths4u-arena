import {assemble,course} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";
import type {RoundingModel} from "./public-rounding-tools";

const {groups,cards,examples,section,ask}=lessonCards<RoundingModel>();
const places="estimation-rounding-places",figures="estimation-significant-figures",estimating="estimation-estimate-calculations",context="estimation-appropriate-accuracy";
const precision="precision";

// 1–8. Compare distances before introducing the deciding digit.
section("Nearest multiple",places,7,[1,6],"Identify the unit, the two possible answers and their midpoint.",
  ["Between two hundreds","The number 374 lies between 300 and 400. It is above the midpoint 350, so 400 is nearer. At exactly 350 we round up to 400."]);
ask("Concert tickets","A show sells 6837 tickets. How many is that to the nearest 100?","roundLine",[6837,2],6800,
  "Mark the neighbouring hundreds. Which is closer?","The neighbours are 6800 and 6900. Their midpoint is 6850.","6837 is below 6850, so it rounds to 6800.");
ask("A short walk","A path is 1258 m long. Round its length to the nearest 10 m.","roundLine",[1258,1],1260,
  "Locate the nearest tens on both sides.","1258 is 8 above 1250 but only 2 below 1260.","The nearest ten is 1260 m.");
ask("Exactly halfway","Round 7450 to the nearest hundred.","roundLine",[7450,2],7500,
  "Use the convention that a positive midpoint rounds to the higher multiple.","The distances to 7400 and 7500 are both 50.","At the midpoint choose 7500.");
ask("A new thousand","Round 9996 to the nearest ten.","roundLine",[9996,1],10000,
  "The next multiple of ten can have more digits.","The upper neighbour is 10000. The lower neighbour is 9990.","The distances are 4 and 6, so the answer is 10000.");
ask("A long trail","A trail measures 13492 m. Give its length in metres to the nearest 1000.","roundLine",[13492,3],13000,
  "Compare the measurement with 13500.","13492 is only 8 below the midpoint between 13000 and 14000.","The nearer multiple is 13000 m.");
ask("Just below the boundary","What is the largest whole number that rounds to 3700 to the nearest hundred?","roundLine",[3700,2],3749,
  "Find the midpoint between 3700 and the next hundred.","At 3750 the rounded result changes to 3800.","One less than that is 3749, which still rounds to 3700.");
ask("A smaller unit","A counter shows 46851. Enter the values rounded to the nearest thousand, then to the nearest ten thousand.","roundLine",[46851,3],[47000,50000],
  "Return to the original number each time.","For thousands, 46851 exceeds 46500, so choose 47000.","For ten thousands it exceeds 45000, so choose 50000.","ordered");
ask("Spot every match","Select all the values that round to 820 to the nearest ten.","roundLine",[820,1],"815|819|824",
  "Check the two halfway points separately.","815 rounds up to 820. The next change occurs at 825.","The matching cards are 815, 819 and 824. The others round to 810 and 830.",["814","815","819","824","825"]);

// 9–18. Require the written precision as part of the answer.
section("Decimal places",places,8,[9,14,17],"Count places from the decimal point and show the requested accuracy.",
  ["The final zero matters","To two decimal places 3.696 becomes 3.70. The thousandths digit is 6. Increasing the hundredths gives a carry and the zero records the second place."]);
ask("A measured width","A board has width 6.374 m. Give the width in metres to two decimal places.","decimalLens",[6374,3,2],"6.37",
  "Keep the hundredths. Inspect the thousandths.","The hundredths digit is 7 and the next digit is 4.","Keep the 7 to obtain 6.37 m.",precision);
ask("One place","Round 82.46 to one decimal place.","decimalLens",[8246,2,1],"82.5",
  "Choose between 82.4 and 82.5.","The midpoint is 82.45 and 82.46 is greater.","The nearest tenth is 82.5.",precision);
ask("A positive tie","Write 5.625 correct to two decimal places.","decimalLens",[5625,3,2],"5.63",
  "Check the first discarded digit.","The value is exactly halfway between 5.62 and 5.63.","Choose the higher value 5.63.",precision);
ask("Keep the zero","Give 19.203 correct to two decimal places.","decimalLens",[19203,3,2],"19.20",
  "The second place is occupied by zero.","The third decimal digit is 3, so there is no increase.","Write 19.20 to show both decimal places.",precision);
ask("A very small reading","Round 0.003708 to four decimal places.","decimalLens",[3708,6,4],"0.0037",
  "Zeros after the decimal point count as decimal places.","The fourth place is 7 and the next digit is 0.","The later 8 does not change the decision. Write 0.0037.",precision);
ask("Carry into the whole part","A time of 27.958 s is reported to one decimal place. What should appear on the display in seconds?","decimalLens",[27958,3,1],"28.0",
  "Increasing a 9 in the tenths column changes the ones column too.","27.958 is above 27.95, so the nearest tenth is at 28.","Write 28.0 to show one decimal place.",precision);
ask("Add precision","A display must show three decimal places. What should it show for the exact value 7.4?","decimalLens",[74,1,3],"7.400",
  "Appending a zero after the last decimal digit preserves the value.","7.4 is seven units and four tenths.","Use zero hundredths and zero thousandths to display 7.400.",precision);
ask("Below zero","Round −3.786 to two decimal places.","decimalLens",[-3786,3,2],"-3.79",
  "Compare distances to −3.78 and −3.79.","The distances are 0.006 and 0.004 respectively.","The closer value is −3.79.",precision);
ask("Fewer than five thousandths","Round 0.00496 to two decimal places in one step.","decimalLens",[496,5,2],"0.00",
  "Compare the original reading with half of 0.01.","0.00496 is slightly less than 0.005.","The nearest hundredth is zero. Write 0.00.",precision);
ask("Choose the correct display","Which card shows 105.0999 to three decimal places?","decimalLens",[1050999,4,3],"105.100",
  "The fourth decimal place causes a carry.","The three places 099 increase to 100.","105.100 records all three places. The shorter forms omit required zeros.",["105.1","105.10","105.100","105.099"]);

section("Which zeros count?",figures,6,[19,23],"Count significant figures from the first non-zero digit.",
  ["A zero between digits","In 0.00307 the first significant digit is 3. The zero between 3 and 7 counts, so the number has three significant figures."]);
ask("The first signal","What is the first significant digit in 0.000582?","sigStart",[582,6],5,
  "Pass over zeros until you reach a non-zero digit.","The four zeros before 5 locate the number on the place value scale.","The first significant digit is 5.");
ask("The value of that digit","What is the value of the first significant digit of 0.00648? Enter its value as a decimal.","sigStart",[648,5],0.006,
  "The digit is 6. Find its column.","It is in the thousandths column.","Its value is six thousandths, or 0.006.");
ask("Internal zeros","How many significant figures are shown in 4.008?","sigStart",[4008,3],4,
  "Every digit from the first non-zero digit to the last written digit counts here.","Both zeros are between 4 and 8.","Counting 4, 0, 0 and 8 gives four significant figures.");
ask("A final decimal zero","A mass is recorded as 0.0720 kg. How many significant figures are shown?","sigStart",[720,4],3,
  "Look at the final zero after the 2.","The first significant digit is 7. Then come 2 and a recorded zero.","Three significant figures are shown.");
ask("Same value, different precision","Select all the numbers written to exactly three significant figures.","sigStart",[506,4],"0.0506|5.06|0.560",
  "Start at the first non-zero digit of each value.","In 0.0506 and 5.06 the significant digits are 5, 0 and 6.","In 0.560 the final zero counts. The other cards have two and four significant figures.",["0.0506","5.06","0.56","0.560","5.060"]);
ask("Two counts","For 0.04050 give the number of decimal places and then the number of significant figures.","sigStart",[4050,5],[5,4],
  "Start at the point for decimal places and at 4 for significant figures.","There are five digits after the point.","Starting at 4 leaves the digits 4, 0, 5 and 0, so there are four significant figures.","ordered");
ask("Move the point","A measurement is written as 6.030 m or 603.0 cm. How many significant figures does each form show? Give one number.","sigStart",[6030,3],4,
  "Track the digits when the unit changes.","Both forms show the digits 6, 0, 3 and a final recorded zero.","Both show four significant figures.");
ask("What is the last kept digit?","Before rounding 0.009418 to two significant figures, which digit occupies the second significant place?","sigStart",[9418,6],4,
  "Ignore the zeros before the 9.","The first two significant digits are 9 and 4.","The digit 4 is the last to keep. The following 1 decides whether to increase it.");

section("Round to significant figures",figures,9,[27,32,36],"Name the place to keep, then round without losing the stated accuracy.",
  ["Place the cut","For 0.03826 to three significant figures, keep 3, 8 and 2. The next digit is 6, so the 2 becomes 3 and the result is 0.0383."]);
const sf:[string,string,number[],number,string,string,string][]=[
  ["A large population","68142",[68142,0,2],2,"68000","The first two digits are 6 and 8. The next digit is 1.","Keep the thousands digit and replace the last three digits with zeros."],
  ["The tens place","4127",[4127,0,3],3,"4130","Keep the 2 in the tens column for now. The next digit is 7.","Raise the 2 to 3 and put a zero in the units column."],
  ["A small current","0.0007635",[7635,7,2],2,"0.00076","Begin at 7. The next significant digit after 6 is 3.","Keep 7 and 6. Retain the zeros that locate the decimal point."],
  ["Across the point","86.574",[86574,3,3],3,"86.6","The third significant digit is 5 in the tenths place.","The following 7 increases the 5 to 6."],
  ["An internal zero","0.02061",[2061,5,2],2,"0.021","The first significant digit is 2 and the second is the following zero.","The next 6 increases that zero to 1."],
  ["Show the final zero","3.196",[3196,3,3],3,"3.20","The first three digits give 3.19 and the next digit is 6.","The carry gives 3.20. The final zero is the third significant figure."],
  ["Through two nines","0.09996",[9996,5,3],3,"0.100","The third 9 increases because the next digit is 6.","The first significant digit moves to the tenths column. Keep two more places after it."],
  ["New leading digit","9.996",[9996,3,3],3,"10.0","The value is nearer 10 than 9.99.","After the carry the first two significant positions are tens and ones. Keep one decimal place too."],
  ["A one-figure reading","0.000856",[856,6,1],1,"0.0009","The first non-zero digit is 8 and the next digit is 5.","Increase the 8 to 9 and keep its place."],
  ["A large carry","99872",[99872,0,2],2,"100000","The first two digits are 99 and the next is 8.","Rounding to the nearest thousand carries into a new column. In standard form this is ~1.0\\times10^5~."],
  ["Three figures below one","0.50149",[50149,5,3],3,"0.501","The first three significant digits are 5, 0 and 1.","The next digit is 4. Do not round it using the later 9."],
  ["Four figures at a tie","28.435",[28435,3,4],4,"28.44","The fourth significant position is the hundredths column.","The next digit is 5, so increase the hundredths from 3 to 4."]
];
for(const [title,raw,seed,count,answer,first,why] of sf){
  ask(title,"Write "+raw+" correct to "+count+(count===1?" significant figure.":" significant figures."),
    "sigLens",seed,answer,"Locate the first non-zero digit. Count to the requested position, then look one place further.",first,why+" The answer is "+answer+".",precision);
}

section("Round once",places,8,[39,42,47],"Distinguish places from figures and explain a false midpoint.",
  ["A false midpoint","To one decimal place 2.349 gives 2.3. Rounding to 2.35 first would give 2.4. The original value was below the midpoint 2.35."]);
ask("Two instructions","Round 0.06784 first to two decimal places and separately to two significant figures. Give both answers in order.","decimalLens",[6784,5,2],"0.07,0.068",
  "Use the original reading for both calculations.","At two decimal places the 6 rounds to 7 because the next digit is 7.","At two significant figures keep 6 and 7, then round the 7 up because of the 8. Write 0.07 and 0.068.",precision);
ask("Above ten","Give 36.742 to two decimal places and then to two significant figures.","sigLens",[36742,3,2],"36.74,37",
  "In the second instruction the ones place is the last place kept.","For two decimal places, keep 36.74 as the following digit is 2.","For two significant figures, round 36.742 to the nearest unit, giving 37.",precision);
ask("Same digits this time","To which pair of instructions does 0.8649 give 0.865 for both answers?","sigLens",[8649,4,3],"3 d.p. and 3 s.f.",
  "Compare the first decimal place with the first significant place.","The first non-zero digit 8 also occupies the first decimal place.","Both counts reach 4 in the third place. The 9 increases this to 5.",["2 d.p. and 3 s.f.","3 d.p. and 3 s.f.","3 d.p. and 2 s.f."]);
ask("Double rounding trap","A student rounds 8.449 to 8.45 and then to 8.5. Give the correct answer directly to one decimal place.","roundRace",[8449,3,1],"8.4",
  "Compare 8.449 with the actual midpoint 8.45.","The original number is below 8.45. Its hundredths digit is 4.","Round directly to 8.4. The first rounding created a false midpoint.",precision);
ask("Trace both paths","For 12.7496 give the result directly to one decimal place, then the result of rounding to two decimal places and afterwards to one decimal place.","roundRace",[127496,4,1],"12.7,12.8",
  "Use the hundredths digit of the original on the first path.","Direct rounding gives 12.7 because 12.7496 is below 12.75.","Rounding first to 12.75 creates a tie and the second round gives 12.8.",precision);
ask("Near an integer","What is 41.497 to the nearest integer when rounded directly?","roundRace",[41497,3,0],41,
  "Use the tenths digit before making any change.","41.497 is less than 41.5, so the nearer integer is 41.","Rounding to one decimal place first would create 41.5 and give an incorrect 42.");
ask("When the routes agree","Which original values give the same answer to one decimal place whether rounded directly or rounded to two decimal places first? Select all.","roundRace",[3378,3,1],"3.378|3.252",
  "Check which values acquire a 5 in the hundredths place from a 4.","3.378 gives 3.4 both ways and 3.252 gives 3.3 both ways.","3.249 gives 3.2 directly but 3.3 via 3.25. Similarly 3.348 gives 3.3 directly but 3.4 via 3.35.",["3.249","3.378","3.252","3.348"]);
ask("The line below one","Round 0.99948 directly to three decimal places.","roundRace",[99948,5,3],"0.999",
  "Look at the fourth decimal digit only.","The fourth digit is 4. The number is just below 0.9995.","The answer is 0.999. Passing through 0.9995 first would wrongly produce 1.000.",precision);
ask("Which digit was hidden?","The number ~5.2\\square7~ rounds to 5.3 to one decimal place. Select all possible digits for the box.","decimalLens",[5257,3,1],"5|6|7|8|9",
  "Find the first value in this group that is at least 5.25.","The missing hundredths digit must be at least 5.","The digits 5, 6, 7, 8 and 9 all work. Even 5.247 is below the boundary.",["3","4","5","6","7","8","9"]);
ask("Measure the error","A length of 2.349 m is rounded directly to one decimal place. What is the absolute difference from the original, in metres?","roundRace",[2349,3,1],0.049,
  "Subtract the direct result from the original reading.","2.349 rounds directly to 2.3.","The distance from the original is ~2.349-2.300=0.049~ m.");

section("Estimate a calculation",estimating,8,[49,54,58],"Round each input to one significant figure before combining the values.",
  ["Why estimate first?","For ~38.8\\times2.1\\div7.9~, use ~40\\times2\\div8=10~. An answer near 100 suggests a misplaced decimal point."]);
const estimates:[string,number[],number[],number][]=[
  ["Sports equipment",[48.6,2.97,5.1],[50,3,5],30],
  ["A small divisor",[12.1,7.8,0.39],[10,8,0.4],200],
  ["Equal shares",[198,4.84,21.4],[200,5,20],50],
  ["Two small factors",[0.49,0.32,0.06],[0.5,0.3,0.06],2.5],
  ["Cross a hundred",[96.7,0.19,4.9],[100,0.2,5],4],
  ["A large divisor",[402,3.96,79.6],[400,4,80],20]
];
for(const [title,raw,rounded,answer] of estimates){
  const [a,b,c]=raw,[x,y,z]=rounded;
  ask(title,"Estimate ~"+a+"\\times"+b+"\\div"+c+"~ by rounding each number to one significant figure.","estimateFactors",raw,answer,
    "Find the first non-zero digit of each input and inspect the following digit.",
    "Use "+x+", "+y+" and "+z+" in that order.","The estimate is ~"+x+"\\times"+y+"\\div"+z+"="+answer+"~.");
}
ask("A calculator check","For ~31.2\\times0.49\\div1.98~, which display has the right size?","estimateFactors",[31.2,0.49,1.98],"7.72",
  "Replace the three inputs by 30, 0.5 and 2.","The estimate is ~30\\times0.5\\div2=7.5~.","Only 7.72 is close to 7.5. The other choices are out by about a factor of ten.",["0.772","7.72","77.2"]);
ask("Estimate the total","A hall has 29 rows with 42 seats in each. Estimate the number of seats by rounding both factors to one significant figure.","estimateFactors",[29,42,1],1200,
  "The number of rows rounds up and the seats per row round down.","Use 30 rows of 40 seats.","The estimated capacity is ~30\\times40=1200~ seats.");
ask("Is the estimate high?","A product is ~39.8\\times5.7~. Both factors are rounded to one significant figure. Which statement must hold?","estimateFactors",[39.8,5.7,1],"The estimate is greater",
  "Check the direction of rounding for each positive factor.","Both values increase, from 39.8 to 40 and from 5.7 to 6.","The estimate of 240 exceeds the exact product because both positive factors increased.",["The estimate is greater","The estimate is smaller","Both products are equal"]);
ask("Only the divisor changes","A learner replaces 5.4 by 5 in ~60\\times2\\div5.4~. Does the new result increase or decrease, and why?","estimateFactors",[60,2,5.4],"Increase, because the divisor is smaller",
  "How many groups of 5 fit compared with groups of 5.4?","The numerator remains 120. Dividing it by a smaller positive number gives a larger answer.","The estimate is 24, while the exact value is ~22.22\\ldots~.",["Decrease, because the divisor is smaller","Increase, because the divisor is smaller","No change, because the numerator stays fixed"]);

section("Choose useful accuracy",context,8,[59,63,67],"Use the context to choose between a whole number, a rounded average and an amount of money.",
  ["Same division, different answers","For ~43\\div6~ there are 7 complete groups and 1 left over. To carry 43 passengers in six-seat vans, allow 8 vans. The average of 43 points over 6 rounds is 7.17 to two decimal places."]);
ask("The last minibus","A trip has 65 people. Each minibus carries 16 passengers. What is the minimum number of minibuses needed?","divideCare",[65,16,2],5,
  "A fraction of a minibus cannot carry the last person.","Four minibuses have space for 64 people.","The last person needs another vehicle. Five minibuses are needed even though ~65\\div16=4.0625~.");
ask("Complete kits","There are 65 bolts. A complete kit needs 16 bolts. How many complete kits can be made?","divideCare",[65,16,2],4,
  "A partial kit cannot be counted.","Four kits use 64 bolts and leave one spare.","There are only four complete kits.");
ask("A team average","A team scores 65 points in 16 games. Give the mean points per game to two decimal places.","divideCare",[65,16,2],"4.06",
  "A mean may lie between two integers.","The mean is ~65\\div16=4.0625~.","The third decimal digit is 2. Write 4.06.",precision);
ask("No remainder","A group of 72 people uses tables seating 8. Every table used is full. How many tables are needed?","divideCare",[72,8,0],9,
  "Test whether the quotient is already a whole number.","Nine tables have ~9\\times8=72~ places.","There is no remainder, so 9 tables are sufficient.");
ask("A price display","A bundle of 8 pens costs $19. Give the mean price of a pen in dollars to the nearest cent.","divideCare",[19,8,2],"2.38",
  "A cent is one hundredth of a dollar.","The exact mean price is ~19\\div8=2.375~ dollars.","At the midpoint round up to $2.38.",precision);
ask("A complete display","Five metres of cable cost $14. Give the price per metre in dollars, showing two decimal places.","divideCare",[14,5,2],"2.80",
  "How many cents are in eight tenths of a dollar?","The quotient is 2.8 dollars, or 2 dollars and 80 cents.","Write 2.80 to display both decimal places.",precision);
ask("A distance from speed","A runner covers 1270 m in 6 minutes. Give the mean speed in metres per minute to three significant figures.","divideCare",[1270,6,0],"212",
  "Find the place occupied by the third significant digit of the quotient.","The speed is ~211.666\\ldots~ metres per minute. The third significant place is units.","The next digit is 6, so the speed is 212 metres per minute.",precision);
ask("A precise reading","A sensor records a mean of ~5\\div12~ volts. Give the mean in volts to three significant figures.","divideCare",[5,12,3],"0.417",
  "The first significant digit comes just after the point.","The quotient is ~0.41666\\ldots~. The first three significant digits are 4, 1 and 6.","The next digit is 6. Increase the last digit kept to get 0.417 V.",precision);
ask("Choose the correct instruction","A rope of length 151 cm is cut into pieces of 18 cm. Ignore cutting waste. Which calculation tells you how many whole pieces can be used?","divideCare",[151,18,2],"Count complete groups only",
  "What would an extra rounded-up piece represent?","Eight pieces use 144 cm. The remaining 7 cm cannot make a complete piece.","Count the eight complete groups only. A rounded decimal would describe a length ratio.",["Count complete groups only","Always round up","Keep two decimal places"]);
ask("Record a mass","A sample weighs 0.008963 kg. Give the mass in kilograms to three significant figures.","sigLens",[8963,6,3],"0.00896",
  "Begin the count with the digit 8.","The first three significant digits are 8, 9 and 6. The next digit is 3.","The measurement rounds to 0.00896 kg.",precision);
ask("Pay the full bill","Six friends share a $20 bill. If each pays the same whole number of cents, what is the least amount in dollars each can pay to cover the bill? Write two decimal places.","divideCare",[2000,6,0],"3.34",
  "Work in cents. The payments together must reach at least 2000 cents.","Six payments of 333 cents give 1998 cents, which is too little.","Each payment must be at least 334 cents. That is $3.34, giving $20.04 in total.",precision);

section("Exit check",places,6,[70,71,72],"Choose the deciding digit, show the requested zeros and justify a whole-number answer.");
ask("Exit · Carry the zero","Write 15.997 to two decimal places.","decimalLens",[15997,3,2],"16.00",
  "When the hundredths increase, check the tenths as well.","The 7 increases the hundredths from 9, causing two carries.","The new whole number is 16. Write 16.00 to show both decimal places.",precision);
ask("Exit · Three figures","Round 0.004995 to three significant figures.","sigLens",[4995,6,3],"0.00500",
  "Start at 4. What happens to the two nines?","The next digit is 5, so 499 in the last three kept positions increases to 500.","Keep three significant figures by writing 0.00500.",precision);
ask("Exit · The remaining box","There are 157 glass samples. Each box can hold at most 12 samples. Find the minimum number of boxes needed to pack them all.","divideCare",[157,12,1],14,
  "Test the capacity of the last complete group.","Thirteen boxes hold 156 samples. One sample is still unpacked.","Allow one more box. Fourteen boxes are needed.");

export const roundingDeck=assemble(course[6],groups,cards,{model:"roundLine",seed:[374,2]},{
  hook:"The display reads 4.0. Would 4 be an equally good answer if one decimal place was requested?",
  objective:"Round to a named place or number of significant figures, estimate a calculation and choose a useful degree of accuracy.",
  success:"I can justify a carry, show the required zeros, avoid rounding twice and explain what a remainder means.",
  codes:"C1.9 / E1.9",
  homework:"Find three different readings that round to 6.20 to two decimal places. Create a fourth reading where rounding to three decimal places first gives the wrong two-place answer. Explain with a midpoint.",
  examples,
  notes:[
    ["Nearest multiple","Locate the multiples on either side. The midpoint is halfway between them. Here positive halfway values round to the upper multiple."],
    ["Decimal places","Count every digit after the decimal point. The first discarded digit decides whether to increase the last kept digit. Keep zeros needed to show the requested places."],
    ["Significant figures","Start at the first non-zero digit. Zeros inside the value and final zeros written after the point can count. If a carry moves the first digit, count again."],
    ["Round once","Keep the original value until the final step. If you round twice, the first round can create a false midpoint."],
    ["Estimate","Use one significant figure for each input when requested. Preserve the calculation and compare the size of the estimate with the display."],
    ["Use the context","Follow the requested accuracy. For non-exact numerical answers, normally use three significant figures unless directed otherwise. Use whole items when needed and money to the nearest cent where appropriate."]
  ]
});
