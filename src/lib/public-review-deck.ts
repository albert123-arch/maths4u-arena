import {assemble,course,type Model} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<Model>();

section("Classify and justify","number-classify",6,[1,5],"Use more than one property and disprove a claim with an example.",
  ["A useful counterexample","One counterexample defeats an always claim. The number 9 is odd but has factors 1, 3 and 9. So an odd number greater than 1 can be composite."]);
ask("Four clues","A positive whole number less than 80 is both a square and a cube. It is even. What is the number?","labels",[36],64,
  "List positive cubes below 80, then test which ones are squares.","The cubes are 1, 8, 27 and 64. The even candidates are 8 and 64.","Only 64 is also a square. Check ~8^2=4^3=64~.");
ask("A negative cube","Select every correct description of ~-27~.","labels",[-27],"Integer|Odd|Cube",
  "Can an odd power of a negative number be negative?","The number is an integer. It has the form ~2(-14)+1~, so it is odd.","It is the cube of −3. No real square is negative.",["Integer","Odd","Square","Cube"]);
ask("A fraction that stops","Write ~\\frac{21}{28}~ as an exact decimal using two decimal places.","fraction",[21,28],"0.75",
  "Reduce the fraction before predicting its decimal form.","Divide the numerator and denominator by 7 to obtain ~\\frac34~.","Multiply both by 25 to get ~\\frac{75}{100}=0.75~.","precision");
ask("Between two integers","Which cards represent irrational numbers? Select all that apply.","root",[45],"~\\sqrt{45}~|~\\sqrt{10}~",
  "For a positive integer, check whether it is a perfect square.","45 lies between 36 and 49, while 10 lies between 9 and 16. Neither is a square, so both square roots are irrational.","The other values are ~\\sqrt{81}=9~ and ~0.125=\\frac18~, both rational.",["~\\sqrt{45}~","~\\sqrt{81}~","~0.125~","~\\sqrt{10}~"]);
ask("Disprove the claim","A learner says that adding two odd positive integers always gives a composite number. Find the smallest possible sum that disproves this.","pairs",[3,5],2,
  "Which even number has exactly two positive factors?","The smallest odd positive integer is 1. Use it twice.","The sum ~1+1=2~ is prime. Every larger even integer has 2 as a proper factor.");
ask("Read the empty columns","A counter records 3 million, 6 thousand and 40 units. How many units must be added to reach 3 million and 10 thousand?","digits",[3006040],3960,
  "Write every group of three digits, including zeros.","The recorded value is 3 006 040 and the target is 3 010 000.","The difference is ~10000-6040=3960~.");

section("HCF or LCM?","number-factors",8,[7,10,13],"Decide whether to split quantities or find a common repeat.",
  ["The direction matters","To cut strips of 20 cm and 32 cm into the longest equal pieces, use their HCF, 4. For signals every 20 s and 32 s, the next meeting uses their LCM, 160 seconds."]);
ask("Packets for visitors","A guide has 72 maps and 90 stickers. Every packet must have identical contents and all supplies must be used. Give the greatest possible number of packets, then the maps and stickers in each, in that order.","kits",[72,90,1],[18,4,5],
  "The packet count divides both totals.","The HCF is 18 since ~72=18\\times4~ and ~90=18\\times5~ with 4 and 5 coprime.","There are 18 packets, each with four maps and five stickers.","ordered");
ask("Studio lights","Two lights flash every 14 seconds and every 20 seconds. They flash together at 09:00:00. How many seconds later do they next flash together?","cycles",[14,20,0],140,
  "Seek the least positive common multiple.","Use ~14=2\\times7~ and ~20=2^2\\times5~.","The LCM is ~2^2\\times5\\times7=140~ seconds. This is ten and seven periods respectively.");
ask("A larger rectangle","A mosaic of 96 identical square tiles has whole-number side lengths measured in tiles. The shorter side has at least 7 tiles. Give the shorter and longer sides in order.","array",[96,7],[8,12],
  "A shorter side of 10 would already require at least 100 tiles.","The only candidates are 7, 8 and 9. Only 8 divides 96.","The dimensions are 8 and ~96\\div8=12~ tiles.","ordered");
ask("Count the cuts","Two strips of length 84 cm and 60 cm are cut separately into equal pieces of the greatest possible length with no waste. Give the piece length in centimetres and then the total number of single cuts.","cuts",[84,60,1],[12,10],
  "Find the HCF. A single strip needs one fewer cut than pieces.","The HCF is 12. The strips give seven and five pieces.","Cutting separately uses ~6+4=10~ cuts.","ordered");
