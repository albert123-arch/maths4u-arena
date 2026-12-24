import {assemble,type Model} from "./public-lesson";
import {lowerLessons} from "./public-lower-lessons";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<Model>();
const reader="lower-0862-s8-decimals-percentages";

section("Getting started · find the whole",reader,7,[1,2,4,6,8,10],"Name the quantity that represents 100%. Estimate the size of the answer before working with a small or large percentage.",
  ["A useful split","Find 12% of 350. Ten per cent is 35 and 1% is 3.5. The required amount is ~35+2\\times3.5=42~. Check that 42 is a little more than one tenth of 350."]);
ask("Seats in a hall","There are 240 seats and 180 are occupied. Give the number representing 100% and the percentage occupied.","s8ChooseBase",[240,180,0],[240,75],
  "All seats belong to the reference group.","The whole is 240.","~180/240\\times100=75~ per cent.","ordered");
ask("A new target","A team aims for 80 points and scores 92. Give the target and then the score as a percentage of that target.","s8ChooseBase",[80,92,0],[80,115],
  "The target is the reference, even when the score goes over it.","Eighty points represent 100%.","~92/80\\times100=115~. The score is 115% of target.","ordered");
ask("Build from ten per cent","For a mass of 360 g find 10% and 15%, in grams.","pcAmount",[360,15],[36,54],
  "Find half of the first answer to get 5%.","One tenth of 360 is 36 g.","An extra 18 g gives 54 g.","ordered");
ask("Build from one per cent","For a length of 650 m find 1% and 7% in metres.","pcAmount",[650,7],[6.5,45.5],
  "Divide by one hundred first.","One per cent is 6.5 m.","Seven per cent is ~7\\times6.5=45.5~ m.","ordered");
ask("Above one whole","Give 25% and 125% of 48, in that order.","pcAmount",[48,125],[12,60],
  "Use a quarter of the number.","A quarter of 48 is 12.","One whole and a quarter give ~48+12=60~.","ordered");
ask("Magnify a fraction of one per cent","Calculate 0.25% of 7200.","s8ZoomPercent",[7200,25,0],18,
  "How many quarters make 1%?","One per cent of 7200 is 72.","A quarter of this is ~72/4=18~.");
ask("Two quantities","A tray has 18 blue pieces and 42 green pieces. Give the percentages of the total that are blue and green, in order.","pcShare",[18,60],[30,70],
  "Find the size of the entire collection.","The total is 60. Blue gives ~18/60\\times100=30~ per cent.","Green makes up the other 70%.","ordered");
ask("Compare in both directions","Give 45 as a percentage of 60 and then 60 as a percentage of 45. Give the second percentage as an exact fraction.","s8ChooseBase",[60,45,0],[75,"400/3"],
  "Change the denominator when reversing.","~45/60\\times100=75~.","~60/45\\times100=400/3~. The two reference amounts are different.","ordered");
ask("Eighths","Give 12.5% and 37.5% of 96.","pcAmount",[96,12.5],[12,36],
  "Recognise 12.5% as one eighth.","~96/8=12~.","Three eighths give ~3\\times12=36~.","ordered");
ask("Two scales","Find 0.5% and 50% of 840.","s8ZoomPercent",[840,50,0],[4.2,420],
  "Both involve halving, but the wholes differ.","Half of 1% is ~8.4/2=4.2~.","Half of the whole is 420. It is 100 times the first amount.","ordered");

section("Name the change",reader,7,[11,12,14,15,16],"Absolute change here means the size of the difference in the original units. For a signed percentage change, divide new minus original by the original and multiply by 100.",
  ["What did the price do?","A price falls from 80 credits to 68. It falls by 12 credits. The absolute change is 12 credits. The signed percentage change is ~-12/80\\times100=-15~ per cent."]);
ask("An important denominator","When a library increases its opening time from 35 to 42 hours a week, which number goes in the denominator for the percentage increase?","s8ChooseBase",[35,42,0],35,
  "Identify the hours before the change.","The increase of seven hours is compared with the original time.","Use 35 in the denominator. This gives a 20% increase.");
