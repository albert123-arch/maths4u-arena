import {assemble,course,type Model} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<Model>();
const pay="rates-pay-exchange",fixed="money-simple-interest",compound="money-compound-interest",
  receipts="money-totals-and-change",trade="percentages-change-and-points",reverse="percentages-reverse";


section("Rebuild a pay slip",pay,5,[1,2,3],"Start with gross pay. Apply the stated deductions exactly once.",
  ["Music festival","A steward gets $35 plus $4 per shift ticket processed. With 40 tickets, gross pay is $195. A fictional 6% deduction removes $11.70. A further $5 charge leaves $178.30."]);
ask("Box office · units","A clerk earns $25 plus $0.65 for each of 180 bookings. Find gross pay in dollars.",
  "eaUnit",[180,65,25,0],142,"Convert the fee per booking into cents.",
  "180 × 65 cents = 11 700 cents, or $117.","Add the $25 base to obtain $142.");
ask("Box office · deductions","Gross pay is $142. The deductions are 5% of gross pay and a fixed $3.40. Give the total deductions and the take-home pay in dollars, in order.",
  "eaSlip",[142,5,340,0],[10.5,131.5],"The fixed amount is deducted in addition to the percentage.",
  "5% of $142 is $7.10. Deductions total $7.10 + $3.40 = $10.50.","Net pay is $142 − $10.50 = $131.50.","ordered");
ask("Box office · spot the error","Another slip shows gross pay of $260, deductions of 8% of gross pay and $6, and net pay of $235.20. By how many dollars is the net pay overstated?",
  "eaSlip",[260,8,600,0],2,"Rebuild the correct net pay first.",
  "The correct deductions total $20.80 + $6 = $26.80. Net pay is $233.20.","The printed figure is $235.20 − $233.20 = $2 too high.");

section("Match the method to the agreement",fixed,7,[4,6,7],"Distinguish simple and compound interest from the extra cost of instalments.",
  ["Check the base","On $500 at 8% per year the first year earns $40. With simple interest year two also earns $40. With annual compounding it earns 8% of $540, or $43.20."]);
ask("Nine months","A fund has $3200 at 4.5% per year simple interest for nine months. Find the interest in dollars.",
  "fiSimple",[3200,4.5,9,0],108,"Use three quarters of a year.",
  "A full year earns 0.045 × $3200 = $144.","Nine months earn $144 × 9/12 = $108.");
ask("What is being multiplied?","A single deposit grows by 6% per year, compounded annually, for three years. Select all the expressions giving the final balance for an initial $900.",
  "pcGrowth",[900,6,3],"900 × 1.06³|900 × 1.06 × 1.06 × 1.06","Apply the multiplier once per year.",
  "Every new balance becomes 106% of the last balance.","Use 1.06 three times. The factor 1.18 would give simple interest.",
  ["900 × 1.06³","900 × 1.18","900 × 0.06³","900 × 1.06 × 1.06 × 1.06"]);
ask("A small difference","Compare $750 saved for two years at 4% per year simple interest and at 4% compounded annually. How many dollars more does compounding give? Give two decimal places.",
  "pcGrowth",[750,4,2],"1.20","The first-year interest itself earns interest.",
  "Simple interest gives $810. The compound balance is $750 × 1.04² = $811.20.","The gap is $1.20.","precision");
ask("Sound equipment","A mixer costs $640 in cash or $80 down, 16 instalments of $37 and a $16 closing fee. Express the extra cost as a percentage of cash.",
  "fiHire",[640,80,16,3700,16,0],7.5,"Include the closing fee.",
  "Total payments are $80 + $592 + $16 = $688.","The extra $48 is 48 ÷ 640 × 100 = 7.5% of cash.");

section("Switch between transactions",receipts,7,[8,10,11],"Identify each base amount, distinguish costs from receipts and look for the first whole unit meeting a target.",
  ["Check the boundary","A packer gets $12 plus $2.50 per carton. To reach $55 the piece pay must be at least $43. Since 43 ÷ 2.5 = 17.2, test 17 and 18. Their totals are $54.50 and $57, so 18 is the minimum."]);
ask("A damaged display","A display costs $450 and sells for $369 after damage. Find the percentage loss on cost.",
  "bsTrade",[450,369,0],18,"The reduction in value is $81.",
  "Divide the $81 shortfall by the original $450.","81 ÷ 450 × 100 = 18%.");
ask("Checkout receipt","A suitcase marked $128 has 22.5% off. Find the price paid in dollars to two decimal places.",
  "bsTill",[128,22.5,0,0],"99.20","The customer pays 77.5%.",
  "The discount is $128 × 0.225 = $28.80.","$128 − $28.80 = $99.20.","precision");