ask("A repeat including the start","Two sounds repeat at intervals of 8 and 18 seconds. Both play at time zero. How many times do they sound together in the first 300 seconds, including time zero?","cycles",[8,18,0],5,
  "Start the list at zero.","The LCM is ~2^3\\times3^2=72~ seconds.","The meeting times are 0, 72, 144, 216 and 288 seconds. That makes five.");
ask("A missing partner","Two positive integers have HCF 6 and LCM 180. One integer is 30. Find the other.","mystery",[30,6],36,
  "Use the product of the HCF and LCM.","The product of the integers is ~6\\times180=1080~.","The partner is ~1080\\div30=36~. Check that 30 and 36 have HCF 6 and LCM 180.");
ask("One stock, two decisions","One supplier uses boxes of 18 and another uses boxes of 24. Find the least equal quantity that can be ordered from each. Then find the greatest possible number of identical kits from just one box of each, using every item.","common",[18,24,1],[72,6],
  "The first answer must be a multiple. The second must be a factor.","The LCM of 18 and 24 is 72. This takes four boxes from one and three from the other.","The HCF is 6, giving six kits with 3 of the first item and 4 of the second.","ordered");

section("Prime evidence","number-prime-products",8,[14,18],"Distinguish a complete factorisation from a partial split and use the exponents.",
  ["How far to test","To test 97, try the primes 2, 3, 5 and 7. If 97 were composite, a factor would not exceed its square root, which is below 10. None divides, so 97 is prime."]);
ask("A complete product","A student stops after writing ~252=18\\times14~. Finish the calculation and give 252 as a product of primes.","tree",[252,18,1],252,
  "Split every composite factor in both branches.","The branches give ~18=2\\times3^2~ and ~14=2\\times7~.","Combine to get ~252=2^2\\times3^2\\times7~. Check with ~4\\times9\\times7=252~.","product");
ask("A short prime test","Which is the largest prime you need to test by trial division to prove that 173 is prime?","trial",[173,2],13,
  "Bound the square root using neighbouring squares.","We have ~13^2=169<173<196=14^2~.","Test 2, 3, 5, 7, 11 and 13. None divides 173. The last necessary prime in this test is 13.");
ask("A misleading last digit","Which of 121, 127, 133 and 143 are composite? Select every composite number.","trial",[133,3],"121|133|143",
  "An odd number ending in a digit other than 5 can still have a factor.","We have ~121=11^2~, ~133=7\\times19~ and ~143=11\\times13~.","The primes up to 11 do not divide 127, and ~12^2>127~. Only 127 is prime.",["121","127","133","143"]);
ask("Factor ladder","Use repeated prime division to express 630 as a product of primes.","ladder",[630,0],630,
  "Remove one factor of 2 and a factor of 5 first.","After dividing by 10, factor the remaining ~63=3^2\\times7~.","Thus ~630=2\\times3^2\\times5\\times7~. Multiplying 10 by 63 checks it.","product");
ask("Smallest square multiplier","Find the least positive integer by which 150 must be multiplied to give a perfect square. Enter the multiplier and then the positive square root of the resulting product.","powers",[1,1,2,2],[6,30],
  "Look for prime factors with odd exponents.","Since ~150=2\\times3\\times5^2~, a second 2 and a second 3 are needed.","The multiplier is 6. Then ~150\\times6=900=30^2~.","ordered");
ask("The overlap","For 108 and 90, find the HCF and then the LCM using prime powers.","overlap",[108,90],[18,540],
  "Use the smaller exponents for the HCF and the larger ones for the LCM.","Factor as ~2^2\\times3^3~ and ~2\\times3^2\\times5~.","The HCF is ~2\\times3^2=18~. The LCM is ~2^2\\times3^3\\times5=540~.","ordered");
ask("Recover a digit","The number ~45\\square6~ is divisible by 9. Find all possible digits for the box.","divisibility",[4506,9],3,
  "The known digits sum to 15.","The sum with the missing digit must be a multiple of 9 from 15 to 24.","Only 18 is possible, so the missing digit is 3.");

section("Powers that fit","powers-mixed",8,[21,25],"Recognise an inverse power and separate the sign from the base.",
  ["Build a cube","A cube holds 125 unit blocks. Five layers of 25 give 125. The edge is ~\\sqrt[3]{125}=5~ units."]);
ask("Inside a cube","A solid cube is made of 216 unit cubes. Its outside is painted. How many unit cubes have no painted face? Rotate the model to check the edge length.","stack",[6,6,30],64,
  "Remove a layer from each opposite face.","The cube has side 6. Removing both boundary layers in each direction leaves side ~6-2=4~.","The untouched inner cube contains ~4^3=64~ unit cubes.");
