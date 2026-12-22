import {assemble,course,type Model} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<Model>();
const pay="rates-pay-exchange",percent="percentages-amounts",cash="money-totals-and-change",saving="money-simple-interest",
  exchange="money-exchange-rates",average="statistics-averages-and-range";

section("Start with the correct base",percent,4,[1,3],"Identify what counts as 100%. Compare increases, deductions and a rate on an original amount.",
  ["One extra payment","A $640 payment rises by 7.5%. Find 5% as $32 and 2.5% as $16. The increase is $48, so the new amount is $688. Check with the multiplier 1.075."]);
ask("A weekend bonus","A guide earns $360 plus a 5% bonus. How many dollars are paid as a bonus alone?",
  "pcAmount",[360,5],18,"The bonus is a part of the original pay.",
  "One per cent is $3.60.","Five times $3.60 gives $18.");
ask("Pay after a rise","A monthly allowance of $480 rises by 12.5%. Find the new amount in dollars.",
  "pcMultiplier",[480,12.5],540,"12.5% is one eighth.",
  "The increase is 480 ÷ 8 = $60.","The new amount is $480 + $60 = $540.");
ask("Compare two rates","A piece rate rises from 80 cents to 92 cents. Find the percentage increase.",
  "pcChange",[80,92],15,"The increase is measured relative to 80 cents.",
  "The change is 12 cents.","~100\\times12/80=15~ per cent.");
ask("A contribution","A club assistant contributes 8% of $750 pay to a fund. How many dollars remain?",
  "pcMultiplier",[750,-8],690,"Find the percentage retained.",
  "100% − 8% = 92%.","~0.92\\times750=690~, so $690 remains.");

section("Review fixed interest",saving,2,[5],"Compare a fixed annual amount with a rate applied to a changing balance.",
  ["Same amount every year","At 3% simple interest on $500, each year adds $15. Four years add $60, giving $560. The percentage always acts on the initial $500."]);
ask("Save a first payment","A $720 payment earns simple interest at 4% per year for 3 years. Find the interest alone in dollars to 2 decimal places.",
  "pcGrowth",[720,4,3],"86.40","The annual interest stays constant.",
  "Each year gives $720 × 0.04 = $28.80.",
  "Three years give $86.40. The balance would include the $720 as well.","precision");
ask("Check the second year","A saver deposits $800 at 6% simple interest per year. Which amount earns the interest in year 2?",
  "pcGrowth",[800,6,2],"$800","Check the word simple.",
  "The first year earns $48, taking the balance to $848.",
  "Simple interest continues to use $800. Using $848 would compound the interest.",["$48","$800","$848"]);

section("Calculate rates, commission and overtime",pay,8,[7,10,14],"Decide which units are paid. Add fixed fees once and apply a premium only to overtime.",
  ["Separate the two rates","The first 30 hours are paid at $12 an hour. A 50% premium makes the extra rate $18. For 32 hours 30 minutes, the pay is ~30(12)+2.5(18)=405~ dollars."]);
ask("An hourly rate","A technician receives $184 for 8 hours at a constant rate. Find the hourly rate in dollars.",
  "eaUnit",[8,2000,0,0],23,"Divide total pay by hours. You can adjust the cents rate to check.",
  "One hour costs 184 ÷ 8.","The rate is $23 per hour. Eight lots give $184.");
ask("Per finished item","A maker earns 85 cents for each accepted label. Find the pay for 64 labels in dollars to 2 decimal places.",
  "eaUnit",[64,85,0,0],"54.40","Multiply before converting cents to dollars.",
  "64 × 85 = 5440 cents.","Divide by 100 to obtain $54.40.","precision");
ask("A call-out fee","A repairer charges $35 for visiting plus $18 for each hour of work. Find the total in dollars for 4 hours.",
  "eaUnit",[4,1800,35,0],107,"Do not multiply the fixed fee by four.",
  "Four hours cost 4 × $18 = $72.","Add the $35 fee once to get $107.");
ask("Sales commission","A salesperson receives 3.5% of sales of $2400. How much commission is earned in dollars?",
  "pcAmount",[2400,3.5],84,"Write the commission as a decimal multiplier.",
  "3.5% = 0.035.","$2400 × 0.035 = $84.");
ask("Classify the units","An editor earns $2.40 per page for 75 pages plus a single $28 fee for checking references. Find the total pay in dollars.",
  "eaUnit",[75,240,28,0],208,"Only the page payment depends on the page count.",
  "The pages earn 75 × $2.40 = $180.","Total pay is $180 + $28 = $208.");
ask("Recover the piece rate","A batch of 96 finished boxes earns $72 before any bonus. Find the payment per box in cents.",
  "eaUnit",[96,70,0,0],75,"Express $72 in cents first.",
  "The batch earns 7200 cents.","7200 ÷ 96 = 75 cents for each box.");
