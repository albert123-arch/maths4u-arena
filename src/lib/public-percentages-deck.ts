import {assemble,course} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";
import type {PercentagesModel} from "./public-percentages-tools";

const {groups,cards,examples,section,ask}=lessonCards<PercentagesModel|"eqHundred">();
const forms="fdp-percentages",repeats="fdp-recurring",amount="percentages-amounts",change="percentages-increase-decrease";
const points="percentages-change-and-points",successive="percentages-successive",reverse="percentages-reverse";
const simple="money-simple-interest",compound="money-compound-interest";

// 1–42 · Conversions, amounts and comparisons
section("Per hundred",forms,4,[1,7],"Match fractions, decimals and percentages, including values below 1% and above 100%.",
  ["Keep the same quantity","~\\frac7{20}=\\frac{35}{100}=0.35=35\\%~. The percentage tells you how many parts per hundred, so 0.35% would describe a much smaller share."]);
ask("A square of tiles","A mosaic has 28 green tiles out of 100 equal tiles. Select every form of the green share.","eqHundred",[28,3],"28%|0.28|~7/25~",
  "Use the total as the denominator.","The share is ~28/100~. Divide both terms by four for ~7/25~.","The decimal is 0.28 and the percentage is 28%.",["28%","2.8%","0.28","~7/25~","~7/20~"]);
ask("Count the other colour","A hundred square has 62 coloured cells. What percentage is uncoloured?","eqHundred",[62,2],38,
  "A complete square represents 100%.","Subtract the coloured share from the whole.","There are ~100-62=38~ uncoloured cells, representing 38%.");
ask("Forty places","A theatre fills 27 of its 40 seats. What percentage is occupied?","pcShare",[27,40],67.5,
  "Divide the occupied seats by all the seats.","Each seat represents 2.5%. Multiply 27 by 2.5.","The occupied share is 67.5%.");
ask("From a decimal","Give 0.048 as a percentage.","pcShare",[48,1000],4.8,
  "Multiplying by 100 gives the number before the percent sign.","The decimal is 48 thousandths, or 4.8 hundredths.","Thus ~0.048=4.8\\%~.");
ask("Half a per cent","Write 0.5% as a decimal.","pcAmount",[1,.5],0.005,
  "One per cent is one hundredth.","Half of one hundredth is five thousandths.","Dividing 0.5 by 100 gives 0.005.");
ask("Write the share exactly","Express 37.5% as a fraction in lowest terms.","pcShare",[375,1000],"3/8",
  "Remove the decimal point from both terms by scaling.","The fraction is ~37.5/100=375/1000~.","Divide by 125 to obtain ~3/8~.","simplest");
ask("Beyond one whole","A performance lasts ~1\\frac38~ times its advertised length. What percentage of the advertised time does it take?","pcShare",[11,8],137.5,
  "Use the advertised length as one whole.","The multiplier is ~11/8=1.375~.","It lasts 137.5% of the advertised time. The increase alone is 37.5%.");
ask("A large percentage","Write 240% as an improper fraction in lowest terms.","pcShare",[240,100],"12/5",
  "A percentage is a fraction with denominator 100.","Start with ~240/100~.","Divide both terms by 20 to get ~12/5~.","simplest");
ask("Read the decimal point","Which value is equal to 0.06%?","pcShare",[3,5000],"0.0006",
  "The percent sign means divide by 100.","Move the decimal point two places to the left.","~0.06/100=0.0006~. The decimal 0.06 itself would represent 6%.",["0.6","0.06","0.006","0.0006"]);
ask("Order the shares","Arrange ~3/5~, 58% and 0.62 from smallest to largest. Enter their percentage values in that order.","pcShare",[3,5],[58,60,62],
  "Use one common form throughout.","The fraction is 60% and the decimal is 62%.","The three percentages in order are 58, 60 and 62.","ordered");

section("Extended · Repeating decimals",repeats,4,[12,15],"Distinguish fixed and recurring digits. Subtract equal tails to obtain an exact fraction.",
  ["A recurring digit","If ~x=0.\\dot7=0.777\\ldots~, then ~10x=7.777\\ldots~. Subtracting ~x~ gives ~9x=7~. Thus ~x=7/9~ without rounding the decimal."]);
ask("Read the dots","In ~0.2\\dot4\\dot7~, the dots mark the start and end of the repeating block. Which digits repeat?","pcRecurring",[4,7,2],"47",
  "Write the first seven decimal digits.","The decimal begins 0.2474747… The first 2 occurs just once.","The recurring block is 47.",["247","47","7","24"]);
ask("One recurring digit","Express ~0.\\dot4~ as a fraction in lowest terms.","pcRecurring",[-1,4,-1],"4/9",
  "Multiply by 10 so that the recurring tails align.","For ~x=0.444\\ldots~, subtract ~x~ from ~10x~ to get ~9x=4~.","Therefore ~x=4/9~.","simplest");
ask("A two-digit block","Give ~0.\\dot2\\dot7=0.272727\\ldots~ as a fraction in lowest terms.","pcRecurring",[2,7,-1],"3/11",
  "Shift two places before subtracting.","With ~x=0.2727\\ldots~, subtracting ~x~ from ~100x~ gives ~99x=27~.","Divide 27 and 99 by nine to obtain ~3/11~.","simplest");
ask("The zero matters","Give ~0.\\dot0\\dot6=0.060606\\ldots~ as a fraction in lowest terms.","pcRecurring",[0,6,-1],"2/33",
  "The repeating block has two digits, including the zero.","For ~x=0.0606\\ldots~, the equation is ~100x-x=6~.","The exact share is ~6/99=2/33~.","simplest");
