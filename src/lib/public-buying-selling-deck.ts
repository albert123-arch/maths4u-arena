import {assemble,course,type Model} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<Model>();
const rates="percentages-change-and-points",forward="percentages-increase-decrease",
  reverse="percentages-reverse",money="money-totals-and-change",cuts="percentages-successive";

section("Find the cost before comparing prices",rates,7,[1,3,5],"Identify the full cost, the money received and the direction of the change.",
  ["A new strap","A watch costs $54. A replacement strap costs $6. The watch sells for $75. The cost is $60 and the profit is $15. On cost this is ~15/60\\times100=25\\%~. Compared with the sale price, the same profit is only 20%."]);
ask("One gap, two bases","A stage lamp costs $80 and sells for $100. Use the model to find the profit as a percentage of cost, then as a percentage of the sale price. Enter the two rates in this order.",
  "bsTrade",[80,100,0],[25,20],"Compare the same $20 with two different prices.",
  "With cost as 100%, the rate is 20 ÷ 80 × 100 = 25%.","Switch to sale as the base. The rate becomes 20 ÷ 100 × 100 = 20%.","ordered");
ask("A small gain","A printmaker spends $36 on a framed print and receives $45 for it. How many dollars does the printmaker gain?",
  "bsTrade",[36,45,0],9,"Which price is higher?",
  "The $45 receipt covers the $36 cost.","The remaining $45 − $36 = $9 is profit.");
ask("Before the auction","A costume bought for $62 needs $18 of repairs. It sells for $72. Find the loss in dollars and then the loss as a percentage of the total cost.",
  "bsTrade",[80,72,0],[8,10],"Both the purchase and repairs cost money.",
  "Total cost is $62 + $18 = $80. The shortfall is $8.","On cost, the loss is 8 ÷ 80 × 100 = 10%.","ordered");
ask("Zero change","A stand pays $115 for stock and $15 for delivery. Find the total sales in dollars needed to break even.",
  "bsTrade",[130,140,0],130,"At break-even the bars have equal lengths.",
  "Total spending comes to $115 + $15 = $130.","Receipts of $130 cover the spending exactly.");
ask("Choose a calculation","A desk costs $120 and sells for $150. Select every calculation giving the percentage profit on cost.",
  "bsTrade",[120,150,0],"30 ÷ 120 × 100|(150 ÷ 120 − 1) × 100","Which amount represents 100%?",
  "The gain is $30, a quarter of the $120 cost.","Either divide the gain by cost, or take the ratio of sale to cost and subtract one. Both give 25%.",
  ["30 ÷ 150 × 100","30 ÷ 120 × 100","(150 ÷ 120 − 1) × 100","150 ÷ 120 × 100"]);
ask("A loss in the workshop","A workshop sells a $96 tool for $78. Give the percentage loss on cost.",
  "bsTrade",[96,78,0],18.75,"Report the size of the loss as a positive rate.",
  "The loss is $96 − $78 = $18.","18 ÷ 96 × 100 = 18.75%.");

section("Compare individual and batch returns",rates,8,[8,11,14],"Compare like quantities. Use a whole batch when some items cannot be sold.",
  ["A damaged pair","Eight mugs cost $5 each. Only six sell, at $8 each. Total cost is $40 and receipts are $48. The gain is $8, or 20% of the $40 spent. The damaged mugs still count towards cost."]);
ask("A sale above cost","A speaker bought for $240 sells for $294. Give the percentage profit on cost.",
  "bsTrade",[240,294,0],22.5,"Start by finding the $54 gain.",
  "The profit is $294 − $240 = $54.","As a percentage of cost, this is 54 ÷ 240 × 100 = 22.5%.");
ask("An unusually high rate","An illustrator buys a frame for $12 and sells it, unchanged, for $33. Find the percentage profit on cost.",
  "bsTrade",[12,33,0],175,"A gain can be greater than the cost.",
  "The gain is $21, more than the original $12.","21 ÷ 12 × 100 = 175%. The full sale price is 275% of cost.");
ask("A seasonal clearance","A shop paid $350 for a tent. Its final sale price is $301. What percentage of the cost has the shop lost?",
  "bsTrade",[350,301,0],14,"Subtract sale from cost.",
  "The difference is $49.","The loss is 49 ÷ 350 × 100 = 14%.");