const change="Give the absolute change in units and the signed percentage change.";
ask("More visitors","A museum’s daily count rises from 160 to 196. "+change,"s8ChooseBase",[160,196,0],[36,22.5],
  "Compare the gain with 160.","The increase is ~196-160=36~ visitors.","~36/160\\times100=22.5~ per cent.","ordered");
ask("Less waste","Waste falls from 250 kg to 205 kg. Give the absolute change in kg and the signed percentage change.","s8ChooseBase",[250,205,0],[45,-18],
  "The size is positive. The direction is down.","The mass falls by ~250-205=45~ kg.","~(-45/250)\\times100=-18~ per cent.","ordered");
ask("Same difference, different bases","A count rises from 50 to 65 and another rises from 200 to 215. Give their percentage increases in order.","s8ChooseBase",[50,65,0],[30,7.5],
  "Each rises by 15 units.","Relative to 50, the change is ~15/50\\times100=30~ per cent.","Relative to 200, it is ~15/200\\times100=7.5~ per cent.","ordered");
const amount="Give the size of the change, then the new amount.";
ask("Increase a stock","Increase 320 by 15%. "+amount,"s8ChangeStrip",[320,15,0],[48,368],
  "Build 15% from 10% and 5%.","The extra amount is ~32+16=48~.","Adding it gives ~320+48=368~.","ordered");
ask("Decrease a stock","Decrease 320 by 15%. "+amount,"s8ChangeStrip",[320,-15,0],[48,272],
  "Calculate the size before choosing the direction.","The piece removed is ~0.15\\times320=48~.","Subtract it to get ~320-48=272~.","ordered");

section("Calculate a new quantity",reader,8,[17,19,21,24,26,29,31],"Use the original amount for one change. Add an increase and subtract a decrease. Check that the answer moves in the expected direction.",
  ["A smaller change","Reducing a 56 m length by 2.5% removes one quarter of 10%. Remove ~5.6/4=1.4~ m, leaving 54.6 m."]);
ask("Twenty per cent extra","A packet contains 375 g. A promotion adds 20%. Give the extra mass and total mass in grams.","s8ChangeStrip",[375,20,1],[75,450],
  "Find one fifth of the packet.","The extra mass is ~375/5=75~ g.","The new packet holds 450 g.","ordered");
ask("A jacket in a sale","A jacket priced at 88 credits is reduced by 25%. Give the discount and the amount paid.","s8ChangeStrip",[88,-25,0],[22,66],
  "Remove a quarter.","The discount is ~88/4=22~ credits.","Pay ~88-22=66~ credits.","ordered");
ask("A longer route","A diversion increases a 72 km route by 12.5%. Give the extra distance and total distance in km.","s8ChangeStrip",[72,12.5,0],[9,81],
  "An eighth is 12.5%.","One eighth of 72 km is 9 km.","The route is ~72+9=81~ km.","ordered");
ask("A shorter session","A 90 minute session is shortened by 30%. Give the minutes removed and the minutes remaining.","s8ChangeStrip",[90,-30,0],[27,63],
  "One tenth of 90 is nine.","Three tenths amount to 27 minutes.","The remaining time is ~90-27=63~ minutes.","ordered");
ask("Raise a capacity","A store increases its capacity of 1250 boxes by 8%. Give the extra capacity and the new capacity in boxes.","s8ChangeStrip",[1250,8,0],[100,1350],
  "One per cent of 1250 is 12.5.","Eight times 12.5 is 100.","The capacity becomes 1350 boxes.","ordered");
ask("Lower a reading","Reduce 960 by 2.5%. "+amount,"s8ChangeStrip",[960,-2.5,1],[24,936],
  "Quarter the value of 10%.","The reduction is ~96/4=24~.","The reading becomes ~960-24=936~.","ordered");
ask("Half of one per cent extra","A 3400 m cable is made 0.5% longer. Give the extra metres and the final length in metres.","s8ZoomPercent",[3400,50,1],[17,3417],
  "First find one per cent.","Half of 34 m is 17 m.","The cable now measures 3417 m.","ordered");
