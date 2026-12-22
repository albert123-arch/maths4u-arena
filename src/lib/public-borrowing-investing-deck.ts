import {assemble,course,type Model} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<Model>();
const fixed="money-simple-interest",purchase="money-totals-and-change",compound="money-compound-interest",
  growth="exponential-growth-decay-growth",decay="exponential-growth-decay-decay",
  recover="exponential-growth-decay-recover-model",threshold="exponential-growth-decay-thresholds";

section("Calculate simple interest and reverse the formula",fixed,6,[1,3,5],"Work in years for an annual rate. Separate the original principal from the interest before reversing a calculation.",
  ["A short loan","A club borrows $1500 for 8 months at 6% per year simple interest. A year costs $90, so the interest is ~90\\times8/12=60~ dollars. The club repays $1560. All rates and offers in this lesson are fictional."]);
ask("Which part is interest?","A single loan of $800 is cleared with a payment of $872. There are no other charges. How many dollars are interest?",
  "fiSimple",[800,4.5,24,0],72,"The payment includes the borrowed amount.",
  "Subtract the principal from the amount repaid.",
  "$872 − $800 = $72.");
ask("A term shorter than a year","Express nine months as a decimal number of years.",
  "fiSimple",[1200,5,9,1],0.75,"The annual rate refers to twelve months.",
  "Nine months is 9/12 of a year.","Divide 9 by 12 to obtain 0.75.");
ask("An equipment fund","A fund of $2400 earns simple interest at 3% per year. Calculate the interest in dollars after 2.5 years.",
  "fiSimple",[2400,3,30,0],180,"The original balance earns the same interest each year.",
  "One year gives $2400 × 0.03 = $72.",
  "2.5 × $72 = $180. The total fund is $2580.");
ask("Recover an annual rate","A loan of $1600 earns the lender $144 simple interest over three years. Find the annual percentage rate.",
  "fiSimple",[1600,2,36,1],3,"Find one year of interest first.",
  "The annual amount is $144 ÷ 3 = $48.",
  "100 × 48 ÷ 1600 = 3%.");
ask("Recover a deposit","A deposit earns $105 simple interest in 15 months at 7% per year. Find the original deposit in dollars.",
  "fiSimple",[1000,7,15,0],1200,"The time is 15/12 years.",
  "The total interest equals 0.07 × 1.25 = 0.0875 of the deposit.",
  "$105 ÷ 0.0875 = $1200.");
ask("Recover a term","A $1800 deposit earns 4% per year simple interest. After how many months does the balance reach $1950?",
  "fiSimple",[1800,4,12,0],25,"The required interest is $150.",
  "A year gives $72, or $6 per month.",
  "150 ÷ 6 = 25 months.");

section("Use the correct time unit",fixed,5,[9,13],"Calculate the fraction of a year without rounding it. Add the principal only when the total balance is required.",
  ["A fractional year","A $960 loan at 5% simple interest costs $48 per year. Over 14 months it costs ~48\\times14/12=56~ dollars. The repayment is $1016."]);
function term(title:string,context:string,p:number,r:number,m:number,annual:number,interest:number,balance=false){
  const amount=balance?p+interest:interest;
  ask(title,context+" The principal is $"+p+" at "+r+"% per year simple interest for "+m+" months. Find the "+
    (balance?"final amount":"interest alone")+" in dollars to 2 decimal places.",
    "fiSimple",[p,r,m,0],amount.toFixed(2),"Use "+m+"/12 years. Keep the full fraction until the last step.",
    "Annual interest = $"+p+" × "+r+"/100 = $"+annual+". For "+m+" months multiply this by "+m+"/12.",
    (balance?"Add the interest of $"+interest.toFixed(2)+" to the original $"+p+". The final amount is ":"Keep just the interest of ")+"$"+amount.toFixed(2)+".","precision");
}
term("Tool loan","A cooperative lends money for tools.",600,5,24,30,60);
term("Stage lighting","A theatre saves towards new lights.",840,4.5,36,37.8,113.4,true);
term("Workshop rent","A deposit is held until a lease ends.",1250,3.2,18,40,60);
term("Bridge a shortfall","A club borrows until its subscriptions arrive.",3200,6.5,9,208,156,true);
term("Print run","A publisher borrows to pay a printer.",480,7.5,8,36,24);
term("A long repair","A building fund remains untouched.",2400,2.25,40,54,180,true);
term("Machine reserve","A workshop sets aside an equipment reserve.",1560,3.75,14,58.5,68.25);
term("Storage deposit","A bicycle shop receives its deposit back with interest.",925,4.8,30,44.4,111,true);
term("Roof fund","A sports centre holds a maintenance fund.",7600,1.8,15,136.8,171);