ask("Equal gaps","Two machines cost $200 and $500. Each sells for $40 more than it cost. Give the percentage profits in machine order.",
  "bsTrade",[200,240,0],[20,8],"Change both prices while keeping the same gap.",
  "The first $40 gain is 40 ÷ 200 × 100 = 20%.","The second is 40 ÷ 500 × 100 = 8%.","ordered");
ask("A cracked delivery","A café buys 30 bowls at $4 each. Five crack. All the others are sold at $6 each. Find the percentage profit on the whole order.",
  "bsTrade",[120,150,0],25,"Include every bowl purchased.",
  "Cost is 30 × $4 = $120. Receipts are 25 × $6 = $150.","Profit is $30, which is 30 ÷ 120 × 100 = 25%.");
ask("Matching the units","A case of 24 brushes costs $90. The brushes are all sold for $3 each. Calculate the percentage loss.",
  "bsTrade",[90,72,0],20,"Find the total selling price of a case.",
  "Sales total $72. The loss is $90 − $72 = $18.","18 is one fifth of 90, so the loss is 20%.");
ask("A selling fee","A guitar costs $320 and sells for $400. A fee of $24 is deducted from the sale proceeds. Express the net profit as a percentage of the original $320.",
  "bsTrade",[320,376,0],17.5,"The seller receives the sale price less the fee.",
  "The seller keeps $376, so the profit is $56.","56 ÷ 320 × 100 = 17.5%.");
ask("Audit a claim","A dealer buys a sign for $160 and sells it for $200. Which statements are true? Select all that apply.",
  "bsTrade",[160,200,0],"The gain is $40|The gain is 25% of cost|The gain is 20% of the sale","Try each possible base.",
  "The difference of $40 is one quarter of $160.","It is one fifth of $200. A 20% gain on cost would give only $192.",
  ["The gain is $40","The gain is 20% of cost","The gain is 25% of cost","The gain is 20% of the sale"]);

section("Move between cost and sale",forward,5,[15,16,18],"Read whether the known amount is before or after the stated change.",
  ["Trace the arrow","A gain of 18% turns cost into sale by multiplying by 1.18. For a $200 cost the sale is $236. To recover the cost from $236, divide by 1.18. The reverse direction is Extended."]);
ask("Set the label","A music shop aims for 35% profit on a $260 keyboard. What selling price in dollars will do this?",
  "pcMultiplier",[260,35],351,"The sale must be 135% of cost.",
  "A gain of 35% means a multiplier of 1.35.","The price is $260 × 1.35 = $351.");
ask("Extended · recover a cost","A lamp sells for $216 at a profit of 20% on cost. What was the cost in dollars?",
  "pcUndo",[216,20],180,"The $216 represents 120%.",
  "If cost is C, then 1.20C = 216.","Divide by 1.20 to get $180. A $36 gain confirms the sale.");
ask("Recover a fixed gap","A camera sells for $375 at a loss of $47. What did it cost in dollars?",
  "bsTrade",[422,375,0],422,"Recover the gap by adding it to the sale.",
  "Sale is cost minus $47.","Cost is $375 + $47 = $422.");
ask("A stock reduction","A second-hand shop sells a table at a loss of 12.5% on its $144 cost. What is the sale price in dollars?",
  "pcMultiplier",[144,-12.5],126,"A loss of 12.5% removes one eighth.",
  "One eighth of $144 is $18.","The sale price is $144 − $18 = $126.");

section("Extended · recover the original price",reverse,5,[19,22],"Divide the given selling price by the fraction of cost that it represents.",
  ["A loss to reverse","A coat sold for $136 at a 15% loss. It sold for 85% of its cost. One per cent is $136 ÷ 85 = $1.60, so the original cost was $160."]);
ask("Vintage tiles","A crate sells for $285 at 5% below cost. Find the original cost in dollars.",
  "pcUndo",[285,-5],300,"The sale represents 95%.",
  "Each 1% is $285 ÷ 95 = $3.","The cost is 100 × $3 = $300.");
ask("A repaired bicycle","A bicycle brings in $378 at a 12.5% profit on its total cost. Find that cost in dollars.",
  "pcUndo",[378,12.5],336,"The sale is nine eighths of the cost.",
  "Multiply $378 by 8/9.","The result is $336. One eighth of this is the $42 profit.");