ask("A large increase","Increase 64 by 125%. "+amount,"s8ChangeStrip",[64,125,0],[80,144],
  "An increase of 125% adds more than the starting amount.","The increase is ~64+16=80~.","Add it to the original 64 to obtain 144.","ordered");
ask("A near-total reduction","Decrease 450 by 98%. "+amount,"s8ChangeStrip",[450,-98,0],[441,9],
  "It is quick to compute the remaining percentage first.","Two per cent remains, giving ~0.02\\times450=9~.","The change is ~450-9=441~. Enter 441 first and 9 second.","ordered");
ask("A round trip to the original","An amount of 100 rises to 125, then returns to 100. Give the percentage increase first and the size of the percentage decrease second.","s8ChooseBase",[100,125,0],[25,20],
  "Reverse the comparison before calculating the second rate.","A gain of 25 on 100 is 25%.","The loss of 25 on 125 is ~25/125\\times100=20~ per cent.","ordered");
ask("Reduce the weight","A crate weighing 48 kg becomes 37.5% lighter. Give the loss and final mass in kg.","s8ChangeStrip",[48,-37.5,0],[18,30],
  "Find three eighths of 48.","Each eighth is 6 kg. Three give 18 kg.","The remaining mass is ~48-18=30~ kg.","ordered");
ask("A little extra time","A test lasting 80 minutes is extended by 7.5%. Give the extension and the new duration in minutes.","s8ChangeStrip",[80,7.5,0],[6,86],
  "Use 5% and another 2.5%.","Four minutes and two minutes make six extra minutes.","The total becomes 86 minutes.","ordered");
ask("Twice as many","A club grows from 46 members to 92. Give the absolute increase and the percentage increase.","s8ChooseBase",[46,92,0],[46,100],
  "How large is the increase compared with the original?","The gain is 46 members.","It equals the whole starting number, so the increase is 100%.","ordered");
ask("Only one quarter remains","An amount falls from 156 to 39. Give the absolute decrease and the percentage decrease as positive numbers.","s8ChooseBase",[156,39,0],[117,75],
  "Identify the fraction left.","The loss is ~156-39=117~.","The final amount is one quarter of the start. Three quarters were removed, a 75% decrease.","ordered");
ask("A fine adjustment","A sensor reading of 2400 falls by 1.5%. "+amount,"s8ChangeStrip",[2400,-1.5,0],[36,2364],
  "Combine one per cent and half of one per cent.","The fall is ~24+12=36~.","The new reading is ~2400-36=2364~.","ordered");

section("Reverse the comparison",reader,7,[32,34,36,38,40],"For a statement about how much greater or smaller one amount is than another, the amount after the word than is the reference.",
  ["Two ways to report a difference","A is 90 and B is 120. B is ~30/90\\times100=33\\frac13~ per cent greater than A. A is ~30/120\\times100=25~ per cent smaller than B."]);
ask("Longer than a ribbon","A blue ribbon measures 63 cm and a red one measures 84 cm. To find the percentage by which red is longer than blue, which length in cm is 100%?","s8ChooseBase",[63,84,0],63,
  "Read the quantity after longer than.","The extra length is measured relative to the blue ribbon.","Use 63 cm as 100%.");
ask("Shorter than a ribbon","By what percentage is a 63 cm blue ribbon shorter than an 84 cm red one?","s8ChooseBase",[63,84,1],25,
  "Use the red length this time.","The difference is 21 cm out of 84 cm.","~21/84\\times100=25~ per cent.");
ask("State the opposite","A large container holds 50% more than a small container. What fraction of the large container does the small one hold?","s8ChooseBase",[2,3,1],"2/3",
  "Use 100 and 150 as convenient amounts.","The smaller amount is 100 out of 150.","Simplify ~100/150~ to ~2/3~.");
ask("Different starting prices","One item rises from 60 to 72 credits. Another rises from 96 to 108 credits. Give the two percentage increases.","s8ChooseBase",[60,72,0],[20,12.5],
  "The extra cost is 12 credits in each case.","For the first item ~12/60=0.20~.","For the second item ~12/96=0.125~. The increases are 20% and 12.5%.","ordered");
