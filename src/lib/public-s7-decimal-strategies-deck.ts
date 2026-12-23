import {assemble,type Model} from "./public-lesson";
import {lowerLessons} from "./public-lower-lessons";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<Model>();
const reader="lower-0862-s7-calculating-fractions",calc="lower-0862-s7-calculating-decimals";

section("Keep the value unchanged",reader,7,[1,2,3,4],"In a product, multiply one factor and divide the other by the same positive number. For a quotient, multiply or divide both numbers by the same non-zero number. Test these two rules separately.",
  ["Compare the two moves","~0.5\\times36=1\\times18~ by doubling and halving. In ~3.6\\div12=1.8\\div6~ both dividend and divisor are halved."]);
ask("Double and halve","Rewrite ~1.25\\times16~ by doubling the first factor and halving the second. Enter the two new factors in order, then the product.","s7KeepValue",[125,8,2,0],[2.5,8,20],
  "One pair of 1.25 makes 2.50.","The 16 copies form 8 pairs. This gives ~2.5\\times8~.","The product is 20. Check four copies of 1.25 give 5, so sixteen give 20.","ordered");
ask("Make whole groups","Find ~0.25\\times28~ by regrouping the copies into fours.","s7KeepValue",[25,7,4,0],7,
  "How much do four quarters make?","Each group of four is worth 1. There are seven groups.","The equivalent product is ~1\\times7=7~.");
ask("Nearly ten copies","Estimate ~2.35\\times9~ with ten copies. Give the estimate and then the exact answer.","s7NearTen",[235,9,0],[23.5,21.15],
  "Take one whole copy of 2.35 from the estimate.","Ten copies make 23.50.","Subtracting 2.35 gives 21.15.","ordered");
ask("The same quotient","Halve both numbers in ~9.6\\div12~. Enter the new dividend, the new divisor and the quotient.","s7KeepValue",[480,6,2,1],[4.8,6,.8],
  "Halve numerator and denominator of the same fraction.","~9.6/12=4.8/6~. Both ratios have the same value.","~4.8\\div6=0.8~. Check ~12\\times0.8=9.6~.","ordered");

section("Choose the order",reader,7,[5,7,9,11],"Use brackets first. In an unbracketed calculation do products and divisions before sums and differences. Rearrange factors of a product to make an easy pair.",
  ["Friendly factors","In ~0.2\\times13\\times5~, pair 0.2 with 5 to make 1. The product is 13."]);
function strategy(title:string,question:string,v:number[],answer:number|number[],hint:string,why:string,check:string){
  ask(title,question,"s7KeepValue",v,answer,hint,why,check,Array.isArray(answer)?"ordered":undefined);
}
strategy("Pair the outside factors","Find ~0.4\\times17\\times5~ by changing the order of the factors.",[40,17,5,0],34,
  "Look for two factors that give a whole number.","~0.4\\times5=2~, leaving 17 as the remaining factor.","The result is ~2\\times17=34~.");
strategy("A quarter and a four","Calculate ~4\\times23\\times0.25~ mentally.",[25,23,4,0],23,
  "Pair 4 with a quarter.","~4\\times0.25=1~.","The third factor is 23, so the product is 23.");
strategy("Find the common amount","Evaluate ~2.85+9\\times2.85~ in one multiplication.",[285,1,10,0],28.5,
  "Count the single copy before the plus sign.","There is one copy and another nine copies of 2.85.","~10\\times2.85=28.5~. Adding the first two numbers before multiplying would change the expression.");
strategy("Rebuild the twenty","Work out ~13\\times0.65+7\\times0.65~.",[65,2,10,0],13,
  "Count copies of 0.65.","There are twenty copies. Pair them as two lots of ten.","~2\\times6.5=13~.");
strategy("A difference of products","Find ~31\\times1.45-11\\times1.45~.",[145,2,10,0],29,
  "Subtract the number of copies before multiplying.","There are ~31-11=20~ copies left.","Twenty copies of 1.45 give 29.");
strategy("Brackets or no brackets?","Evaluate ~0.5+3\\times2~ and ~(0.5+3)\\times2~ in order.",[350,1,2,0],[6.5,7],
  "Where must addition happen first?","In the first calculation multiply 3 by 2 then add 0.5, giving 6.5.","In the second calculate 3.5 first and double to get 7.");
ask("Find the equivalent calculation","Which expression has the same value as ~0.8\\times45~?","s7KeepValue",[80,9,5,0],"4 × 9",
  "Remove a factor of 5 from 45.","Multiply 0.8 by 5 to get 4. Divide 45 by 5 to get 9.","The product stays at 36.",["4 × 45","4 × 9","0.16 × 9"]);

section("Regroup equal amounts",reader,6,[12,13,14],"A repeated amount can be described using a decimal or an equivalent fraction. Choose a group size that makes the total for each group a whole number.",
  ["Eighths","~0.125=1/8~. Eight copies make a whole. Forty copies therefore make five wholes."]);
