import {assemble,type Model} from "./public-lesson";
import {lowerLessons} from "./public-lower-lessons";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<Model>();
const reader="lower-0862-s8-place-value-rounding";

section("Find the unit first",reader,5,[1,3,5,7],"Name the column before reading a digit. Distinguish the digit from its contribution to the number.",
  ["Same digit, different values","In 52.05 the first five has value 50 and the second has value 0.05. The first is one thousand times the second. The zero in the tenths column keeps the smaller five in its place."]);
ask("Read across the point","In 36.42 give the units digit and then the tenths digit.","s8DecShift",[3642,2,1,0],[6,4],
  "Use the two columns touching the decimal point.","Six is immediately left of the point.","Four is immediately right, so the requested digits are 6 and 4.","ordered");
ask("Two values of eight","In 80.08 give the values of the two eights from left to right.","s8DecShift",[8008,2,2,0],[80,.08],
  "Which eight counts tens?","Eight tens make 80.","The last eight counts hundredths and contributes 0.08.","ordered");
ask("A placeholder","For 5.036 give the tenths digit and the value of the digit 3.","s8DecShift",[5036,3,1,0],[0,.03],
  "The zero after the point occupies one column.","There are zero tenths.","Three is in the next column and contributes three hundredths, or 0.03.","ordered");
ask("Through the zeros","In 0.0027 give the value of 2 and the value of 7.","s8DecShift",[27,4,3,0],[.002,.0007],
  "Count three positions to reach two.","Two thousandths contribute 0.002.","Seven is one column farther right and contributes 0.0007.","ordered");
ask("Build a number from parts","A number contains 4 tens, 6 tenths and 2 hundredths only. Give the number and its total number of hundredths.","s8DecShift",[4062,2,4,0],[40.62,4062],
  "Leave the units column empty with a zero.","The parts are ~40+0.6+0.02=40.62~.","Forty whole units contribute 4000 hundredths. Add 62 more for 4062.","ordered");
ask("Read a place card","The number 607.09 has a 7 and a 9. Give the value of 7 and the value of 9.","s8DecShift",[60709,2,1,0],[7,.09],
  "There is a zero immediately after the point.","Seven is in the units column.","The nine is in hundredths and contributes 0.09.","ordered");
ask("Two ways to group cells","An amount is 1.80. Give the number of tenths and then the number of hundredths in it.","s8Portions",[180,0,0],[18,180],
  "Read rows first, then individual cells.","One whole and eight extra rows give 18 tenths.","Each row has ten small cells, giving 180 hundredths.","ordered");
ask("Which digit moves?","A 6 in 4.61 is moved one place to the left along with every other digit. Give the value of the 6 before and after.","s8DecShift",[461,2,3,0],[.6,6],
  "Keep the point fixed while moving the digits.","The six starts in tenths, worth 0.6.","It reaches the units column and is now worth six.","ordered");

section("Keep the right places",reader,5,[9,11,13,15],"Recall significant figures. Use the first non-zero digit to locate the cut and the next digit to decide.",
  ["A rounding checkpoint","Round 0.06382 to two significant figures. Begin at six, keep three in thousandths and check the eight. Raise the three to four. The answer is 0.064."]);
ask("An integer cut","For 4726 to two significant figures, give the deciding digit just after the cut and the rounded number.","sigLens",[4726,0,2],[2,4700],
  "The first two significant digits are four and seven.","The next digit two keeps the seven unchanged.","Zero placeholders retain the thousands and hundreds, giving 4700.","ordered");
ask("Ignore leading zeros","For 0.00861 give the first significant digit and the number rounded to one significant figure.","sigLens",[861,5,1],[8,.009],
  "Start counting when the first non-zero digit appears.","Eight is first, in the thousandths column.","The following six raises it to nine. The result is 0.009.","ordered");
ask("Inside zero","For 5.074 to two significant figures, give the last digit kept before rounding and the rounded value.","sigLens",[5074,3,2],[0,5.1],
  "The zero after five is significant.","Keep five and zero. The next digit seven raises the tenths digit.","The result is 5.1.","ordered");
ask("Round through a nine","For 2981 to two significant figures, give the deciding digit and the rounded value.","sigLens",[2981,0,2],[8,3000],
  "The deciding digit follows the nine.","The eight raises 29 hundreds to 30 hundreds.","That value is 3000, with the rounded place in hundreds.","ordered");