ask("Thirty per cent lost","A musician sells an amplifier for $427 at a loss of 30%. What was its cost in dollars?",
  "pcUndo",[427,-30],610,"Recover 100% from 70%.",
  "The multiplier from cost to sale is 0.70.","The cost is $427 ÷ 0.70 = $610.");
ask("A tempting shortcut","A $288 sale includes 60% profit on cost. By how many dollars would subtracting 60% of the sale underestimate the cost? Give two decimal places.",
  "pcUndo",[288,60],"64.80","Calculate the true cost and the incorrect estimate separately.",
  "The cost is $288 ÷ 1.60 = $180. The shortcut gives $288 × 0.40 = $115.20.","The underestimate is $180 − $115.20 = $64.80.","precision");

section("Price a complete order",money,7,[23,25,27],"Include all costs, convert to the requested unit and check a minimum price by substitution.",
  ["Whole-dollar labels","Six jars cost $55 in total. For a profit of at least 15%, receipts must reach $63.25. At $10 per jar the total is only $60. The smallest whole-dollar price that works is $11."]);
ask("Include packing","Materials cost $270 and packing costs $30. Find the selling price in dollars for a 16% profit on the total.",
  "pcMultiplier",[300,16],348,"First combine the costs.",
  "The cost is $300 and 16% of it is $48.","The sale needs to cover $300 + $48 = $348.");
ask("Cut losses","A batch of posters cost $480. What is the lowest total sale in dollars if the loss must be at most 7.5%?",
  "pcMultiplier",[480,-7.5],444,"Retain at least 92.5% of cost.",
  "At the boundary the loss is $480 × 0.075 = $36.","A sale of $444 keeps the loss to $36.");
ask("Same price per bag","A trader buys 32 bags for $280 in total. They all sell at one price. Find the price per bag in dollars for a 20% profit, to two decimal places.",
  "pcMultiplier",[280,20],"10.50","Calculate the required receipts before dividing.",
  "Receipts need to be $280 × 1.20 = $336.","$336 ÷ 32 = $10.50 per bag.","precision");
ask("Two grades","Twenty-four scarves cost $360 in total. Sixteen sell for $20 each. All the others sell at the same price. Find that price in dollars for an overall profit of 20%.",
  "pcMultiplier",[360,20],14,"Work out the target and subtract the first receipts.",
  "The target is $432. Sales so far are $320, leaving $112.","Eight scarves must bring in $112, so each sells for $14.");
ask("Whole-dollar limit","A stall pays $190 for 12 boxes. All must sell at the same whole-dollar price. Find the least price per box that gives at least 25% profit on cost.",
  "pcMultiplier",[190,25],20,"A minimum needs a check in both directions.",
  "The target is $237.50. Dividing by 12 gives just over $19.79.","$19 gives only $228. At $20 the stall receives $240, which is enough.");
ask("Replace missing receipts","A market stall spends $425. Its profit for the day is $51. The cash box contains $198 of sales. How many dollars were received by card if there were no other payments?",
  "bsTrade",[425,476,0],278,"Find total receipts first.",
  "Total receipts are $425 + $51 = $476.","Card receipts are $476 − $198 = $278.");

section("Extended · combine three trades",reverse,7,[29,30,31],"Recover missing costs, add amounts and compare the combined return with the total cost.",
  ["Equal receipts","Two items each sell for $120. One gains 20%, the other loses 20%. Their costs were $100 and $150. Total cost $250 exceeds the $240 received. The loss is 4% on total cost."]);
ask("Three lamps · costs","Three lamps sell for $180 each. On cost, A gains 20%, B loses 25% and C gains 50%. Give their costs in dollars, in order A, B, C.",
  "bsBatch",[180,180,180,180,180,180,0],[150,240,120],"Keep the sale fixed. Each multiplier is different.",
  "For A use 180 ÷ 1.2 = 150. For B use 180 ÷ 0.75 = 240.","For C use 180 ÷ 1.5 = 120. Test the three costs in the model.","ordered");
ask("Three lamps · combined result","Three lamps cost $150, $240 and $120 and sell for $180 each. Calculate the overall percentage profit on cost to two decimal places.",
  "bsBatch",[150,240,120,180,180,180,0],"5.88","Add all the costs before forming the rate.",
  "Total cost is $510. Total receipts are $540. Profit is $30.","30 ÷ 510 × 100 = 5.882…%, or 5.88%.","precision");