ask("More and less","A road is 1200 m long. A path is 1500 m long. Give the percentage by which the path is longer than the road and by which the road is shorter than the path.","s8ChooseBase",[1200,1500,0],[25,20],
  "Use the same distance difference twice.","The extra ~300/1200~ is 25% of the road length.","The shortfall ~300/1500~ is 20% of the path length.","ordered");
ask("Before and after a race","A time falls from 64 seconds to 56 seconds. Give the reduction in seconds and the percentage reduction.","s8ChooseBase",[64,56,0],[8,12.5],
  "The original time supplies the denominator.","The runner uses eight fewer seconds.","~8/64=1/8=12.5\\%~.","ordered");
ask("Compare two savings","Offer A saves 18 credits on 90. Offer B saves 18 on 120. Give the discounts as percentages of their own list prices.","pcShare",[18,90],[20,15],
  "Use the saving as the numerator both times.","~18/90\\times100=20~.","~18/120\\times100=15~. A saves the larger proportion.","ordered");
ask("Very close to the full amount","A 6400 g package loses 0.75% of its mass. Give the mass lost and the mass remaining, in g.","s8ZoomPercent",[6400,75,1],[48,6352],
  "Take three quarters of one per cent.","One per cent is 64 g. Three quarters give 48 g.","Subtract 48 g to leave 6352 g.","ordered");
ask("Nearly all removed","A filter removes 99.8% of 8500 particles. Give the number remaining and the number removed in that order.","s8ZoomPercent",[8500,20,0],[17,8483],
  "Magnify the remaining 0.2%.","One per cent is 85 particles. A fifth of that gives 17 left.","The filter removed ~8500-17=8483~ particles.","ordered");

section("Calculate and compare prices",reader,6,[41,43,46,49],"A discount is the part removed. A price paid is the amount left after the discount. Check the currency unit and report the two amounts in the requested order.",
  ["Price and saving","A 35% discount on 120 credits saves ~30\\%+5\\%~ of 120, or 42. Pay 78. A lower percentage at another store might still lead to a lower price."]);
const discount="Give the saving and the price paid in credits.";
ask("Music stand","A stand marked 180 credits is reduced by 35%. "+discount,"s8ChangeStrip",[180,-35,0],[63,117],
  "Break 35% into 30% and 5%.","The saving is ~54+9=63~.","The payment is ~180-63=117~ credits.","ordered");
ask("Notebook set","A set priced at 36 credits is reduced by 12.5%. "+discount,"s8ChangeStrip",[36,-12.5,0],[4.5,31.5],
  "Divide the price by eight.","The saving is ~36/8=4.5~.","Pay ~36-4.5=31.5~ credits.","ordered");
ask("Two independent sellers","A lamp costs 75 credits with 20% off at A. At B it costs 68 credits with 10% off. Give the two final prices in order.","s8ChangeStrip",[75,-20,0],[60,61.2],
  "The two discounts apply to different prices.","A saves ~15~ and charges 60.","B saves 6.8 and charges ~68-6.8=61.2~ credits.","ordered");
ask("Two equal prices","A poster costs 64 credits. A offers 25% off and B offers 30% off the same price. Give both prices after discount.","s8CompareCharges",[64,-25,0,-30,0],[48,44.8],
  "Compare the discounts on a shared base.","A removes ~64/4=16~, leaving 48.","B removes ~0.30\\times64=19.2~, leaving 44.8.","ordered");
ask("Small increase","A monthly fee of 150 credits rises by 6%. Give the extra charge and new monthly fee.","s8ChangeStrip",[150,6,0],[9,159],
  "One per cent costs 1.5 credits.","Six per cent costs 9 credits.","The monthly fee rises to 159 credits.","ordered");
ask("Extra materials","A supplier adds 17.5% to an order of 280 credits. Give the charge added and the final bill.","s8ChangeStrip",[280,17.5,0],[49,329],
  "Use 10%, 5% and 2.5%.","The added cost is ~28+14+7=49~ credits.","The full bill is ~280+49=329~ credits.","ordered");