ask("Locate a midpoint","For 0.0455 to two significant figures, give the deciding digit and the rounded number.","sigLens",[455,4,2],[5,.046],
  "The last five sits just beyond the retained places.","The midpoint rounds up from 45 thousandths.","The result is 46 thousandths, or 0.046.","ordered");
ask("Compare two cuts","Round 764.3 to one significant figure and then to three significant figures. Use the original both times.","sigLens",[7643,1,1],[800,764],
  "Reset the cut for the second answer.","The six rounds seven hundreds up to eight hundreds.","For three figures the deciding digit is three. Keep 764.","ordered");
ask("A quick size check","Round 0.396 to one significant figure. Then give the number of tenths in that rounded amount.","sigLens",[396,3,1],[.4,4],
  "Three is the first significant digit.","The nine gives 0.4 after rounding.","The estimate contains four tenths.","ordered");

section("Predict the direction",reader,4,[16,18,20,21],"Compare scaling by a fraction with counting parts. Check predictions on a grid.",
  ["Rows or a share?","A tenth of 1.2 is 0.12. Counting tenths in 1.2 gives twelve rows. So multiplying by 0.1 and dividing by 0.1 answer different questions."]);
ask("Compare at sixty","For 60, give the result of multiplying by 0.1 and then the separate result of dividing 60 by 0.1.","s8DecShift",[60,0,1,0],[6,600],
  "A tenth share is smaller. There are many tenths in one unit.","One tenth of 60 is six.","There are 60 groups of ten tenths, giving 600.","ordered");
ask("Compare at eight","Give ~8\\times0.01~ and ~8\\div0.01~ in order.","s8DecShift",[8,0,2,0],[.08,800],
  "A hundredth is one of a hundred equal shares.","Eight hundredths make 0.08.","Each of eight wholes contains 100 hundredths, giving 800.","ordered");
ask("Choose the larger share","Give one tenth and then one hundredth of 25.","s8DecShift",[25,0,1,0],[2.5,.25],
  "A hundredth is a tenth of a tenth.","Divide 25 by ten to get 2.5.","Dividing 2.5 by ten again gives 0.25.","ordered");
ask("Count at the same starting value","Give ~4.2\\div0.1~ and ~4.2\\div0.01~.","s8DecShift",[42,1,3,0],[42,420],
  "Count parts of different sizes.","One whole contains ten tenths, so 4.2 contains 42.","Ten times as many hundredths fit, giving 420.","ordered");
ask("Four operations, two extremes","Apply multiplication and division by 0.1 and by 0.01 separately to 12. Give the smallest and largest results.","s8DecShift",[12,0,2,0],[.12,1200],
  "Look for the greatest reduction and the greatest enlargement.","The results of multiplying are 1.2 and 0.12. Those of dividing are 120 and 1200.","The extremes are 0.12 and 1200.","ordered");
ask("Whole and partial rows","For a shaded area of 2.35 squares, count the tenths including the partial row, then the hundredths.","s8Portions",[235,0,0],[23.5,235],
  "Five small cells make half a row.","There are 23 whole rows and another half, so 23.5 tenths.","Counting single cells gives 235 hundredths.","ordered");

section("Take a tenth, then a hundredth",reader,8,[22,24,26,29,31,33],"Keep the decimal point in place. Move each digit into a column worth a tenth or a hundredth of its old value.",
  ["Two smaller copies","Take 0.1 of 307. Each digit moves one place right, giving 30.7. Take 0.01 of the original 307. Two places right gives 3.07. The zero between three and seven stays between them."]);
ask("Cut a long strip","A strip represents 94 units. Give the lengths of a tenth and a hundredth of the strip.","s8DecShift",[94,0,1,0],[9.4,.94],
  "Move the nine into the units column for a tenth.","The first move gives 9.4 units.","A second move gives 0.94 units.","ordered");
ask("Zeros at the end","Calculate ~3800\\times0.1~ and ~3800\\times0.01~.","s8DecShift",[3800,0,2,0],[380,38],
  "Track the place of the eight.","The eight starts in hundreds and moves into tens, giving 380.","Moving it into units instead gives 38.","ordered");
ask("A zero inside","Find ~609\\times0.1~ and ~609\\times0.01~.","s8DecShift",[609,0,1,0],[60.9,6.09],
  "Preserve the gap between six and nine.","Dividing by ten gives 60.9.","Dividing by a hundred gives 6.09. The zero now marks tenths.","ordered");