section("Find the missing quantity",fixed,5,[17,23],"Use the interest equation in either direction. Check answers by reconstructing the balance.",
  ["Two useful rearrangements","If the interest is I, principal P and time t years, the annual percentage is ~100I/(Pt)~. When the rate r% is known, the number of years is ~100I/(Pr)~."]);
ask("A missing rate","After 36 months a $900 deposit has earned $108 simple interest. What is its annual rate in per cent?",
  "fiSimple",[900,6,36,0],4,"Three years of interest total $108.",
  "Annual interest is $36.","36 ÷ 900 × 100 = 4%.");
ask("A half-year included","A deposit of $1350 earns $101.25 simple interest in 18 months. Find the annual percentage.",
  "fiSimple",[1350,4,18,0],5,"Divide by 1.5 for one year.",
  "$101.25 ÷ 1.5 = $67.50.",
  "100 × 67.50 ÷ 1350 = 5%.");
ask("Use the balance first","A loan of $2700 is cleared after two years for $3037.50. Find the annual simple interest rate as a percentage.",
  "fiSimple",[2700,6,24,0],6.25,"Do not use the repayment as the interest.",
  "The interest is $337.50, or $168.75 per year.",
  "100 × 168.75 ÷ 2700 = 6.25%.");
ask("Months on deposit","A sum of $4200 earns $126 simple interest at 3.6% per year. For how many months was it deposited?",
  "fiSimple",[4200,3.6,12,0],10,"Find the monthly interest.",
  "The annual interest is $151.20. Each month gives $12.60.",
  "126 ÷ 12.60 = 10 months.");
ask("Loan duration","A $640 loan at 8% per year simple interest is repaid with $704. Find the number of months.",
  "fiSimple",[640,8,12,0],15,"The charge is the excess over $640.",
  "The interest is $64. A year costs $51.20.",
  "The term is 64 ÷ 51.20 = 1.25 years, or 15 months.");
ask("Original investment","At 4.4% simple interest per year a fund earns $165 over 30 months. How many dollars were deposited?",
  "fiSimple",[1000,4.4,30,0],1500,"Find the fraction of the deposit earned over 2.5 years.",
  "0.044 × 2.5 = 0.11.","The starting fund was $165 ÷ 0.11 = $1500.");
ask("Recover the capital","An account earns $270 in 27 months at 3.2% per year simple interest. Find the capital in dollars.",
  "fiSimple",[3000,3.2,27,0],3750,"Use the exact time 27/12 years.",
  "The term earns 0.032 × 2.25 = 0.072 of the capital.",
  "$270 ÷ 0.072 = $3750.");
ask("Read a calculator display","A loan of $875 runs for 17 months at 5.75% per year simple interest. Calculate the total repayment in dollars to 2 decimal places. Round only at the end.",
  "fiSimple",[875,5.75,17,0],"946.28","Enter the months as a fraction in one calculation.",
  "Interest is ~875(0.0575)(17/12)=71.27604\\ldots~ dollars.",
  "The total is $946.27604… which rounds to $946.28.","precision");
ask("Complete the term","A deposit of $2250 at 4.5% per year simple interest reaches $2520. Find the term in months.",
  "fiSimple",[2250,4.5,24,0],32,"Calculate the $270 of interest separately.",
  "One year gives $101.25.",
  "The term is ~12\\times270/101.25=32~ months.");

section("Separate saving from interest",fixed,5,[30,34],"Treat deposits as new money. Check when the full capital first starts earning interest.",
  ["A delayed deposit","Six payments of $80 build $480 before the account opens. If that lump sum then earns 5% for one year, the interest is $24. None of the six earlier payments earns interest during collection."]);
ask("Equal annual returns","One fund deposits $2000 at 3% simple interest and another deposits $1500 at 4% simple interest. Find the annual interest earned by each in dollars, in that order.",
  "fiSimple",[2000,3,12,1],[60,60],"A higher rate need not give a larger cash return.",
  "The first annual return is 2000 × 0.03 = $60.",
  "The second is 1500 × 0.04 = $60. The two returns are equal.","ordered");
ask("Compare two term lengths","At the same simple interest rate, $1600 earns $96 in 18 months. How much interest in dollars would it earn in 30 months?",
  "fiSimple",[1600,4,30,0],160,"The interest is proportional to time.",
  "Multiply $96 by 30/18.",
  "The interest is $160. The original $1600 is unchanged.");
