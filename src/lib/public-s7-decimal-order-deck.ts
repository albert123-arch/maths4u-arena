import {assemble,type Model} from "./public-lesson";
import {lowerLessons} from "./public-lower-lessons";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<Model>();
const reader="lower-0862-s7-fraction-links",calc="lower-0862-s7-calculating-decimals";

function pair(title:string,task:string,v:number[],answer:number|number[],why:string,check:string){
  ask(title,task,"s7DecCompare",[...v,0],answer,"Align the decimal points. Compare one column at a time, starting on the left.",why,check,Array.isArray(answer)?"ordered":undefined);
}
section("Warm-up · align the columns",reader,5,[1,4],"Read the whole part before the tenths, then compare hundredths and thousandths. A zero at the end of the fractional part makes alignment easier without changing the value.",
  ["A close pair","4.7 and 4.63 become 4.70 and 4.63. Seven tenths exceed six tenths, so ~4.7>4.63~."]);
pair("Count the tenths","Which is larger, 2.8 or 2.53?",[28,1,253,2],2.8,"Write 2.8 as 2.80. Eight tenths beat five tenths.","2.8 is the larger value, even though it has fewer written digits.");
pair("Look after the zero","Which is smaller, 0.04 or 0.4?",[4,2,4,1],.04,"The two values are 4 and 40 hundredths.","Four hundredths is smaller, so choose 0.04.");
pair("The whole part matters","Choose the greater distance in metres from 9.99 m and 10.01 m.",[999,2,1001,2],10.01,"The whole parts are different. Compare them first.","10.01 exceeds 10 but 9.99 is less than 10.");
pair("Tie at tenths","Place 3.57 and 3.507 in increasing order.",[357,2,3507,3],[3.507,3.57],"Compare 3.570 with 3.507. Both have 5 tenths.","The first different digits are 7 and 0 in hundredths. Start at 3.507.");
pair("Extra places","How many hundredths are in 0.6? Use 0.06 as a comparison.",[6,1,6,2],60,"One tenth contains ten hundredths.","Six tenths is 60 hundredths. The second number has just 6 hundredths.");
pair("A tiny lead","Which temperature is higher in °C, 6.018 or 6.08?",[6018,3,608,2],6.08,"The decimals after 6 are 18 and 80 thousandths.","80 thousandths is larger, so the higher reading is 6.08.");
pair("A pair of cards","One card says 5.090 and another 5.09. Enter their difference, larger minus smaller.",[5090,3,509,2],0,
  "Completing the thousandths place gives 5.090 on both cards.","They are equal, so their difference is zero.");

section("Warm-up · read a list",reader,4,[9,12],"Increasing order runs from smallest to largest. Decreasing order goes the other way. Write a common number of decimal places for every entry before sorting.",
  ["Two close finishes","When comparing race times, a smaller number means a faster time. For 9.5 and 9.48, the faster time is 9.48 because 9.50 is larger."]);
pair("A pair in reverse","Put 0.602 and 0.62 in decreasing order.",[602,3,62,2],[.62,.602],"Think 620 and 602 thousandths.","620 is larger. Write 0.62 before 0.602.");
pair("Three lengths","List 1.03 m, 1.3 m and 1.003 m from shortest to longest. Enter the numbers in metres.",[103,2,1003,3],[1.003,1.03,1.3],
  "The whole part is always 1. Compare 030, 300 and 003 thousandths.","From shortest to longest these parts are 003, 030, 300.");
pair("Nearest to a whole","Which is closer to 2, 1.93 or 1.903?",[193,2,1903,3],1.93,
  "Both are below 2, so the larger one is nearer.","The gaps are 0.070 and 0.097. Choose 1.93.");
pair("Use a benchmark","How many of 0.53, 0.5, 0.503 and 0.35 exceed one half?",[503,3,5,1],2,
  "One half is 0.500. Both 0.530 and 0.503 are above it.","The equal value 0.5 does not count. There are two.");