ask("One digit before the repeat","Write ~0.1\\dot6=0.1666\\ldots~ in lowest terms as a fraction.","pcRecurring",[-1,6,1],"1/6",
  "Compare ten times the number with one hundred times the number.","The two rows begin ~1.666\\ldots~ and ~16.666\\ldots~. Subtract to get ~90x=15~.","The fraction is ~15/90=1/6~.","simplest");
ask("An exact percentage","The share is ~0.\\dot3~. Give the exact value before the percent sign as a fraction in lowest terms.","pcRecurring",[-1,3,-1],"100/3",
  "Convert the decimal to a fraction before multiplying by 100.","The equation ~9x=3~ gives ~x=1/3~.","The percentage is ~\\frac{100}3\\%~. Enter only ~100/3~.","simplest");
ask("Round just once","Convert ~0.5\\dot8=0.5888\\ldots~ to a percentage to one decimal place.","pcRecurring",[-1,8,5],58.9,
  "Work with the exact share or keep enough digits.","Subtracting the scaled rows gives ~90x=58-5=53~. The percentage is ~100\\times53/90=58.888\\ldots~.","The final percentage rounds to 58.9%.");

section("Choose the denominator",amount,4,[18],"Express one quantity as a percentage of another, always naming the reference.",
  ["Reverse a comparison","18 as a percentage of 24 is ~18/24\\times100\\%=75\\%~. In the reverse direction ~24/18\\times100\\%=133\\frac13\\%~. The reference has changed."]);
ask("A club register","Of 56 registered members, 35 attend a meeting. What percentage attend?","pcShare",[35,56],62.5,
  "All registered members form the reference group.","The share is ~35/56=5/8~.","The attendance is ~100\\times5/8=62.5\\%~.");
ask("Find the absent share","Of 56 registered members, 35 attend. What percentage of registered members are absent?","pcShare",[21,56],37.5,
  "Attendance and absence account for the whole register.","There are 21 absent members. The reference remains 56.","The absent percentage is ~100\\times21/56=37.5\\%~.");
ask("Of the votes cast","Out of 200 people, 160 vote. Exactly 92 vote for a proposal. What percentage of votes cast are for the proposal?","pcShare",[92,160],57.5,
  "The requested population includes only those who voted.","Use 160 as the denominator.","The percentage is ~100\\times92/160=57.5\\%~.");
ask("Of the whole group","In a poll, 92 out of all 200 people support the proposal by voting for it. What percentage of the whole group is this?","pcShare",[92,200],46,
  "The question includes the people who did not vote.","Use the entire group as the denominator.","The support recorded among all 200 is ~100\\times92/200=46\\%~.");
ask("A target exceeded","A class collects 252 cans against a target of 210. What percentage of the target does it collect?","pcShare",[252,210],120,
  "The target is 100%.","Divide 252 by 210 to get 1.2.","The class collects 120% of the target, which is 20% above it.");
ask("Look the other way","A target is 210 cans and the amount collected is 252. Express the target as a percentage of the collection, to one decimal place.","pcShare",[210,252],83.3,
  "Use the amount collected as the denominator.","The share is ~210/252=5/6~.","The percentage is ~83.333\\ldots\\%~, or 83.3% to one decimal place.");
ask("Which denominator?","A theatre has 90 guests and 30 staff. A report asks for staff as a percentage of guests. What is the reference count?","pcShare",[30,90],90,
  "Read the words after ‘of’.","The comparison is with guests alone. The total head count would answer a different question.","Use 90 as the denominator.");
ask("A changing total","A class has 12 readers among 32 pupils. Eight new pupils join and none are readers. Calculate the new percentage who are readers.","pcShare",[12,40],30,
  "The count of readers stays fixed.","The total becomes 40.","The new percentage is ~100\\times12/40=30\\%~.");
ask("Combine two classes","One class of 20 has 70% attendance. Another class of 30 has 80% attendance. Find the combined attendance percentage.","pcShare",[38,50],76,
  "Convert the percentages to counts before combining them.","The classes contribute 14 and 24 pupils, or 38 altogether.","The combined percentage is ~100\\times38/50=76\\%~. The class sizes are unequal.");

section("Find the amount",amount,4,[28,32],"Split a rate into useful mental parts and check the result with a decimal multiplier.",
  ["Build the rate","For 16% of 350, combine 10%, 5% and 1%. These are 35, 17.5 and 3.5. Together they give 56, also obtained from ~0.16\\times350~."]);
ask("A single per cent","A concert sells 1500 tickets. One per cent are complimentary. How many tickets are complimentary?","pcAmount",[1500,1],15,
  "Find one hundredth of the total.","Divide 1500 by 100.","There are 15 complimentary tickets.");
ask("Tens and fives","Find 35% of 260 without a calculator.","pcAmount",[260,35],91,
  "Combine three lots of 10% with half of 10%.","One tenth is 26. Three tenths give 78 and another 5% gives 13.","The amount is ~78+13=91~.");
ask("Use an eighth","A tank holds 640 litres. It is 12.5% full. How many litres are in the tank?","pcAmount",[640,12.5],80,
  "Convert 12.5% to a familiar fraction.","The share is ~12.5/100=1/8~.","One eighth of 640 is 80 litres.");
ask("A small rate","An inspection samples 0.8% of 3750 labels. How many labels are inspected?","pcAmount",[3750,.8],30,
  "Check that the answer is less than 1% of the batch.","The multiplier is ~0.8/100=0.008~.","The inspection includes ~3750\\times0.008=30~ labels.");
