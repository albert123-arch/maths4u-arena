import {assemble,type Model} from "./public-lesson";
import {lowerLessons} from "./public-lower-lessons";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<Model>();
const reader="lower-0862-s8-decimals-percentages";

section("Check your progress · six comparisons",reader,14,[1,2,3,4,5,6],"Start without the models. Name the reference quantity, decide what the question asks for and estimate the result. Use a model to test your reasoning afterwards.",
  ["One quantity, two ways to compare","A box grows from 24 to 30 cards. It gains 6 cards, or 25% of the earlier count. Reversing the comparison gives a decrease of ~6/30=20\\%~."]);
const base="s8ChooseBase",factor="s8Multiplier",changes="s8ChangeChain",offers="s8ShopChoice",charges="s8CompareCharges",tank="s8WaterLevels";
ask("Attendance","Of 420 registered visitors, 357 arrive. Give the number representing 100% and the percentage who arrive.",base,[420,357,0],[420,85],
  "Include absentees when identifying all registered visitors.","The whole is 420 people.","~357/420=17/20=85\\%~.","ordered");
ask("A different whole","A club has 360 members after gaining 60. Give the earlier number of members and the percentage increase.",base,[300,360,0],[300,20],
  "The reported total includes the new members.","There were ~360-60=300~ at the start.","The increase is ~60/300=20\\%~.","ordered");
ask("Shrink a load","A load falls from 480 kg to 342 kg. Give the absolute change in kg and the signed percentage change.",base,[480,342,0],[138,-28.75],
  "Report the distance between the values first.","The absolute change is ~480-342=138~ kg.","~100(342-480)/480=-28.75~ per cent.","ordered");
ask("New gate fee","A fee of 160 credits is reduced by 32.5%. Give the multiplier and the new fee.",factor,[160,32.5,2],[.675,108],
  "What percentage is still charged?","Pay 67.5% of the old fee, so use 0.675.","~160\\times0.675=108~ credits.","ordered");
ask("Two classes","Group A goes from 36 to 45 students. Group B goes from 32 to 40. Give the absolute increase for B and the common percentage increase.",base,[32,40,0],[8,25],
  "Compare each gain with the corresponding start.","B gains ~40-32=8~ students. A gains nine.","~8/32=9/36=1/4~, so each increase is 25%.","ordered");
ask("Two possible forecasts","An orchard produces 2400 kg this year. A favourable forecast predicts 12% more next year. A dry forecast predicts 7% less than this year. Give the two forecasts in kg, favourable first.",offers,[2400,12,2400,-7,1],[2688,2232],
  "Both forecasts begin with the same mass.","The favourable forecast is ~2400\\times1.12=2688~ kg.","The dry forecast is ~2400\\times0.93=2232~ kg.","ordered");

section("Diagnosis · repair a report",reader,12,[7,8,10,11],"Check whether a statement describes the whole amount, the change or a difference in percentage points. Give a calculation to justify each correction.",
  ["Confusing per cent and percentage points","A pass rate moves from 50% to 65%. Its increase is 15 percentage points. Relative to the old rate the increase is ~15/50=30\\%~."]);
ask("A printer setting","A print shop reduces a 280 mm image to 65% of its width. A student multiplies by 0.35. Give the correct multiplier and width in mm.",factor,[280,65,0],[.65,182],
  "Distinguish reducing to from reducing by.","The new width is 65% of the original, with multiplier 0.65.","~280\\times0.65=182~ mm. The student found the width lost.","ordered");
ask("A bonus label","A 160 g pack is labelled ‘now 145% of the old mass’. A customer expects 145% extra. Give the actual mass and the customer’s expected mass in g.",factor,[160,145,0],[232,392],
  "Translate both instructions into multipliers.","The label gives ~160\\times1.45=232~ g.","The customer expects ~160\\times2.45=392~ g, a whole extra 160 g.","ordered");