ask("Add an attendance bonus","A packer is paid 75 cents per box and receives one attendance bonus of $15. Find the total pay in dollars for 112 boxes.",
  "eaUnit",[112,75,15,0],99,"Use the whole number of boxes before adding the bonus.",
  "112 × $0.75 = $84.","The total is $84 + $15 = $99.");
ask("Clocking out late","An assistant works 32 hours 15 minutes. The first 30 hours pay $12.80 per hour. Extra time pays time and a half. Calculate gross pay in dollars to 2 decimal places.",
  "eaClock",[1935,30,1280,50,0],"427.20","The extra 15 minutes mean 0.25 hours.",
  "Basic pay is 30 × $12.80 = $384. Overtime lasts 2.25 hours at $19.20.",
  "The extra pay is $43.20, giving $427.20 in total.","precision");

section("Audit a job sheet",cash,6,[19,24],"Undo the fixed payment before dividing by a unit rate. For a target, check whether a whole extra unit is needed.",
  ["Find the count","A courier receives $20 plus $1.25 per stop, with total pay $65. The variable part is $45. Divide by $1.25 to find 36 stops. Check 20 + 36 × 1.25 = 65."]);
ask("Shift totals","An usher earns $14.50 per hour for 18 hours. Find the pay in dollars.",
  "eaUnit",[18,1450,0,0],261,"Split 18 hours into 20 minus 2.",
  "Twenty hours pay $290 and two hours pay $29.","The shift total is $261.");
ask("Fee included","A trainer receives a $40 booking fee and $26 per session. A client pays $222. How many sessions were taught?",
  "eaUnit",[5,2600,40,0],7,"The booking fee is included in the total.",
  "The sessions account for 222 − 40 = $182.","182 ÷ 26 = 7 sessions.");
const prints="A studio pays $24 per shift plus 65 cents for each approved print. ";
ask("Studio · fixed part",prints+"A machine fails before any prints are made. How many dollars are earned for that shift?",
  "eaUnit",[0,65,24,0],24,"Consider zero approved prints.",
  "Zero prints earn zero variable payment.","The fixed $24 is still paid.");
ask("Studio · accepted prints",prints+"Of 180 prints made, 12 are rejected. Find the number paid for.",
  "eaUnit",[180,65,24,0],168,"Exclude every rejected print.",
  "There are 180 prints in all.","180 − 12 = 168 approved prints.");
ask("Studio · shift pay",prints+"Find the total in dollars to 2 decimal places when 168 prints are approved.",
  "eaUnit",[168,65,24,0],"133.20","Find the variable pay in cents or dollars and keep the units consistent.",
  "168 × 65 = 10 920 cents = $109.20.","Adding $24 gives $133.20.","precision");
ask("Studio · meet a target",prints+"What is the least number of approved prints for a shift payment of at least $140?",
  "eaUnit",[178,65,24,0],179,"Divide the amount still needed by 65 cents and check the next whole count.",
  "The variable pay must reach $116. Dividing by $0.65 gives about 178.46.",
  "178 prints give $139.70. The next count, 179, gives $140.35.");
ask("Studio · effective hourly rate",prints+"A worker earns $133.20 in 9 paid hours. Find the mean hourly payment in dollars to 2 decimal places.",
  "eaUnit",[9,1480,0,0],"14.80","The total already includes the shift payment.",
  "Use the total divided by all paid hours.","$133.20 ÷ 9 = $14.80 per hour.","precision");
ask("A translation fee","A translation is paid at $9 per complete block of 100 words. A job contains 2350 words. Partial blocks are unpaid. How many dollars are earned?",
  "eaUnit",[23,900,0,0],207,"Count whole blocks only.",
  "There are 23 complete blocks with 50 words left.","Payment is 23 × $9 = $207.");
ask("A minimum guarantee","A worker receives the greater of $95 and $1.20 per packed tray. For 83 trays how many dollars are paid? Give 2 decimal places.",
  "eaUnit",[83,120,0,0],"99.60","Compare the two payments, without adding them.",
  "The tray rate gives 83 × $1.20 = $99.60.","This exceeds the guarantee of $95, so the worker receives $99.60.","precision");
ask("Two sales desks","A clerk earns $80 basic pay, 4% on $1350 of equipment sales and 6% on $650 of repairs. Find total pay in dollars.",
  "eaSales",[1350,650,4,6,80],173,"Apply each rate to its own sales figure.",
  "Equipment earns $54 and repairs earn $39.",
  "Basic pay plus commission is $80 + $54 + $39 = $173.");

section("Convert the payment",exchange,2,[25],"Use the stated exchange rate in the right direction. All rates are invented for this lesson.",
  ["Which currency?","At 1 A = 1.20 B, a fee of 90 A is 108 B. To reverse the conversion divide 108 by 1.20, giving 90 A."]);
ask("An overseas fee","A designer is paid 156 B. At a rate of 1 A = 1.30 B with no fees, how many A does this buy?",
  "cashRate",[15600,1300,1],120,"The starting amount is in B.",
  "Divide by the number of B for one A.","156 ÷ 1.30 = 120 A.");