ask("The whole and a half","A second batch weighs 150% of the first batch. The first weighs 46 kg. Find the mass of the second in kg.","pcAmount",[46,150],69,
  "The second mass includes 100% and a further 50%.","Half the original is 23 kg.","The mass is ~46+23=69~ kg. This is an increase of 50%.");
ask("Check a calculator entry","A calculator is used to find 6.5% of 480. Which two entries give exactly the requested amount?","pcAmount",[480,6.5],"480 × 0.065|480 × 6.5 ÷ 100",
  "Percent means divide the rate by 100 exactly once.","The multiplier is 0.065, so the amount should be between 24 and 48.","Both valid entries give 31.2.",["480 × 0.65","480 × 0.065","480 × 6.5 ÷ 100","480 ÷ 6.5"]);
ask("A service charge","A service charge is 7.5% of 86 dollars. Give the charge alone in dollars to two decimal places.","pcAmount",[86,7.5],"6.45",
  "Find 5% plus 2.5% or multiply by 0.075.","The two parts are 4.30 dollars and 2.15 dollars.","The charge is 6.45 dollars. Adding 86 would give the full bill.","precision");
ask("A sum of parts","A box of 360 tiles has 15% red and 35% grey. All other tiles are white. How many are white?","pcAmount",[360,50],180,
  "Find the percentage left after both colours.","Red and grey account for 50%, leaving 50% white.","Half of 360 is 180 white tiles.");
ask("A rate between integers","Calculate 2.4% of 875.","pcAmount",[875,2.4],21,
  "Use a multiplier smaller than 0.03.","The rate is 0.024. One thousandth of 875 is 0.875.","Twenty-four thousandths give ~24\\times0.875=21~.");

section("Match the units and round last",amount,4,[36,42],"Remove mismatched units before dividing and keep full precision until the requested final step.",
  ["Use one unit","For 120 g as a percentage of 1.5 kg, first convert 1.5 kg to 1500 g. Now ~100\\times120/1500=8~. The ratio has no remaining unit."]);
ask("Two measures of length","What percentage of 2.4 metres is 42 centimetres?","pcShare",[42,240],17.5,
  "Use centimetres in both positions.","The reference length is 240 cm. The fraction is ~42/240=7/40~.","The percentage is ~100\\times7/40=17.5\\%~.");
ask("Compare a serving","A serving weighs 315 g. The whole dish weighs 1.8 kg. What percentage of the dish is the serving?","pcShare",[315,1800],17.5,
  "Convert the kilograms to grams.","There are 1800 g in 1.8 kg.","The percentage is ~100\\times315/1800=17.5\\%~.");
ask("An hour and a quarter","How much is 18 minutes as a percentage of 1 hour 15 minutes?","pcShare",[18,75],24,
  "Convert the whole duration into minutes.","The duration is ~60+15=75~ minutes.","The share is ~100\\times18/75=24\\%~.");
ask("A split litre","A bottle contains 1.25 litres of a solution. The active liquid is 6% of this volume. Give the active volume in millilitres.","pcAmount",[1250,6],75,
  "Use 1000 ml per litre.","The total is 1250 ml. One per cent is 12.5 ml.","Six per cent is ~6\\times12.5=75~ ml.");
ask("Avoid rounding the fraction","A gymnast earns 29 out of 36 marks. What is the percentage score to one decimal place?","pcShare",[29,36],80.6,
  "Use the calculator expression with both original counts.","Compute ~100\\times29/36=80.555\\ldots~.","The percentage rounds to 80.6%. Rounding the fraction to 0.81 first would give 81%.");
ask("An accuracy instruction","Express 7 out of 93 as a percentage to three significant figures.","pcShare",[7,93],7.53,
  "The first non-zero digit is the units digit.","The calculation gives ~7.52688\\ldots\\%~.","The fourth significant digit is 6, so the result is 7.53%.");
ask("A calculator display","A calculator shows 0.416666667 for 25 divided by 60. Give the corresponding percentage to two decimal places.","pcShare",[25,60],"41.67",
  "Multiply the full value by 100 before rounding.","The exact percentage is ~41.666\\ldots\\%~.","To two decimal places this is 41.67%.","precision");

// 43–80 · Percentage change
section("Use the starting amount",change,4,[48],"Find a change first and then compare it with the correct original amount.",
  ["Different denominators","An increase from 40 to 50 is 10 on a base of 40, hence 25%. Returning from 50 to 40 is a decrease of 10 on a base of 50, hence 20%."]);
ask("A longer route","A walking route grows from 48 km to 60 km. Find the percentage increase.","pcChange",[48,60],25,
  "Use the old route as the reference.","The extra distance is 12 km. Divide this by 48.","The increase is ~100\\times12/48=25\\%~.");
ask("The return route","A route is shortened from 60 km to 48 km. Give the percentage decrease as a positive number.","pcChange",[60,48],20,
  "The original length is now 60 km.","The reduction is 12 km out of 60.","The percentage decrease is 20%. The signed change would be −20%.");
ask("A higher score","A weekly score rises from 64 to 72. What is the percentage increase?","pcChange",[64,72],12.5,
  "Compare eight points with the old score.","The relative change is ~8/64=1/8~.","The increase is 12.5%.");
ask("Signed change","The number of daily visitors falls from 125 to 105. Give the signed percentage change.","pcChange",[125,105],-16,
  "Use the final value minus the original value.","The signed change is ~105-125=-20~. The base is 125.","The result is ~100\\times(-20)/125=-16\\%~.");