pair("Rank the runners","Three times are 8.2 s, 8.19 s and 8.205 s. Enter the times from fastest to slowest.",[82,1,8205,3],[8.19,8.2,8.205],
  "Write the readings as 8.200, 8.190 and 8.205.","The shortest time wins. Start with 8.19, then 8.2 and 8.205.");
pair("One tenth of a gap","How many thousandths separate 0.46 and 0.56?",[46,2,56,2],100,
  "The readings are 460 and 560 thousandths.","The difference is 100 thousandths, equal to one tenth.");

section("Warm-up · use the four operations",calc,6,[16,19,22],"Estimate first. For addition and subtraction, line up values of equal size. For multiplication and division, decide whether you need the total or one equal share.",
  ["Three lengths","Three 0.85 m pieces total about 3 m. More precisely the total is 255 hundredths of a metre or 2.55 m."]);
ask("Add the lengths","Estimate first. Then give the exact sum of 4.8 m and 1.37 m in metres.","s7DecTotal",[48,1,137,2,0,0],6.17,
  "Think about 5 plus 1 before adding exactly.","Use 4.80 and 1.37. Add 480 and 137 hundredths.","617 hundredths make 6.17 m, close to 6 m.");
ask("Pour from a jug","A jug holds 2.05 litres. Remove 0.6 litre. How many litres remain?","s7DecTotal",[205,2,6,1,1,0],1.45,
  "Rename the removal in hundredths.","205 hundredths less 60 hundredths gives 145 hundredths.","1.45 litres remain. Adding 0.60 restores 2.05.");
ask("Crossing zero","The temperature starts at 1.2°C and falls 3.45 degrees. Find the final temperature in °C.","s7DecTotal",[12,1,345,2,1,0],-2.25,
  "Use 1.2 degrees of the fall to reach zero.","A fall of ~3.45-1.20=2.25~ degrees remains.","The new reading is −2.25°C, close to a fall from 1 to −2.");
ask("Recover a total","Two parcels have masses 0.709 kg and 0.28 kg. Find the combined mass in kg.","s7DecTotal",[709,3,28,2,0,0],.989,
  "Write both fractional parts in thousandths.","Add 709 and 280 thousandths to get 989.","The mass is 0.989 kg, just below 1 kg.");
ask("Small packets","Seven packets each hold 0.35 kg. Find the total in kg.","s7DecLots",[35,2,7,0],2.45,
  "Count the hundredths in one packet.","~35\\times7=245~ hundredths.","Together the packets weigh 2.45 kg.");
ask("Four equal ribbons","Divide 6.8 m into four equal lengths. How many metres long is each?","s7DecLots",[17,1,4,1],1.7,
  "Think of 68 tenths.","~68\\div4=17~ tenths.","Each piece measures 1.7 m. Four give 6.8 m.");
ask("Stack the sheets","Each sheet is 0.08 mm thick. Find the height in mm of a stack of 12.","s7DecLots",[8,2,12,0],.96,
  "Twelve groups each have eight hundredths.","~12\\times8=96~ hundredths.","The stack is 0.96 mm high, just under a millimetre.");
ask("Equal readings","Five identical samples have a total mass of 3.75 g. Find the mass of one in grams.","s7DecLots",[75,2,5,1],.75,
  "The mass each must be less than a gram.","~375\\div5=75~ hundredths.","One sample weighs 0.75 g. Five weigh 3.75 g.");
ask("Budget check","A pen costs 1.95 dollars. Estimate the cost of six, then give the exact cost in dollars.","s7DecLots",[195,2,6,0],11.7,
  "Estimate with two dollars per pen.","Six pens would cost 12 dollars at two dollars each. Each saves 5 cents.","Remove 30 cents to get 11.70 dollars.");

section("Match the notation",reader,4,[23,24],"Use = for equal amounts and ≠ for unequal amounts. If they differ, a direction sign gives more information. The narrow end of < or > points to the smaller amount.",
  ["One amount on a grid","Shading 30 out of 100 cells shows ~30\\%=0.30=3/10~. This is larger than 0.03."]);