strategy("Two equivalent forms","Use ~0.75=3/4~ to calculate ~0.75\\times24~.",[75,6,4,0],18,
  "Group the 24 copies in fours.","Each group is worth 3. There are 6 groups.","~3\\times6=18~.");
strategy("Use eighths","Calculate ~0.375\\times16~ by using ~0.375=3/8~.",[75,4,2,0],6,
  "How many groups of eight copies are there?","Each group of eight is worth 3. Two groups give 6.","Check by pairing the sixteen copies into eight copies of 0.75, then four copies of 1.5.");
ask("Count equal sachets","Ten sachets each contain 0.45 kg. How many kilograms do four such sets contain?","s7DecLots",[45,2,10,0],18,
  "Count one set before calculating four sets.","Ten sachets contain 4.5 kg. Four sets need four copies of 4.5.","The total is 18 kg, also equal to 40 lots of 0.45 kg.");

section("Use a multiple of ten",reader,7,[15,16,18],"Use a nearby multiple of ten as the whole-number multiplier. The correction must be the correct number of copies of the decimal. Explain the sign before finding the value.",
  ["Near twenty","~3.8\\times18~ is 20 copies less 2 copies. Calculate ~76-7.6=68.4~."]);
function near(title:string,rule:string,v:number[],key:number,first:string,last:string){
  ask(title,"Use a nearby multiple of ten to evaluate ~"+rule+"~.","s7NearTen",[...v,0],key,
    "How many full copies are missing or extra?",first,last);
}
near("One less than twenty","6.35\\times19",[635,19],120.65,"Twenty copies give 127. Subtract a single copy of 6.35.","~127-6.35=120.65~.");
near("A pair beyond thirty","1.75\\times32",[175,32],56,"Thirty copies give 52.50. Add two copies of 1.75.","~52.50+3.50=56~.");
near("Just under fifty","0.48\\times49",[48,49],23.52,"Fifty copies give 24. The required product has one fewer.","~24-0.48=23.52~.");
near("Start with forty","2.65\\times37",[265,37],98.05,"Forty copies give 106. Three copies give 7.95.","~106-7.95=98.05~, just below 100.");
near("Just over sixty","0.92\\times61",[92,61],56.12,"Sixty copies give 55.20. Add one more copy.","~55.20+0.92=56.12~.");

section("Compare two methods",reader,8,[20,22,23,25],"A short calculation still needs a reason. Test an idea with an estimate, locate the first invalid step and repair it. Compare a partition into tens and ones with a nearby round multiplier.",
  ["Explain the correction","When changing ~8.2\\times29~ to ~8.2\\times30~, remove 8.2 from the new product. Removing just 1 would treat a whole copy as a single unit."]);
ask("Critique the adjustment","A learner writes ~4.3\\times19=86-1~. What must replace the 1?","s7NearTen",[430,19,0],"4.3",
  "What quantity is repeated 19 times?","86 is twenty copies of 4.3. The extra copy is worth 4.3.","Subtract 4.3 to get 81.7.",["0.43","4.3","19"]);
ask("A missing factor","A learner splits ~2.6\\times14~ as ~2.6\\times10+4~. Which correction is valid?","s7PartsGrid",[26,1,14,0],"Use 26 + 10.4",
  "Every part of 14 must multiply 2.6.","The four remaining copies are worth ~4\\times2.6=10.4~.","The total is 36.4. Adding just 4 would give 30.",["Use 26 + 4","Use 26 + 10.4","Use 2.6 + 14"]);
ask("More than one route","Select both correct calculations for ~1.8\\times28~.","s7NearTen",[180,28,0],"54 − 3.6|36 + 14.4",
  "Try 30 less 2 and 20 plus 8.","Thirty copies less two give ~54-3.6~. Twenty copies plus eight give ~36+14.4~.","Both give 50.4. Subtracting just 2 from 54 gives an incorrect 52.",["54 − 3.6","54 − 2","36 + 14.4","36 + 8"]);
ask("Compare the work","For ~3.25\\times18~, enter the value of twenty copies, the value of the two copies to remove, and the result.","s7NearTen",[325,18,0],[65,6.5,58.5],
  "The calculation needs a subtraction of two complete copies.","Twenty copies give 65 and two give 6.50.","Subtract to get 58.50. Check by adding 32.50 and 26.00 for ten copies and eight.","ordered");
ask("Split the decimal instead","Find ~5.25\\times36~ by using five wholes and a quarter. Enter the two partial products in that order, then the total.","s7PartsGrid",[525,2,36,0],[180,9,189],
  "Five copies of 36 and a quarter of 36 will combine.","~5\\times36=180~ and ~36\\div4=9~.","The total is ~180+9=189~. Taking a quarter is quick because 36 divides by 4.","ordered");