ask("A fixed fee","A fee is 75 dollars both before and after a review. What is the percentage change?","pcChange",[75,75],0,
  "The change is the difference between the values.","The difference is zero and the starting value is positive.","Zero divided by 75 gives a change of 0%.");
ask("More than a doubling","A garden produces 18 melons one season and 45 the next. What is the percentage increase?","pcChange",[18,45],150,
  "The new amount is not the amount gained.","There are 27 extra melons on a base of 18.","The increase is ~100\\times27/18=150\\%~. The new total is 250% of the old.");
ask("The van is empty","A vehicle’s load falls from 860 kg to zero. What percentage of the original load is removed?","pcChange",[860,0],100,
  "Compare the amount removed with the original load.","All 860 kg have been removed.","The decrease is 100%. The final amount is 0% of the original.");
ask("No starting base","A new club grows from zero members to 18. Why is the ordinary percentage increase undefined?","pcChange",[1,18],"The calculation would divide by zero",
  "Write the formula using the original membership. The model allows positive starting values only.","The increase in members is 18, but the requested relative increase uses a base of zero.","A relative change would require division by zero. Report the gain of 18 members.",["Membership is discrete","The calculation would divide by zero","The result is always 100%"]);
ask("A change in units","A delivery time falls from 2 hours to 96 minutes. By what percentage has it decreased?","pcChange",[120,96],20,
  "Use the original time in minutes.","The time falls by 24 minutes from an original 120 minutes.","The percentage decrease is ~100\\times24/120=20\\%~.");
ask("Round the increase","A library adds books, increasing its stock from 350 to 396. Find the percentage increase to one decimal place.","pcChange",[350,396],13.1,
  "Find how many books were added.","The increase is 46 books, so calculate ~100\\times46/350=13.142857\\ldots~.","The percentage increase is 13.1% to one decimal place.");

section("Apply a multiplier",change,4,[55,59],"Distinguish a change by a percentage from a final value given as a percentage.",
  ["Keep or add","Increasing 180 by 12% gives ~180\\times1.12=201.6~. Reducing it by 12% gives ~180\\times0.88=158.4~. The change has magnitude 21.6 either way."]);
ask("Read a discount","A shop reduces a price by 32%. Which multiplier gives the price payable?","pcMultiplier",[100,-32],.68,
  "Find the percentage retained.","The buyer pays ~100\\%-32\\%=68\\%~ of the original.","The multiplier is 0.68.");
ask("Read an increase","Which multiplier increases a quantity by 4.5%?","pcMultiplier",[200,4.5],1.045,
  "Convert 4.5% to a decimal.","The additional fraction is 0.045.","Keep the whole and add the change. The multiplier is 1.045.");
ask("Include the tax","A bicycle costs 360 dollars before a 7.5% tax. Find the full amount payable in dollars.","pcMultiplier",[360,7.5],387,
  "Include the original 100%.","Multiply 360 by 1.075 or calculate a tax of 27 dollars.","The payment is ~360+27=387~ dollars.");
ask("A lower price","A jacket priced at 96 dollars has a 35% discount. Find the sale price in dollars to two decimal places.","pcMultiplier",[96,-35],"62.40",
  "The remaining share is 65%.","Compute ~96\\times0.65=62.4~.","The sale price is 62.40 dollars. The discount itself is 33.60 dollars.","precision");
ask("Change the mass","A sample of 320 g loses 12.5% of its mass. Find the final mass in grams.","pcMultiplier",[320,-12.5],280,
  "One eighth of the sample is lost.","The loss is ~320/8=40~ g.","The final mass is 280 g. This is ~0.875\\times320~.");
ask("An additional 125%","A project starts with 80 volunteers. Attendance increases by 125%. How many volunteers are there now?","pcMultiplier",[80,125],180,
  "Distinguish an increase by 125% from a total of 125%.","The increase alone is ~80\\times1.25=100~ volunteers.","The final number is ~80\\times2.25=180~.");
ask("By or to?","Plan A increases an allowance of 240 by 20%. Plan B reduces it to 20% of the original. Give the final values for A then B.","pcMultiplier",[240,20],[288,48],
  "For A, keep 120%. For B, keep only 20%.","Use ~240\\times1.2~ and ~240\\times0.2~.","The allowances are 288 and 48. Set the change to −80% for B.","ordered");
ask("What did the machine do?","A machine multiplies every input by 0.735. Find the percentage reduction.","pcMultiplier",[200,-26.5],26.5,
  "Compare the multiplier with 1.","The machine keeps 73.5% of each input.","It removes ~100\\%-73.5\\%=26.5\\%~.");
ask("Choose the estimate","A bill of 398 dollars rises by 9.5%. Which is the best estimate of the new bill?","pcMultiplier",[398,9.5],"440 dollars",
  "Use a round base and a nearby rate.","Estimate an increase of 10% on 400. The increase is about 40.","The bill is about 440 dollars. The exact amount is 435.81 dollars.",["40 dollars","360 dollars","404 dollars","440 dollars"]);
ask("Separate change and final value","An amount of 750 rises by 6%. Enter the increase followed by the new amount.","pcMultiplier",[750,6],[45,795],
  "One multiplier is 0.06 and the other is 1.06.","The increase is ~750\\times0.06=45~.","The final value is ~750+45=795~. Enter 45 then 795.","ordered");