ask("Two true signs","Choose both signs that make ~0.39\\;\\square\\;0.4~ true.","s7DecCompare",[39,2,4,1,0],"≠|<",
  "Write 0.4 as 0.40.","39 hundredths differs from 40 hundredths and is smaller.","Both ≠ and < make true statements.",["=","≠","<",">"]);
ask("Read the hundred square","A 10 by 10 square has 36 equal cells shaded. Give the shaded part as a decimal, then its percentage as a number. State a simplified fraction.","eqHundred",[36,2],[.36,36],
  "Start with the fraction 36 out of 100.","~36/100=0.36=36\\%~.","Divide numerator and denominator by four for ~9/25~.","ordered");

section("Decide by the first difference",reader,6,[25,27,32],"Compare the whole parts. If they tie, move one column at a time to the right. As soon as a column differs it determines the order for positive numbers. Later digits cannot reverse it.",
  ["Small leads","6.2 means 6.200. It is greater than 6.199 because two tenths are greater than one tenth, even with both 9s that follow."]);
pair("A card with a nine","Which card shows less, 3.4 or 3.399?",[34,1,3399,3],3.399,"The tenths differ. The 3 in 3.399 is smaller than 4.","Compare 399 and 400 thousandths to verify the lead of 0.001.");
pair("Same ones and tenths","Find the larger of 5.703 and 5.73.",[5703,3,573,2],5.73,"The hundredths digits are 0 and 3.","The larger is 5.730. A trailing zero has no effect.");
pair("Deciding column","Compare 0.0821 with 0.0829. Give the position after the point where they first differ, then the larger number.",[821,4,829,4],[4,.0829],
  "The first three decimal digits are the same, including the zero.","At the fourth place compare 1 and 9. Choose 0.0829.");
pair("A shorter label","Enter the smaller of 11.04 and 11.4.",[1104,2,114,1],11.04,
  "11.4 is 11.40, with four tenths.","11.04 has zero tenths. It is the smaller reading.");
pair("Choose the median","When 0.707, 0.77 and 0.7 are ordered, what is the middle value?",[707,3,77,2],.707,
  "As thousandths the cards show 707, 770 and 700.","The order is 700, 707, 770 thousandths, so 0.707 lies between the other two.");
pair("First and last","Give the smallest then largest of 4.18, 4.081, 4.801 and 4.8.",[4801,3,48,1],[4.081,4.801],
  "Only 4.081 has zero tenths. For the largest compare 4.801 with 4.800.","The extremes are 4.081 and 4.801.");
pair("Above three quarters","How many of 0.751, 0.75 and 0.705 exceed three quarters?",[751,3,75,2],1,
  "Three quarters is 750 thousandths.","Only 751 thousandths exceeds it. The equal amount does not count.");
pair("A thousandth apart","Write 7.001, 7.01, 7 and 7.011 in increasing order.",[701,2,7011,3],[7,7.001,7.01,7.011],
  "After 7 compare 001, 010, 000 and 011.","Read the fractional parts as 0, 1, 10 and 11 thousandths.");

section("Order a set",reader,6,[35,38,41],"Check for equal entries before sorting. Change to the same units, including hundredths for percentages and common denominators for fractions.",
  ["Sort by hundredths","~0.21~, ~1/4~ and ~19\\%~ are 21, 25 and 19 hundredths. In increasing order they are ~19\\%, 0.21, 1/4~."]);
pair("Descending marks","List 0.098, 0.98, 0.809 and 0.89 from largest to smallest.",[809,3,89,2],[.98,.89,.809,.098],
  "Compare 098, 980, 809 and 890 thousandths.","The descending order in thousandths is 980, 890, 809, 98.");