section("Read an overtime clock",pay,4,[27,30],"Convert minutes to a fraction of an hour and split the shift before choosing the rates.",
  ["At the threshold","A 36-hour contract pays a 25% premium beyond 36 hours. Exactly 36 hours earns no overtime. An extra 45 minutes at $16 × 1.25 per hour adds 0.75 × $20 = $15."]);
const clock="An operator works 39 hours 15 minutes in a week. The first 35 hours pay $14.40 per hour. Extra time earns a 50% premium. ";
ask("Operator · total minutes",clock+"How many minutes were worked?",
  "eaClock",[2355,35,1440,50,0],2355,"Convert only the complete hours.",
  "39 × 60 = 2340 minutes.","Add the remaining 15 minutes to obtain 2355.");
ask("Operator · extra hours",clock+"Find the number of overtime hours as a decimal.",
  "eaClock",[2355,35,1440,50,0],4.25,"Subtract the regular hours and convert the minutes.",
  "The extra time is 4 hours 15 minutes.",
  "15 minutes is 15/60 of an hour. The overtime is 4.25 hours.");
ask("Operator · hourly premium",clock+"How many dollars are paid for one overtime hour? Give 2 decimal places.",
  "eaClock",[2355,35,1440,50,0],"21.60","A 50% premium gives 150% of the ordinary rate.",
  "Half of $14.40 is $7.20.","Pay per overtime hour is $14.40 + $7.20 = $21.60.","precision");
ask("Operator · extra payment",clock+"Find the overtime pay alone in dollars to 2 decimal places.",
  "eaClock",[2355,35,1440,50,0],"91.80","Only 4.25 hours qualify.",
  "Overtime pays $14.40 × 1.5 = $21.60 per hour.",
  "4.25 × $21.60 = $91.80.","precision");
ask("Operator · total pay",clock+"Calculate gross weekly earnings in dollars to 2 decimal places.",
  "eaClock",[2355,35,1440,50,0],"595.80","Calculate regular pay and overtime separately.",
  "Regular pay is 35 × $14.40 = $504. The extra 4.25 hours earn $91.80.",
  "Gross pay is $595.80.","precision");

const jobs=[
  ["Gallery",1500,32,48,24000],["Orchard",1250,36,50,21600],["Workshop",1800,25,46,20500],
  ["Theatre",2000,37.5,52,39000],["Archive",1600,30,45,22500],["Bakery",1450,40,47,27500],
  ["Pool",1120,25,52,15600],["Design studio",2250,34,48,36000],["Garden centre",1350,32,49,20000],
  ["Library",1920,37.5,50,37200]
] as const;
function contract(i:number,label:string,prompt:string,answer:number,hint:string,work:string,check:string,compare=0){
  const [place,cents,hours,weeks,salary]=jobs[i-1];
  const facts="The hourly job pays $"+(cents/100).toFixed(2)+" per hour for "+hours+" hours a week and "+weeks+" paid weeks a year. ";
  ask(place+" · "+label,facts+(compare?"The alternative salary is $"+salary+" a year. ":"")+prompt,
    "eaPayroll",[cents,hours,weeks,salary,compare],answer,hint,work,check);
}

section("Compare wages and annual salaries",pay,4,[34],"Read the work pattern carefully. A weekly wage, a four-week payment and an average calendar month are different quantities.",
  ["Half an hour matters","A 27.5-hour week at $16 earns 27 × $16 plus $8, or $440. At 46 paid weeks the annual total is $20 240. Unpaid weeks add no wages."]);
contract(1,"weekly wage","Find the wage in dollars for one paid week.",480,"Use the hours in one week.","32 hours at $15 each gives 32 × 15.","The weekly wage is $480.");
contract(2,"two-week payment","How many dollars cover two full paid weeks?",900,"Use two weeks of hours.","Two weeks give 72 hours.","72 × $12.50 = $900.");
contract(3,"daily average","The weekly hours are divided equally among five days. Find the pay for a day in dollars.",90,"Divide the hours by five first.","25 ÷ 5 = 5 hours per day.","Five hours earn 5 × $18 = $90.");
contract(4,"part hours","Calculate a full weekly payment in dollars.",750,"Read 37.5 as 37 hours and 30 minutes.","37 hours pay $740. Half an hour adds $10.","The week earns $750.");
contract(5,"unpaid time","Using a year of 52 weeks, how many weeks receive no pay?",7,"Compare the contracted weeks with 52.","There are 45 paid weeks.","52 − 45 = 7 unpaid weeks.");
contract(6,"four-week payment","Find the pay in dollars for four paid weeks.",2320,"Count 160 paid hours.","One week earns 40 × $14.50 = $580.","Four paid weeks earn $2320.");
contract(7,"a shorter week","One week is cut to 20 hours without compensation. How many dollars of pay are lost?",56,"Calculate the pay for the missing hours only.","Five fewer hours are paid.","5 × $11.20 = $56 lost.");
contract(8,"split a week","After 20 paid hours, how many more dollars are due for the rest of a normal week?",315,"Use the remaining hours.","34 − 20 = 14 hours remain.","14 × $22.50 = $315.");
contract(9,"two shifts","The week consists of four equal shifts. How many dollars are earned for two shifts?",216,"Two shifts are half the week.","The hours are 32 ÷ 2 = 16.","16 × $13.50 = $216.");
contract(10,"weekly total","Calculate the weekly wage in dollars using the full decimal time.",720,"Multiply before rounding.","37.5 hours means 75 half-hours. Each pays $9.60.","75 × $9.60 = $720.");

