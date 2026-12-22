import {assemble,course} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";
import type {MoneyModel} from "./public-money-tools";

const {groups,cards,examples,section,ask}=lessonCards<MoneyModel>();
const costs="money-totals-and-change",rates="money-exchange-rates";
section("Read the bill",costs,8,[1,2,4],"Keep dollars and cents consistent and spot a fixed charge.",
  ["Checking change","Four badge reels cost $1.85 each. A flat handling charge is $1.20. In cents the order costs 4 × 185 + 120 = 860. Paying $10 leaves 140 cents, or $1.40."]);
ask("Order for the studio","A studio buys 7 paint trays at $2.35 each. Delivery for the entire order costs $3.80. What is the bill in dollars?",
  "cashTill",[7,235,380,25],20.25,"Separate the two charges.","The trays cost 7 × 235 = 1645 cents.","Add 380 cents once. The total is 2025 cents or $20.25.");
ask("Change at the desk","A club buys 9 rolls of tape for $1.47 each and pays $2.50 for delivery. Find the change in dollars from $20.",
  "cashTill",[9,147,250,20],4.27,"Find the whole bill before subtracting.","The cost is 9 × $1.47 + $2.50 = $15.73.","$20.00 − $15.73 = $4.27. Add the change back to check.");
ask("A single fixed cost","Eight handles cost $3.40 each. A single packing fee is $1.60. Which calculations give the total in dollars? Select all.",
  "cashTill",[8,340,160,30],"8 × 3.40 + 1.60|(8 × 340 + 160) ÷ 100","The fee is charged once.","In dollars, multiply 3.40 by 8 before adding 1.60.","In cents use 8 × 340 + 160 and divide by 100. Both give $28.80.",["8 × (3.40 + 1.60)","8 × 3.40 + 1.60","(8 × 340 + 160) ÷ 100","8 × 340 + 160"]);
ask("Stay within budget","There is $35 to spend on folders at $2.85 each. Delivery is $4 for the order. What is the greatest number of folders possible?",
  "cashTill",[10,285,400,35],10,"Reserve delivery money first.","The folders can cost at most $31. Ten cost $28.50.","Eleven cost $31.35 before delivery. Ten is the greatest affordable count.");

const pack="A supplier sells sealed packs of 8 clips for $3.60 or 12 clips for $4.80. ";
section("Compare complete purchases",costs,10,[5,7,8],"Compare like quantities and test both options for a real order.",
  ["Price per item and price paid","Boxes of ten cost $3 and boxes of six cost $2.10. Ten gives the lower unit price at 30 cents, but an order for just six items costs less with the small box."]);
ask("Unit prices",pack+"Give the cost in cents per clip for the 8-pack and then the 12-pack.",
  "cashPack",[13,8,360,0],[45,40],"Convert each pack price to cents.","Divide 360 by 8 to get 45 cents.","Divide 480 by 12 to get 40 cents.","ordered");
ask("Enough clips",pack+"Only 12-packs are available. For 26 clips, find the smallest number of packs and then the number of spare clips.",
  "cashPack",[26,12,480,0],[3,10],"A partly used pack must still be bought.","Two packs contain 24 clips. A third is needed.","Three contain 36, giving 36 − 26 = 10 spare.","ordered");
ask("When the unit price misleads",pack+"You need 13 clips and must buy one pack size only. Which purchase has the smallest total cost?",
  "cashPack",[13,12,480,1],"Two 8-packs","Calculate the cost of enough packs for each option.","One pack of either size is too small. Two 8-packs cost $7.20.","Two 12-packs cost $9.60. Choose the 8-packs even though each clip costs more.",["One 12-pack","Two 12-packs","Two 8-packs","Three 8-packs"]);
ask("Mix the sizes",pack+"You may mix sizes. What is the minimum cost in dollars for at least 20 clips?",
  "cashPack",[20,8,360,0],8.4,"Compare buying none, one or at least two of the larger pack.","Three 8-packs cost $10.80. One of each gives 20 for $8.40.","Two 12-packs cost $9.60. Further packs increase the cost, so $8.40 is least.");