ask("Exactly one face","A cube with 5 unit cubes on each edge is painted on every outside face. How many unit cubes have exactly one painted face?","stack",[5,5,45],54,
  "Do not count any cube on an edge.","Each face has a central ~3\\times3~ array of nine cubes with exactly one painted face.","Six faces give ~6\\times9=54~ cubes. The central arrays do not overlap.");
ask("An unknown fourth power","Find the positive integer ~x~ for which ~x^4=1296~.","machine",[4,4],6,
  "Take a square root twice.","The square root of 1296 is 36.","The positive square root of 36 is 6. Check ~6^4=1296~.");
ask("A root without a calculator","Between which consecutive integers does ~\\sqrt[3]{490}~ lie? Enter the smaller then the larger.","bounds",[490,3,6],[7,8],
  "Compare neighbouring cubes.","The cubes are ~7^3=343~ and ~8^3=512~.","Since 490 lies strictly between these, its cube root lies between 7 and 8.","ordered");
ask("A leading minus","Find ~-4^2+(-4)^2+(-4)^3~.","brackets",[4,2],-64,
  "Circle the base of each power before calculating.","The first two terms are −16 and +16. They cancel.","The remaining cube is ~(-4)^3=-64~.");
ask("Exact fractional power","Evaluate ~(-\\frac35)^3~. Give the exact value.","ratio",[-3,5,3],"-27/125",
  "An odd power preserves the sign of the base.","The numerator becomes ~(-3)^3=-27~. The denominator becomes ~5^3=125~.","The value is ~-\\frac{27}{125}~.");
ask("A square border","A square patio is enlarged from 11 tiles along each edge to 13. How many extra tiles are needed?","tiles",[11],48,
  "Count two successive borders or subtract areas.","The increase is ~13^2-11^2=169-121~.","This gives 48 tiles. Two borders of 23 and 25 tiles confirm it.");

section("Change the reference","operations-signed",7,[28,33],"Connect signed changes, steady rates and the direction of a clock adjustment.",
  ["From a cold start","A reading falls from −2 to −9. The change is ~-9-(-2)=-7~. A rise of 7 would undo that change."]);
ask("Cable car","A car starts 11 m below a reference platform. It rises 18 m and descends 12 m. Taking up as positive, enter its final position, its signed change and its total travel in metres.","journey",[-11,18,-12],[-5,6,30],
  "The starting height affects the final position, but does it affect the two distances travelled?","The car reaches 7 m and then ~7-12=-5~ m. The net change is ~18-12=6~ m.","Distance travelled is ~18+12=30~ m.","ordered");
ask("Reconstruct the temperature","At 12:00 a chamber reads −9 °C. It has cooled steadily by 2 °C per hour since 06:00. What was the reading in °C at 07:00?","rate",[-9,-2,-5],1,
  "Go back five hours from noon.","Going back reverses the cooling. The change is ~(-5)\\times(-2)=10~ °C.","Add 10 to −9 to obtain 1 °C.");
ask("The day’s extremes","At 06:00, 10:00, 14:00 and 18:00 the readings are −12, 1, 9 and −3 °C. Enter the range and then the signed change from first to last, both in °C.","forecast",[-12,1,9,-3],[21,9],
  "The maximum need not be the last reading.","The range is ~9-(-12)=21~ °C.","The change is ~-3-(-12)=9~ °C.","ordered");
ask("A reversed payment","An account shows −$23 after a $41 debit. The debit is reversed and a $9 fee is taken. What is the closing balance in dollars?","balance",[-23,41,-9],9,
  "Reversing the debit means adding back the money.","After the reversal the balance is ~-23+41=18~.","Deducting the fee leaves ~18-9=9~ dollars.");
ask("The other side of zero","A point is 8.5 units from −3 on a line and lies to the right of zero. Find its coordinate.","signedOrder",[-3,0],5.5,
  "Distances allow two directions. Which one reaches a positive point?","Moving left gives ~-3-8.5=-11.5~, which is negative.","Moving right gives ~-3+8.5=5.5~, which satisfies both conditions.");
ask("A cross-border call","A concert begins on Friday at 23:40 at UTC−2. A listener at UTC+5:30 joins 20 minutes after it starts. Select the listener’s local day and time when joining.","localTime",[23,40,-2,5.5],"Saturday 07:30",
  "Work out the joining instant on the concert clock first.","Twenty minutes after 23:40 on Friday is Saturday 00:00.","The listener is 7 h 30 min ahead. The local time is Saturday 07:30.",["Friday 16:30","Saturday 07:10","Saturday 07:30","Saturday 05:30"]);