section("Count the paid weeks",cash,3,[41],"Use the stated number of paid weeks. Divide annual pay by twelve to get a monthly mean.",
  ["A calendar month","A job pays $540 for 48 weeks. Its annual pay is $25 920. Spread evenly over 12 months, this gives $2160 per month. A year with 52 paid weeks would give a different monthly mean."]);
contract(1,"annual bonus","What is the value in dollars of a bonus equal to 5% of annual hourly earnings?",1152,"First find a whole year of hourly earnings.","32 × $15 × 48 = $23 040.","Divide by 20 for 5%, giving $1152.");
contract(2,"annual pay","What is the annual total in dollars?",22500,"There are 50 paid weeks.","A full week pays $450.","50 × $450 = $22 500.");
contract(3,"monthly mean","Find the average monthly income in dollars over all 12 months.",1725,"Use annual pay divided by twelve.","46 × 25 × $18 = $20 700.","$20 700 ÷ 12 = $1725.");
contract(4,"half the year","How much is earned in dollars in 26 paid weeks?",19500,"Multiply the weekly amount by 26.","37.5 × $20 = $750 per week.","26 × $750 = $19 500.");
contract(5,"hours per year","How many hours are paid over the year?",1350,"No hourly rate is needed to count hours.","The job has 45 paid weeks of 30 hours.","45 × 30 = 1350 hours.");
contract(6,"annual pay","Find the annual income in dollars before deductions.",27260,"The weekly pay is $580.","Use 47 paid weeks.","$580 × (50 − 3) = $29 000 − $1740 = $27 260.");
contract(7,"quarter of a year","How many dollars cover 13 paid weeks?",3640,"A quarter of 52 weeks is 13 weeks.","25 × $11.20 = $280 per week.","13 × $280 = $3640.");
contract(8,"monthly budget","How much annual wage income in dollars is available per calendar month on average?",3060,"There are twelve months and 48 paid weeks.","34 × $22.50 = $765 per week.","$765 × 48 ÷ 12 = $3060.");
contract(9,"missed week","One of the planned weeks goes unpaid. Find the revised annual pay in dollars.",20736,"The revised count is 48 paid weeks.","Normal weekly pay is 32 × $13.50 = $432.","48 × $432 = $20 736.");
contract(10,"annual income","Find the total pay in dollars over the year.",36000,"Use the stated 50 paid weeks.","Each paid week earns $720.","$720 × 50 = $36 000.");

section("Put offers on a common basis",cash,4,[51,55],"Compare gross annual amounts over the same period. State the denominator in a percentage comparison.",
  ["A fair comparison","A salary of $26 400 exceeds yearly wages of $24 000 by $2400. Relative to the wages the excess is 10%. The same difference as a percentage of the salary would be smaller."]);
contract(1,"percentage shortfall","By what percentage of the salary is the hourly job’s annual income lower?",4,"Use the salary as the reference.","48 × 32 × $15 = $23 040. The gap is $960.","100 × 960 ÷ 24 000 = 4%.",1);
contract(2,"annual advantage","How many dollars more does the hourly job pay in a year?",900,"Put wages and salary on the same time scale.","50 × 36 × $12.50 = $22 500.","$22 500 − $21 600 = $900.",1);
contract(3,"small difference","Find the absolute annual difference between the offers in dollars.",200,"Calculate yearly wages.","46 × 25 × $18 = $20 700.","The hourly job exceeds the salary by $200.",1);
contract(4,"equal or different","Calculate the absolute difference in dollars between the annual amounts.",0,"Equal offers are possible.","52 × 37.5 × $20 = $39 000.","The two annual totals match. The difference is $0.",1);
contract(5,"beat the salary","If extra weeks at the same hours are available, what is the least total number of paid weeks needed to exceed the salary?",47,"The weekly amount is $480. Test both whole counts around the division.","$22 500 ÷ $480 = 46.875.","46 weeks give $22 080 and 47 give $22 560. The least total is 47 weeks.",1);
contract(6,"one extra week","The hourly job gains one more paid week. How many dollars above the salary is its revised annual total?",340,"Use 48 paid weeks.","48 × $580 = $27 840.","The new total exceeds $27 500 by $340.",1);
contract(7,"required rise","By how many dollars must the weekly wage rise to match the salary over the same 52 paid weeks?",20,"Divide the salary by 52 and compare the weekly amounts.","The salary is equivalent to $300 per week. Wages are $280.","An increase of $20 a week reaches the salary.",1);
contract(8,"monthly advantage","How many dollars more per calendar month on average does the hourly offer provide?",60,"Calculate the annual difference before dividing by twelve.","Wages total $36 720, a difference of $720.","The monthly advantage is $720 ÷ 12 = $60.",1);
contract(9,"equalising payment","What annual bonus in dollars on the salary would make both totals equal?",1168,"Find the shortfall relative to yearly wages.","The hourly job pays $432 × 49 = $21 168.","The salary needs a bonus of $21 168 − $20 000 = $1168.",1);
contract(10,"weeks to overtake","If weeks can be added at the same rate, what is the minimum total number of paid weeks required for the hourly job to pay more than the salary?",52,"Test the last two possible weeks in a 52-week year.","51 × $720 = $36 720, which is still too little.","52 × $720 = $37 440, so 52 weeks are required.",1);