ask("Less than one per cent","A seal lets 0.35% of 6000 ml escape. A note records 210 ml lost. Give the correct loss and volume left in ml.","s8ZoomPercent",[6000,35,1],[21,5979],
  "Estimate using 1% first.","One per cent is 60 ml. The loss is ~0.35\\times60=21~ ml.","There are ~6000-21=5979~ ml left. The note records ten times the actual loss.","ordered");
ask("Water report","A 900 L tank falls from 75% full to 60% full. A report claims that 15% of the water was used. Give the loss in percentage points and the actual percentage loss of water.",tank,[900,75,60,0],[15,20],
  "The capacity is a different reference from the earlier contents.","The fall is ~75-60=15~ percentage points.","The amount used is ~15/75=20\\%~ of the earlier contents.","ordered");
ask("A zero baseline","On Monday a new shop had no orders. On Tuesday it had twelve. Which conclusion is justified?",base,[12,0,1],"The increase is 12 orders, with no defined percentage",
  "Write the fraction for the relative increase.","The number of orders rises by twelve.","There is no percentage increase from zero because the fraction would divide twelve by zero.",["The increase is 100%","The increase is 12%","The increase is 12 orders, with no defined percentage"]);

section("Design a pair of offers",reader,15,[12,13,14,16,17],"Decide which offer you would choose. Design a tie, then change just one condition to give a clear winner. Ask a partner to defend a different choice.",
  ["Savings and final prices","An item at 60 credits with 20% off saves 12, leaving 48. Another at 52 credits with 10% off saves just 5.20, leaving 46.80. A smaller saving can give a lower price."]);
const pack="A offers 480 g with 25% extra. B offers 525 g with 12% extra. The prices match. ";
ask("Extra material",pack+"Give the amounts added at A and B in grams.",offers,[480,25,525,12,1],[120,63],
  "Use only the extra fractions.","A adds ~480/4=120~ g.","B adds ~525\\times0.12=63~ g.","ordered");
ask("Choose a pack",pack+"Give the greater final mass and the difference between the final masses in grams.",offers,[480,25,525,12,1],[600,12],
  "Find both complete packs.","A gives 600 g while B gives 588 g.","The larger pack has 600 g, which is 12 g more.","ordered");
ask("Design a tie","A still offers 480 g with 25% extra. B starts with 500 g instead. Find the bonus percentage at B that ties A and the total mass in grams at B if that rate rises by one percentage point.",offers,[480,25,500,20,1],[20,605],
  "First set B’s final mass equal to 600 g.","An extra 100 g on 500 g requires 20%.","With a 21% bonus, B gives ~500\\times1.21=605~ g.","ordered");
const offer="A takes 30% off a list price and adds 18 credits for shipping. B takes 15% off the same price and ships for free. ";
ask("A low price",offer+"For a list price of 80 credits, give the two payments in A, B order.",charges,[80,-30,18,-15,0],[74,68],
  "Add shipping after the discount.","A charges ~80\\times0.70+18=74~.","B charges ~80\\times0.85=68~ credits, which is cheaper.","ordered");
ask("A decision boundary",offer+"What list price gives equal payments? What do you pay then? Give both amounts in credits.",charges,[100,-30,18,-15,0],[120,102],
  "The extra discount at A must cover the shipping cost.","The saving from 15 extra percentage points is 18 credits when the list price is ~18/0.15=120~.","Each payment is ~120\\times0.85=102~ credits. At A this is ~84+18~.","ordered");
ask("Switch the winner",offer+"At a list price of 180 credits, which seller wins and why? Create your own example where B wins.",charges,[180,-30,18,-15,0],"A wins by 9 credits",
  "Compare final payments for the first choice.","A charges ~126+18=144~. B charges 153. A wins by 9 credits.","For example, at 100 credits A charges 88 and B charges 85. All positive prices below 120 favour B.",["A wins by 27 credits","A wins by 9 credits","B wins by 9 credits","They tie"]);

section("Test a prediction",reader,13,[18,19,20,22],"First use the initial amount for both forecasts. Then update the base at each step of a single forecast. Test the prediction against an observed value.",
  ["Two months at the same rate","Start at 500. A repeated 20% increase produces 600 then 720. A fixed increase of 100 produces 600 then 700. The first step alone does not reveal the rule."]);