ask("Follow the ones digit","For ~73\\times0.1~, give the product and then the new value of the digit three.","s8DecShift",[73,0,1,0],[7.3,.3],
  "The three begins in units.","One place right makes 73 become 7.3.","The three now contributes 0.3.","ordered");
ask("Below one after the move","Give ~7.5\\times0.1~ and ~7.5\\times0.01~.","s8DecShift",[75,1,2,0],[.75,.075],
  "Both results have zero whole units.","One place right gives 0.75.","Two places right gives 0.075. The seven is now in hundredths.","ordered");
ask("Compare two starting sizes","Calculate one tenth of 46.8 and one tenth of 4.68.","s8DecShift",[468,1,1,0],[4.68,.468],
  "The second starting number is already a tenth of the first.","A tenth of 46.8 is 4.68.","Taking a tenth again gives 0.468.","ordered");
ask("Equal outputs?","Give ~720\\times0.01~ and ~72\\times0.1~. Explain the match.","s8DecShift",[720,0,2,0],[7.2,7.2],
  "Compare the sizes of both starting numbers and both shares.","Two moves right give 7.2 from 720. One move gives 7.2 from 72.","The first amount is ten times as large and its share is one tenth as large.","ordered");
ask("A mass in kilograms","A crate weighs 13.5 kg. Give 0.1 of its mass in kg and then convert that share to grams.","s8DecShift",[135,1,1,0],[1.35,1350],
  "First find the share. Each kilogram is 1000 grams.","One tenth of 13.5 is 1.35 kg.","This is ~1.35\\times1000=1350~ grams.","ordered");
ask("A tiny length","A thread is 0.84 m long. Give the length in metres of a tenth and of a hundredth.","s8DecShift",[84,2,2,0],[.084,.0084],
  "Move the eight out of tenths.","The tenth share is 0.084 m.","The hundredth share is 0.0084 m, with eight in thousandths.","ordered");
ask("Unexpected whole units","For ~4090\\times0.01~ give the product and the number of complete whole units in it.","s8DecShift",[4090,0,2,0],[40.9,40],
  "Two places right move the four into tens.","The product is 40.9.","Forty whole units are present. The remaining 0.9 is part of a unit.","ordered");
ask("A zero before the final digit","Calculate ~0.305\\times0.1~ and ~0.305\\times0.01~.","s8DecShift",[305,3,1,0],[.0305,.00305],
  "Keep the zero between three and five.","A tenth gives 0.0305.","A hundredth gives 0.00305. Five has moved into hundred-thousandths.","ordered");
ask("A double reduction","Start at 81.6. Multiply by 0.1 and then multiply the result by 0.1 again. Give both outputs.","s8ReverseScale",[816,1,1,1,0],[8.16,.816],
  "Each step moves the digits one column right.","The first result is 8.16.","The second is 0.816. Together the two steps multiply by 0.01.","ordered");

section("Use the scale in context",reader,6,[34,36,38,41,43],"Predict the size of a share, preserve the units and use the reverse operation as a check.",
  ["A scale model","A model uses 0.01 of every real length. A 6.5 m beam becomes ~6.5\\times0.01=0.065~ m. This is 6.5 cm. Multiplying the model length in metres by 100 restores 6.5 m."]);
ask("Which operation takes one tenth?","Which operation always matches multiplication by 0.1?","s8DecShift",[58,1,1,0],"Divide by 10",
  "Replace 0.1 by a fraction.","The factor is one divided by ten.","Multiplying by that fraction gives the result of dividing by ten.",["Divide by 0.1","Divide by 10","Multiply by 10"]);
ask("A sample for testing","A tank holds 48.2 litres. A test uses 0.01 of this. Give the sample volume in litres and in millilitres.","s8DecShift",[482,1,2,0],[.482,482],
  "One litre contains a thousand millilitres.","A hundredth of 48.2 litres is 0.482 litres.","Multiplication by 1000 converts this to 482 ml.","ordered");
ask("Scale a plan","The real length is 12.6 m. A drawing uses a factor of 0.01. Give its length in metres and then in centimetres.","s8DecShift",[126,1,2,0],[.126,12.6],
  "Separate the scaling and the unit change.","A hundredth of 12.6 m is 0.126 m.","One hundred centimetres make a metre, so the drawn length is 12.6 cm.","ordered");
ask("Work back to a deposit","A deposit is 0.1 of the total price, which is 245 credits. Give the deposit and the amount still due.","s8DecShift",[245,0,1,0],[24.5,220.5],
  "The deposit and balance add to the total.","The deposit is ~245/10=24.5~.","The balance is ~245-24.5=220.5~ credits.","ordered");
