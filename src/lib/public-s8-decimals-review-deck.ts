import {assemble,type Model} from "./public-lesson";
import {lowerLessons} from "./public-lower-lessons";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<Model>();
const reader="lower-0862-s8-decimals-percentages",order="lower-0862-s8-place-value-rounding";

section("Choose one scale",order,9,[1,2,3,4],"Compare values before calculating. Explain which quantity a greater signed number represents.",
  ["Compare a negative pair","To compare −0.82 with ~-4/5~, write −0.820 and −0.800. The latter is less far below zero, so ~-0.82<-4/5~."]);
ask("A common denominator","Write ~11/20~, 0.506 and 0.56 as decimals in increasing order.","s8SignedCards",[11,20,506,3,0],[.506,.55,.56],
  "Use thousandths for all three.","The fraction is 550 thousandths.","Compare the counts 506, 550 and 560 to give 0.506, 0.55 and 0.56.","ordered");
ask("A signed pair","Compare −0.405 with ~-7/16~. Give the greater value and the positive distance between them.","s8SignedCards",[-7,16,-405,3,0],[-.405,.0325],
  "Write sixteenths using 0.0625.","The fraction is −0.4375, so −0.405 is greater.","The distance is ~0.4375-0.405=0.0325~.","ordered");
ask("A visible clearance","A shelf is 0.752 m wide. A tray is 74.9 cm wide. Give the shelf width and the clearance, both in millimetres.","s8UnitMatch",[752,3,749,1,2,0],[752,3],
  "Use a common unit and check the requested answer unit.","The shelf is 75.2 cm or 752 mm and the tray is 749 mm.","Their difference is 3 mm.","ordered");
ask("The fastest two lanes","The three finish times are 45.8 s, 45.08 s and 45.18 s. Give the winning lane number followed by the time gap to second place in seconds.","s8SwimClock",[4580,4508,4518,0],[2,.1],
  "Make 45.8 show hundredths.","The order is 45.08, 45.18 and 45.80. Lane 2 wins.","The gap to the next time is 0.10 s.","ordered");

section("Predict and check the product",reader,12,[5,6,7,8,9,10],"Estimate, then establish each position of the decimal point. Compare related products and their signs.",
  ["One place in each factor","For ~3.4\\times2.7~, estimate with ~3\\times3=9~. The integer product 918 scales to 9.18. The sign is positive and the scale agrees with the estimate."]);
ask("Estimate a parcel cost","For 3.8 kg at 5.2 credits per kg, give the estimate using one significant figure per factor and then the exact amount.","s8MultiplyPlaces",[38,1,52,1,0],[20,19.76],
  "Use four kilograms at five credits each.","The estimate is 20 credits.","The exact calculation uses ~38\\times52=1976~ with two decimal places, giving 19.76 credits.","ordered");
ask("Three places altogether","Find ~0.46\\times1.7~ and then ~4.6\\times1.7~.","s8MultiplyPlaces",[46,2,17,1,0],[.782,7.82],
  "Use the second result to check the scale of the first.","The integer fact is ~46\\times17=782~. Three places give 0.782.","Increasing one factor tenfold gives 7.82.","ordered");
ask("Complete the last region","A rectangular panel measures 4.3 m by 2.8 m. Give the product of the two fractional parts and then the total area in square metres.","s8DecArea",[43,28,0],[.24,12.04],
  "Split the first side at four and the second at two.","The corner is ~0.3\\times0.8=0.24~.","The whole area is ~8+0.6+3.2+0.24=12.04~ square metres.","ordered");
ask("A product with direction","Give ~(-0.35)\\times1.6~ and ~(-0.35)\\times(-1.6)~.","s8MultiplyPlaces",[-35,2,16,1,0],[-.56,.56],
  "The magnitudes agree.","The integer product is 560. Three places give magnitude 0.56.","One negative factor gives −0.56 and two give positive 0.56.","ordered");
ask("Recover a small factor","Find a and b if ~2.4a=0.84~ and ~0.24b=0.84~.","s8FactorWeb",[24,35,3,3,0],[.35,3.5],
  "Use ~24\\times35=840~.","The first pair must be 2.4 and 0.35.","With a tenfold smaller first factor, the partner increases to 3.5.","ordered");