ask("An annual fee","A $3000 investment earns 5% simple interest for two years. A flat administration fee of $18 is paid separately each year. What is the net gain in dollars?",
  "fiSimple",[3000,5,24,0],264,"Calculate the interest before subtracting the two fees.",
  "The interest is $300 and the fees total $36.",
  "The net gain is $264.");
ask("Save part of a payment","A learner saves 15% of each $320 payment. How many dollars are saved per payment?",
  "pcAmount",[320,15],48,"Start with 10% and add 5%.",
  "10% is $32 and 5% is $16.",
  "The saving is $48.");
ask("Build a deposit","Ten savings payments of $48 are collected without interest. What is the starting deposit in dollars?",
  "eaUnit",[10,4800,0,0],480,"Use one unit for each savings payment.",
  "There are ten equal payments.",
  "10 × $48 = $480.");
ask("Put the deposit to work","A $480 lump sum earns 6% simple interest per year for 20 months. Find the interest alone in dollars.",
  "fiSimple",[480,6,20,0],48,"Find 20 months of interest after the deposit is complete.",
  "A year earns $28.80. Each month earns $2.40.",
  "Twenty months earn $48.");
ask("Withdraw everything","A deposit of $480 earns 6% simple interest per year for 20 months. How many dollars can be withdrawn at the end?",
  "fiSimple",[480,6,20,1],528,"The amount withdrawn includes the principal.",
  "The interest is 480 × 0.06 × 20/12 = $48.",
  "The final amount is $480 + $48 = $528.");
ask("A team collection","A team starts with $260 and collects 12 equal payments of $45 without interest. How many dollars are available to invest?",
  "eaUnit",[12,4500,260,0],800,"The initial $260 is received once.",
  "Twelve payments add $540.","$260 + $540 = $800.");
ask("Reach a target","A team invests $800 at 4.5% simple interest per year. How many months does it take for the balance to reach $890?",
  "fiSimple",[800,4.5,24,0],30,"Find the interest needed.",
  "$90 is needed. Annual interest is $36 or $3 a month.",
  "90 ÷ 3 = 30 months.");
ask("A shorter deadline","A team wants to grow $800 to $890 in 18 months using simple interest. What annual percentage rate is needed?",
  "fiSimple",[800,4.5,18,0],7.5,"Find the annual interest for a term of 1.5 years.",
  "The required interest is $90 ÷ 1.5 = $60 per year.",
  "100 × 60 ÷ 800 = 7.5%.");
ask("Half the term","A $1200 fund would earn $180 simple interest in three years. Find its balance in dollars after exactly half that time.",
  "fiSimple",[1200,5,18,0],1290,"Halve the interest, keeping the original principal.",
  "After 18 months the simple interest is $90.",
  "The balance is $1200 + $90 = $1290.");

section("Compare instalments with a cash price",purchase,6,[38,40],"Make a list of all the payments. The deposit, equal instalments and any final fee all count once.",
  ["Hire purchase","A bicycle costs $500 for cash. Another offer requires a $90 deposit, twelve payments of $37 and a final $6 fee. The total is 90 + 444 + 6 = $540. The extra $40 is 8% of the cash price."]);
ask("What remains to finance?","A desk costs $640 for cash. A deposit of $160 is paid now. Before charges, how many dollars of the price remain?",
  "fiHire",[640,160,12,4000,0,0],480,"Separate the deposit from the amount still owed.",
  "Subtract the deposit from the cash price.",
  "$640 − $160 = $480.");
ask("Add every payment","A camera plan requires $120 now, 18 payments of $32.50 and a $15 completion fee. Find the total paid in dollars.",
  "fiHire",[750,120,18,3250,15,0],720,"Multiply only the monthly instalment by 18.",
  "18 × $32.50 = $585.",
  "Add $120 and $15 to get $720.");
ask("Price of spreading the cost","A drum kit costs $960 in cash. An alternative is a deposit of $180 and 20 payments of $45. Find the extra cost as a percentage of the cash price.",
  "fiHire",[960,180,20,4500,0,0],12.5,"Compare the plan total with $960.",
  "The plan costs $1080, an extra $120.",
  "100 × 120 ÷ 960 = 12.5%.");
const oven="An oven costs $1250 in cash. A plan has a 20% deposit, 24 instalments of $47.50 and a final $10 fee. ";
ask("Oven · deposit",oven+"How many dollars are paid as the deposit?",
  "fiHire",[1250,0,24,4750,10,0],250,"Find one fifth of the cash price.",
  "The deposit is 0.20 × $1250.",
  "The initial payment is $250.");