ask("Choose a faster route","Calculate ~2.5\\times48~ using halves. Explain why this may be easier than multiplying by 40 and 8 separately.","s7KeepValue",[250,24,2,0],120,
  "Double 2.5 and halve 48.","The new calculation is ~5\\times24=120~.","This avoids separate decimal products. As a check, ~100+20=120~.");

section("Simplify divisions",reader,8,[26,27,29,31,32],"Think of division as a fraction. Dividing its top and bottom by the same non-zero common factor leaves its value unchanged. Check a result by multiplying.",
  ["Two cancellations","~7.2\\div24=3.6\\div12=1.8\\div6~. Every step halves both quantities. The quotient is 0.3."]);
ask("A square border","A square mat has a perimeter of 18.6 m. Find one side in metres by halving twice.","s7KeepValue",[465,1,4,1],4.65,
  "All four sides have the same length.","Half the perimeter gives two sides, 9.3 m. Half again gives 4.65 m.","Check ~4\\times4.65=18.6~.");
strategy("Reduce by three","Divide both numbers in ~8.4\\div21~ by 3. Enter the new dividend, new divisor and quotient.",[280,7,3,1],[2.8,7,.4],
  "Look for seven groups after cancellation.","~8.4\\div3=2.8~ and ~21\\div3=7~.","~2.8\\div7=0.4~. Check 21 lots of 0.4 give 8.4.");
strategy("Cancel a common six","Use a common factor to find ~32.4\\div36~.",[540,6,6,1],.9,
  "Divide both quantities by 6.","The division becomes ~5.4\\div6~.","The answer is 0.9. Check ~36\\times0.9=32.4~.");
strategy("Divide by twenty","Calculate ~17.6\\div20~ by using 2 and 10.",[880,10,2,1],.88,
  "Twenty is two times ten.","Divide 17.6 by 2 to get 8.8, then by 10.","The answer is 0.88. Multiplying back by 20 gives 17.6.");
strategy("A second cancellation","Find ~63\\div84~ as a decimal by dividing both numbers by 7.",[900,12,7,1],.75,
  "Share both quantities by the same factor.","Reduce to ~9\\div12=3/4~.","Three quarters is 0.75. The quotient is below one, as expected.");
ask("Why does it work?","Choose the calculation equivalent to ~15.6\\div24~ and explain what happened to both numbers.","s7KeepValue",[390,6,4,1],"3.9 ÷ 6",
  "Test division by a common factor of four.","15.6 divided by 4 gives 3.9. Dividing 24 by 4 gives 6.","Both divisions give 0.65. Multiplying one part and dividing the other would change the quotient.",["3.9 ÷ 6","3.9 ÷ 96","15.6 ÷ 6"]);
ask("Count equal groups","Eight equal portions use 3.6 kg of flour. What is the mass of one portion in kg? Explain how halving both quantities helps.","s7KeepValue",[180,4,2,1],.45,
  "Half the flour feeds half the portions.","~3.6\\div8=1.8\\div4=0.9\\div2~.","One portion is 0.45 kg. Eight of them give 3.6 kg.");

section("Share and check",calc,5,[33,35,36],"Estimate a share. Find the exact answer before rounding any money. When crossing zero, check whether the final balance means credit or a shortfall.",
  ["Cost per person","Six visitors share $31.50 equally. Halving both values leaves $15.75 for three. Each pays $5.25."]);
ask("A club trip","Sixteen pupils share 68.80 dollars equally. What is each share in dollars?","s7KeepValue",[860,2,8,1],4.3,
  "Reduce both numbers by a factor of 8.","Eight pairs of pupils pay 8.60 dollars per pair.","A single share is 4.30 dollars. Sixteen shares give 68.80 dollars.");
ask("A box of notebooks","A box of 24 identical notebooks costs 42 dollars. Find the price of one in dollars.","s7KeepValue",[700,4,6,1],1.75,
  "There are six groups of four notebooks.","Each group costs 7 dollars. Divide by 4.","The answer is 1.75 dollars, less than the estimate of 2 dollars.");
ask("Keep every cent","A bill of $22.01 is shared among four people. Which plan pays exactly the bill with the smallest possible gap between the largest and smallest shares?","s7Bill",[2201,4,0],"Three pay $5.50 and one pays $5.51",
  "There are 2201 cents. Find the remainder after dividing by 4.","Four shares of 550 cents leave one cent to collect.","One person adds a cent. The total is correct and the payments differ by only one cent.",["Four pay $5.50","Three pay $5.50 and one pays $5.51","Three pay $5.51 and one pays $5.48"]);