ask("Break-even rescue","A gallery sells a print for $144 at 20% profit and another for $204 at 15% loss. A third cost $110. Find the sale price of the third in dollars for the three trades together to break even.",
  "bsBatch",[120,240,110,144,204,110,0],122,"Recover the first two costs. Find the shortfall.",
  "Costs are $144 ÷ 1.20 = $120 and $204 ÷ 0.85 = $240. With $110 the total is $470.","The first two receipts total $348. The third must bring in $470 − $348 = $122.");

section("Read a discount label",forward,7,[32,34,38],"Distinguish the saving from the amount charged. Read the calculator display in dollars and cents.",
  ["A price ending in cents","A $52.50 bag is reduced by 15%. The unrounded sale price is $52.50 × 0.85 = $44.625. Round the bill once to $44.63. The saving on the receipt is $52.50 − $44.63 = $7.87."]);
ask("Predict the receipt","A $90 school bag has 20% off. Give the saving and then the price paid, in dollars.",
  "bsTill",[90,20,0,0],[18,72],"An 80% share remains.",
  "The saving is $90 × 0.20 = $18.","The customer pays $90 − $18 = $72.","ordered");
ask("One quarter off","A coat labelled $148 is reduced by 25%. Find the new price in dollars.",
  "bsTill",[148,25,0,0],111,"Keep three quarters.",
  "Each quarter is $148 ÷ 4 = $37.","The price becomes 3 × $37 = $111.");
ask("A tenth saved","Calculate the discount in dollars on a $63.80 helmet with 10% off.",
  "bsTill",[63.80,10,0,0],6.38,"Find the amount taken away.",
  "Ten per cent is one tenth.","$63.80 ÷ 10 = $6.38.");
ask("A fractional percentage","A lens labelled $216 is reduced by 12.5%. What price in dollars will appear on the bill?",
  "bsTill",[216,12.5,0,0],189,"Use one eighth for the saving.",
  "The saving is $216 ÷ 8 = $27.","The bill is $216 − $27 = $189.");
ask("Large markdown","A banner advertises 65% off a $340 suitcase. Find the price paid in dollars.",
  "bsTill",[340,65,0,0],119,"What share remains after 65% is removed?",
  "The customer pays 35%.","$340 × 0.35 = $119.");
ask("Member rate","A club gives members 7.5% off a $168 equipment pack. State the discount in dollars to two decimal places.",
  "bsTill",[168,7.5,0,0],"12.60","The decimal multiplier for the saving is 0.075.",
  "5% gives $8.40 and 2.5% gives $4.20.","The discount is $12.60.","precision");
ask("The half-cent boundary","A $37.50 case has 17% off. Round the final price once to the nearest cent, with half cents rounded up. Give the price paid in dollars to two decimal places.",
  "bsTill",[37.50,17,0,0],"31.13","Use the remaining 83% directly.",
  "$37.50 × 0.83 = $31.125 before rounding.","The bill rounds up to $31.13. Rounding the saving first would change the result.","precision");
ask("Ten identical labels","A shop takes 18% off a whole order of ten folders labelled $2.75 each. What is the total charge in dollars to two decimal places?",
  "bsTill",[27.50,18,0,0],"22.55","Apply the discount to the order.",
  "The original total is $27.50.","The customer pays $27.50 × 0.82 = $22.55.","precision");

section("Compare competing offers",cuts,8,[40,42,44,46],"Use the correct base for each discount and compare the prices after any fees.",
  ["Follow the changing label","Successive reductions of 30% and 10% on $120 give $84 then $75.60. The overall multiplier is 0.70 × 0.90 = 0.63. The customer saves 37%."]);
ask("Voucher or percentage?","A $96 jacket can be bought with $15 off or with 18% off. How many dollars cheaper is the better offer? Give two decimal places.",
  "bsTill",[96,18,0,0],"2.28","Compare the savings on the same label.",
  "18% of $96 is $17.28.","The percentage offer saves $17.28 − $15 = $2.28 more.","precision");
ask("Deliveries included","Store A takes 10% off $160 and charges $6 delivery. Store B takes 8% off the same label with free delivery. Find the lower delivered price in dollars to two decimal places.",
  "bsTill",[160,8,0,0],"147.20","Delivery is added after the discount.",
  "A charges $144 + $6 = $150.","B charges $160 × 0.92 = $147.20, the lower price.","precision");