ask("Oven · instalments",oven+"How many dollars do the monthly payments alone total?",
  "fiHire",[1250,250,24,4750,10,0],1140,"Exclude the first deposit and the final fee.",
  "Twelve monthly payments cost $570.",
  "Twenty-four cost 2 × $570 = $1140.");
ask("Oven · compare",oven+"Find the difference in dollars between the plan total and the cash price.",
  "fiHire",[1250,250,24,4750,10,1],150,"Add the deposit and fee to $1140.",
  "The plan total is $250 + $1140 + $10 = $1400.",
  "This is $1400 − $1250 = $150 extra.");
ask("Find an instalment","A furniture plan costs $1740 in total. There is a $280 deposit, a $20 fee and 16 equal payments. How many dollars is each payment?",
  "fiHire",[1500,280,16,8000,20,0],90,"Subtract both one-off payments before dividing.",
  "$1740 − $280 − $20 = $1440.",
  "$1440 ÷ 16 = $90.");

section("Find a break-even payment",purchase,4,[44,48],"Fix the cash price and change the number or size of payments. Check that a whole number of instalments is possible.",
  ["A spending limit","With a $200 deposit and $800 total limit, twelve equal instalments may cost at most ($800 − $200) ÷ 12 = $50 each. A fee of $24 would lower that limit to $48 each."]);
ask("Find the number of months","A sports club pays $220 now and $42 each month, making $1060 in all. How many monthly payments does it make?",
  "fiHire",[980,220,12,4200,0,0],20,"Remove the deposit from the total.",
  "The monthly part is $840.",
  "840 ÷ 42 = 20 payments.");
ask("Check the advertised premium","A treadmill costs $980 in cash or $220 followed by 20 payments of $42. What is the percentage extra compared with cash, to 1 decimal place?",
  "fiHire",[980,220,20,4200,0,0],8.2,"Use the cash price as the reference.",
  "The plan costs $1060, so the difference is $80.",
  "100 × 80 ÷ 980 ≈ 8.1633%, giving 8.2%.");
ask("A price ceiling","A refrigerator costs $900. A plan requires $150 down, 15 equal monthly payments and no fee. What monthly payment in dollars gives the same total as cash?",
  "fiHire",[900,150,15,5500,0,0],50,"Make the two bars finish together.",
  "The instalments must cover $900 − $150 = $750.",
  "Fifteen payments of $50 give the exact cash price.");
ask("Allow a fee","Keep the $900 limit and $150 deposit for a refrigerator. With a new $30 final fee and 15 instalments, how many dollars can each instalment be at most?",
  "fiHire",[900,150,15,5000,30,0],48,"Include the final fee within the limit.",
  "Only $900 − $150 − $30 = $720 remains.",
  "The largest equal payment is $720 ÷ 15 = $48.");
ask("Offer A","A shop offers a keyboard for $95 down and 10 payments of $31.80. What is the total in dollars?",
  "fiHire",[400,95,10,3180,0,0],413,"Read the decimal amount as $31 and 80 cents.",
  "The instalments cost $318.",
  "The total is $95 + $318 = $413.");
ask("Offer B","A second offer for the same keyboard takes $50 down, twelve payments of $29 and a $5 fee. How much cheaper in dollars is this than an offer costing $413?",
  "fiHire",[413,50,12,2900,5,0],10,"Compare complete totals.",
  "The second total is $50 + $348 + $5 = $403.",
  "It saves $413 − $403 = $10.");
ask("Avoid double counting","A contract says 24 payments of $38, with the first due today. There is no separate deposit or fee. How many dollars are paid in total?",
  "fiHire",[900,0,24,3800,0,0],912,"The payment today is already included.",
  "Count 24 payments in all.",
  "24 × $38 = $912.");

section("Compare simple and compound growth",compound,6,[50,54,57],"Use the current balance for compound interest. Keep every digit until the end. Question 57 reverses a compound percentage for Extended.",
  ["The second year","A $500 deposit at 10% compound interest grows to $550 in year 1. Year 2 adds 10% of $550, or $55. The final balance is $605. With simple interest the same two years give $600."]);
ask("A new interest base","At 5% compound interest a deposit of $800 grows for two years. How much interest in dollars is earned during year 2 alone?",
  "pcGrowth",[800,5,2],42,"Use the balance at the start of year 2.",
  "The first year closes at $840.",
  "The next interest is 5% of $840 = $42.");