ask("A negative time","A sensor rises by 3 units per hour. It read −4 at noon. How many signed hours from noon did it read −16? Use a negative number for an earlier time.","rate",[-4,3,0],-4,
  "Calculate the signed change from the noon reading.","The change is ~-16-(-4)=-12~ units.","Divide by 3 units per hour. The signed time is −4 hours, or 08:00.");

section("Decide the order","operations-operation-order",9,[35,39,42],"Check a calculation by a second method and locate a faulty entry.",
  ["A shorter check","The quotient ~84\\div7\\times5~ is 60. Check backwards by dividing 60 by 5, then multiplying by 7. The original 84 returns."]);
ask("The lost grouping","A pupil enters ~30+18\\div8-2~ for ~\\frac{30+18}{8-2}~. Give the intended answer first and then the answer actually displayed.","fractionBar",[30,18,8,2],[8,30.25],
  "The fraction bar groups the top and the bottom.","The intended answer is ~48\\div6=8~.","The typed entry gives ~30+2.25-2=30.25~.","ordered");
ask("Choose the valid first line","Which calculation is a valid first step for ~30-2\\times(3+1)^2~? Simplify only one group.","priority",[30,2,4,1],"~30-2\\times4^2~",
  "Keep the exponent in place while simplifying the inner sum.","The bracket gives 4. The exponent applies to that 4.","The line is ~30-2\\times4^2~. Continue to ~30-32=-2~.",["~28\\times4^2~","~30-2\\times4^2~","~30-2\\times(9+1)~"]);
ask("A repeated division","Work out ~90\\div6\\div5~. What is the answer if the last two numbers are grouped as ~90\\div(6\\div5)~ instead? Give both values in order.","equalRank",[90,6,5,4],[3,75],
  "The first route moves from the left. The second divides by a fraction.","Left to right gives ~15\\div5=3~.","The second result is ~90\\times\\frac56=75~.","ordered");
ask("Make seventeen","Choose every expression equal to 17 using four copies of 4.","fourTiles",[2,0,3,2],"~4\\times4+4\\div4~|~4\\div4+4\\times4~",
  "Can you make both 16 and 1?","A product of two fours gives 16. A quotient of two fours gives 1.","The two orders of their sum both give 17. The expression with a subtraction gives 15.",["~4\\times4+4\\div4~","~4\\times4-4\\div4~","~4\\div4+4\\times4~"]);
ask("Fractions on the scales","A box weighs ~1\\frac34~ kg. There are six boxes and an empty trolley weighing 3.5 kg. What is the combined mass in kilograms?","fractionMix",[1,3,4,6],14,
  "Multiply the entire mixed number by six before adding the trolley.","The boxes weigh ~6\\times\\frac74=10.5~ kg.","Adding 3.5 kg gives 14 kg.");
ask("Truncate or keep?","A learner uses 0.14 instead of ~1\\div7~ in ~1\\div7\\times14~. How much smaller is the result than the exact answer?","equalRank",[1,7,14,0],0.04,
  "Cancel 7 against 14 to obtain the exact answer first.","The exact result is 2. The approximation is ~0.14\\times14=1.96~.","The difference is ~2-1.96=0.04~.");
ask("Undo the calculation","A calculator evaluates ~(x+8)\\div5~ and displays 7.6. Find ~x~.","keypad",[0,8,5],30,
  "Read the calculation in reverse.","Multiplying the display by 5 gives ~x+8=38~.","Subtracting 8 gives ~x=30~. Check that ~38\\div5=7.6~.");
ask("A signed product","Evaluate ~-7-(-5)\\times(-3)~ and give the change needed to make the answer zero. Enter the result first.","priority",[-7,-5,-3,1],[-22,22],
  "Evaluate the two negative factors together.","The product is +15. Subtract it to get ~-7-15=-22~.","Add 22 to return to zero.","ordered");

section("Check the accuracy","estimation-appropriate-accuracy",8,[43,46],"State the degree of accuracy, check the magnitude and interpret a remainder.",
  ["An estimate is a check","For ~51\\times5.9\\div3~, expect roughly ~50\\times6\\div3=100~. A display near 10 merits a check of the decimal point."]);
ask("A precision pair","A measuring device reads 0.04897. Give the value to three decimal places and then to three significant figures.","sigLens",[4897,5,3],"0.049,0.0490",
  "The numerical answers coincide. The required written places differ.","The third decimal digit 8 increases to 9, giving 0.049.","For three significant figures 489 increases to 490. Write 0.0490 to show the final zero.","precision");