ask("A stage in a process","First find 0.01 of 35. Then take a tenth of that result. Give both successive values.","s8ReverseScale",[35,0,2,1,0],[.35,.035],
  "Keep track of the total number of places moved.","A hundredth of 35 is 0.35.","A further place right produces 0.035, a thousandth of the start.","ordered");
ask("A short run","A route is 2.08 km long. Give the length of 0.1 of the route in km and in metres.","s8DecShift",[208,2,1,0],[.208,208],
  "Allow a zero where a place is empty.","One tenth of 2.08 km is 0.208 km.","That is 208 metres.","ordered");
ask("Share equally by mass","Split 5.04 kg of grain into 100 equal bags. Give one bag's mass in kg and then the combined mass of ten bags in kg.","s8ReverseScale",[504,2,2,3,0],[.0504,.504],
  "One bag is a hundredth of the mass. Ten bags make a tenth.","One bag weighs 0.0504 kg.","Ten bags weigh 0.504 kg.","ordered");
ask("Two fractions of a prize","A fund of 630 credits pays 0.1 to a first group and 0.01 of the original amount to a second. Give the two payments in order.","s8DecShift",[630,0,1,0],[63,6.3],
  "Use 630 as the starting amount both times.","A tenth is 63 credits.","A hundredth is 6.3 credits.","ordered");
ask("Track the separation","Find 0.1 of 3.6 and 0.01 of 3.6. Give the larger result and then the difference.","s8DecShift",[36,1,1,0],[.36,.324],
  "Write the two amounts with the same number of decimal places.","The shares are 0.360 and 0.036.","The larger is 0.36 and their difference is 0.324.","ordered");
ask("Repair a misplaced digit","A learner writes ~1.07\\times0.01=0.107~. Give the correct product and the factor by which the proposed value is too large.","s8DecShift",[107,2,2,0],[.0107,10],
  "Count the places moved by the one.","Two places right give 0.0107. The proposed 0.107 is only one place right.","Multiplying 0.0107 by ten gives the proposed value.","ordered");

section("Count the parts",reader,8,[44,46,49,51,52,54,55],"Interpret division as counting units, including parts of a group. Compare division by a tenth with multiplication by ten.",
  ["A partial group","There are eight full tenths and seven hundredths in 0.87. Seven hundredths are seven tenths of a row. So ~0.87\\div0.1=8.7~. Multiplying 8.7 by 0.1 recovers 0.87."]);
ask("Three filled squares","How many tenths and how many hundredths make three whole squares?","s8Portions",[300,0,0],[30,300],
  "Each square has ten rows of ten cells.","Three groups of ten rows give 30 tenths.","Three groups of one hundred cells give 300 hundredths.","ordered");
ask("A short row","For 0.64, give the number of tenths including the part row and then the number of hundredths.","s8Portions",[64,0,0],[6.4,64],
  "The partial row has four out of ten cells.","Six full rows and four tenths of another make 6.4 rows.","There are 64 cells in all.","ordered");
ask("An almost empty grid","Calculate ~0.03\\div0.1~ and ~0.03\\div0.01~.","s8Portions",[3,0,0],[.3,3],
  "Three cells take up what fraction of a row?","Three of ten cells make 0.3 of a tenth.","The same amount contains exactly three hundredths.","ordered");
ask("Near the next whole","Count the tenths in 1.99 and in 2.00, including partial tenths.","s8Portions",[199,0,0],[19.9,20],
  "One cell is one tenth of a row.","There are 19 full rows and nine cells, or 19.9 rows.","One extra cell completes 20 rows.","ordered");
ask("Reassemble a grid","An amount has 16 whole rows of tenths and three extra cells of hundredths. Give the amount and the result of dividing it by 0.1.","s8Portions",[163,0,0],[1.63,16.3],
  "Write each contribution in hundredths.","The total is ~160+3=163~ hundredths, or 1.63.","Division by a tenth gives 16.3.","ordered");
ask("A fractional number of cells","For 0.075 give the number of tenths and the number of hundredths, allowing fractions of each.","s8DecShift",[75,3,4,0],[.75,7.5],
  "The amount is smaller than one tenth.","Ten times 0.075 is 0.75, so three quarters of a tenth fit.","One hundred times the amount is 7.5 hundredths.","ordered");