ask("Compound for three years","A $1500 fund earns 4% per year compounded annually. Find its value after three years in dollars to 2 decimal places.",
  "pcGrowth",[1500,4,3],"1687.30","Apply a multiplier of 1.04 three times.",
  "~1500(1.04)^3=1687.296~.",
  "The final amount is $1687.30.","precision");
ask("Interest on interest","On $750 for two years at 6% per year, how many dollars more does annual compounding earn than simple interest? Give 2 decimal places.",
  "pcGrowth",[750,6,2],"2.70","Only the first year’s interest earns extra interest in the second year.",
  "Year 1 adds $45 in both cases.",
  "The extra 6% on $45 is $2.70.","precision");
ask("Balance or gain?","A $2000 account earns 3% per year compounded annually. Find the total interest alone after three years in dollars to 2 decimal places.",
  "pcGrowth",[2000,3,3],"185.45","Subtract the starting sum.",
  "~2000(1.03)^3=2185.454~.",
  "The gain is $185.454, or $185.45.","precision");
ask("Keep the calculator value","A $1380 account earns 4.7% per year compounded annually for five years. Find the final balance in dollars to 2 decimal places. Do not round yearly.",
  "pcGrowth",[1380,4.7,5],"1736.25","Use a single power with the exact multiplier.",
  "~1380(1.047)^5=1736.25094\\ldots~.",
  "The correct balance is $1736.25.","precision");
ask("Comparing savings plans","On a $900 deposit, one plan pays simple interest and the other compounds annually. Both pay 8% per year for two years. Find the difference in dollars to 2 decimal places.",
  "pcGrowth",[900,8,2],"5.76","Compare balances on the same day.",
  "Simple interest gives $1044. Compound interest gives ~900(1.08)^2=1049.76~ dollars.",
  "The difference is $5.76.","precision");
ask("A three-year offer","A savings fund starts at $2500 and earns 4% compound interest each year. Find the final value after three years in dollars to 2 decimal places.",
  "pcGrowth",[2500,4,3],"2812.16","Use the same factor for each full year.",
  "The balances are $2600, then $2704.",
  "$2704 × 1.04 gives $2812.16.","precision");
ask("Extended · work backwards","A fund reaches $2812.16 after three years at 4% interest compounded annually. Find the initial investment in dollars.",
  "pcGrowth",[2200,4,3],2500,"Divide by the multiplier for the entire term.",
  "The full multiplier is ~1.04^3=1.124864~.",
  "2812.16 ÷ 1.124864 = $2500. Verify by changing the starting sum.");

section("Check the size of a gain",compound,4,[59,61],"Compare balances, interest and percentage changes. Check the rate and the number of complete periods.",
  ["A quick estimate","Five years of simple interest at 4% adds 20% of the deposit. With positive annual compounding the five-year percentage gain should be a little larger."]);
ask("A reference return","Find the total simple interest in dollars on $1000 at 6% per year for two years.",
  "pcGrowth",[1000,6,2],120,"Use the original amount in both years.",
  "Each year adds $60.",
  "The total interest is $120.");
ask("A different return","A $1000 investment grows at 6% compounded annually for two years. Calculate the percentage increase over both years.",
  "pcGrowth",[1000,6,2],12.36,"Subtract 1 from the total multiplier before converting to a percentage.",
  "~1.06^2=1.1236~.",
  "The increase is 0.1236 × 100 = 12.36%.");
ask("Four-year comparison","On a $1200 deposit at 3.5% per year, how many dollars more does annual compounding earn than simple interest over four years? Give 2 decimal places.",
  "pcGrowth",[1200,3.5,4],"9.03","Both accounts begin with the same principal.",
  "Compound balance = ~1200(1.035)^4\\approx1377.0276~ dollars. Simple balance = $1368.",
  "The difference rounds to $9.03.","precision");
ask("A five-year balance","Calculate the balance of $600 at 5% compound interest per year after five years in dollars to 2 decimal places.",
  "pcGrowth",[600,5,5],"765.77","Use five factors of 1.05.",
  "~600(1.05)^5=765.7689375~.",
  "The third decimal digit is 8, so the balance rounds to $765.77.","precision");
ask("A museum reserve","A museum invests $2150 for four years at 2.8% per year compounded annually. Find the interest alone in dollars to 2 decimal places.",
  "pcGrowth",[2150,2.8,4],"251.10","Use 1.028, not 1.28, for each year.",
  "~2150(1.028)^4\\approx2401.10371~ dollars.",
  "Subtract $2150. The interest rounds to $251.10.","precision");