const rate="Use the stated rate of 1 A = 1.28 B with no fees. ";
section("Exchange in both directions",rates,12,[9,10,12,13],"Use the units in the quotation to choose multiplication or division.",
  ["Undo an exchange","If 1 A buys 1.60 B, then 75 A buys 120 B. To buy 40 B start with 40 ÷ 1.60 = 25 A. Check the direction by multiplying 25 by 1.60."]);
ask("Going abroad",rate+"How many B do you receive for 85 A?",
  "cashRate",[8500,1280,0],108.8,"Each A buys more than one B.","The quote gives B per A, so multiply 85 by 1.28.","The payment is 108.80 B.");
ask("Return with cash",rate+"Convert 158.40 B to A.",
  "cashRate",[15840,1280,1],123.75,"Divide by the amount of B in one A.","Solve 1.28 × amount in A = 158.40.","The result is 123.75 A. Multiplying by 1.28 recovers 158.40 B.");
ask("Find the quotation","A traveller exchanges 64 A and receives 86.40 B with no fee. How many B does one A buy?",
  "cashRate",[6400,1350,0],1.35,"Find B per unit of A.","Divide 86.40 B by 64 A.","Each A buys 1.35 B. The reciprocal would give A per B.");
ask("A three-place quote","The rate is 1 A = 1.285 B with no fees. Convert 125.75 A to B, rounding only the final payment to two decimal places.",
  "cashRate",[12575,1285,0],161.59,"Use all three places in the quoted rate.","125.75 × 1.285 = 161.58875.","The third decimal is 8, so pay 161.59 B.");
ask("Cost in your own currency","A ticket is priced at 78.36 B. At 1 A = 1.175 B, what is its equivalent in A to the nearest cent?",
  "cashRate",[7836,1175,1],66.69,"The given price is in B.","Divide 78.36 by 1.175 to get 66.68936…","Round to 66.69 A. This is less than the number of B, as expected.");

const desks="S pays 1.22 B per A with no fee. T pays 1.27 B per A and deducts 4 B once after conversion. ";
section("A better advertised rate",rates,12,[14,15,16,18],"Investigate how the input amount changes which offer wins.",
  ["Compare like with like","A desk offers 1.50 B per A with a 3 B fee. A second offers 1.45 with no fee. For 40 A the payouts are 57 B and 58 B. The extra 0.05 B per A has earned only 2 B towards the fee."]);
ask("A small exchange",desks+"For 40 A give the payouts in B, first S and then T.",
  "cashDesk",[40,122,127,400],[48.8,46.8],"Subtract the fee from T’s output.","S gives 40 × 1.22 = 48.80 B.","T gives 40 × 1.27 − 4 = 46.80 B.","ordered");
ask("Break-even amount",desks+"At what amount in A are the payouts equal? Move the amount on the model to test it.",
  "cashDesk",[60,122,127,400],80,"Each A earns an extra 0.05 B at T before the fee.","To cover the fee, 0.05 times the amount must equal 4.","The input is 4 ÷ 0.05 = 80 A. Both then pay 97.60 B.");
ask("Amounts that favour T",desks+"Select every input that gives more B at T.",
  "cashDesk",[80,122,127,400],"81 A|150 A","Compare the extra exchange return with 4 B.","T earns 0.05 B more per A. This covers exactly 4 B at 80 A.","Only amounts greater than 80 A favour T. Equality gives no advantage.",["45 A","80 A","81 A","150 A"]);
ask("Large exchange",desks+"For an exchange of 275 A, how many more B does T pay than S?",
  "cashDesk",[275,122,127,400],9.75,"Work with the difference in the rates.","The extra before fees is 275 × 0.05 = 13.75 B.","Subtract 4 B to get 9.75 B.");
ask("Which currency pays the fee?","A customer converts 96 A at 1 A = 1.25 B. The desk charges 3 B after conversion. Select the correct calculation for the number of B received.",
  "cashDesk",[96,122,125,300],"96 × 1.25 − 3","Check the unit of every term being subtracted.","Multiplying by 1.25 first produces 120 B.","Subtract the 3 B charge to leave 117 B. Subtracting 3 before multiplying would charge 3 A.",["(96 − 3) × 1.25","96 × 1.25 − 3","96 ÷ 1.25 − 3","(96 − 3) ÷ 1.25"]);