section("Points or per cent?",points,3,[63,69],"Explain the difference between a gap in percentage points and a relative percentage change.",
  ["One change, two units","A pass rate moving from 40% to 50% rises by 10 percentage points. Relative to 40%, that rise is ~10/40\\times100\\%=25\\%~."]);
ask("A 60% starting rate","Participation rises from 60% to 75%. Give the rise in percentage points followed by the relative percentage increase.","pcPoints",[60,75],[15,25],
  "Only the second result needs division by the starting rate.","Subtract to obtain 15 points. Compare this gap with 60.","The increase is 15 percentage points or 25% relative to the original rate.","ordered");
ask("A drop in errors","A defect rate falls from 8% to 6%. How many percentage points has it fallen?","pcPoints",[8,6],2,
  "Use the size of the direct gap.","The new rate is two points below the old rate.","The fall is 2 percentage points.");
ask("A relative drop","A defect rate falls from 8% to 6%. What is the relative decrease as a percentage?","pcPoints",[8,6],25,
  "The two-point fall must be compared with the original eight.","The relative fall is ~2/8=1/4~.","The rate has fallen by 25% of its original value.");
ask("Same gap, different meaning","Rate A grows from 10% to 15%. Rate B grows from 50% to 55%. Which has the greater relative increase?","pcPoints",[10,15],"Rate A",
  "Both changes are five percentage points.","For A, ~5/10=50\\%~. For B, ~5/50=10\\%~.","The lower starting base gives A the larger relative increase.",["Rate A","Rate B","They are equal"]);
ask("Lost market share","A service’s market share goes from 45% to 36%. Give the signed point change, then the signed relative percentage change.","pcPoints",[45,36],[-9,-20],
  "Use the final rate minus the initial rate.","The point change is ~36-45=-9~. Divide by 45 for the relative change.","The answers are −9 points and −20%.","ordered");
ask("The new pass rate","A pass rate of 72% increases by 6 percentage points. Give the new rate as a percentage.","pcPoints",[72,78],78,
  "An increase measured in points is added directly.","Combine 72 points with another 6.","The pass rate becomes 78%.");
ask("A relative improvement","The pass rate starts at 72% and rises by 6% of its starting value. What is the new pass rate as a percentage?","pcMultiplier",[72,6],76.32,
  "This change is relative to 72.","The increase is ~72\\times0.06=4.32~ percentage points.","The new rate is ~72+4.32=76.32\\%~.");
ask("Is the headline right?","A rate rises from 12% to 18%. Which two statements are true?","pcPoints",[12,18],"Up 6 percentage points|Up 50% relative to the start",
  "Find the absolute gap first, then its fraction of 12.","The gap is six percentage points. Six is half of twelve.","The rise is 6 percentage points or 50% of the original rate.",["Up 6 percentage points","Up 6% relative to the start","Up 50% relative to the start","Up 50 percentage points"]);

section("Extended · Successive changes",successive,5,[71,76],"Track the changing base. Multiply successive factors before finding the overall change.",
  ["Opposite rates","A rise of 25% followed by a fall of 25% multiplies by ~1.25\\times0.75=0.9375~. The final value is 93.75% of the start."]);
ask("Does the price return?","A price of 150 rises by 20%, then falls by 20% of the new price. Find the final price.","pcTwice",[150,20,-20],144,
  "Calculate the second change on the increased base.","The first change gives 180. The reduction now removes 36.","The final price is 144. It is below the starting price.");
ask("A double discount","A 240 dollar item is reduced by 10% and then by a further 25%. Find the amount paid in dollars.","pcTwice",[240,-10,-25],162,
  "Use the two remaining proportions.","The first price is 216 dollars. The second multiplier is 0.75.","The final price is ~216\\times0.75=162~ dollars.");
ask("The single discount","What single percentage reduction matches discounts of 10% and then 25%?","pcTwice",[100,-10,-25],32.5,
  "Start with a convenient base of 100.","The retained multiplier is ~0.90\\times0.75=0.675~.","Keeping 67.5% means a reduction of 32.5%.");
ask("A tax after a discount","A ticket costs 80 dollars. A 15% reduction is followed by 5% tax on the reduced price. Find the final cost in dollars to two decimal places.","pcTwice",[80,-15,5],"71.40",
  "Reduce the amount before applying the tax.","The reduced price is 68 dollars. The tax is ~0.05\\times68=3.4~ dollars.","The total is 71.40 dollars.","precision");
ask("Two rises","A population is modelled by a rise of 10% followed by a rise of 12%. What overall percentage increase does the model predict?","pcTwice",[100,10,12],23.2,
  "Multiply the two growth factors.","The product is ~1.10\\times1.12=1.232~.","The overall increase is 23.2%. The second rise acts on a larger base.");
ask("Recover after a loss","An amount falls by 20%. What percentage increase of the new amount restores the original?","pcTwice",[100,-20,20],25,
  "Use 100 as the starting amount and find the new base.","The amount falls to 80. The required increase is 20 on a base of 80.","The required rate is ~100\\times20/80=25\\%~. Set the second rate to check.");
ask("Return after a rise","A wage rises by 25%. By what percentage must the new wage decrease to return to the previous amount?","pcTwice",[100,25,-25],20,
  "Use the new wage as the base for the reduction.","A starting value of 100 becomes 125. The reduction must be 25.","The decrease is ~100\\times25/125=20\\%~.");
ask("The order of changes","A 30% rise and a 10% fall are applied to a price, with no intermediate rounding. Which value is always unchanged when the order is reversed?","pcTwice",[200,30,-10],"Final price",
  "Compare the products of the two multipliers.","The factors are 1.3 and 0.9. Their product is 1.17 in either order.","The final price agrees even though the intermediate prices differ.",["Intermediate price","Final price","Amount of the rise"]);