ask("A rounding decision","A fund of $3000 earns annual compound interest of 4.5% for five years. Round the complete balance to the nearest cent and enter dollars to 2 decimal places.",
  "pcGrowth",[3000,4.5,5],"3738.55","Do not round the multiplier or earlier balances.",
  "~3000(1.045)^5=3738.54581\\ldots~.",
  "The fractional cent is above half a cent, giving $3738.55.","precision");
ask("A target balance","A $1800 deposit earns annual compound interest of 3.8% for six years. How many dollars above $2250 is the result? Give 2 decimal places.",
  "pcGrowth",[1800,3.8,6],"1.42","Subtract the target from the calculator display.",
  "~1800(1.038)^6=2251.42055\\ldots~.",
  "The balance exceeds the target by $1.42.","precision");

section("Interpret exponential growth and decay",growth,5,[65,68],"Extended. Identify the starting value and the factor for one complete period. A graph starts at step zero.",
  ["A repeated reduction","A value falls by 20% each year. Each year it keeps 80%, so after three years the fraction left is ~0.8^3=0.512~. The loss over the three years is 48.8%, rather than 60%."]);
ask("Growth factor","An image archive grows by 12% each month. Which decimal number multiplies the current file count to model the next month?",
  "fiCurve",[900,12,1,0],1.12,"Include all of the current value.",
  "100% + 12% = 112%.","The factor is 112 ÷ 100 = 1.12.");
ask("Depreciation factor","A machine loses 15% of its current value each year. Find the decimal factor retained each year.",
  "fiCurve",[2400,-15,1,0],0.85,"Separate the part lost from the part retained.",
  "100% − 15% = 85%.","The retained fraction is 0.85.");
ask("Archive growth","An archive starts with 900 files. A model predicts 12% growth per month. Estimate the number of files after three months to the nearest whole file.",
  "fiCurve",[900,12,3,0],1264,"Use three steps from the starting point.",
  "~900(1.12)^3=1264.4352~.",
  "Round the final model value to 1264 files.");
ask("An exact half cent","A machine starts at $2400 and loses 15% of its current value each year. Calculate its value after four years in dollars to 2 decimal places. Round a half cent up.",
  "fiCurve",[2400,-15,4,0],"1252.82","Use the exact factor 0.85 four times without intermediate rounding.",
  "~2400(0.85)^4=1252.815~ exactly.",
  "The final half cent rounds upwards to $1252.82.","precision");
ask("Read the intercept","A model for membership after t years is ~N=1250(1.08)^t~. How many members does the graph start with?",
  "fiCurve",[1250,8,0,0],1250,"The starting point is at t = 0.",
  "Any non-zero base raised to power zero gives 1.",
  "The initial membership is 1250 × 1 = 1250.");
ask("Read the model rate","The model ~N=1250(1.08)^t~ describes membership after t years. Give the annual percentage increase.",
  "fiCurve",[1250,8,1,1],8,"Remove the original 100% from the factor.",
  "1.08 − 1 = 0.08.",
  "This represents 8% growth per year.");
ask("Read a later point","A town club models its membership by ~N=1250(1.08)^t~ after t years. Estimate membership at year 3 to the nearest person.",
  "fiCurve",[1250,8,3,0],1575,"Count the three intervals from t = 0.",
  "The model gives ~1250(1.08)^3=1574.64~.",
  "Round to 1575 people.");
ask("Remaining stock","Each month 20% of the remaining mass of a 600 kg stock is used. Find the mass left after three months in kg.",
  "fiCurve",[600,-20,3,0],307.2,"Use 0.8 on each current amount.",
  "After two months 600 × 0.8 × 0.8 = 384 kg remains.",
  "A third reduction leaves 384 × 0.8 = 307.2 kg.");
ask("Total stock used","A store uses 20% of the remaining stock each month, starting with 600 kg. What percentage of the starting stock has been used after three months?",
  "fiCurve",[600,-20,3,1],48.8,"Work with the fraction left first.",
  "The remaining fraction is ~0.8^3=0.512~.",
  "The amount used represents 100% − 51.2% = 48.8%.");

section("Read a doubling graph",recover,4,[77],"Extended. Identify the length of a doubling interval. Compare equal ratios over equal time steps.",
  ["A doubling clock","An animation begins with 5 lit tiles and doubles their number every two frames. At frames 0, 2, 4 and 6 the counts are 5, 10, 20 and 40. Three complete doublings multiply the count by eight."]);