pair("Which two match?","Count the different values among 0.70, 0.07, 0.700 and 0.070.",[70,2,700,3],2,
  "Write 0.70 as 0.700 and 0.07 as 0.070.","There are two groups with different values, one of seven tenths and one of seven hundredths.");
pair("Order across ten","Enter 10.03, 9.999, 10.003 and 10.3 from least to greatest.",[1003,2,103,1],[9.999,10.003,10.03,10.3],
  "Place 9.999 first. Compare the three remaining fractional parts.","The remaining parts are 3, 30 and 300 thousandths in ascending order.");
pair("Fill the podium","Rank 3.035, 3.305, 3.35 and 3.053 m. Enter the two greatest distances, largest first.",[3305,3,335,2],[3.35,3.305],
  "Two of the distances have three tenths. They beat both distances with zero tenths.","350 thousandths is larger than 305 thousandths. Start with 3.35.");
pair("Median of five","Find the middle value when 1.22, 1.202, 1.02, 1.2 and 1.222 are sorted.",[122,2,1202,3],1.202,
  "The sorted parts in thousandths are 020, 200, 202, 220 and 222.","The third is 202 thousandths above 1, giving 1.202.");
pair("Race margin","Two runners finish in 7.84 s and 7.804 s. Give the faster time in seconds then the lead in thousandths of a second.",[784,2,7804,3],[7.804,36],
  "A smaller time wins. Compare 7.840 and 7.804.","The faster time is 7.804 s. Subtract 804 from 840 to get 36 thousandths.");
ask("Challenge the longer number","Select all statements that are true.","s7DecCompare",[9,1,899,3,0],"0.9 > 0.899|1.08 ≠ 1.8",
  "Extend each decimal part to three places.","900 thousandths exceeds 899. Also 1.080 is less than 1.800.","0.300 equals 0.3 and 3.04 is below 3.4.",["0.9 > 0.899","0.300 < 0.3","1.08 ≠ 1.8","3.04 > 3.4"]);
pair("Equivalent scores","Order ~0.63~, ~3/5~ and ~68\\%~ from least to greatest. Enter each as a decimal.",[63,2,6,1],[.6,.63,.68],
  "Three fifths is sixty hundredths. The percentage is sixty-eight hundredths.","The order in hundredths is 60, 63, 68.");
ask("A design with two colours","On a hundred square, 28 cells are blue. Red cells cover two fifths of the square. No cell has both colours. Give the larger coloured share as a decimal, then the difference in numbers of cells.","eqHundred",[28,3],[.4,12],
  "Write two fifths in hundredths.","Red occupies 40 cells and blue 28. The larger share is 0.40.","The difference is ~40-28=12~ cells.","ordered");

section("Equivalent representations",reader,5,[42,45,48],"Use a common denominator or a decimal calculation. For a fraction with a power of 10 as its denominator, the numerator gives the number of units in that place.",
  ["Thousandths and eighths","~1/8=125/1000=0.125~. Five eighths therefore equal 625 thousandths or 0.625."]);
pair("One eighth nearby","Which is greater, ~1/8~ or 0.12? Give its decimal value.",[125,3,12,2],.125,
  "An eighth is 125 thousandths. 0.12 is 120 thousandths.","An eighth is greater by 5 thousandths.");
pair("Percentage gap","A score is 0.73 of the total. Another is 70%. How many percentage points higher is the first?",[73,2,7,1],3,
  "0.73 is 73%. Compare on the percentage scale.","Subtract 70 from 73 to get 3 percentage points.");
pair("Find all equal entries","How many entries in the list ~0.45~, ~45\\%~, ~4/5~, ~9/20~ and 0.045 equal 45 hundredths?",[45,2,45,3],3,
  "The first two give 45 hundredths. Nine twentieths also give 45 hundredths.","Four fifths give 80 hundredths and 0.045 gives 45 thousandths. There are three matches.");