const chain="One A buys 1.235 B, and one B buys 1.46 C. ";
section("Where to round",rates,10,[19,20,21],"Identify actual payments and keep full precision between calculations.",
  ["Cancellation of units","At 2.4 B per A and 0.75 C per B, one A is worth 2.4 × 0.75 = 1.8 C. The factor B cancels. A single payment for 12 A would give 21.60 C."]);
ask("Build one rate",chain+"Give the exact number of C per A before rounding any money.",
  "cashChain",[100,1235,1460,0],1.8031,"Think of exchanging exactly one A.","First it becomes 1.235 B. Each B is worth 1.46 C.","The new rate is 1.235 × 1.46 = 1.8031 C per A.");
ask("One payment",chain+"An online checkout converts 12.75 A directly to C. No B is paid out. Give the final amount in C to the nearest cent.",
  "cashChain",[1275,1235,1460,0],22.99,"Use the full value of the intermediate calculation.","The intermediate value is 15.74625 B. Multiply it by 1.46 to get 22.989525 C.","Only the final payment is rounded. The result is 22.99 C.");
ask("Two payments",chain+"Instead, 12.75 A is exchanged for B in cash, rounded to the nearest cent. All this cash is then exchanged for C, again rounded to the nearest cent. Give the two payments in order.",
  "cashChain",[1275,1235,1460,1],[15.75,23],"An actual payment changes the amount available at the next desk.","12.75 × 1.235 = 15.74625 B, so the customer receives 15.75 B.","15.75 × 1.46 = 22.995 C. Half a cent rounds up to 23.00 C.","ordered");

section("Independent check",costs,8,[22,23,24],"Check a bill, reverse a conversion and justify a supplier choice.");
ask("Exit · cash drawer","A box office sells 6 tickets at $4.25 each and charges $1.75 once per booking. What change in dollars is due from $30 for one booking?",
  "cashTill",[6,425,175,30],2.75,"There is one booking.","The bill is 6 × $4.25 + $1.75 = $27.25.","Subtract $27.25 from $30 to leave $2.75.");
ask("Exit · currency direction","The fee-free rate is 1 A = 1.44 B. A hotel charges 205.20 B. Find the equivalent in A.",
  "cashRate",[20520,1440,1],142.5,"The charge is already in B.","Divide 205.20 by 1.44.","The answer is 142.50 A. Check that 142.50 × 1.44 = 205.20.");
ask("Exit · choose a desk","S offers 1.16 B per A without a fee. T offers 1.20 B per A and deducts 5 B after conversion. Which statement is true for 100 A?",
  "cashDesk",[100,116,120,500],"S pays 1 B more","Work out the two net amounts.","S pays 116 B. T pays 120 − 5 = 115 B.","S pays 1 B more for this amount.",["T pays 4 B more","They pay the same","S pays 1 B more","T pays 1 B more"]);

export const moneyDeck=assemble(course[72],groups,cards,{model:"cashDesk",seed:[40,122,127,400]},{
  hook:"A counter offers a better rate. Could you walk away with less money?",
  objective:"Calculate actual costs, exchange money in both directions and evaluate competing offers.",
  success:"I can identify the units, include each charge once, round when a payment is made and justify a best buy.",
  codes:"C1.16 / E1.16 · C1.11 / E1.11 · C1.9 / E1.9",
  homework:"Design two exchange offers that pay exactly the same for 120 A. Include a fixed fee in just one offer. Test 60 A and 180 A and explain the change.",
  examples,notes:[
    ["Money conventions","All exchange rates in this lesson are examples. Each unit has 100 cents. Record payments with two decimal places. Half a cent rounds upwards."],
    ["Ordering","Include a fixed fee once per order. Count whole packs, then compare the totals for enough items."],
    ["Direction","If 1 A buys r B, multiply an amount in A by r to get B. Divide the amount in B by r to recover A when no fee applies."],
    ["Costs","A charge in A belongs with the amount in A. A charge in B belongs with the amount in B. Check the exact terms of the offer."],
    ["Two rates","For one settlement use the unrounded product of both rates. If money changes hands between conversions, the second calculation starts from the amount actually received."]
  ]
});