const tiles="A digital pattern starts with 12 lit tiles and doubles the lit count every 3 steps. ";
ask("Pattern · second doubling",tiles+"How many tiles are lit at step 6?",
  "fiDouble",[12,3,6,0],48,"Count complete groups of three steps.",
  "Six steps contain two doublings.",
  "12 × 2 × 2 = 48 tiles.");
ask("Pattern · graph shape",tiles+"Which feature identifies the pattern?",
  "fiDouble",[12,3,6,1],"Equal time intervals give equal ratios","Compare 12 to 24, then 24 to 48.",
  "The increases are 12 and 24, while both ratios equal 2.",
  "The same ratio occurs every three steps. The curve gets steeper.",["The same number is added every step","Equal time intervals give equal ratios","The starting count is zero"]);
ask("Pattern · target step",tiles+"At which step does the count reach 96?",
  "fiDouble",[12,3,3,0],9,"List the counts at steps 0, 3, 6 and 9.",
  "From 12 to 96 the multiplier is 8, or three doublings.",
  "Three intervals of three steps take 9 steps.");
ask("Pattern · later value",tiles+"Find the count at step 12.",
  "fiDouble",[12,3,12,0],192,"There are four complete doubling intervals.",
  "~12\\times2^4=12\\times16~.",
  "The count is 192.");
ask("Pattern · recover the interval","A second pattern grows from 15 tiles at step 0 to 120 at step 12 by doubling at equal intervals. How many steps are there per doubling?",
  "fiDouble",[15,3,12,1],4,"Find how many doublings give an eightfold increase.",
  "15 → 30 → 60 → 120 takes three doublings.",
  "12 ÷ 3 = 4 steps per doubling. Test this interval in the model.");

section("Check thresholds and decay",decay,3,[83],"Extended. Test values either side of a target before deciding which whole period is first.",
  ["Just below a boundary","A $1000 asset keeps 80% each year. After three years its value is $512. After four it is $409.60. The first end-of-year value below $500 is at year 4."]);
ask("Machine · next value","A tool costs $7500 and loses 18% of its current value each year. What is its value in dollars after one year?",
  "fiCurve",[7500,-18,1,0],6150,"Use the retained 82%.",
  "The first year’s loss is $1350.",
  "$7500 − $1350 = $6150.");
ask("Machine · four years","A $7500 tool depreciates by 18% of its current value per year. Find its value after four years in dollars to 2 decimal places.",
  "fiCurve",[7500,-18,4,0],"3390.91","Use four factors of 0.82.",
  "~7500(0.82)^4=3390.9132~.",
  "The value is $3390.91.","precision");
ask("A fund passes its target","A $2000 reserve grows by 6% annually. At which year end does it first exceed $2500?",
  "pcGrowth",[2000,6,4],4,"Compare the balances after three and four years.",
  "The three-year balance is $2382.032. The four-year balance is $2524.95392.",
  "The first year end above the target is year 4.");
ask("Retained mass · factor","An object retains 88% of its previous mass after each processing step. What percentage is removed per step?",
  "fiCurve",[1200,-12,1,0],12,"The retained and removed shares sum to 100%.",
  "The retained share is 88%.",
  "100 − 88 = 12% is removed.");
ask("Retained mass · estimate","A 1200 g sample loses 12% of its remaining mass per step. Find the mass in grams after five steps to 1 decimal place.",
  "fiCurve",[1200,-12,5,0],633.3,"Use a factor below 1.",
  "~1200(0.88)^5\\approx633.2783~ g.",
  "This rounds to 633.3 g.");
ask("Retained mass · halfway","Starting at 1200 g, a sample loses 12% of the current mass each step. After how many complete steps does the mass first fall below 600 g?",
  "fiCurve",[1200,-12,6,0],6,"Compare steps 5 and 6.",
  "The masses are about 633.28 g after five steps and 557.28 g after six.",
  "The mass first falls below 600 g after six steps.");
ask("Retained mass · a long run","For the model ~M=1200(0.88)^n~, what happens as more and more steps are taken?",
  "fiCurve",[1200,-12,12,1],"It approaches zero while staying positive","Each step multiplies a positive value by a number between 0 and 1.",
  "The amount gets smaller. No finite power of 0.88 is zero.",
  "The exact model stays positive, even when a rounded display might show zero.",["It becomes negative","It reaches exactly zero at step 12","It approaches zero while staying positive"]);