section("Check the assumptions",pay,2,[62],"Ask which weeks are unpaid before comparing offers.",
  ["Paid leave","A fixed salary is quoted for the year. Do not reduce it for paid leave. For a weekly contract, count only the weeks explicitly paid."]);
ask("Unpaid breaks","A guide earns $17 per hour for 25 hours a week. In a 52-week year, four holiday weeks and two separate training weeks are unpaid. How many dollars are earned?",
  "eaPayroll",[1700,25,46,20000,0],19550,"Subtract both non-overlapping breaks.",
  "There are 46 paid weeks, each earning $425.",
  "46 × $425 = $19 550.");
ask("A close decision","Offer A is $18.50 an hour for 32 hours over 47 paid weeks. Offer B is $2310 a month for 12 months. How much greater is the higher annual pay in dollars?",
  "eaPayroll",[1850,32,47,27720,0],104,"Calculate each annual amount independently.",
  "A gives 18.50 × 32 × 47 = $27 824. B gives $27 720.",
  "A is higher by $104 a year.");

section("Distinguish gross from take-home pay",percent,5,[63,71],"Gross pay is the starting amount. Apply each stated deduction to the correct base, then subtract the total.",
  ["Check a pay slip","Gross pay is $900. A 6% contribution is $54. With a fixed $16 fee the deductions are $70. Take-home pay is $830. Add $70 back to recover the gross amount."]);
ask("A deduction and a fee","A slip shows gross pay $840, a contribution of 7.5% of gross pay and a fixed fee of $12. How many dollars are taken home?",
  "eaSlip",[840,7.5,1200,0],765,"The percentage is based on $840.",
  "The contribution is $63 and total deductions are $75.",
  "Take-home pay is $840 − $75 = $765.");
const slipA="The monthly gross pay is $1600. A contribution is 8% of gross pay and a travel pass costs $32. ";
ask("Slip A · monthly mean",slipA+"If the contribution is the same for three months, what is the mean monthly contribution in dollars?",
  "eaSlip",[1600,8,3200,0],128,"Each month has the same contribution.",
  "Eight per cent of $1600 is $128.",
  "Three equal values have the same mean, $128.");
ask("Slip A · all deductions",slipA+"Find total monthly deductions in dollars.",
  "eaSlip",[1600,8,3200,0],160,"Include both the percentage and the fixed item.",
  "The percentage gives $128.","Add $32 to obtain $160.");
ask("Slip A · balance",slipA+"Find the monthly take-home amount in dollars.",
  "eaSlip",[1600,8,3200,0],1440,"Take both deductions from gross pay.",
  "Together the deductions are $128 + $32 = $160.",
  "$1600 − $160 = $1440.");
ask("Slip A · annual effect",slipA+"The same deductions apply for 12 months. What is the total deducted in dollars over the year?",
  "eaSlip",[1600,8,3200,1],1920,"Calculate one month first.",
  "The contribution and pass together cost $160 each month.",
  "12 × $160 = $1920.");
ask("Slip A · cancel a pass",slipA+"If the pass is cancelled with no other changes, what is the new monthly net pay in dollars?",
  "eaSlip",[1600,8,3200,0],1472,"Keep the percentage contribution.",
  "Only $128 is now deducted.",
  "The net amount becomes $1600 − $128 = $1472.");
const slipB="A second slip shows gross pay $2250, a contribution of 6% of gross and a fixed charge of $22.50. ";
ask("Slip B · fixed part",slipB+"How many cents is the fixed charge?",
  "eaSlip",[2250,6,2250,0],2250,"A whole dollar is 100 cents.",
  "The 22 dollars are 2200 cents.",
  "Add 50 cents to get 2250 cents.");
ask("Slip B · variable part",slipB+"Find the contribution in dollars.",
  "eaSlip",[2250,6,2250,0],135,"Apply the rate to the gross amount.",
  "One per cent of $2250 is $22.50.",
  "Six times $22.50 gives $135.");