ask("A signed result","A value rises by 15% and then falls by 20%. Give the signed overall percentage change.","pcTwice",[100,15,-20],-8,
  "Compare the final multiplier with one.","The product is ~1.15\\times0.8=0.92~.","The change is ~100(0.92-1)=-8\\%~.");
ask("A second reduction","An item priced at 500 is reduced by 20% and then again. It now costs 340. What percentage reduction was made at the second step?","pcTwice",[500,-20,0],15,
  "First work out the price just before the second reduction.","The first reduction takes the price to 400. The next reduction is 60.","As a share of 400, the second reduction is ~100\\times60/400=15\\%~.");

// 81–113 · Reverse percentages and interest
section("Extended · Undo the change",reverse,5,[81,86],"Identify the multiplier from the description. Find the original, then check by applying the change again.",
  ["Undo a reduction","A coat costs 72 dollars after a 20% discount. The price is 80% of the original. Use ~72/0.8=90~ dollars, then check ~90\\times0.8=72~."]);
ask("A reduced fare","A ticket costs 51 dollars after a 15% discount. Find the price in dollars before the discount.","pcUndo",[51,-15],60,
  "The new fare is 85% of the original.","Divide the final amount by 0.85.","The original price was 60 dollars. A discount of 9 dollars leaves 51.");
ask("Tax included","A bill of 378 dollars includes 8% tax. What was the amount before tax, in dollars?","pcUndo",[378,8],350,
  "The final amount represents 108%.","Write ~1.08x=378~.","The original bill was ~378/1.08=350~ dollars.");
ask("Recover the discount amount","A bag costs 84 dollars after a 30% reduction. How many dollars were taken off the original price?","pcUndo",[84,-30],36,
  "The reduction is based on the original price.","The original is ~84/0.70=120~ dollars.","Subtract the sale price from the original to get 36 dollars.");
ask("A repaired reading","A reading increased by 12.5% to 162. Find its original value.","pcUndo",[162,12.5],144,
  "The new value is nine eighths of the old value.","Divide by ~9/8~ or multiply the new value by ~8/9~.","The original is ~162\\times8/9=144~.");
ask("Find the missing stock","A store has 221 items left after selling 35% of the original stock. How many items did it have at first?","pcUndo",[221,-35],340,
  "The remaining stock is 65%.","Find 1% using ~221/65=3.4~.","Multiply by 100. The original stock was 340 items.");
ask("Choose two reverse methods","After a rise of 15%, a club has 184 members. Select both expressions that give the earlier membership.","pcUndo",[184,15],"184 ÷ 1.15|184 ÷ 115 × 100",
  "A total of 184 represents 115%.","Either divide by the multiplier or find 1% and then 100%.","Both methods give 160 members. Subtracting 15% of 184 would use the wrong base.",["184 × 0.85","184 ÷ 1.15","184 ÷ 115 × 100","184 ÷ 0.85"]);
ask("Undo a large rise","A quantity increases by 125% to 450. What was its original value?","pcUndo",[450,125],200,
  "An increase of 125% makes the result 225% of the original.","The multiplier is 2.25.","Dividing 450 by 2.25 gives 200.");
ask("A percentage of a percentage","A 20% discount is followed by 10% tax. The final price is 132 dollars. Find the original price in dollars.","pcTwice",[100,-20,10],150,
  "Multiply the two forward factors before undoing them.","The overall multiplier is ~0.8\\times1.1=0.88~.","The starting price is ~132/0.88=150~ dollars. Check the two steps, 120 then 132.");
ask("A percentage profit","A trader sells a lamp for 156 dollars, making a 30% profit on its cost. Find the profit in dollars.","pcUndo",[156,30],36,
  "The selling price represents 130% of the cost.","The cost is ~156/1.3=120~ dollars.","The profit is the difference, ~156-120=36~ dollars.");
ask("Why a subtraction fails","A value increases by 40% to 98. A pupil tries to recover the original by taking 40% off 98. What is the correct original value?","pcUndo",[98,40],70,
  "The two percentages use different bases.","The forward multiplier is 1.4. Undo it by dividing 98 by 1.4.","The original is 70. Subtracting 40% of 98 would give 58.8 instead.");

section("Simple interest",simple,5,[91,95],"Calculate interest on the original deposit and rearrange the formula for an unknown rate, time or principal.",
  ["Interest and balance","At 4% simple interest per year, a 750 dollar deposit earns 30 dollars each year. After three years the interest is 90 dollars and the balance is 840 dollars."]);
ask("Fixed annual earnings","A deposit of 900 dollars earns 6% simple interest per year. Find the interest earned in one year, in dollars.","pcGrowth",[900,6,1],54,
  "Multiply the deposit by the annual decimal rate.","The annual rate is 0.06.","Annual interest is ~900\\times0.06=54~ dollars.");
ask("Interest alone","A school fund holds 1400 dollars at 3.5% simple interest per year for four years. How much interest in dollars is earned?","pcGrowth",[1400,3.5,4],196,
  "The same amount is added each year.","One year earns ~1400\\times0.035=49~ dollars.","Four years earn ~4\\times49=196~ dollars.");
ask("Balance after five years","A deposit of 640 dollars earns 2.5% simple interest each year. What is its balance in dollars after five years?","pcGrowth",[640,2.5,5],720,
  "Add the original deposit to the interest.","The interest is ~640\\times0.025\\times5=80~ dollars.","The balance is ~640+80=720~ dollars.");