ask("A signed balance","A club account starts at −8.75 dollars. Five members each pay in 2.40 dollars. Give the amount paid in then the final signed balance in dollars.","s7CrossZero",[-875,1200,0,0],[12,3.25],
  "Calculate the total deposit before changing the balance.","Five payments make ~5\\times2.40=12~ dollars.","A rise of 8.75 reaches zero and the remaining 3.25 is credit.","ordered");

section("Plan a festival",calc,7,[37,38,39],"Mark each line once. Add the perimeter, one cross line and the separate guide for one area, then scale by the number of areas. Choose complete tins and compare cost with coverage.",
  ["Complete tins","To cover 223 m with 75 m per tin, two tins cover only 150 m. Three cover 225 m. The extra 2 m of coverage is unused."]);
ask("Mark the activity areas","Six identical rectangular play areas each measure 27.5 m by 14.25 m. Each needs its boundary, one line across the width and a separate 8.5 m guide. Enter the metres of paint line needed for one area, then for all six.","s7CourtLines",[2750,1425,850,6,0,0],[106.25,637.5],
  "Estimate with two lengths, three widths and the guide for each area.","The perimeter is ~2(27.5+14.25)=83.5~ m. Include ~14.25+8.5~ m to get 106.25 m.","Six areas need ~6\\times106.25=637.50~ m. This is near the estimate of 600 m.","ordered");
ask("One size at a time","For 637.5 m of markings, a small tin covers 75 m for $18. A large tin covers 125 m for $28. Find the least number using only small tins, then the least using only large tins. Which order costs less?","s7CourtLines",[2750,1425,850,6,9,0],[9,6],
  "A partly used tin still has to be bought whole.","Eight small tins give 600 m, so buy 9. Five large give 625 m, so buy 6.","Nine small cost $162 and six large cost $168. Small tins alone are cheaper here by $6.","ordered");
ask("Check a mixed order","Markings require 637.5 m. A 75 m tin costs $18 and a 125 m tin costs $28. Buy two small and four large. Enter spare coverage in metres then total cost in dollars. Can any order cost less and still cover the lines?","s7CourtLines",[2750,1425,850,6,2,4],[12.5,148],
  "Count how many small tins are needed for each possible number of large tins.","~2\\times75+4\\times125=650~ m. Spare coverage is 12.5 m. The cost is ~2\\times18+4\\times28=148~ dollars.",
  "For 0 through 6 large tins the least small counts are 9, 7, 6, 4, 2, 1, 0. Costs are $162, $154, $164, $156, $148, $158, $168. More large tins would cost even more.","ordered");

section("Exit check",reader,5,[40,41,42],"Regroup a common amount, correct a nearby product and use a common factor to simplify division.");
strategy("Exit · count the copies","Find ~6\\times1.65+4\\times1.65~ by combining the two products.",[165,1,10,0],16.5,
  "Which amount repeats?","Six copies and four copies together give ten copies of 1.65.","~10\\times1.65=16.5~.");
near("Exit · correct the jump","2.45\\times39",[245,39],95.55,"Forty copies make 98. Remove one copy of 2.45.","~98-2.45=95.55~.");
strategy("Exit · halve twice","Find ~14.4\\div32~ by dividing both numbers by 4.",[360,8,4,1],.45,
  "Replace 14.4 with 3.6 and make the same change to 32.","The new division is ~3.6\\div8~.","The answer is 0.45. Check ~0.45\\times32=14.4~.");

export const decimalStrategiesDeck=assemble(lowerLessons[22],groups,cards,{model:"s7KeepValue",seed:[125,8,2,0]},{
  hook:"A shop orders 16 packs at 1.25 dollars each. Can you keep the bill unchanged while halving the number of packs? Would the same move preserve a division?",
  objective:"Use common factors, arithmetic laws and operation order to simplify decimal calculations. Compare valid methods and check totals in context.",
  success:"I can explain why a shortcut works, identify a faulty step and compare complete orders using both price and coverage.",
  codes:"7Nf.04 · 7Nf.07 · 7Nf.08 · TWM.07",
  homework:"Create a multiplication that is easy to do by doubling and halving. Solve it another way. Design a division using the same digits and explain why the factors must now change together. Finally compare two orders for the festival if a seventh area is added.",
  examples,notes:[
    ["Order","Calculate brackets first. Work through multiplication and division from left to right before addition and subtraction."],
    ["Regroup","In a product, choose convenient factors to multiply first. Scaling one factor up and the other down by the same factor preserves the product."],
    ["Distribute","Count copies of a common amount. Twenty copies minus one copy give nineteen copies."],
    ["Division","Divide both the dividend and the divisor by the same non-zero number. This is cancellation in an equivalent fraction."],
    ["Critique","Use an estimate to reject an unlikely value. Explain why the replacement calculation preserves the original value and compare the work involved."],
    ["Orders","Keep full precision while calculating. Round up to a complete item when partial coverage is insufficient, then compare total costs."]
  ]
});