ask("Two amounts, same unit","How many tenths are in 53 and how many are in 5.3?","s8DecShift",[53,0,3,0],[530,53],
  "Each unit contributes ten tenths.","Multiplying 53 by ten gives 530.","Multiplying 5.3 by ten gives 53.","ordered");
ask("Double comparison","Calculate ~6.09\\div0.01~ and ~60.9\\div0.1~.","s8DecShift",[609,2,4,0],[609,609],
  "The first amount is smaller but so is its unit.","There are 609 hundredths in 6.09.","The amount 60.9 contains 609 tenths.","ordered");
ask("A smaller divisor","Which rule holds for every number divided by 0.01?","s8DecShift",[193,2,4,0],"Multiply by 100",
  "How many hundredths make one unit?","One unit has one hundred hundredths.","The number of hundredths is one hundred times the amount.",["Divide by 100","Multiply by 10","Multiply by 100"]);
ask("Just past a whole number","Find ~12.04\\div0.1~ and ~12.04\\div0.01~.","s8DecShift",[1204,2,3,0],[120.4,1204],
  "Keep the zero between two and four.","Moving one place left gives 120.4.","Moving two places left gives 1204.","ordered");
ask("Read a long decimal","Find ~0.0026\\div0.1~ and ~0.0026\\div0.01~.","s8DecShift",[26,4,4,0],[.026,.26],
  "Both quotients are below one.","One place left gives 0.026.","Two places left give 0.26. Both are larger than the positive starting number.","ordered");
ask("Which has more parts?","How many tenths are in 8.1 and how many hundredths are in 0.92?","s8DecShift",[81,1,3,0],[81,92],
  "Use different unit sizes for the two amounts.","Dividing 8.1 by a tenth gives 81.","Dividing 0.92 by a hundredth gives 92, more parts despite the smaller total.","ordered");

section("Reverse and interpret",reader,8,[56,58,60,63,65,68],"Check a quotient with the matching multiplication. Decide whether a context needs a partial group or a count of complete groups.",
  ["How many full cups?","A jug holds 1.68 litres. Dividing by 0.1 litre gives 16.8 cupfuls. Only sixteen cups can be full. They use 1.6 litres, leaving 0.08 litre. Check by adding the remainder."]);
ask("Check a large quotient","Divide 47.3 by 0.1. Give the quotient and then its product with 0.1.","s8ReverseScale",[473,1,3,1,0],[473,47.3],
  "The two arrows undo one another.","Multiplying by ten gives 473.","A tenth of 473 is 47.3, the original amount.","ordered");
ask("Undo a move by two places","Start with 0.918, divide by 0.01 and multiply the result by 0.01. Give both outputs.","s8ReverseScale",[918,3,4,2,0],[91.8,.918],
  "Keep the digit order throughout.","Division by a hundredth gives 91.8.","Multiplication by a hundredth returns 0.918.","ordered");
ask("Small bottles","A tank has 2.76 litres. Each bottle holds 0.1 litre. How many bottles can be completely filled and how many litres remain?","s8Portions",[276,0,0],[27,.06],
  "Separate complete rows from unused cells.","Division gives 27.6 bottlefuls. Only 27 bottles can be filled.","They use 2.7 litres and leave 0.06 litre.","ordered");
ask("Cutting fine strips","A 1.245 m strip is cut into pieces of 0.01 m with no cutting loss. Give the number of complete pieces and the remainder in metres.","s8DecShift",[1245,3,4,0],[124,.005],
  "One half of a piece cannot count as a complete piece.","The quotient is 124.5. Take 124 whole pieces using 1.24 m.","The remainder is ~1.245-1.24=0.005~ m.","ordered");
ask("Round up for containers","A liquid of 0.376 litre goes into vials of capacity 0.01 litre. Give the minimum number needed and the volume in litres in the last vial when all earlier vials are full.","s8DecShift",[376,3,4,0],[38,.006],
  "A partial vial also needs a container.","Division gives 37.6 vialfuls, so use 38 vials.","The first 37 hold 0.37 litre, leaving 0.006 litre.","ordered");
ask("A lap counter","A miniature lap is 0.1 km. A runner travels 6.45 km. Give the distance in laps including fractions, then the number of completed laps.","s8DecShift",[645,2,3,0],[64.5,64],
  "One kilometre contains ten laps.","Division gives 64.5 laps.","The final half lap is incomplete. There are 64 full laps.","ordered");