ask("Nine months","Simple interest is proportional to time. Find the interest in dollars on 1800 dollars at 8% per year for nine months.","pcAmount",[1800,8],108,
  "Express nine months in years.","Annual interest is 144 dollars. Nine months is ~9/12~ of a year.","The interest is ~144\\times9/12=108~ dollars.");
ask("Unknown annual rate","A deposit of 1200 dollars earns 216 dollars in three years at simple interest. Find the annual percentage rate.","pcGrowth",[1200,4,3],6,
  "Divide the interest by the number of years first.","The annual interest is 72 dollars. Divide this by the deposit.","The rate is ~100\\times72/1200=6\\%~ per year. Adjust the lab rate to verify.");
ask("How many years?","A deposit of 1500 dollars earns 4% simple interest per year. How many years are needed for the interest to reach 300 dollars?","pcGrowth",[1500,4,1],5,
  "Find the annual interest, then count equal annual amounts.","Interest accrues at 60 dollars per year.","The required time is ~300/60=5~ years.");
ask("Find the deposit","A deposit earns 135 dollars in three years at 5% simple interest per year. How many dollars were deposited?","pcGrowth",[1000,5,3],900,
  "The total interest is 15% of the deposit.","The interest is ~P\\times0.05\\times3=0.15P~.","The original deposit is ~135/0.15=900~ dollars.");
ask("Start with the balance","After four years at 3% simple interest per year, an account has 1344 dollars. No other payments are made. Find the original deposit in dollars.","pcGrowth",[1000,3,4],1200,
  "The balance contains 100% of the original plus four annual payments.","The balance is 112% of the starting deposit.","Divide 1344 by 1.12 to obtain 1200 dollars.");
ask("A year and a half","At 7% per year simple interest, how much interest in dollars does 420 dollars earn in 18 months? Give two decimal places.","pcAmount",[420,7],"44.10",
  "Use 1.5 years.","Annual interest is 29.40 dollars. Six more months earn 14.70 dollars.","The total interest is 44.10 dollars.","precision");
ask("Check the model","Which quantity is fixed when a deposit earns simple interest at a constant rate with no extra payments?","pcGrowth",[1200,5,5],"The interest added each year",
  "Identify the base used in every year.","The interest is calculated from the original principal each time.","Annual interest is fixed. The balance grows by that same amount each year.",["The account balance","The interest added each year","The total interest earned so far"]);

section("Annual compounding",compound,5,[101,105],"Use the current balance for each year, retain full precision and separate the final amount from the interest.",
  ["Compound for two years","A deposit of 300 dollars at 10% compound interest reaches 330 dollars after one year and 363 dollars after two. The interest earned is 63 dollars, including 3 dollars earned on earlier interest."]);
ask("A second year of interest","A deposit of 800 dollars earns 5% compound interest annually. Find the balance in dollars after two years.","pcGrowth",[800,5,2],882,
  "Use the balance at the end of year one for year two.","The first year gives 840 dollars. The next year adds 42 dollars.","The final balance is ~800\\times1.05^2=882~ dollars.");
ask("Interest in year two only","A deposit of 800 dollars earns 5% per year compounded annually. How many dollars of interest does it earn during the second year alone?","pcGrowth",[800,5,2],42,
  "The second year starts with 840 dollars.","Apply the annual rate to 840.","The second year earns ~0.05\\times840=42~ dollars.");
ask("Three years, one calculation","A deposit of 1200 dollars earns 4% annual compound interest. Give the balance after three years in dollars to the nearest cent.","pcGrowth",[1200,4,3],"1349.84",
  "Use the growth multiplier three times.","The balance is ~1200\\times1.04^3=1349.8368~.","Round at the end to 1349.84 dollars.","precision");
ask("Subtract the principal","Calculate the total interest on 500 dollars at 6% per year compounded annually for three years. Give dollars to the nearest cent.","pcGrowth",[500,6,3],"95.51",
  "The final balance includes the initial 500 dollars.","The balance is ~500\\times1.06^3=595.508~ dollars.","Subtract 500 and round the interest to 95.51 dollars.","precision");
ask("The half-cent case","An account starts with 1600 dollars and earns 2.5% annual compound interest. Round the balance after three years to the nearest cent, rounding an exact half cent upwards.","pcGrowth",[1600,2.5,3],"1723.03",
  "Keep the multiplier 1.025 without rounding.","The exact balance is ~1600\\times1.025^3=1723.025~ dollars.","The balance lies halfway between 1723.02 and 1723.03 dollars, so round up to 1723.03.","precision");
ask("Compare four years","At 3% per year on 850 dollars, how many more dollars does annual compound interest produce than simple interest after four years? Give two decimal places.","pcGrowth",[850,3,4],"4.68",
  "Compare the balances for the same time period.","The simple balance is 952 dollars. The compound balance is ~850\\times1.03^4=956.6824885~ dollars.","The gap rounds to 4.68 dollars.","precision");
ask("When do the lines separate?","A positive deposit earns a positive annual rate. With no extra payments and before rounding, after how many complete years do simple and annual compound balances first differ?","pcGrowth",[400,10,1],2,
  "Compare the amounts used as the base in the first and second years.","Both earn interest on the same amount during year one. In year two, the compound calculation includes year one’s interest.","The first difference appears at the end of year two.");
