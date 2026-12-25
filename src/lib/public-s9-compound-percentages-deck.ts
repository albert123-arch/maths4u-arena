import {assemble,type Model} from "./public-lesson";
import {lowerLessons} from "./public-lower-lessons";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<Model>();
const reader="lower-0862-s9-compound-percentages";

const growth="s9CompoundPath",bar="pcMultiplier",undo="pcUndo",chain="s8ChangeChain";
const target=(p:number,r:number,n:number,t:number)=>[p,r,n,1,0,0,t,0];
const banks=(n:number)=>[1200,5,n,1,6,1,1800,0];
const period=(k:number)=>[1500,8,3,k,8,2,2000,0];
const money=" Give the amount in dollars to the nearest cent. Round only at the end.";
section("Find the multiplier",reader,9,[1,2,4,6],
  "Convert a percentage change to the fraction of the old amount retained. For an increase add the decimal rate to 1. For a decrease subtract it from 1. Each repeated change acts on the latest amount.",
  ["Two increases","A club has 250 members. Two increases of 20% give ~250\\times1.2^2=360~. In the second period 60 join, compared with 50 in the first."]);
ask("Keep the base","What single decimal multiplier increases an amount by 14%?",bar,[100,14],1.14,
  "Include the original 100%.","100% + 14% = 114%.","The fraction 114/100 is 1.14.");
ask("Retain a fraction","A material loses 7.5% of its mass. Give the decimal multiplier for the remaining mass.",bar,[200,-7.5],0.925,
  "Subtract the lost percentage from 100%.","The material retains 92.5%.","92.5 ÷ 100 = 0.925.");
ask("A bar longer than one","The new price is 1.32 times the old price. By what percentage did it rise?",bar,[150,32],32,
  "Find the part beyond one whole bar.","1.32 − 1 = 0.32.","0.32 of the original is a 32% increase.");
ask("A smaller reading","A tank contains 640 litres. A filter removes 15% of the water. How many litres remain?",bar,[640,-15],544,
  "Keep 85% of the contents.","Multiply 640 by 0.85.","The result is 544 litres. The removed 96 litres account for the rest.");
ask("Repeated reductions","Each of two stages removes 10% of what enters that stage. What overall percentage of the original is removed?",chain,[100,-10,-10,0,0],19,
  "Follow the amount left.","The fraction retained is 0.9 × 0.9 = 0.81.","81% remains and 19% is removed.");
ask("Rainwater loss","A barrel starts with 500 litres. Each day 8% of the remaining water evaporates. Find the amount left in litres after two days.",chain,[500,-8,-8,0,0],423.2,
  "Keep 92% twice.","The first day leaves 460 litres.","460 × 0.92 = 423.2 litres.");

section("Compare two savings models",reader,12,[7,8,11,12,13],
  "In these models there are no fees or withdrawals. Simple interest adds the same fraction of the initial amount each year. Compound interest applies the rate to the current balance. Distinguish the balance from the interest earned.",
  ["Interest on interest","At 10% on 800 dollars, simple interest gives 80 dollars each year. Compounding gives 80 then 88 in the first two years, since the second year begins with 880 dollars."]);
const accounts="Two accounts each start with 1200 dollars. A earns 5% compound interest annually. B earns 6% simple interest annually. ";
ask("A fixed annual amount",accounts+"How many dollars does B earn in each year?",growth,banks(1),72,
  "The base for B never changes.","Multiply 1200 by 6/100.","The interest added each year is 72 dollars.");
ask("Different second years",accounts+"How much interest does A earn in year 2 alone? Give dollars.",growth,banks(2),63,
  "Find the balance entering the second year.","A begins year 2 with 1200 × 1.05 = 1260.","The new interest is 1260 × 0.05 = 63 dollars.");
ask("Compound balance",accounts+"Find the balance of A after 3 years."+money,growth,banks(3),1389.15,
  "The growth factor is used three times.","The balance after two years is 1323 dollars.","Multiply once more by 1.05 to obtain 1389.15 dollars.");