ask("From mass to quantity","Each bead weighs 0.01 g. A batch weighs 4.08 g. Give the number of beads and the mass in grams of 40 beads.","s8DecShift",[408,2,4,0],[408,.4],
  "Use division for the batch count and multiplication for the smaller group.","There are ~4.08\\div0.01=408~ beads.","Forty hundredths of a gram give 0.4 g.","ordered");
ask("Recover an amount","An amount divided by 0.1 gives 32.7. Find the original amount and its quotient when divided by 0.01.","s8ReverseScale",[327,1,1,4,0],[3.27,327],
  "Multiply by the original divisor first.","The original is ~32.7\\times0.1=3.27~.","This contains 327 hundredths.","ordered");
ask("A distance scaled twice","A path length of 0.905 km is divided by 0.01 and that result is divided by 0.1. Give the two numerical results in order.","s8ReverseScale",[905,3,4,3,0],[90.5,905],
  "Both divisions enlarge a positive number.","The first step gives 90.5.","One more place left gives 905, a thousand times the start.","ordered");
ask("Reverse in a different order","Start at 16.08, divide by 0.1 and multiply that result by 0.01. Give the intermediate and final values.","s8ReverseScale",[1608,2,3,2,0],[160.8,1.608],
  "Combine a one-place move left with a two-place move right.","The quotient is 160.8.","One hundredth of that is 1.608. The net effect is one place right.","ordered");
ask("A ticket roll","A roll contains 7.8 m of tape. Each ticket is 0.1 m long. Give the ticket count and the length in metres for 13 tickets.","s8DecShift",[78,1,3,0],[78,1.3],
  "Count lengths of one tenth of a metre.","The roll gives 78 tickets.","Thirteen tickets use ~13\\times0.1=1.3~ m.","ordered");
ask("A faulty check","Someone claims ~2.71\\div0.01=27.1~. Give the product of their proposed quotient with 0.01 and then the correct quotient.","s8ReverseScale",[271,1,2,4,0],[.271,271],
  "Check whether the product restores 2.71.","Multiplying 27.1 by 0.01 gives 0.271. It misses a factor of ten.","The correct quotient is 271 because 271 hundredths make 2.71.","ordered");
ask("Two different routes home","Start at 0.48. Divide by 0.01, then multiply by 0.1 twice. Give the result after the division and the result after all three steps.","s8ReverseScale",[48,2,4,2,0],[48,.48],
  "Combine the two multiplications into one scale factor.","Division gives 48. A tenth is 4.8 and its tenth is 0.48.","Together the multiplications undo division by 0.01.","ordered");

section("Find the missing operation",reader,8,[69,72,74,77,80,82,84],"Read backwards from an output. Use the starting and finishing columns to identify a hidden factor or divisor.",
  ["Trace the missing step","An input is multiplied by 0.01 and then divided by 0.1. The output is 2.6. Reverse the last step to get 0.26. Reverse the first by multiplying by 100. The input was 26."]);
ask("A tenth is given","A number times 0.1 is 8.46. Give the original number and a hundredth of that original.","s8ReverseScale",[846,2,3,2,0],[84.6,.846],
  "Undo multiplication by a tenth.","Multiplying 8.46 by ten gives 84.6.","A hundredth of 84.6 is 0.846.","ordered");
ask("A hundredth is given","One hundredth of a number is 0.053. Give the number and one tenth of it.","s8ReverseScale",[53,3,4,1,0],[5.3,.53],
  "Reverse the two-place movement first.","One hundred copies of 0.053 give 5.3.","One tenth is 0.53.","ordered");
ask("From a quotient to a product","A number divided by 0.01 is 4050. Give the number and its product with 0.1.","s8ReverseScale",[4050,0,2,1,0],[40.5,4.05],
  "Multiply the quotient by its divisor.","One hundredth of 4050 is 40.5.","One tenth of 40.5 is 4.05.","ordered");
ask("Read two holes","Find the missing factors in ~36a=3.6~ and ~36b=0.36~. Give a and b.","s8DecShift",[36,0,1,0],[.1,.01],
  "Compare the place of the three.","The first equation moves it one place right and multiplies by 0.1.","The second moves it two places right and multiplies by 0.01.","ordered");
ask("Which divisors?","Give the missing divisors a and b in ~0.58\\div a=58~ and ~0.58\\div b=5.8~.","s8DecShift",[58,2,4,0],[.01,.1],
  "A smaller positive divisor gives a larger quotient here.","The first number grows one hundred times, so divide by 0.01.","The second grows ten times, so divide by 0.1.","ordered");