ask("A packing fee","A packer earns $16 plus 85 cents for each of 96 sealed boxes. Give the total dollars earned to two decimal places.",
  "eaUnit",[96,85,16,0],"97.60","Each box adds $0.85.",
  "The piece pay is $81.60.","The total is $16 + $81.60 = $97.60.","precision");
ask("First week ahead","A seasonal offer pays $14.50 per hour for 20 hours each paid week. A second offer pays $9000 for the season. Find the least whole number of paid weeks for which the hourly offer pays strictly more.",
  "eaPayroll",[1450,20,31,9000,0],32,"Calculate the weekly pay, then compare neighbouring whole weeks.",
  "Each week pays $290. After 31 paid weeks the total is $8990.","Week 32 takes it to $9280. This is the first total above $9000.");
ask("One fixed deduction","A payment of $840 has a 12.5% deduction and a separate fee. Net pay is $711. What is the fee in dollars?",
  "eaSlip",[840,12.5,0,0],24,"Work out what remains after the percentage deduction.",
  "One eighth of $840 is $105, leaving $735.","The fixed fee must be $735 − $711 = $24.");

section("Select and test a financial model",compound,7,[14,16,17],"Match the time unit to the rate and check whether the reference amount changes.",
  ["Annual or monthly?","An annual simple rate of 6% on $2400 gives $144 in a year and $12 per month. Annual compounding for two years gives ~2400(1.06)^2=2696.64~ dollars. Always read the period before entering a power."]);
ask("Recover the term","Simple interest of $105 is earned on $1800 at 5% per year. For how many months is the money invested?",
  "fiSimple",[1800,5,12,1],14,"A month earns one twelfth of the annual interest.",
  "A year gives $90. A month gives $7.50.","$105 ÷ $7.50 = 14 months.");
ask("A rate on a loan","A $2800 loan is cleared by paying $3052 after 18 months at simple interest. Find the annual rate as a percentage.",
  "fiSimple",[2800,4,18,0],6,"Recover the interest and convert the term to years.",
  "The interest is $252 over 1.5 years, or $168 per year.","168 ÷ 2800 × 100 = 6%.");
ask("One instalment missing","A lathe costs $1120 for cash. Under a payment plan it costs 10% more in total. The deposit is $152. Find each of the 18 equal instalments in dollars.",
  "fiHire",[1120,152,18,5000,0,0],60,"Use 110% of cash as the total.",
  "The plan costs $1232. The remaining balance is $1232 − $152 = $1080.","$1080 ÷ 18 = $60.");
ask("Report the interest","A $1600 deposit grows at 2.5% per year compounded annually. Find the total interest in dollars after three years. Round once to two decimal places, half up.",
  "pcGrowth",[1600,2.5,3],"123.03","Subtract the initial deposit after compounding.",
  "The final balance before rounding is ~1600(1.025)^3=1723.025~.","Interest is $123.025, which rounds to $123.03.","precision");
ask("Extended · a falling value","A scanner worth $2500 loses 20% of its latest value every year. Find the first whole year at whose end its value is below $1300.",
  "fiCurve",[2500,-20,2,0],3,"Follow the graph one year at a time.",
  "The first two end values are $2000 and $1600.","After three years the value is $1280, the first below $1300.");

section("Audit the two sides of a sale",trade,4,[18,19],"Keep a buyer’s discount separate from a seller’s profit.",
  ["Two references","A $50 label with 20% off gives a $40 sale. If cost was $32, the seller earns $8. Profit on cost is 25%, even though the buyer saved 20% on the label."]);
ask("Retailer’s account","A monitor costs $270 and sells for $324. Find the profit as a percentage of cost.",
  "bsTrade",[270,324,0],20,"Use the amount spent by the retailer.",
  "The profit is $54.","54 ÷ 270 × 100 = 20%.");
ask("Buyer’s receipt","The same monitor was labelled $360 and sold for $324. What percentage discount did the buyer receive?",
  "bsTill",[360,10,0,0],10,"The original label is the buyer’s reference.",
  "The buyer saves $36.","36 ÷ 360 × 100 = 10%.");

section("Apply rates in a weekend market",pay,7,[20,21,23],"Convert partial hours and reconcile a stall’s receipts with its outgoings.",
  ["Premium time","The first six hours pay $12 per hour. A 25% premium makes each later hour worth $15. A 7 h 20 min shift earns $72 plus $15 × 4/3, a total of $92."]);