ask("Simple interest total",accounts+"Find B’s total interest, excluding the deposit, over 3 years. Give dollars.",growth,banks(3),216,
  "How much is added each year?","B adds 72 dollars annually.","Three equal additions total 216 dollars. The balance would be 1416 dollars.");
ask("A short comparison",accounts+"After 3 years how much more money is in B than A?"+money,growth,banks(3),26.85,
  "Compare balances at the same date.","B contains 1416 dollars and A contains 1389.15.","Subtract to get 26.85 dollars.");
ask("Check the long term",accounts+"Leave both untouched for 12 years. By how much does A now exceed B?"+money,growth,banks(12),91.03,
  "Compare a power with repeated equal additions.","A has ~1200(1.05)^{12}~ dollars and B has 1200 + 12 × 72 = 2064.","Subtract before rounding. The excess is 91.03 dollars.");
ask("When does the lead change?",accounts+"Find the first complete year when A is strictly ahead. Use the graph and check the neighbouring balances.",growth,banks(6),9,
  "Test successive years until the sign of the gap changes.","After 8 years A has 1772.95 dollars to the nearest cent, just below B at 1776.","After 9 years A has 1861.59 and B has 1848. The annual gain for A increases, so this is the first crossing.");

section("Undo and combine changes",reader,13,[14,17,18,21,22],
  "To reverse a percentage change divide by the multiplier. Adding back the same percentage acts on a different base. To combine changes multiply their factors, retaining all digits during the calculation.",
  ["Undo a price cut","After a 30% reduction a tent costs 98 dollars. This is 70% of its previous price, so the original was 98 ÷ 0.7 = 140 dollars."]);
ask("Explain a power","A model gives the value after four years as ~720(0.85)^4~. Which change happens each year?",growth,target(720,-15,4,360),"A loss of 15% of the current value",
  "Read 0.85 as a fraction retained.","Each year keeps 85% of the previous value.","The lost 15% changes in size as the value falls.",["A loss of 85% of the starting value","A loss of 15% of the current value","A loss of 15 dollars"]);
ask("A sale bar","A jacket costs 160 dollars before a reduction of 25%. What is the new price in dollars?",bar,[160,-25],120,
  "Keep three quarters.","Multiply 160 by 0.75.","The price falls by 40 dollars to 120 dollars.");
ask("A rise on the new base","A price of 160 dollars falls by 25%, then rises by 25%. Find the final price in dollars.",chain,[160,-25,25,0,0],150,
  "Use the discounted price for the rise.","The reduction gives 120 dollars.","The rise adds 30 dollars, giving 150 dollars.");
ask("An exact reversal","A price is reduced by 20%. What percentage increase on the reduced amount restores the original price?",chain,[100,-20,20,0,0],25,
  "Start with 100 and look at the 80 remaining.","Recovering 20 on a base of 80 requires 20/80.","The fraction is one quarter, so increase the reduced value by 25%.");
ask("Undo a rise","After a 12.5% increase, a fee is 225 dollars. What was the original fee in dollars?",undo,[225,12.5],200,
  "The fee is now 112.5% of the original.","Divide by 1.125.","225 ÷ 1.125 = 200 dollars. One eighth of 200 is 25.");
ask("Mixed changes","A price rises by 20% then falls by 15%. Give the overall multiplier.",chain,[100,20,-15,0,0],1.02,
  "Use the two successive multipliers.","They are 1.2 and 0.85.","1.2 × 0.85 = 1.02, an overall 2% increase.");
ask("Two reductions","A bicycle costs 500 dollars. Two reductions of 20% then 10% are applied. Find the final price in dollars.",chain,[500,-20,-10,0,0],360,
  "The second percentage uses the lower price.","The first reduction leaves 400 dollars.","The second leaves 400 × 0.9 = 360 dollars.");