ask("A price below one hundred","A 56 credit bag is reduced by 7.5%. "+discount,"s8ChangeStrip",[56,-7.5,0],[4.2,51.8],
  "Find half of 15% or three quarters of 10%.","Three quarters of 5.6 is 4.2 credits.","The payment is ~56-4.2=51.8~ credits.","ordered");
ask("Extra free at the same price","Pack A contains 300 g plus 20% extra. Pack B contains 320 g plus 15% extra. Give both final masses in grams.","s8ChangeStrip",[300,20,0],[360,368],
  "Calculate the two bonuses separately.","A gains 60 g to reach 360 g.","B gains ~32+16=48~ g to reach 368 g.","ordered");
ask("Read a bill","A bill of 144 credits becomes 162. Give the extra amount and the rate of increase as a percentage.","s8ChooseBase",[144,162,0],[18,12.5],
  "The extra cost is a fraction of the earlier bill.","The difference is ~162-144=18~.","~18/144=1/8=12.5\\%~.","ordered");

section("Compare charges in the right order",reader,6,[50,52,54,57],"Apply each percentage to the list price. Add any fixed fee afterwards. Find the final cost before choosing an offer.",
  ["Delivery changes the decision","A discount of 20% on 50 credits followed by delivery of 8 costs 48. A discount of 10% with no delivery fee costs 45. Compare what you pay."]);
const fees="Give the final prices for A and B in credits.";
ask("Postage matters","A book set lists at 80 credits. A takes off 15% and adds 6 postage. B takes off 10% with free postage. "+fees,"s8CompareCharges",[80,-15,6,-10,0],[74,72],
  "Apply discounts to 80.","A charges ~80-12+6=74~.","B charges ~80-8=72~ credits.","ordered");
ask("Equal payments","A 120 credit item is discounted by 25% plus a 12 credit delivery fee at A. B offers 15% off with free delivery. "+fees,"s8CompareCharges",[120,-25,12,-15,0],[102,102],
  "Find the savings before the fee.","A charges ~120-30+12=102~.","B charges ~120-18=102~ too.","ordered");
ask("Repair charges","A basic repair costs 200 credits. A adds 8% and a call-out fee of 5. B adds 5% and a call-out fee of 12. "+fees,"s8CompareCharges",[200,8,5,5,12],[221,222],
  "Both percentages increase the cost.","A charges ~200+16+5=221~.","B charges ~200+10+12=222~ credits.","ordered");
ask("A flat charge instead","A pass costs 96 credits before fees. A adds 12.5%. B adds just 10 credits. "+fees,"s8CompareCharges",[96,12.5,0,0,10],[108,106],
  "B has no percentage adjustment.","A adds one eighth of 96, giving ~96+12=108~.","B charges ~96+10=106~ credits.","ordered");
ask("Find the better offer","The list price is 240 credits. A offers 20% off and adds 18. B offers 15% off and adds 3. Give the cheaper price and the difference between the two payments.","s8CompareCharges",[240,-20,18,-15,3],[207,3],
  "Compare the totals including fees.","A costs ~240-48+18=210~. B costs ~240-36+3=207~.","The cheaper price is 207 credits, a difference of 3 credits.","ordered");
ask("A free collection point","Both options give 30% off a 140 credit item. Delivery A costs 9. Collection B is free. "+fees,"s8CompareCharges",[140,-30,9,-30,0],[107,98],
  "The percentage savings are identical.","Subtracting 42 gives 98 credits before delivery.","A costs 107 and B costs 98 credits.","ordered");
ask("Same fee, different rates","A 160 credit order attracts a fee of 4 credits. A first adds 2.5% to the order. B first adds 5%. "+fees,"s8CompareCharges",[160,2.5,4,5,4],[168,172],
  "Calculate both rates on 160.","A adds 4 and then 4 to reach 168.","B adds 8 and then 4 to reach 172.","ordered");