pair("Rank a mixed list","Enter ~0.205~, ~21\\%~, ~1/5~ and ~1/4~ in increasing order, using decimals.",[205,3,21,2],[.2,.205,.21,.25],
  "Rewrite as 205, 210, 200 and 250 thousandths.","The increasing order in thousandths is 200, 205, 210, 250.");
pair("How many larger?","How many of 0.49, 0.505, 51%, 0.50 and ~3/4~ are greater than one half?",[505,3,5,1],3,
  "The entries above 0.500 are 0.505, 0.510 and 0.750.","Exclude the equal value. There are three.");
pair("A quarter less than one","Find the smallest and the largest of 0.76, 0.706, ~3/4~ and 70%, in that order. Write decimals.",[706,3,7,1],[.7,.76],
  "Compare 760, 706, 750 and 700 thousandths.","The 70% share is smallest and 0.76 is largest.");
pair("Near an eighth multiple","Between 62% and ~5/8~, which has the larger decimal value and by how much? Enter that value then the difference.",[62,2,625,3],[.625,.005],
  "62% is 620 thousandths. Five eighths is 625 thousandths.","The larger value is 0.625, ahead by five thousandths.");

section("Recover a hidden digit",reader,5,[49,52,55],"A box represents one digit from 0 to 9. First find its place. Compare the columns before it. If all of those agree, inspect its column and check any later digits for ties.",
  ["A useful tie","For ~0.\\square8>0.57~, the smallest digit is 5. With equal tenths, 8 hundredths beat 7."]);
function digit(title:string,task:string,v:number[],answer:number|number[],why:string,last:string){
  ask(title,task,"s7DigitTrial",v,answer,"Try the matching digit first. Check what comes before and after its column.",why,last,Array.isArray(answer)?"ordered":undefined);
}
digit("Complete a match","Find the digit that makes ~0.3\\square=0.370~.",[30,37,2,0,4],7,
  "0.370 equals 0.37. The missing digit counts hundredths.","Seven hundredths complete the match.");
digit("A zero between","Find the digit for ~2.\\square9=2.090~.",[209,209,2,1,2],0,
  "Compare the tenths in each reading.","The right side has zero tenths. The missing digit is 0.");
digit("Keep the value unchanged","Which digit gives ~0.46\\square=0.46~?",[460,460,3,0,3],0,
  "The right side can be written 0.460.","Zero in thousandths leaves the value unchanged.");
digit("A strict test","Find the largest digit for ~0.4\\square<0.47~.",[40,47,2,0,3],6,
  "A digit of 7 would give equality. Choose a digit below it.","The greatest possible digit is 6, giving 0.46.");
digit("Look beyond the box","What is the smallest digit for ~0.\\square6>0.45~?",[6,45,2,1,2],4,
  "A tenths digit of 4 ties the first place. Compare 6 hundredths with 5.","4 works because 0.46 exceeds 0.45. Any smaller digit fails.");
digit("A later digit decides","Find the largest digit for ~0.\\square2<0.73~.",[2,73,2,1,8],7,
  "At 7 tenths, the 2 gives a smaller hundredths digit.","7 works because 0.72 is below 0.73. The next digit gives 0.82.");
digit("One digit in the middle","Find the smallest digit making ~1.3\\square4>1.354~.",[1304,1354,3,1,4],6,
  "The hundredths digit 5 gives equality because both end in 4.","6 is the next digit. It gives 1.364.");

section("Count all possibilities",reader,5,[59,62,64],"Find the first and last digit that work. Count every digit between, including the ends if they work. A strict comparison excludes an equal pair.",
  ["Count carefully","~0.6\\square>0.65~ works for 6, 7, 8 or 9. There are four choices, not three."]);
digit("A set of small digits","How many digits fit ~0.\\square1<0.51~?",[1,51,2,1,5],5,
  "Putting 5 in the box gives equality. The tenths must be smaller.","The digits 0, 1, 2, 3 and 4 give five choices.");