ask("The promotion claim","A shop advertises its successive 20% and 10% reductions as 30% off. What is the true combined discount as a percentage?",chain,[100,-20,-10,0,1],28,
  "Use a starting price of 100.","The product of the factors is 0.8 × 0.9 = 0.72.","72% remains, so the combined discount is 28%.");
ask("Recover the ticket price","After a reduction of 10% followed by one of 20%, an instrument costs 288 dollars. Find its original price in dollars.",chain,[300,-10,-20,0,0],400,
  "Divide by both factors.","The two factors have product 0.72.","288 ÷ 0.72 = 400 dollars. Check 400 × 0.9 × 0.8 = 288.");

section("Find the first crossing",reader,10,[23,24,26,28],
  "Use a table or the graph to find consecutive periods on opposite sides of the target. Check whether equality is allowed. An increasing or decreasing pattern makes it possible to justify the first qualifying period.",
  ["Check the neighbour","A culture starting at 100 grows 50% per hour. It has 225 after two hours and 337.5 in the model after three. The first complete hour above 300 is therefore hour 3."]);
ask("A population model","A wild rat population is modelled as starting at 80 and growing by 20% each month. Use the model to predict the population after three months, rounded to the nearest whole animal.",growth,target(80,20,3,200),138,
  "Carry fractions through all three months.","80 × 1.2³ = 138.24.","Round the final estimate to 138 animals.");
ask("Reach 200","The same model starts at 80 rats and increases by 20% a month. Find the first whole month when the estimate reaches at least 200. Compare unrounded values.",growth,target(80,20,4,200),6,
  "Check the months on either side of 200.","Month 5 gives 199.0656, which falls short.","Month 6 gives 238.87872. The increasing model first meets the target then.");
ask("A declining value","Equipment originally worth 900 dollars loses 12% of its current value each year. Find its value after four years."+money,growth,target(900,-12,4,450),539.73,
  "Use 0.88 per year.","Evaluate ~900(0.88)^4~.","The result is 539.725824 dollars, which rounds to 539.73.");
ask("Below half","Equipment worth 900 dollars loses 12% each year. Find the first whole year when it is worth less than half its original value.",growth,target(900,-12,4,450),6,
  "The target is 450 dollars.","After 5 years the value is about 474.96 dollars.","After 6 years it is about 417.96 dollars. The first value below 450 occurs after 6 years.");
const race="Two funds each start at 300 dollars. Fund A grows at 10% a year and B at 6% a year, both compounded annually. ";
ask("Two growth paths",race+"How much more is in A than B after 2 years?"+money,growth,[300,10,2,1,6,2,500,0],25.92,
  "Apply each rate twice.","A has 300 × 1.1² = 363 and B has 300 × 1.06² = 337.08.","A exceeds B by 25.92 dollars.");
ask("Race to a target",race+"Which complete year first takes A above 500 dollars while B remains below 500?",growth,[300,10,4,1,6,2,500,0],6,
  "Only consider years when A has passed 500.","A grows from about 483.15 at year 5 to 531.47 at year 6.","B has about 425.56 at year 6. Both conditions are first met in year 6.");

section("Change the credit interval",reader,11,[29,30,32,33,35],
  "Here a stated annual rate is split equally between credits. With m credits per year and rate r as a decimal, each period multiplies the balance by ~1+r/m~. Over t years there are mt credits. Retain all intermediate digits.",
  ["Four credits","At a nominal 12% per year credited quarterly, each quarter earns 3%. For two years the factor is ~1.03^8~. The periodic rate changes with the number of credits."]);
const deposit="Deposit 1500 dollars at a nominal annual rate of 8% for three years. Split the rate equally among the credits each year. ";
ask("Choose the quarterly factor",deposit+"Give the multiplier for one quarter.",growth,period(3),1.02,
  "There are four quarters in a year.","Divide 8% by 4 to obtain 2%.","The quarterly multiplier is 1 + 0.02 = 1.02.");