ask("Choose a break-even fee","An item costs 300 credits. A gives 20% off with free delivery. B gives 25% off with a fixed delivery fee. Give A’s payment and the fee B can charge to tie.","s8CompareCharges",[300,-20,0,-25,0],[240,15],
  "Find the difference between the discounts.","A charges ~300-60=240~. B charges 225 before delivery.","The fee must be ~240-225=15~ credits.","ordered");

section("Change the reference",reader,7,[58,59,60,62,64],"After the first change, mark a new 100%. Recalculate the second change from this amount.",
  ["Two ten per cent changes","Increase 100 by 10% to get 110. Reducing this by 10% removes 11, leaving 99. The percentages match in size but the amounts do not."]);
ask("A new 100%","After a 25% rise, a price of 64 credits is reduced by 10%. What original amount in credits must be used for this second calculation?","s8ChangeStrip",[64,25,0],80,
  "Pause between the two operations.","The first rise is a quarter of 64, or 16.","Use ~64+16=80~ credits for the second change.");
ask("Compare two bases","An amount rises from 200 to 250 and later falls to 200. Give the amount added and the amount removed, in units.","s8ChooseBase",[200,250,0],[50,50],
  "Use absolute changes here.","The rise is ~250-200=50~.","The fall also has size 50. The rates would use different denominators.","ordered");
ask("Rise then fall","Start at 80, increase by 25% and then decrease by 20%. Give the middle and final amounts.","s8ChangeChain",[80,25,-20,0,0],[100,80],
  "Use the updated amount for the decrease.","Add ~80/4=20~ to reach 100.","Now remove 20% of 100, or 20. The final amount is 80.","ordered");
ask("Two discounts","A price of 200 credits is reduced by 20% and then by another 15%. Give both successive prices.","s8ChangeChain",[200,-20,-15,0,0],[160,136],
  "The second discount applies to the reduced price.","The first discount removes 40, leaving 160.","The second removes ~0.15\\times160=24~, leaving 136.","ordered");
ask("Two equal rises","After two successive rises of 10%, by what percentage has an original amount of 100 increased altogether?","s8ChangeChain",[100,10,10,0,1],21,
  "Use the second base of 110.","The first rise adds 10 and the next adds 11.","The final value is 121. The total increase is 21% of the original.");
ask("Equal and opposite rates","A price increases by 30% and then decreases by 30%. What is the overall change?","s8ChangeChain",[100,30,-30,0,0],"A 9% decrease",
  "Test a starting price of 100.","First reach 130. Removing 30% of 130 takes away 39.","The final price is 91, giving a decrease of 9%.",["No change","A 9% increase","A 9% decrease","A 30% decrease"]);
ask("Report the overall change","A count of 500 becomes 440 after several changes. Give the absolute change and the signed percentage change.","s8ChooseBase",[500,440,0],[60,-12],
  "Only the start and end are required.","The absolute difference is ~500-440=60~.","The signed change is ~-60/500\\times100=-12~ per cent.","ordered");

section("Test the limits",reader,7,[65,66,68,70,71],"Check whether a mathematical result fits its context. Separate zero, negative and undefined results.",
  ["Can a quantity fall by more than 100%?","A fall of 100% removes the entire starting amount. For 50 g, a fall of 120% would remove 60 g, giving ~-10~ g. A remaining mass cannot have that value."]);
ask("Does order matter?","Start with 160, increase by 25% and decrease by 10%. Compare with applying the decrease first. Without intermediate rounding, which order gives a larger final amount?","s8ChangeChain",[160,25,-10,0,0],"Both give the same result",
  "Reverse the changes in the model.","The first route gives 200 then 180. The second gives 144 then 180.","The intermediate amounts differ but both results are 180.",["Increase first","Decrease first","Both give the same result"]);
ask("A return to the start","A 400 credit order receives a 20% discount. Give the reduced price and the percentage increase needed to restore 400.","s8ChangeChain",[400,-20,25,0,0],[320,25],
  "Compare the missing 80 with the discounted value.","Removing 80 leaves 320.","Restoring 80 means an increase of ~80/320\\times100=25~ per cent.","ordered");