section("Verify a whole period",threshold,2,[89],"Extended. Test the previous whole period as well as the proposed answer.",
  ["A comparison","At 10% annual growth, $100 becomes $121 after two years. To exceed $121 requires a third year because equality is insufficient."]);
ask("Growing equipment fund","A $1500 fund grows at 10% compound interest per year. How many complete years are needed to reach at least $2300?",
  "pcGrowth",[1500,10,5],5,"Compare the result with the target after years 4 and 5.",
  "Year 4 gives $2196.15. Year 5 gives $2415.765 before rounding.",
  "The fund first reaches the target at the end of year 5.");
ask("Audience · one increase","A channel begins with 4800 followers. A model assumes 3% growth per month. What increase in followers does it predict in the first month?",
  "fiCurve",[4800,3,1,0],144,"The question asks for the change.",
  "One per cent is 48 followers.",
  "Three per cent gives 144 followers.");
ask("Audience · later estimate","An audience grows from 4800 by a modelled 3% per month. Give the predicted number of followers after seven months to the nearest person.",
  "fiCurve",[4800,3,7,0],5903,"Keep the decimal values inside the model.",
  "~4800(1.03)^7\\approx5903.39455~.",
  "The estimate is 5903 followers.");
ask("A van loses value","A $25 000 van loses 16% of its current value annually. Find its value after four years in dollars to 2 decimal places.",
  "fiCurve",[25000,-16,4,0],"12446.78","Use 84% of each preceding value.",
  "~25000(0.84)^4=12446.784~.",
  "The value is $12 446.78.","precision");
ask("Read the factor backwards","A model gives 640 units at step zero and 270 after three equal percentage decreases. What percentage decrease is applied each step?",
  "fiCurve",[640,-20,3,0],25,"Find a factor whose cube equals 270/640.",
  "~270/640=27/64=(3/4)^3~.",
  "Each step retains 75%, so the decrease is 25%.");

section("Independent check",compound,5,[91,92,93],"Distinguish charges, total repayments and growth factors.");
ask("Exit · borrowing charge","A $960 loan charges simple interest of 5% per year for 9 months. Find the interest in dollars.",
  "fiSimple",[960,5,9,0],36,"Use three quarters of a year.",
  "One year costs $48.",
  "Nine months cost 48 × 9/12 = $36.");
ask("Exit · hire purchase","A tablet costs $430 in cash or $70 down and twelve payments of $34. Find the extra cost in dollars.",
  "fiHire",[430,70,12,3400,0,0],48,"Add the deposit before comparing.",
  "The total is $70 + $408 = $478.",
  "$478 − $430 = $48.");
ask("Exit · two balances","An investment of $400 earns 5% per year for two years. Give the final amounts in dollars, simple interest first and annual compound interest second.",
  "pcGrowth",[400,5,2],[440,441],"Simple interest adds $20 each year. Compound interest changes the base.",
  "The simple total is $400 + $40 = $440.",
  "The compound total is ~400(1.05)^2=441~ dollars.","ordered");

export const borrowingDeck=assemble(course[95],groups,cards,{model:"fiHire",seed:[500,90,12,3700,6,0]},{
  hook:"Which matters more when a monthly instalment looks small, its size or how many times you pay it?",
  objective:"Calculate interest and hire-purchase costs, compare balances and interpret repeated growth and decay.",
  success:"I can match a rate to its time period, separate a charge from a balance and test a threshold without rounding too early.",
  codes:"C1.13 / E1.13 · C1.14 / E1.14 · C1.16 / E1.16 · E1.17",
  homework:"Compare a $720 cash price with $120 down and 15 payments of $44. Find the extra cost as a percentage of cash. Then compare $720 saved at 5% simple and compound interest for three years.",
  examples,notes:[
    ["Simple interest","For principal P at r% per year for t years use ~I=Prt/100~. The final amount is P + I. Convert months by dividing by 12."],
    ["Payment plans","Add the deposit, all instalments and any fees. Subtract the cash price to find the extra cost. Use the cash price as the base when the comparison is with cash."],
    ["Annual compounding","Multiply the latest balance by ~1+r/100~ each year. After n years, ~A=P(1+r/100)^n~. Keep full precision until the final rounding."],
    ["Extended","Question 57 reverses compound growth. Questions 65–90 study exponential models. For r% decay per period the factor is ~1-r/100~. A doubling every d steps gives ~V=V_0\\,2^{n/d}~."],
    ["Checks","Always state the unit and distinguish interest from the whole amount. For the first whole step beyond a target, check both that step and the preceding step. Rates are illustrative."]
  ]
});