ask("One output, two possible starts","The final result is 7.3. Give the starting number if the operation was multiplying by 0.01, then if it was dividing by 0.1.","s8DecShift",[73,1,4,0],[730,.73],
  "Undo each operation separately.","To reverse the multiplication, multiply 7.3 by 100 for 730.","To reverse the division, take a tenth of 7.3 for 0.73.","ordered");
ask("Two moves right in total","Start at 92 and multiply by 0.1 twice. Give the combined multiplier and the final value.","s8ReverseScale",[92,0,1,1,0],[.01,.92],
  "Combine the two tenths.","One tenth of a tenth is one hundredth, or 0.01.","The output is 0.92.","ordered");
ask("Two moves left in total","Divide 1.03 by 0.1 twice. Give a single divisor with the same effect and the final value.","s8ReverseScale",[103,2,3,3,0],[.01,103],
  "Each division multiplies by ten.","Dividing by 0.01 moves the digits two places left.","The two separate results are 10.3 and 103.","ordered");
ask("A longer route","Find the input if multiplying by 0.1 and then dividing by 0.01 gives 43. Give the input and the middle card.","s8ReverseScale",[43,0,2,3,0],[4.3,.43],
  "Start with the reverse of dividing by 0.01.","The middle is ~43\\times0.01=0.43~.","Reverse multiplication by 0.1 to find 4.3.","ordered");
ask("A shorter final value","Dividing a number by 0.1 then multiplying by 0.01 gives 0.67. Give the starting value and the value after division.","s8ReverseScale",[67,2,4,1,0],[6.7,67],
  "Undo the final reduction.","Before multiplication the card was 67.","Multiplication by 0.1 restores 6.7. Check that dividing it by 0.1 gives 67.","ordered");
ask("Make two results agree","Find a and b when ~a\\times0.1=2.8~ and ~b\\div0.01=2.8~.","s8DecShift",[28,1,3,0],[28,.028],
  "Both calculations end at 2.8.","The first starts ten times higher, at 28.","The second starts one hundred times lower, at 0.028.","ordered");
ask("Equal to a common target","Give x and y if ~x\\div0.1=61~ and ~y\\times0.01=61~.","s8DecShift",[61,0,1,0],[6.1,6100],
  "Reverse one division and one multiplication.","Taking a tenth of 61 gives 6.1.","Taking a hundred copies of 61 gives 6100.","ordered");
ask("How much larger?","A positive number is divided by 0.01. Give the factor by which it grows and the multiplier that restores it.","s8ReverseScale",[25,1,4,2,0],[100,.01],
  "Count hundredths in a whole.","The quotient is one hundred times the starting number.","Multiplication by 0.01 reverses that factor.","ordered");
ask("Change the size of a unit","A sample contains 32 hundredths. Give its value in whole units and its number of tenths.","s8Portions",[32,1,0],[.32,3.2],
  "A row contains ten cells.","Thirty-two cells cover 0.32 of a square.","There are three complete rows and two more cells, or 3.2 tenths.","ordered");
ask("Use a common starting card","A card gives 9.6 when divided by 0.1. Give the card and its value after multiplying the original by 0.01.","s8ReverseScale",[96,1,1,2,0],[.96,.0096],
  "First recover the card itself.","The original is a tenth of 9.6, or 0.96.","A hundredth of this is 0.0096.","ordered");
ask("Switch multiplication and division","The instructions say multiply 1.4 by 0.01. An operator divides instead. Give the correct result and the factor by which the mistaken result is larger.","s8DecShift",[14,1,2,0],[.014,10000],
  "There are four columns between the two destinations.","The correct product is 0.014. Division gives 140.","The ratio is ~140/0.014=10000~.","ordered");

section("Test a generalisation",reader,5,[85,87,89,91],"Try examples, then justify a rule for any input. Include zero when testing a claim about size.",
  ["Does division always reduce?","For ~a>0~, dividing by a tenth gives ~10a~, greater than a. For zero the quotient is zero. A claim about all inputs must account for both cases."]);
ask("A zero test","Which starting value is unchanged by all four operations with 0.1 and 0.01?","s8DecShift",[0,0,4,0],"0",
  "Ask when ten times the input equals the input.","The condition ~10x=x~ gives ~9x=0~.","Only zero works, and all the operations preserve it.",["0.01","1","0","10"]);