ask("Check a power key","Calculate the balance in dollars on 2500 dollars at 3.2% compound interest per year for five years. Round to the nearest cent.","pcGrowth",[2500,3.2,5],"2926.43",
  "The annual multiplier is 1.032.","Enter ~2500\\times1.032^5~. The display begins 2926.432…","The balance rounds to 2926.43 dollars.","precision");
ask("Interpret the gap","A deposit of 750 dollars earns 4% per year. What is the difference in dollars between compound and simple interest after two years? Give two decimal places.","pcGrowth",[750,4,2],"1.20",
  "In year two the compound account earns interest on the previous interest.","One year earns 30 dollars. The extra interest in year two is 4% of 30.","The difference is 1.20 dollars.","precision");

section("Decide what is known",reverse,4,[113],"Choose the appropriate model. State which amount represents the original 100% before checking the result.",
  ["A fixed rate or a fixed amount?","An annual addition of 25 dollars is linear. Repeated 5% growth gives larger additions as the balance rises. Check at least two years before distinguishing the models."]);
ask("Extended · One item, two descriptions","A coat is sold at 80% of its original price for 112 dollars. What was the original price in dollars?","pcUndo",[112,-20],140,
  "Identify the paid fraction of the original.","The 112 dollars represent 80% of the starting price.","The original price is ~112/0.8=140~ dollars.");
ask("Extended · Compare two offers","One offer takes 15% off 200 dollars. Another takes 10% off, followed by 5% off the reduced price. How many dollars cheaper is the better offer? Give two decimal places.","pcTwice",[200,-10,-5],"1.00",
  "Compare the final prices, keeping the bases distinct.","The first price is 170 dollars. The second is ~200\\times0.9\\times0.95=171~ dollars.","The single discount is better by 1.00 dollar.","precision");
ask("Detect the rule","An account with no extra payments has balances of 600, 630 and 661.50 dollars at equally spaced yearly checks, starting with the deposit. Which rule fits?","pcGrowth",[600,5,2],"5% annual compound interest",
  "Compare both the yearly additions and the ratios.","The additions are 30 and 31.50 dollars. Each new balance is 1.05 times the previous one.","A constant 5% applied to the changing balance fits both years.",["5% annual compound interest","5% simple interest","A fixed 31.50 dollars each year"]);
ask("Compare the interest earned","A deposit of 3000 dollars earns 4% per year for three years. Give the simple interest earned and the compound interest earned in dollars, in order, each to the nearest cent.","pcGrowth",[3000,4,3],[360,374.59],
  "Remove the deposit if you start with the balances.","Simple interest is ~3000\\times0.04\\times3=360~ dollars. Compound interest is ~3000(1.04^3-1)=374.592~ dollars.","The two amounts earned are 360.00 and 374.59 dollars.","ordered");

section("Exit check",change,5,[114,115,116],"Check a comparison, identify the correct base after a reduction and separate interest from the balance.");
ask("Exit · One unit first","What percentage of 1.6 kg is 280 g?","pcShare",[280,1600],17.5,
  "Convert 1.6 kg into grams.","The reference is 1600 g.","The share is ~100\\times280/1600=17.5\\%~.");
ask("Exit · Extended reverse change","A ticket costs 69 dollars after a 25% reduction. Find its original price in dollars.","pcUndo",[69,-25],92,
  "The amount paid represents 75% of the original.","Divide the new price by 0.75.","The original was 92 dollars. Its 25% discount is 23 dollars.");
ask("Exit · Compound interest","A deposit of 960 dollars earns 5% annual compound interest for two years. Give only the interest earned in dollars to two decimal places.","pcGrowth",[960,5,2],"98.40",
  "Calculate the final balance before subtracting the original amount.","The balance is ~960\\times1.05^2=1058.40~ dollars.","The interest is 98.40 dollars.","precision");

export const percentagesDeck=assemble(course[27],groups,cards,{model:"pcTwice",seed:[100,20,-20]},{
  hook:"A price rises by 20% and falls by 20% the following week. Has it returned to its starting point? Try two different starting prices and explain the pattern.",
  objective:"Connect percentages to fractions and decimals, compare quantities, calculate changes and interest, and work backwards from a known result.",
  success:"I can identify the 100% base, use a multiplier in the correct direction, distinguish a rate from a point difference and round only the final value.",
  codes:"C1.4 / E1.4 · C1.13 / E1.13 · C1.9 / E1.9 · C1.14 / E1.14",
  homework:"Choose a starting price and compare two successive reductions of 10% with one reduction of 20%. Explain the difference. Then compare a 600 dollar deposit at 5% simple and annual compound interest over three years. Record the interest and the balance separately.",
  examples,
  notes:[
    ["Per hundred","A rate of ~r\\%~ means ~r/100~. To express a comparison as a percentage, match units first, divide by the reference and multiply by 100."],
    ["Extended · Recurrence","Move the decimal point until two multiples have matching infinite tails. Subtract and solve for the original fraction."],
    ["Change","Use the original value in the denominator. Subtract two percentage rates to give a difference in percentage points."],
    ["Multipliers","Use ~1+r/100~ for an increase and ~1-r/100~ for a reduction. Extended calculations use the product of successive factors or divide by the factor to undo a change."],
    ["Simple interest","With principal ~P~, annual percentage rate ~r~ and time ~t~ in years, interest is ~Prt/100~. Add the principal to find the balance."],
    ["Compound interest","For ~n~ complete years with annual compounding, the balance is ~P(1+r/100)^n~. Subtract the principal to find the interest."],
    ["Accuracy","Keep unrounded values until the last calculation. Check the size of the result and round to the requested accuracy. Use two decimal places for dollars and cents."]
  ]
});