ask("Scale both factors","Give the original product ~0.18\\times0.06~ and the product after multiplying each factor by ten.","s8MultiplyPlaces",[18,2,6,2,0],[.0108,1.08],
  "The product grows by two factors of ten.","The original has 108 ten-thousandths, or 0.0108.","The new value is one hundred times that, giving 1.08.","ordered");

section("Check a decimal division",reader,14,[11,12,13,14,15,16,17],"Keep both inputs in the same scale. Carry remainders into smaller units and use multiplication to check.",
  ["A price for one metre","A strip 1.5 m long costs 8.40 credits. The rate is ~8.4\\div1.5=84\\div15=5.6~. A check is ~5.6\\times1.5=8.4~."]);
ask("Transform the divisor","For ~2.76\\div0.4~ give the scaled dividend using divisor four and then the exact answer.","s8DivScale",[276,2,4,0,1,0],[27.6,6.9],
  "Multiply both inputs by ten.","The dividend becomes 27.6.","The quotient is ~27.6/4=6.9~.","ordered");
ask("Check a unit price","Five identical rolls each have 1.2 m of ribbon. One roll costs 4.86 credits. Give the rate per metre and the cost for five rolls.","s8UnitRate",[486,12,400,0],[4.05,24.3],
  "Use one roll to find the rate.","The rate is ~48.6/12=4.05~ credits per metre.","Five rolls cost ~5\\times4.86=24.30~ credits.","ordered");
ask("Which direction?","Find ~-8.4\\div1.4~ and ~-8.4\\div(-1.4)~.","s8DivScale",[-84,1,14,0,1,0],[-6,6],
  "Use 84 divided by fourteen.","The common magnitude is six.","The signs differ in the first division and match in the second, giving −6 then 6.","ordered");
ask("Estimate a quotient","Give the estimate using one significant figure per input and the exact answer for ~18.62\\div3.8~.","s8DivScale",[1862,2,38,0,1,0],[5,4.9],
  "Twenty divided by four gives the approximate size.","The estimate is five.","The exact calculation is ~186.2\\div38=4.9~. Check ~4.9\\times3.8=18.62~.","ordered");
ask("Continue with a remainder","Scale ~11.3\\div1.6~ to ~113\\div16~. Give the first whole quotient and its remainder in the scaled division.","s7DivisorTable",[16,113,5],[7,1],
  "Find the largest multiple of sixteen at or below 113.","Seven sixteens give 112.","One unit remains. The whole quotient is seven.","ordered");
ask("Finish the calculation","Report ~11.3\\div1.6~ exactly, then to two decimal places.","s7DivideColumns",[113,0,16,0],["7.0625","7.06"],
  "The leftover unit is one sixteenth.","The exact value is ~7+1/16=7.0625~.","The third decimal digit two leaves the hundredths unchanged. Write 7.06.","precision");
ask("Which multiplication checks?","Which statement verifies the answer to ~0.84\\div1.2~?","s8MultiplyPlaces",[12,1,7,1,0],"1.2 × 0.7 = 0.84",
  "The divisor times the answer should give the dividend.","The factor paired with 1.2 must be smaller than one.","Using ~1.2\\times0.7=0.84~ confirms a quotient of 0.7.",["1.2 × 7 = 0.84","1.2 × 0.7 = 0.84","1.2 × 0.07 = 0.84"]);

section("Choose an efficient route",reader,8,[18,19,20],"Identify the structure before using written arithmetic. Compare the bracketed and ungrouped expressions.",
  ["A product in disguise","For ~4.3\\times0.7+4.3\\times0.3~, the common factor 4.3 multiplies a total of one. The sum is 4.3."]);
ask("Locate the change","Find ~(1.6+0.4)\\times2.5~ and ~1.6+0.4\\times2.5~ in order.","s8OperationTree",[16,4,25,0,0],[5,2.6],
  "Decide which quantity is multiplied by 2.5.","The bracketed sum is two, giving five.","The second route gives ~1.6+1=2.6~.","ordered");
ask("A nearby ten","For ~3.25\\times9.9~, give the adjustment to subtract from 32.5 and then the exact product.","s8StripProduct",[325,10,10,0,0],[.325,32.175],
  "The missing part is one tenth of 3.25.","That adjustment is 0.325.","The product is ~32.5-0.325=32.175~.","ordered");
ask("Build one whole","Calculate ~0.125\\times7.2\\times8~ by pairing the outside factors. Give the product of the pair and then the complete product.","s8MultiplyPlaces",[125,3,8,0,0],[1,7.2],
  "Read 0.125 as one eighth.","Pairing one eighth with eight gives one.","One copy of 7.2 is 7.2.","ordered");