ask("Two coupons","A $240 chair is reduced by 20%. A voucher then takes another 15% off the reduced price. Find the final price in dollars to two decimal places.",
  "bsTill",[240,20,15,0],"163.20","Use $192 as the second base.",
  "After the first coupon the price is $240 × 0.8 = $192.","The voucher leaves $192 × 0.85 = $163.20.","precision");
ask("One equivalent rate","A shop takes 25% off a lamp, then another 12% off the reduced price. What single percentage discount is equivalent before rounding?",
  "pcTwice",[100,-25,-12],34,"Try a label of $100.",
  "The fraction kept is 0.75 × 0.88 = 0.66.","The remaining 66% means a 34% discount.");
ask("Test a poster","A poster says 20% off then 10% off. Assume no rounding. Select all true statements.",
  "bsTill",[100,20,10,0],"The customer pays 72%|Reversing the cuts gives the same bill","Multiply the two fractions kept.",
  "0.80 × 0.90 = 0.72, so the saving is 28%.","Changing the order of multiplication leaves the product unchanged.",
  ["The customer saves 30%","The customer pays 72%","Reversing the cuts gives the same bill"]);
ask("From both sides of the counter","A radio costs a retailer $135. Its $200 price label is reduced by 19%. Find the retailer’s percentage profit on cost.",
  "bsTill",[200,19,0,0],20,"The discount is based on the label. Profit is based on cost.",
  "The customer pays $200 × 0.81 = $162. Profit is $27.","Relative to the $135 cost the profit is 27 ÷ 135 × 100 = 20%.");
ask("Extended · a missing label","After 15% off and then 20% off, a desk sells for exactly $204. Find the label price in dollars.",
  "pcUndo",[204,-32],300,"Divide by both multipliers.",
  "The price before the second cut was $204 ÷ 0.80 = $255.","The label was $255 ÷ 0.85 = $300. The combined saving is 32%.");

section("Independent check",rates,6,[47,48,49],"Check the comparison base, price a batch and evaluate a sale.");
ask("Exit · loss on cost","A bike bought for $280 is sold for $231. Calculate the percentage loss.",
  "bsTrade",[280,231,0],17.5,"Compare the shortfall with $280.",
  "The loss is $49.","49 ÷ 280 × 100 = 17.5%.");
ask("Exit · a batch of lights","A set of 15 lights costs $225. Each light sells at the same price. Find the price per light in dollars for a 40% profit.",
  "pcMultiplier",[225,40],21,"Set the total target first.",
  "The total sale must be $225 × 1.40 = $315.","$315 ÷ 15 = $21 per light.");
ask("Exit · the last bill","A $180 shelf has two successive reductions of 10% and 5%. Give the final bill in dollars to two decimal places.",
  "bsTill",[180,10,5,0],"153.90","Use each new price as the next base.",
  "The first cut leaves $162.","$162 × 0.95 = $153.90.","precision");

export const buyingDeck=assemble(course[96],groups,cards,{model:"bsTrade",seed:[80,100,0]},{
  hook:"A seller calls the profit 25%. A buyer says the same profit is 20% of what they paid. Can both be right?",
  objective:"Calculate profit and loss on cost, recover missing prices and compare discounts using the correct bases.",
  success:"I can name the 100% amount, choose a multiplier and check a receipt to the nearest cent.",
  codes:"C1.13 / E1.13 · C1.14 / E1.14 · C1.16 / E1.16",
  homework:"A club pays $360 for 24 shirts. Each shirt is labelled $25. Eighteen are sold at full price and the rest at 30% off. Find total receipts and the percentage profit on cost. What happens if the last six are given away?",
  examples,notes:[
    ["Cost and sale","Add all costs and all receipts separately. A positive difference of receipts minus cost is profit. If receipts are lower, subtract receipts from cost for the size of the loss."],
    ["Rates","Use ~100\\times\\text{profit}/\\text{cost}~ for percentage profit on cost. Use the size of the loss in place of profit for a loss. Check the base named in the question."],
    ["Discount","A reduction of r% leaves a multiplier of ~1-r/100~. Multiply successive factors. Subtract the final bill from the label for the saving."],
    ["Calculator","Keep intermediate amounts exact. Unless told otherwise, round the final bill to the nearest cent, half up. Give two decimal places when requested."],
    ["Extended","Q16, Q19–22, Q29–31 and Q46 reverse a percentage or follow up a reverse calculation. Divide by the forward multiplier, then check by multiplying back."]
  ]
});