ask("Estimate before entry","Estimate ~62.8\\times3.9\\div0.79~ by rounding every input to one significant figure.","estimateFactors",[62.8,3.9,0.79],300,
  "A divisor smaller than one increases a positive product.","Use ~60\\times4\\div0.8~.","The result is ~240\\div0.8=300~.");
ask("A false tie","A distance is 7.949 km. Give the distance directly to one decimal place in kilometres.","roundRace",[7949,3,1],"7.9",
  "Is the original value below 7.95?","The distance is 0.001 km below the halfway point.","The closer tenth is 7.9. Rounding to two decimal places first could give a wrong final answer.","precision");
ask("Choose a vehicle count","A club needs to transport 145 players. Each vehicle holds 18 players. How many vehicles are needed, and how many empty places will remain?","divideCare",[145,18,2],[9,17],
  "Test the capacity of eight vehicles.","Eight carry 144 players. A ninth vehicle must carry one more.","There are ~9\\times18-145=17~ empty places.","ordered");
ask("Cost per visit","An $83 pass covers 12 visits. Give the mean cost per visit in dollars to the nearest cent.","divideCare",[83,12,2],"6.92",
  "Keep enough digits to identify the nearest cent.","The cost per visit is ~83\\div12=6.9166\\ldots~ dollars.","The third decimal digit is 6. Report $6.92.","precision");
ask("The nearest thousand","Which whole numbers round to 17000 to the nearest thousand? Select every correct card.","roundLine",[17000,3],"16500|16998|17499",
  "Determine the lower and upper midpoints.","The interval begins at 16500. It ends just before 17500.","The matching numbers are 16500, 16998 and 17499.",["16499","16500","16998","17499","17500"]);
ask("A displayed zero","A scale shows 12.996 g. Give the reading in grams to one decimal place.","decimalLens",[12996,3,1],"13.0",
  "The hundredths digit is 9.","Increase the tenths digit. The carry changes the units digit.","The result is 13.0 g to one decimal place.","precision");

section("Exit check","number-factors",6,[50,51,52],"Select a method independently, explain the choice and check it.");
ask("Exit · Two conditions","Find the least positive integer divisible by 12 and 15 that is also a perfect square.","overlap",[12,15],900,
  "Find the LCM, then make every prime exponent even.","The LCM is ~60=2^2\\times3\\times5~. A square multiple needs both another 3 and another 5.","The smallest is ~60\\times15=900=30^2~. Both 12 and 15 divide it.");
ask("Exit · A signed quotient","Evaluate ~\\frac{(-3)^2+11}{4-9}~.","fractionBar",[9,11,4,9],-4,
  "The square is positive, but check the divisor.","The numerator is ~9+11=20~ and the denominator is ~4-9=-5~.","Divide to get ~20\\div(-5)=-4~.");
ask("Exit · A final report","A team covers 125 km in 11 hours. Give its average speed in kilometres per hour to three significant figures.","divideCare",[125,11,1],"11.4",
  "First decide which place holds the third significant figure.","The quotient is ~11.3636\\ldots~. The third significant place is tenths.","The next digit is 6, so the report should give 11.4 kilometres per hour.","precision");

export const reviewDeck=assemble(course[7],groups,cards,{model:"labels",seed:[9]},{
  hook:"A club has two numbers, 18 and 24. How could one problem lead to 6 and another to 72?",
  objective:"Choose a strategy in unfamiliar number problems, justify it and check the result in a different way.",
  success:"I can explain why a method fits, use a second method to test a claim and report a result at the right accuracy.",
  codes:"C and E · 1.1, 1.3, 1.5, 1.6, 1.9, 1.15",
  homework:"Design two different problems with the same pair of numbers. Require the HCF in one and the LCM in the other. Show both solutions, then check their product against the product of the original numbers.",
  examples,
  notes:[
    ["Test a claim","An always claim must survive every valid example. One counterexample is sufficient to disprove it."],
    ["Choose a direction","To split every stock equally, look for a common factor. To find the first shared repeat, look for a common multiple."],
    ["Check a product","Every factor in a prime factorisation must be prime. Multiply back. Squares use even exponents and cubes use multiples of three."],
    ["Track a sign","For a signed change, subtract the starting value from the final value. For a distance, compare positions without the direction."],
    ["Read the groups","Identify the base of each power and what is covered by every fraction bar and root sign. Resolve equal priority from left to right."],
    ["Report a result","Estimate to catch place-value errors. Round the original value once, then check whether the situation needs whole items, money or specified precision."]
  ]
});