ask("Setup · split the shift","A technician works 8 h 45 min. The first seven hours are regular time. How many hours attract the overtime premium? Give a decimal.",
  "eaClock",[525,7,1600,50,0],1.75,"Forty-five minutes is three quarters of an hour.",
  "The whole shift is 8.75 hours.","8.75 − 7 = 1.75 hours of overtime.");
ask("Setup · gross earnings","A technician works 8 h 45 min. The first seven hours pay $16 per hour. The rest pay time and a half. Give overtime earnings and then total earnings, both in dollars.",
  "eaClock",[525,7,1600,50,0],[42,154],"A 50% premium adds $8 to each extra hour.",
  "The overtime rate is $24. For 1.75 hours that gives $42.","Regular pay is $112, so the gross total is $154.","ordered");
ask("Fabric stall · profit","A trader spends $620 on cloth and $30 on a pitch. The day brings in $806. Calculate profit in dollars.",
  "bsTrade",[650,806,0],156,"The pitch is part of the day’s costs.",
  "The total cost is $650.","$806 − $650 = $156 profit.");
ask("Fabric stall · target","Costs are $650 and the target profit is 25% of cost. The stall takes $806. How many dollars short of target are the receipts? Give two decimal places.",
  "pcMultiplier",[650,25],"6.50","The receipts must cover the cost and the target profit.",
  "The target receipt is $650 × 1.25 = $812.50.","The shortfall is $812.50 − $806 = $6.50.","precision");
ask("End of day · a mixed sale","A seller buys 50 bags at $6 each. Thirty sell at $9, ten at $5 and ten remain unsold with no further value. Find the percentage profit on the whole purchase to one decimal place.",
  "bsTrade",[300,320,0],"6.7","Do not remove the cost of the unsold stock.",
  "The cost is $300. Receipts of $270 + $50 give a $20 profit.","20 ÷ 300 × 100 = 6.666…%, which rounds to 6.7%.","precision");

section("Reconstruct the figures for a studio",fixed,8,[25,27,29],"Recover a missing value from a simple or compound model. Keep separate charges visible.",
  ["Reverse a balance","If a deposit becomes $882 after two years at 5% compounded annually, divide by 1.05 twice. The balances run backwards from $882 to $840 to $800. Check by multiplying forwards."]);
ask("Studio · principal","A studio earns $189 in simple interest over 15 months at 4.2% per year. How many dollars were deposited?",
  "fiSimple",[3000,4.2,15,0],3600,"During 15 months the interest is 5.25% of the original sum.",
  "The term is 15/12 years. Multiply the annual rate by 1.25.","The principal is $189 ÷ 0.0525 = $3600.");
ask("Studio · fee or interest?","A studio borrows $4600 for eight months at 6% per year simple interest. It also pays a one-off $45 fee. Find the total cost in dollars above the money borrowed.",
  "fiSimple",[4600,6,8,0],229,"Interest applies only to $4600.",
  "The interest is $4600 × 0.06 × 8/12 = $184.","Adding $45 gives an extra cost of $229.");
ask("Extended · initial fund","After two years at 4% compounded annually, a single deposit is worth $2704. Find the deposit in dollars.",
  "pcGrowth",[2400,4,2],2500,"Reverse both years.",
  "One year back the balance was $2704 ÷ 1.04 = $2600.","Divide by 1.04 again to get $2500.");
ask("Studio · parcel charges","A courier charges a $13 collection fee plus $2.40 per parcel. The invoice is $94.60. How many parcels did the studio send?",
  "eaUnit",[30,240,13,0],34,"Subtract the one-off fee before dividing.",
  "The parcels account for $94.60 − $13 = $81.60.","$81.60 ÷ $2.40 gives 34 parcels.");
ask("Studio · renewal","A renewal fee rises from $480 to $516. The studio budgeted for a 6% rise. By how many percentage points does the actual rate exceed the budgeted rate?",
  "pcChange",[480,516],1.5,"First calculate the increase as a percentage of $480.",
  "The rate of increase is 36 ÷ 480 × 100 = 7.5%.","The difference is 7.5 − 6 = 1.5 percentage points.");

section("Test a claim before accepting it",reverse,9,[30,32,33,34],"Round once at the requested point. Reverse a multiplier and test a depreciation claim against the previous year.",
  ["Value threshold","A $1000 item loses 25% of its current value each year. Its first two end values are $750 and $562.50. Year two is the first below $600. Subtracting a fixed $250 each year would use a different model."]);