ask("An empty store","A box holding 36 files is emptied. Give the absolute change and the size of the percentage decrease.","s8ChooseBase",[36,0,0],[36,100],
  "The original amount is positive.","All 36 files are removed.","The reduction is the whole starting amount, or 100%.","ordered");
ask("Two price rises","A fare rises by 20%, then by 5%, starting at 60 credits. Give the final fare and the percentage increase from the original fare.","s8ChangeChain",[60,20,5,0,0],[75.6,26],
  "After the first rise the fare is 72.","The second rise adds 3.6, making 75.6.","The overall gain is ~15.6/60\\times100=26~ per cent.","ordered");
ask("Starting from zero","A shelf initially holds no books. Five books are added. Which statement correctly describes the percentage increase?","s8ChooseBase",[5,0,1],"It is undefined because the base is zero",
  "Distinguish an increase of five books from a percentage increase.","The absolute increase is five books.","A percentage would require dividing five by zero. This percentage is undefined.",["It is 5%","It is 100%","It is undefined because the base is zero"]);
ask("A doubtful advertisement","A shop promises a 110% price reduction on a 30 credit item. With no refund or credit allowed, can this be an ordinary final selling price?","s8ChangeStrip",[30,-110,1],"No, it gives a negative price",
  "What would the reduction be?","One hundred and ten per cent of 30 is 33.","Subtracting 33 gives ~-3~. The stated sale cannot give that price.",["Yes, it costs 3 credits","Yes, the price is zero","No, it gives a negative price"]);
ask("A physical limit","A barrel has 240 litres. Give the largest possible percentage decrease in its contents and the arithmetic result in litres of a proposed 125% decrease.","s8ChangeStrip",[240,-125,1],[100,-60],
  "The actual amount cannot fall below zero.","Removing all 240 litres is a 100% decrease.","A 125% decrease would remove 300 litres and give ~-60~ litres. This calculated value cannot be the contents.","ordered");

section("Exit · explain the base",reader,5,[72,73,74],"Find an absolute and a relative change, calculate an offer and check two successive changes.");
ask("Exit · a growing collection","A collection increases from 320 to 376 items. Give the extra number and the percentage increase.","s8ChooseBase",[320,376,0],[56,17.5],
  "Use 320 as the whole.","The change is ~376-320=56~ items.","~56/320\\times100=17.5~ per cent.","ordered");
ask("Exit · delivery after discount","An item listed at 84 credits has 25% off. Delivery costs 5 credits. What is the final payment?","s8CompareCharges",[84,-25,5,0,0],68,
  "Apply the discount before delivery.","One quarter of 84 is 21. The item costs 63.","Add delivery for a payment of 68 credits.");
ask("Exit · compare with the start","Increase 300 by 20% and then decrease the result by 20%. Give the final amount and the signed overall percentage change.","s8ChangeChain",[300,20,-20,0,0],[288,-4],
  "The first increase adds 60.","The new base is 360. The decrease removes 72, leaving 288.","The overall change is ~-12/300\\times100=-4~ per cent.","ordered");

export const percentChanges8Deck=assemble(lowerLessons[134],groups,cards,{model:"s8ChooseBase",seed:[80,100,0]},{
  hook:"A price rises by 20 credits and then falls by 20 credits. Why can the two percentage changes have different sizes?",
  objective:"Calculate percentage increases and decreases, distinguish them from absolute changes and select the correct starting amount for each comparison.",
  success:"I can state which quantity is 100%, find a change in units and as a percentage, and decide which of two offers gives better value.",
  codes:"8Nf.05",
  homework:"Create two offers for the same item with different discount rates and delivery charges. Find a list price where A wins and one where B wins. Explain your comparisons. Show one successive change that returns to the original price.",
  examples,notes:[
    ["Reference","The starting amount is 100%. Identify it before dividing."],
    ["Size","Absolute change is the distance between the two values in the original units."],
    ["Rate","For a positive original amount, signed percentage change is ~100(\\text{new}-\\text{old})/\\text{old}~."],
    ["Successive changes","The result of one change becomes the base for the next."],
    ["Limits","A zero base gives no percentage rate. Check whether a negative final amount is possible in the context."]
  ]
});