ask("Slip B · combined rate",slipB+"What percentage of gross pay is deducted in total?",
  "eaSlip",[2250,6,2250,0],7,"Write the fixed charge as a percentage of the same gross amount.",
  "The fixed charge equals 1% of $2250.",
  "Adding the 6% contribution gives 7% altogether.");
ask("Slip B · pay received",slipB+"Give take-home pay in dollars to 2 decimal places.",
  "eaSlip",[2250,6,2250,0],"2092.50","Subtract both items once.",
  "Deductions total $135 + $22.50 = $157.50.",
  "$2250 − $157.50 = $2092.50.","precision");
ask("Slip B · detect a mistake",slipB+"A clerk enters net pay of $2115. By how many dollars is this too high? Give 2 decimal places.",
  "eaSlip",[2250,6,2250,1],"22.50","Compare the entry with gross pay less the contribution.",
  "The clerk subtracted $135 and missed the $22.50 charge.",
  "The correct pay is $2092.50, so the entry is $22.50 too high.","precision");

section("Compare weekly earnings",average,4,[75,79],"Choose a mean, a median or a difference. Keep the same time period and currency.",
  ["Check an uneven month","Four weekly totals of $320, $340, $330 and $610 have mean $400. The two middle values are $330 and $340, giving median $335. The large last payment affects the mean more."]);
const weeks="Four weekly payments are $360, $420, $390 and $570. ";
ask("One month · mean",weeks+"Find the mean weekly payment in dollars.",
  "eaWeekly",[360,420,390,570,0],435,"Share the sum equally among four weeks.",
  "The combined payments total $1740.","$1740 ÷ 4 = $435.");
ask("One month · median",weeks+"Find the median weekly pay in dollars.",
  "eaWeekly",[360,420,390,570,0],405,"Sort before taking the two central values.",
  "In order the values are 360, 390, 420 and 570.",
  "The median is (390 + 420) ÷ 2 = $405.");
ask("One month · range",weeks+"Find the range in dollars.",
  "eaWeekly",[360,420,390,570,1],210,"Find the difference between the extremes.",
  "The largest payment is $570 and the smallest is $360.",
  "The range is $210.");
ask("Two workers · contribution","Kai earns $1800 gross and pays 5% of gross plus a $40 fee. Find total deductions in dollars.",
  "eaSlip",[1800,5,4000,0],130,"The charge comes in two parts.",
  "5% of $1800 is $90.",
  "Add $40 for total deductions of $130.");
ask("Two workers · compare net pay","Kai takes home $1670. Lina earns $1850 gross, with an 8% contribution and a $20 fee. How many dollars more does Lina take home?",
  "eaSlip",[1850,8,2000,0],12,"Subtract Lina’s deductions before comparing.",
  "Lina takes home $1850 − $148 − $20 = $1682.",
  "The difference is $1682 − $1670 = $12.");
ask("Two workers · recover gross pay","A worker takes home $1580 after a 10% contribution on gross pay and a fixed $40 fee. Find the gross amount in dollars.",
  "eaSlip",[1600,10,4000,0],1800,"Restore the fixed fee first. Use the slider to check your answer.",
  "$1580 + $40 = $1620 represents 90% of gross pay.",
  "$1620 ÷ 0.90 = $1800.");
ask("Two workers · set the fee","A worker earns $2000 gross. A contribution of 9% and one fixed fee leave $1795. Find the fixed fee in dollars.",
  "eaSlip",[2000,9,0,0],25,"Separate the contribution from all deductions.",
  "$2000 − $1795 = $205 was deducted, including $180 as the contribution.",
  "The fixed fee was $205 − $180 = $25.");
ask("Compare currencies","Two weekly payments are 120 A and 180 A. At a fixed rate of 1 A = 1.40 B, find the mean weekly payment in B.",
  "cashRate",[15000,1400,0],210,"Average in A first. There are no fees.",
  "The mean is (120 + 180) ÷ 2 = 150 A.",
  "150 × 1.40 = 210 B.");

section("Read progressive tax tables",cash,6,[83,89,92,95],"Use the fictional rules printed in each question. Fill the bands from the bottom upwards. Only the income in a band takes its rate.",
  ["A fictional three-band system","The first $8000 is free. The next $12 000 is charged at 10% and the rest at 30%. For $23 000 the charges are $0, $1200 and $900. The total is $2100. The 30% rate applies only to the top $3000."]);
const tableA="In fictional Table A, the first $10 000 is tax-free, the next $20 000 is taxed at 10% and the rest at 25%. ";
const tableB="In fictional Table B, the first $12 000 is tax-free, the next $18 000 is taxed at 15% and the rest at 30%. ";
const bandA=(income:number)=>[income,10000,20000,10,25,0];
const bandB=(income:number)=>[income,12000,18000,15,30,0];
ask("Locate the second threshold",tableA+"At what income in dollars is the middle band just full?",
  "eaBands",bandA(23000),30000,"The width of a band differs from its upper boundary.",
  "Start with the $10 000 free band.",
  "Add the $20 000 width to reach $30 000. Only excess income is taxed at 25%.");