ask("One credit each year",deposit+"Find the final balance with annual compounding."+money,growth,period(1),1889.57,
  "There are three credits.","Calculate ~1500(1.08)^3~.","The result is 1889.568 dollars, or 1889.57 to the nearest cent.");
ask("Twice a year",deposit+"Find the final balance with half-yearly compounding."+money,growth,period(2),1897.98,
  "Each half year uses 4%.","Calculate ~1500(1.04)^6~.","This gives 1897.98 dollars to the nearest cent.");
ask("Four credits a year",deposit+"Find the balance with quarterly compounding."+money,growth,period(3),1902.36,
  "Use 2% for each of twelve quarters.","Evaluate ~1500(1.02)^{12}~.","The rounded balance is 1902.36 dollars.");
ask("Twelve credits a year",deposit+"Find the balance with monthly compounding."+money,growth,period(4),1905.36,
  "Use 36 months and avoid rounding the monthly rate.","Calculate ~1500(1+0.08/12)^{36}~.","The monthly calculation gives 1905.36 dollars to the nearest cent.");
ask("Explain the difference",deposit+"Why does quarterly compounding give a higher balance than annual compounding in this model?",growth,period(3),"Earlier credits themselves earn interest",
  "Trace the balance after the first quarter.","The second quarter earns 2% on the increased balance.","The same nominal rate is split, and the earlier credits earn interest before year end.",["Each quarter earns the full 8%","Earlier credits themselves earn interest","The initial deposit becomes larger"]);
ask("Extra interest",deposit+"How much extra interest does monthly compounding earn compared with annual compounding?"+money,growth,period(4),15.79,
  "The original deposits cancel in the subtraction.","Compute ~1500[(1+0.08/12)^{36}-(1.08)^3]~.","The unrounded difference is approximately 15.7876 dollars. The extra interest is 15.79 dollars.");

section("Exit check",reader,5,[36,37,38],
  "Decide which amount is the base, how many changes occur and which quantity must be reported.");
ask("Exit · Recover the original","The value after two successive 20% decreases is 384 dollars. Find the original value in dollars.",chain,[500,-20,-20,0,0],600,
  "Use the same retention factor twice.","0.8² = 0.64.","The original is 384 ÷ 0.64 = 600.");
ask("Exit · Select a period count","A nominal 6% annual rate is split equally among quarterly credits for five years. Give the rate per quarter as a percentage and the number of credits, in that order.",growth,[1000,6,5,3,6,2,1500,0],[1.5,20],
  "Split the rate but multiply the time.","6 ÷ 4 = 1.5 percent each quarter.","There are 5 × 4 = 20 quarterly credits.","ordered");
ask("Exit · First year over target","A fund starts at 480 dollars and grows by 4% each year. At the end of which year does it first exceed 600 dollars?",growth,target(480,4,3,600),6,
  "Compare complete years and keep all digits.","After 5 years the fund has about 583.99 dollars.","After 6 years it has about 607.35. The first qualifying year is year 6.");

export const compound9Deck=assemble(lowerLessons[226],groups,cards,{model:growth,seed:banks(5)},{
  hook:"Can an account paying a lower percentage each year overtake another account?",
  objective:"Calculate repeated percentage changes, compare simple and compound growth and find when a target is first reached.",
  success:"I can select the correct multiplier and time interval, reverse a change and justify a crossing with two neighbouring values.",
  codes:"9Nf.05",
  homework:"Model two accounts with the same starting amount. Let one pay 7% simple interest and the other 6% compounded annually. Predict which leads at 3 years and 15 years, then locate the first change of leader. Investigate half-yearly credits.",
  examples,notes:[
    ["Increase","Add the rate as a decimal to 1."],
    ["Decrease","Subtract the decimal rate from 1."],
    ["Reverse","Divide by the product of the multipliers."],
    ["Compound","Apply interest to the most recent balance."],
    ["Target","Test the previous period and the first one that qualifies."]
  ]
});