digit("Count an extra choice","How many digits fit ~0.\\square1<0.52~?",[1,52,2,1,5],6,
  "This time 5 also works because 0.51 is below 0.52.","Counting from 0 to 5 inclusive gives six choices.");
digit("A short list","List the digits in increasing order for which ~0.8\\square>0.86~.",[80,86,2,0,6],[7,8,9],
  "The tenths match so compare hundredths only.","The digit must be above 6. The choices are 7, 8 and 9.");
digit("A free digit","How many digits can replace the box in ~0.2\\square<0.31~?",[20,31,2,0,9],10,
  "The tenths already decide the comparison.","Even 0.29 is below 0.31, so all ten digits work.");
digit("No possible digit","How many digits satisfy ~0.9\\square<0.89~?",[90,89,2,0,0],0,
  "The smallest left value is 0.90.","Even that is larger than 0.89, so no digit works.");
digit("Not equal","How many digits satisfy ~0.\\square3\\ne0.63~?",[3,63,2,1,6],9,
  "One digit produces equality.","Exclude 6. The other nine digits all work.");
digit("Both extremes","For ~0.4\\square8>0.458~, enter the smallest and then the largest digit that work.",[408,458,3,1,5],[6,9],
  "Five produces equality. Any larger digit gives a larger number.","The allowed digits run from 6 to 9.");
ask("A precise comparison","Which two symbols work in ~0.720\\;\\square\\;0.702~?","s7DecCompare",[720,3,702,3,0],"≠|>",
  "Compare hundredths after matching tenths.","Two hundredths exceed zero hundredths, so the first value is larger.","It is therefore also unequal. Choose ≠ and >.",["=","≠","<",">"]);
ask("An equality with a fraction","Which comparison is true?","s7DecCompare",[375,3,38,2,0],"3/8 < 0.38",
  "Convert the fraction to thousandths.","Three eighths is 0.375. The other amount is 0.380.","375 thousandths is smaller than 380 thousandths.",["3/8 > 0.38","3/8 = 0.38","3/8 < 0.38"]);

section("Compare like units",reader,4,[65,67],"Convert each measurement to the same unit before comparing. A larger number of smaller units may still describe the shorter length.",
  ["A label trap","A strip of 12 cm measures 120 mm. It is longer than a strip of 105 mm even though 12 is less than 105."]);
ask("Two ribbons","A red ribbon is 1.05 m long and a blue one is 109 cm. Enter the greater length in centimetres, then the difference in centimetres.","s7LengthStep",[105,2,2,1],[109,4],
  "Convert metres to centimetres.","The red ribbon measures ~1.05\\times100=105~ cm.","The blue ribbon is longer at 109 cm. The difference is 4 cm.","ordered");
ask("A model railway","List 38 mm, 3.7 cm and 0.039 m in increasing order. Give all three answers in millimetres.","s7LengthStep",[39,3,2,0],[37,38,39],
  "There are 10 mm in 1 cm and 1000 mm in 1 m.","The lengths in the original order are 38, 37 and 39 mm.","From shortest to longest the readings are 37, 38 and 39 mm.","ordered");
ask("Two paths","One path is 0.805 km long and another is 850 m. By how many metres does the longer exceed the shorter?","s7LengthStep",[805,3,3,2],45,
  "Change the kilometre measurement into metres.","0.805 km is 805 m. The second path is longer.","The difference is ~850-805=45~ m.");
ask("Compare three labels","How many different lengths appear on the labels 2.5 m, 2500 mm and 25 cm?","s7LengthStep",[25,1,2,1],2,
  "Rewrite the labels in centimetres.","2.5 m and 2500 mm are both 250 cm. The third is just 25 cm.","There are two distinct lengths.");

section("Between two cards",reader,5,[69,71,72],"To find an intermediate decimal, write the endpoints with an extra decimal place. An average gives one possibility. Endpoints themselves are excluded by the word strictly.",
  ["Make room","Between 0.61 and 0.62 lie 0.611 and 0.612. Writing 0.610 and 0.620 makes the available thousandths visible."]);