const plan="A channel has 1600 followers. Forecast A adds 240 each month. Forecast B grows by 15% each month. ";
ask("Agree at first",plan+"Give the two counts after one month in A, B order.",factor,[1600,15,1],[1840,1840],
  "Fifteen per cent of 1600 is 240.","A gives ~1600+240=1840~.","B gives ~1600\\times1.15=1840~.","ordered");
ask("Two months later",plan+"Give the two counts after two months in A, B order.",changes,[1600,15,15,0,0],[2080,2116],
  "Both are 1840 at the end of month one.","A gives ~1840+240=2080~.","B gives ~1840\\times1.15=2116~.","ordered");
ask("Compare with the evidence",plan+"The observed count after two months is 2100. Give the two absolute forecast errors in A, B order.",base,[2100,2116,0],[20,16],
  "Use the size of each difference from 2100.","~1600+480=2080~ is 20 below the observation.","~1600\\times1.15^2=2116~ is 16 above. B is closer this time.","ordered");
ask("Same rates in reverse","A new group starts with 1600 followers. It grows by 15% then falls by 15%. Give the final count and signed overall percentage change.",changes,[1600,15,-15,0,1],[1564,-2.25],
  "The second change applies to 1840.","~1840\\times0.85=1564~.","Losing 36 overall means ~-36/1600\\times100=-2.25~ per cent.","ordered");
ask("Reach the target again","Another group falls by 20% from 1600 members. Give its reduced count and the percentage rise required to recover immediately.",changes,[1600,-20,25,0,0],[1280,25],
  "Divide the shortfall by the new total.","~1600\\times0.8=1280~ members remain.","Restoring 320 requires ~320/1280=25\\%~.","ordered");

section("Exit · choose your method",reader,6,[23,24,25],"Find a rate, design an equal offer and make a two-step prediction.");
ask("Exit · cloth length","A roll shortens from 96 m to 78 m. Give its loss in metres and the percentage decrease.",base,[96,78,0],[18,18.75],
  "Measure the loss against 96 m.","The loss is ~96-78=18~ m.","~18/96=3/16=18.75\\%~.","ordered");
ask("Exit · matching prices","A charges 140 credits less 10%. B charges 168 credits before discount. Give A’s final price in credits and the discount percentage B needs for a tie.",offers,[140,-10,168,-10,0],[126,25],
  "Identify the saving needed at B.","~140\\times0.9=126~ credits.","B must save 42 on 168, a discount of 25%.","ordered");
ask("Exit · two stages","A fund of 1800 credits increases by 10%, then pays out 5% of its new balance. Give its final balance and the overall percentage increase.",changes,[1800,10,-5,0,0],[1881,4.5],
  "Apply the payout to the increased amount.","The balance is ~1800\\times1.1\\times0.95=1881~.","The gain is 81 on 1800, giving ~81/1800\\times100=4.5~ per cent.","ordered");

export const percentReview8Deck=assemble(lowerLessons[136],groups,cards,{model:offers,seed:[480,25,525,12,1]},{
  hook:"Can a seller offer the bigger discount and still charge you more? Give a numerical example, then explain how to make a tie.",
  objective:"Review percentage change, absolute differences and multipliers. Test offers and forecasts against quantities that matter in context.",
  success:"I can identify the base, calculate what is paid or received and justify a choice by comparing final amounts. I can test a forecast against an observation.",
  codes:"8Nf.05",
  homework:"Write an offer with a 20% discount and a fixed fee, and a second offer with a smaller discount and no fee. Find a price where they tie. Test two other prices. Give a partner only the offers and see whether your answers agree.",
  examples,notes:[
    ["Reference","Name the original amount before using a percentage change."],
    ["Change","Absolute change has the original unit. A signed percentage change shows direction."],
    ["Percentage points","Subtract the two percentages to find their difference in percentage points."],
    ["Offers","Apply the multiplier, then add any fee outside the discount."],
    ["Predictions","Update the base when repeating a percentage. Compare an observed value with both predictions."]
  ]
});