ask("Build the calculation",tableA+"Calculate the tax in dollars on $38 000.",
  "eaBands",bandA(38000),4000,"Split the income into $10 000, $20 000 and the rest.",
  "The middle band costs 10% of $20 000 = $2000. The excess is $8000.",
  "The top charge is 25% of $8000 = $2000. Total tax is $4000.");
ask("From a weekly amount","A worker earns $760 per week for 50 weeks. How many dollars of annual income should be put into a yearly tax table?",
  "eaUnit",[50,76000,0,0],38000,"Use annual gross income. One paid week is one unit.",
  "The worker earns $760 in each paid week.",
  "50 × $760 = $38 000.");
ask("Table A · within the allowance",tableA+"How many dollars of tax are due on $9500?",
  "eaBands",bandA(9500),0,"Check the first boundary.",
  "The whole income lies below $10 000.",
  "No income reaches a charged band. Tax is $0.");
ask("Table A · just over",tableA+"How many dollars of tax are due on $10 600?",
  "eaBands",bandA(10600),60,"Only part of this income is taxable.",
  "The amount above the first threshold is $600.",
  "10% of $600 is $60.");
ask("Table A · middle band",tableA+"Find the income left after tax on $24 500, in dollars.",
  "eaBands",bandA(24500),23050,"Deduct the tax only after finding the portion in the middle band.",
  "$14 500 is taxed at 10%, giving $1450.",
  "$24 500 − $1450 = $23 050.");
ask("Table A · on a boundary",tableA+"How many dollars of tax are due on exactly $30 000?",
  "eaBands",bandA(30000),2000,"At the boundary the upper band is empty.",
  "$10 000 is free and all $20 000 of the next band is used.",
  "The tax is 10% of $20 000 = $2000.");
ask("Table A · top band",tableA+"Find the take-home amount in dollars from $46 000 if there are no other deductions.",
  "eaBands",bandA(46000),40000,"Work out the tax on the last $16 000 separately.",
  "Tax is $2000 + 25% of $16 000 = $6000.",
  "Take-home pay is $46 000 − $6000 = $40 000.");
ask("Table B · split",tableB+"How many dollars of a $42 000 income enter the top band?",
  "eaBands",bandB(42000),12000,"Add the widths of the first two bands.",
  "The first $30 000 fills the free and middle bands.",
  "The remaining $42 000 − $30 000 = $12 000 enters the top band.");
ask("Table B · total charge",tableB+"Calculate the tax in dollars on $42 000.",
  "eaBands",bandB(42000),6300,"The two taxable slices are $18 000 and $12 000.",
  "The first tax charge is 15% of $18 000 = $2700.",
  "The higher charge is $3600. Together they give $6300.");
ask("Table B · audit the method",tableB+"Someone charges 30% on every dollar of a $42 000 income. What is wrong?",
  "eaBands",bandB(42000),"Only the last $12 000 takes the top rate","Which part of the income passed both thresholds?",
  "The first $12 000 is free and the next $18 000 has its own rate.",
  "Only the excess above $30 000 takes the 30% rate.",["The first $30 000 is all free","Only the last $12 000 takes the top rate","All income takes the middle rate"]);
ask("Table B · average rate",tableB+"The tax on $42 000 is $6300. What percentage of total income is taxed away?",
  "eaBands",bandB(42000),15,"Use the entire income as the denominator.",
  "Calculate 100 × 6300 ÷ 42 000.",
  "The average rate is 15%. The rate on the last dollar is 30%.");
ask("Table B · cross a threshold",tableB+"A salary rises from $29 000 to $31 000. By how many dollars does the tax increase?",
  "eaBands",bandB(31000),450,"Split the rise at $30 000.",
  "The first extra $1000 is charged at 15% and the next extra $1000 at 30%.",
  "The extra tax is $150 + $300 = $450.");
ask("Table B · keep the increase",tableB+"A salary rises from $29 000 to $31 000. By how many dollars does take-home pay increase?",
  "eaBands",bandB(31000),1550,"Find the additional tax on each half of the rise.",
  "Tax increases by 15% of $1000 plus 30% of $1000, or $450.",
  "The worker keeps $2000 − $450 = $1550.");

section("Check a claim about pay",percent,1,[101],"Questions 96–100 are optional investigations for the full route. Use the fictional bands for the timed check at question 101.",
  ["Compare like with like","A rate of 10% of $600 gives $60. A flat fee of $60 would match it at this income only. Compare more than one income before drawing a general conclusion."]);
function research(title:string,prompt:string,v:number[],options:string[],hint:string,reason:string,answer:string){
  ask("Optional · "+title,prompt,"pcAmount",v,answer,hint,reason,"The supported conclusion is “"+answer+"”.",options);
}
research("a missing base","Two notices each promise a 6% bonus. Which detail is needed to compare the cash amounts?",[900,6],
  ["The colour of each notice","The pay used as the base","Only the month name"],"A percentage acts on an amount.",
  "Six per cent of $900 gives $54, whereas 6% of $1200 gives $72.","The pay used as the base");