ask("A single mark","Find the only number with exactly three decimal places strictly between 0.436 and 0.438.","s7DecGap",[436,438,436],.437,
  "Read each endpoint as a count of thousandths.","The only integer between 436 and 438 is 437.","The number is 437 thousandths or 0.437.");
ask("Count the ticks","How many multiples of 0.001 lie strictly between 1.29 and 1.30?","s7DecGap",[1290,1300,1295],9,
  "Use thousandths for both endpoints.","The allowed thousandths run from 1291 to 1299 inclusive.","Count ~1299-1291+1=9~ marks.");
ask("Zoom once more","Which of these values are strictly between 0.821 and 0.822?","s7DecGap",[821,822,821],"0.8211|0.8219",
  "The model steps in thousandths. Try ten-thousandths on paper.","The endpoints are 0.8210 and 0.8220. No whole thousandth fits between them.","Both 0.8211 and 0.8219 fit. Neither endpoint is allowed.",["0.8210","0.8211","0.8219","0.8220"]);
ask("Build three equivalent labels","On a hundred square 44 cells are shaded. Write the shaded part as a fraction in lowest terms on paper. Enter its numerator, denominator, decimal and percentage number in order.","eqHundred",[44,3],[11,25,.44,44],
  "Start with 44 hundredths.","Divide 44 and 100 by 4 to get ~11/25~.","The shaded part is 0.44, equivalent to 44%.","ordered");

section("Exit check",reader,5,[73,74,75],"Sort a mixed list, recover a digit and find a missing decimal. Explain the first column or scale that settled each decision.");
pair("Exit · rank the cards","Order ~2/5~, 0.404 and 39% from least to greatest. Give decimal answers.",[4,1,404,3],[.39,.4,.404],
  "Write each number in thousandths. These are 400, 404 and 390.","In increasing order the thousandths are 390, 400 and 404.");
digit("Exit · a hidden tenth","Find the greatest digit making ~0.\\square7<0.65~.",[7,65,2,1,6],5,
  "A 6 gives 0.67, which is too high.","A 5 gives 0.57. No higher digit works.");
ask("Exit · a midpoint","Find the number halfway between 2.06 and 2.07.","s7DecGap",[2060,2070,2064],2.065,
  "Express both numbers in thousandths.","The endpoints are 2060 and 2070 thousandths. The gap is ten thousandths.","Add five thousandths to 2.060. The answer is 2.065.");

export const decimalOrderDeck=assemble(lowerLessons[18],groups,cards,{model:"s7DecCompare",seed:[84,1,8399,3,0]},{
  hook:"Two race clocks show 8.4 seconds and 8.399 seconds. Which runner crossed first? How could you explain the result to someone counting the digits?",
  objective:"Compare and order decimals, fractions and percentages using equivalent values, aligned places and the symbols =, ≠, < and >.",
  success:"I can state which place decides a comparison, use a hundred square and find all possible values of a hidden digit.",
  codes:"7Nf.01 · 7Nf.06 · 7Nf.07 · 7Nf.08",
  homework:"Colour fewer than half of a hundred square. Write the coloured part as a fraction, decimal and percentage. Make a nearby larger decimal and a smaller one. Hide a digit and ask a partner to find every digit keeping the order correct.",
  examples,notes:[
    ["Align","Line up the decimal points. A final zero in the decimal part leaves the value unchanged."],
    ["Compare","For positive numbers compare whole parts, tenths, hundredths and so on. The first different place decides the order."],
    ["Signs","Write = for equal amounts and ≠ for unequal ones. A direction sign points its narrow end at the smaller number."],
    ["Convert","Use a common unit. Each of 100 equal cells represents 0.01 or 1% of the square."],
    ["Unknown digit","Check the earlier columns first. Test the matching digit and look at later places before counting possibilities."],
    ["Between","Include extra decimal places to find intermediate values. Halfway between two different readings lies their average."]
  ]
});