section("Which fabric offer?",reader,11,[21,22,23,24],"Compare equal quantities, estimate the order cost and check a claim against both rates.",
  ["Include the fee","A supplier selling fabric at 3.20 credits per metre with a fee of 1.50 charges ~3.20\\times4+1.50=14.30~ for four metres. The fee applies to the entire order once."]);
ask("Compare rates","A sells 2.5 m for 12.75 credits. B sells 1.8 m for 9.36 credits. Give their prices per metre in order.","s8UnitRate",[1275,25,500,0],[5.1,5.2],
  "The cheaper bundle might contain less fabric.","A costs ~127.5/25=5.1~ credits per metre.","B costs ~93.6/18=5.2~ credits per metre.","ordered");
ask("An order of six metres","A charges 5.10 per metre plus a single fee of 1.20 credits. B charges 5.20 per metre with no fee. Give the full costs for six metres from A and B in order.","s8MultiplyPlaces",[51,1,6,0,0],[31.8,31.2],
  "Add the fee after multiplying the A rate.","The cost from A is ~5.1(6)+1.2=31.8~.","The cost from B is ~5.2(6)=31.2~.","ordered");
ask("When do the prices meet?","A charges 5.10 per metre plus a 1.20 fee. B charges 5.20 per metre with no fee. Give the saving per metre before the fee when choosing A, and the length in metres for equal total costs.","s8DivScale",[12,1,1,0,1,0],[.1,12],
  "Each metre saves the same small amount before fees.","A saves 0.10 credit per metre.","The fee is offset at ~1.2/0.1=12~ metres. Each total is 62.4 credits.","ordered");
ask("A longer purchase","For 15 m at 5.10 plus one fee of 1.20 credits, compare with 5.20 per metre without a fee. Give the lower total and the saving.","s8MultiplyPlaces",[51,1,15,0,0],[77.7,.3],
  "Check the two total prices.","The fee option costs ~76.5+1.2=77.7~ credits. The other costs 78.","The first option costs 0.30 credit less.","ordered");

section("Exit · three independent checks",reader,6,[25,26,27],"Use common units, exact adjustment and a final rounded division.");
ask("Exit · two readings","Compare 0.095 kg and 94.5 g. Give the larger mass and the difference, in grams.","s8UnitMatch",[95,3,945,1,3,0],[95,.5],
  "One kilogram is 1000 grams.","The first mass is 95 g.","It exceeds the second by 0.5 g.","ordered");
ask("Exit · an exact delivery","A length of 6.9 m costs 2.40 credits per metre. Calculate the total in credits.","s8StripProduct",[240,7,10,0,0],16.56,
  "Price seven metres and remove the cost of a tenth of a metre.","Seven metres cost 16.80 credits. The excess is 0.24.","Subtracting gives 16.56 credits.");
ask("Exit · round a rate","A 2.3 m piece costs 8.70 credits. Give the rate in credits per metre to two decimal places.","s8DivScale",[87,1,23,0,2,0],"3.78",
  "Use an integer divisor.","The quotient ~87/23~ begins ~3.7826\\ldots~.","The third decimal place is two, giving 3.78 credits per metre.","precision");

export const decimalCheckpointDeck=assemble(lowerLessons[108],groups,cards,{model:"s8UnitRate",seed:[1275,25,500,0]},{
  hook:"Should the lower price per metre always win? Compare a single delivery fee with a small saving on each metre.",
  objective:"Order signed quantities, estimate and calculate products and quotients, and use efficient strategies to compare total costs.",
  success:"I can justify a comparison, check the decimal point by estimation and explain when the better offer changes.",
  codes:"8Nf.06 · 8Nf.07 · 8Nf.08 · 8Nf.04",
  homework:"Invent two price lists with different rates per metre and a single fee on one list. Make them tie at a chosen length. Verify which list is cheaper for a shorter order and a longer order.",
  examples,notes:[
    ["Compare","Write quantities in one unit. Greater signed values lie farther right."],
    ["Multiply","Check the sign and total scale. A split rectangle shows every partial product."],
    ["Divide","Scale both inputs together and multiply back to check."],
    ["Simplify","Make a convenient pair or remove a strip from a nearby whole product."],
    ["Choose","A fixed fee changes the total once. A rate changes it with each extra unit."]
  ]
});