ask("A rounded advertisement","A dealer paid $735 for a desk and sold it for $812. The poster quotes a profit rate on cost to three significant figures. What percentage should it show?",
  "bsTrade",[735,812,0],10.5,"The gain is $77. Keep the division unrounded.",
  "77 ÷ 735 × 100 = 10.47619…%.","To three significant figures the rate is 10.5%.");
ask("Sale price with a cap","A shop advertises 30% off, with the saving limited to $40. Find the price paid in dollars on an item marked $175.",
  "bsTill",[175,30,0,0],135,"The model displays the uncapped discount. Check it against the limit.",
  "The unrestricted saving would be $52.50. Only $40 may be taken off.","The price is $175 − $40 = $135.");
ask("Extended · two labels","A $252 sale is 16% below the original label. How many dollars greater is the true label than an estimate obtained by adding 16% to $252? Give two decimal places.",
  "pcUndo",[252,-16],"7.68","Use 84% of the label for the sale price.",
  "The label was $252 ÷ 0.84 = $300. The estimate is $252 × 1.16 = $292.32.","The label exceeds this estimate by $7.68.","precision");
ask("Extended · when to replace","A projector cost $4800. Its value falls 15% each year. A club replaces it at the first year end when it is worth less than half the cost. Give the year number and its value then, rounded to the nearest dollar, in that order.",
  "fiCurve",[4800,-15,4,0],[5,2130],"Compare successive values with $2400.",
  "After four years ~4800(0.85)^4=2505.63~, still above half.","After five years the value is $2129.7855, or $2130 to the nearest dollar.","ordered");
ask("Extended · a double reduction","A 25% sale is followed by a 12% voucher on the reduced amount. A customer pays exactly $145.20. Find the original price in dollars.",
  "pcUndo",[165,-25],220,"Reverse the voucher first.",
  "The sale price was $145.20 ÷ 0.88 = $165.","The original label was $165 ÷ 0.75 = $220.");

section("Independent check",receipts,6,[35,36,37],"Check take-home pay, the period for interest and the correct reference price.");
ask("Exit · net earnings","A worker has gross earnings of $540. A 7.5% deduction and a $12 fee apply. Find take-home pay in dollars to two decimal places.",
  "eaSlip",[540,7.5,1200,0],"487.50","Calculate both deductions.",
  "The percentage removes $40.50. Total deductions are $52.50.","$540 − $52.50 = $487.50.","precision");
ask("Exit · a short term","A loan of $900 carries 8% annual simple interest for five months. Find the repayment in dollars.",
  "fiSimple",[900,8,5,0],930,"Include the money borrowed.",
  "The interest is $900 × 0.08 × 5/12 = $30.","The repayment is $900 + $30 = $930.");
ask("Exit · two correct rates","A trader buys a fan for $96, labels it $150 and sells it for $120. Give the percentage discount on the label and the percentage profit on cost, in order.",
  "bsTrade",[96,120,0],[20,25],"Use the label for the customer and cost for the trader.",
  "The buyer saves $30, or 30 ÷ 150 × 100 = 20%.","The trader gains $24, or 24 ÷ 96 × 100 = 25%.","ordered");

export const managingReviewDeck=assemble(course[97],groups,cards,{model:"eaUnit",seed:[40,400,35,0]},{
  hook:"How could a shop offer 20% off and still make 25% profit on cost?",
  objective:"Choose and verify models for pay, simple and compound interest, payment plans, depreciation and trade.",
  success:"I can explain my choice of base and time period and use a second calculation to check a result.",
  codes:"C1.12 / E1.12 · C1.13 / E1.13 · C1.14 / E1.14 · C1.16 / E1.16 · E1.17",
  homework:"A club buys 18 shirts for $270. It sells 12 at $22 each and reduces that price by 25% for the rest. Find total receipts, the percentage profit on cost and the simple interest on the receipts for six months at 4% per year.",
  examples,notes:[
    ["Pay","Multiply each rate by the units it covers. Net pay is gross pay less deductions. Add back the deductions to check. These agreements are fictional."],
    ["Interest","For annual rate r% and time t years, simple interest is ~Prt/100~. With annual compounding, the balance after n years is ~P(1+r/100)^n~."],
    ["Trade","Profit on cost uses total spending as the base. Discount uses the original price label. For hire purchase compare the complete payment plan with cash."],
    ["Checks","Keep the full display until the final rounding. Check the previous whole step before claiming the first time a target is reached."],
    ["Extended","Q17 and Q33 model exponential decay. Q27, Q32 and Q34 reverse a percentage change or a series of changes. Check by applying each forward factor."]
  ]
});