ask("Direction for positive values","A learner says division always makes a positive number smaller. Choose a counterexample.","s8DecShift",[23,1,3,0],"2.3 ÷ 0.1",
  "Look for a divisor smaller than one.","The quotient ~2.3\\div0.1=23~ is greater than 2.3.","The divisions by ten and a hundred make this input smaller.",["2.3 ÷ 10","2.3 ÷ 0.1","2.3 ÷ 100"]);
ask("Which zero matters?","Compare ~7.02\\div0.01~ and ~7.2\\div0.01~. Give the two results.","s8DecShift",[702,2,4,0],[702,720],
  "Identify the value of the two in each original amount.","Two hundredths become two units, giving 702.","Two tenths become twenty units, giving 720.","ordered");
ask("A claim about movement","Which is equivalent to multiplying a number by 0.01 and then dividing by 0.1?","s8ReverseScale",[68,1,2,3,0],"Multiply by 0.1",
  "Compare two places right with one left.","The overall change is one place right.","The combined factor is ~0.01\\times10=0.1~.",["No change","Divide by 0.1","Multiply by 0.1"]);
ask("A rule that always works","Which route restores every starting number?","s8ReverseScale",[732,2,3,1,0],"÷ 0.1 then × 0.1",
  "Each movement must have an equal opposite movement.","Division by 0.1 moves digits one place left.","Multiplication by 0.1 returns them one place right. The two factors multiply to one.",["÷ 0.1 then × 0.01","÷ 0.1 then × 0.1","× 0.01 then × 0.01"]);
ask("A statement about signs","For ~-4\\div0.1~, what is the result? Use the model with the positive magnitude, then restore the sign.","s8DecShift",[4,0,3,0],-40,
  "The divisor is positive.","Dividing four by a tenth gives forty.","A negative divided by a positive is negative, giving −40. Its magnitude has increased.");
ask("Why the quotient grows","Which explanation proves ~x\\div0.01=100x~ for all x?","s8DecShift",[123,2,4,0],"Multiplying the quotient by 0.01 must return x",
  "Check the meaning of a quotient.","The number ~100x~ multiplied by 0.01 gives exactly x.","A non-zero divisor has a unique quotient, so this works for every x.",["It worked for my first example","All divisions make numbers bigger","Multiplying the quotient by 0.01 must return x"]);

section("Exit · shares, counts and a missing step",reader,3,[92,93,94],"Separate the size of a share from the number of parts, then reverse a chain.");
ask("Exit · both directions","Calculate ~0.49\\times0.01~ and ~0.49\\div0.01~.","s8DecShift",[49,2,2,0],[.0049,49],
  "Use opposite two-place movements.","A hundredth of 0.49 is 0.0049.","There are 49 hundredths in 0.49.","ordered");
ask("Exit · complete groups","There are 1.84 litres in a jug. Give the number of full 0.1 litre cups and the litres left over.","s8Portions",[184,0,0],[18,.04],
  "Count full rows before the remaining cells.","Eighteen cups use 1.8 litres.","Subtracting from 1.84 leaves 0.04 litre.","ordered");
ask("Exit · find the input","A number multiplied by 0.01 then divided by 0.1 gives 3.14. Find the original number.","s8ReverseScale",[314,2,1,4,0],31.4,
  "Work backwards through the two steps.","Multiply 3.14 by 0.1 to restore 0.314.","Divide by 0.01 to get the starting number 31.4.");

export const tenthsAndHundredthsDeck=assemble(lowerLessons[101],groups,cards,{model:"s8Portions",seed:[235,0,0]},{
  hook:"One grid shows the same shaded area in two ways. Why does counting smaller pieces give a larger number?",
  objective:"Use place value to multiply and divide by 0.1 and 0.01. Use rounding to check size and inverse operations to verify exact answers.",
  success:"I can explain the four scale changes, handle a partial group and justify a rule using the value of each place.",
  codes:"8Np.01 · 8Np.02 · TWM.02",
  homework:"Choose a whole number, a decimal below one and zero. Record the four products and quotients with 0.1 and 0.01. Draw a grid for one case. Explain which rules hold for any input and check by reversing.",
  examples,notes:[
    ["Place","The point marks a fixed boundary. Digits take new values as they move between columns."],
    ["Share","Multiply by 0.1 to divide by ten. Multiply by 0.01 to divide by a hundred."],
    ["Count","Divide by 0.1 to multiply by ten. Divide by 0.01 to multiply by a hundred."],
    ["Context","A quotient can include part of a group. Decide whether to count full groups or provide an extra container."],
    ["Reverse","Multiplying by the original divisor checks a quotient. Zero alone cannot identify a missing operation."]
  ]
});