research("a missing period","A report compares a weekly fee with a monthly contribution. What should be done first?",[800,5],
  ["Assume every month has four weeks","Use the same time period","Ignore one fee"],"A year can be used for both figures.",
  "A weekly figure may have 52 payments and a monthly one 12. Count the paid periods explicitly.","Use the same time period");
research("a changing sample","The reported average pay rose by 8% after a new group of workers joined. What is safe to conclude?",[1500,8],
  ["Every worker received 8% more","The group mean increased","Every worker received a rise"],"A mean summarises the group.",
  "A change in membership can change the mean while individual pay stays fixed.","The group mean increased");
research("a published rate","A fictional survey lists the highest band rate as 30%. Which detail is missing before an individual tax bill can be computed?",[3500,30],
  ["Only the employer name","Income and the full band rules","Only the top rate"],"A top rate describes the highest slice.",
  "Different incomes can use different bands. The thresholds and rates must be specified.","Income and the full band rules");
research("a fixed fee","A $40 fixed collection fee is compared for earnings of $800 and $1600. Which claim is correct?",[800,5],
  ["The fee takes a larger share of $800","It takes the same percentage","The fee takes a larger share of $1600"],"Compare 40 divided by each income.",
  "The fee is 5% of $800 but only 2.5% of $1600.","The fee takes a larger share of $800");
ask("Retain one more dollar",tableA+"Income rises from $30 000 to $30 001. How many extra cents of take-home pay are received?",
  "eaBands",bandA(30001),75,"Only one dollar is in the top band.",
  "The extra dollar is taxed at 25%, costing 25 cents.",
  "The worker keeps 100 − 25 = 75 cents.");

section("Independent check",pay,5,[102,103,104],"Check overtime, take-home pay and a comparison over the same year.");
ask("Exit · overtime","An 8-hour shift pays $16 per hour plus a 25% premium on any additional time. Find total pay in dollars for 9 hours 30 minutes.",
  "eaClock",[570,8,1600,25,0],158,"Only the final 1.5 hours have the premium.",
  "Regular pay is $128. Overtime is paid at $20 per hour.",
  "Total pay is $128 + 1.5 × $20 = $158.");
ask("Exit · deductions","From $1300 gross pay a worker pays a 4% contribution and a fixed $18. How many dollars are left?",
  "eaSlip",[1300,4,1800,0],1230,"Calculate 4% of gross pay.",
  "The contribution is $52 and total deductions are $70.",
  "Take-home pay is $1300 − $70 = $1230.");
ask("Exit · annual comparison","A job pays $15 per hour for 30 hours each week over 48 paid weeks. A salary pays $1850 per month for 12 months. How many dollars more is the higher annual amount?",
  "eaPayroll",[1500,30,48,22200,0],600,"Use paid weeks for wages and calendar months for salary.",
  "Wages are $450 × 48 = $21 600. Salary is $1850 × 12 = $22 200.",
  "The salary pays $600 more over a year.");

export const earningDeck=assemble(course[94],groups,cards,{model:"eaClock",seed:[1950,30,1200,50,0]},{
  hook:"An advertised hourly rate looks higher. Would you still choose it after counting unpaid weeks and deductions?",
  objective:"Calculate earnings, compare annual offers, check take-home pay and apply a supplied table of rates to separate parts of income.",
  success:"I can choose the correct base and time period, handle overtime and check that net pay plus deductions equals gross pay.",
  codes:"C1.16 / E1.16 · C1.12 / E1.12 · C1.13 / E1.13 · C1.14 / E1.14 · C9.3 / E9.3",
  homework:"Invent two offers for a 30-hour working week. One pays for 46 weeks and the other has a monthly salary. Make the annual amounts differ by less than $500. Show how a 5% contribution on both offers changes the difference.",
  examples,notes:[
    ["Unit pay","Multiply the paid count by the rate and add any fixed amount once. Keep dollars and cents distinct. For commission, multiply the eligible sales by the decimal rate."],
    ["Overtime","Change minutes to hours by dividing by 60. A 50% premium makes the overtime rate 1.5 times the normal rate. Split time before calculating pay."],
    ["Time periods","Weekly wages times the actual paid weeks give annual wages. An annual salary divided by 12 gives a monthly mean. A four-week payment is not necessarily a calendar month."],
    ["Gross and net","Gross pay is before deductions. Net pay is what remains. Apply each percentage to the base stated on the slip and check the result by adding the deductions back."],
    ["Progressive tables","Fill each band only to its limit. The highest rate reached applies only to the part in that band. Use the rate table in the question. The jobs, rates and tax tables are fictional."],
    ["Full route","The three job comparisons in questions 31–60 use the same ten offers for different calculations. Questions 96–100 are optional investigations."]
  ]
});
