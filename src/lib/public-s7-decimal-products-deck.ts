import {assemble,type Model} from "./public-lesson";
import {lowerLessons} from "./public-lower-lessons";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<Model>();
const reader="lower-0862-s7-calculating-decimals";

section("Pair two products",reader,7,[1,2,4,6],"One partner finds a whole-number product. The other uses the same digits in tenths or hundredths with the same whole multiplier. Before calculating, agree how the two answers must be related.",
  ["A pair of products","~43\\times6=258~. A factor of 4.3 means 43 tenths, so ~4.3\\times6~ means 258 tenths, or 25.8. This agrees with the estimate ~4\\times6=24~."]);
function product(title:string,question:string,v:number[],answer:number|number[],hint:string,work:string,check:string){
  ask(title,question,"s7ScaleProduct",[...v,0],answer,hint,work,check,Array.isArray(answer)?"ordered":undefined);
}
product("Six packets","Enter ~24\\times6~ then ~2.4\\times6~.",[24,1,6],[144,14.4],
  "Only the first factor changes.","~20\\times6+4\\times6=144~.","The second product is one tenth as large. 144 tenths give 14.4.");
product("A hundredth as large","Use ~58\\times7~ to calculate ~0.58\\times7~. Enter the two products in that order.",[58,2,7],[406,4.06],
  "Estimate the second product with 0.6 times 7.","~58\\times7=350+56=406~.","The second result is 406 hundredths or 4.06, close to 4.2.");
product("Count in tenths","Find the total length of nine pieces of 3.2 m. Answer in metres.",[32,1,9],28.8,
  "Expect a little above 27 m.","Each piece is 32 tenths. Nine pieces give 288 tenths.","The length is 28.8 m, between 27 m and 36 m.");
product("Smaller than a unit","Calculate ~0.09\\times8~.",[9,2,8],.72,
  "Eight times one tenth is 0.8, an upper estimate.","Nine hundredths times 8 gives 72 hundredths.","0.72 is just below 0.8.");
product("Count the cents","A pencil case costs 1.75 dollars. Find the cost of four cases in dollars.",[175,2,4],7,
  "Think of cents. The answer should be near 8 dollars.","~175\\times4=700~ cents.","The total is 7 dollars. The zeros in 7.00 show the cents.");
product("Compare two partners","One learner calculates ~327\\times4~. Another calculates ~0.327\\times4~. Enter both products in that order.",[327,3,4],[1308,1.308],
  "How many thousandths does each copy contain?","~327\\times4=1200+108=1308~.","1308 thousandths give 1.308. The first answer is 1000 times the second.");

section("Find the size first",reader,7,[7,9,11,12],"Use a nearby number for a size check. A decimal below one multiplied by a positive whole number gives a product smaller than that whole number. Decide whether a product above one is still possible.",
  ["A useful benchmark","~0.49\\times18~ is close to half of 18, so just below 9. The precise result is 8.82."]);
product("Half as a benchmark","Evaluate ~0.51\\times16~.",[51,2,16],8.16,
  "Half of 16 is 8. This amount must be a little more.","~51\\times16=800+16=816~.","The result is 816 hundredths or 8.16.");
product("Less than ten copies","Find ~8.7\\times9~ using ten copies first.",[87,1,9],78.3,
  "Ten copies are 87.","Subtract one copy of 8.7 from 87.","The answer is 78.3. It also equals 783 tenths.");
product("A one-digit factor","Calculate ~0.006\\times7~.",[6,3,7],.042,
  "The result is below 0.07.","Seven groups of six thousandths give 42 thousandths.","Write 0.042. The zero in tenths is needed.");
product("Pass one whole","Eight equal samples each have mass 0.125 kg. Find the combined mass in kg.",[125,3,8],1,
  "Think of 125 thousandths as one eighth.","~125\\times8=1000~ thousandths.","The samples weigh exactly 1 kg in total.");
product("An internal zero","Evaluate ~4.06\\times6~.",[406,2,6],24.36,
  "Six fours make 24, so estimate a little more than 24.","Six copies of 406 hundredths give 2436 hundredths.","The answer is 24.36. The extra 0.36 is six copies of 0.06.");
ask("Recover one share","Twelve equal lengths together make 9.6 m. Find the missing factor in ~12\\times\\square=9.6~.","s7DecLots",[8,1,12,1],.8,
  "Use the inverse operation in tenths.","~96\\div12=8~ tenths.","Each length is 0.8 m. Check ~12\\times0.8=9.6~.");

section("Multiply by a two-digit number",reader,8,[13,15,17,18],"Break the whole multiplier into tens and ones. Work with the digits in whole units of the smallest place, then rename the final product. Explain how your estimate checks the decimal point.",
  ["Multiply by 13","~2.6\\times13~ is ~2.6\\times10+2.6\\times3=26+7.8=33.8~. Equivalently 26 tenths times 13 gives 338 tenths."]);
product("A dozen lengths","Calculate ~2.7\\times12~.",[27,1,12],32.4,
  "Use 10 copies and 2 more.","~27\\times12=270+54=324~.","324 tenths are 32.4. The estimate 3 times 12 is 36.");
product("Fourteen charges","Find ~0.36\\times14~.",[36,2,14],5.04,
  "An estimate is 0.4 times 14, giving 5.6.","~36\\times14=360+144=504~.","504 hundredths give 5.04, just over 5.");
product("Twenty-three portions","A portion weighs 1.08 kg. How many kilograms do 23 portions weigh?",[108,2,23],24.84,
  "The result should be above 23 kg.","~108\\times23=2160+324=2484~.","There are 2484 hundredths of a kilogram, or 24.84 kg.");
product("One short of twenty","Find ~0.64\\times19~.",[64,2,19],12.16,
  "Take one copy away from 20 copies.","~64\\times19=1280-64=1216~.","1216 hundredths make 12.16, just below 12.8.");
product("Three tens and a pair","Find the product of 3.05 and 32.",[305,2,32],97.6,
  "Three times 32 is 96.","~305\\times32=9150+610=9760~.","The product is 97.60. This is 1.60 more than 96.");
product("Small groups of beads","A bead weighs 0.045 g. Find the mass in grams of 24 beads.",[45,3,24],1.08,
  "0.05 times 24 gives an upper estimate of 1.2.","~45\\times24=900+180=1080~.","1080 thousandths of a gram give 1.08 g.");

section("Use a related fact",reader,8,[19,20,23,24],"Check whether one factor has been divided by 10, 100 or 1000. The product must change by the same factor when the other factor stays fixed. Compare a possible answer with the original quantity.",
  ["A misplaced point","Given ~144\\times5=720~, the product of 1.44 and 5 is 7.20. Five amounts below 2 cannot total 72."]);
product("A three-digit fact","Use ~284\\times16=4544~ to find ~2.84\\times16~.",[284,2,16],45.44,
  "Compare 284 with 2.84.","The first factor has been divided by 100. Divide the product by 100 too.","45.44 is close to the estimate ~3\\times16=48~.");
product("Two positions","Using ~72\\times35=2520~, find ~7.2\\times35~ then ~0.72\\times35~.",[72,2,35],[252,25.2],
  "Name the places in the two new first factors.","Divide 2520 by 10 for the first answer, 252.","Divide 2520 by 100 for the second, 25.2. This is below 35.");
product("Use a quarter","Find the mass in kg of 36 parcels at 0.25 kg each.",[25,2,36],9,
  "Four quarters make one whole.","~25\\times36=900~ hundredths, equal to 9.","In groups of four parcels there are nine groups, each weighing 1 kg.");
product("Check the leading zeros","Given ~18\\times42=756~, calculate ~0.018\\times42~.",[18,3,42],.756,
  "Estimate with 0.02 times 42.","756 thousandths is 0.756.","The estimate is 0.84 and should be higher than the exact answer.");
ask("Whose answer is possible?","A classmate says ~0.82\\times17=139.4~. Which explanation identifies the error?","s7ScaleProduct",[82,2,17,0],"1394 counts hundredths, giving 13.94",
  "Is 0.82 smaller than one?","~82\\times17=1394~. The unit here is a hundredth.","The product must lie below 17. The answer is 13.94.",["1394 counts tenths, giving 139.4","1394 counts hundredths, giving 13.94","1394 counts thousandths, giving 1.394"]);
product("A product just under a hundred","Estimate ~4.98\\times20~ using 5, then give the estimate and exact result in order.",[498,2,20],[100,99.6],
  "Each of the 20 copies is 0.02 below 5.","~5\\times20=100~. Remove ~0.02\\times20=0.40~.","The exact product is 99.60, just below the estimate.");

section("Read the grid",reader,7,[25,26,28],"Split the decimal into its whole part and fractional part. Split the multiplier into tens and ones. The product of a row heading and a column heading belongs in their cell.",
  ["Four parts","For ~3.4\\times12~, the four products are 30, 4, 6 and 0.8. Their sum is 40.8."]);
ask("A useful first check","Which estimate for ~5.91\\times21~ comes from rounding the decimal to the nearest integer and 21 to the nearest ten?","s7ScaleProduct",[591,2,21,0],"120",
  "Round the factors independently.","The nearby factors are 6 and 20.","Their product is 120. The exact answer 124.11 is close.",["12","120","1200"]);
ask("Read the headings","Which split gives the four cells for ~2.37\\times14~?","s7PartsGrid",[237,2,14,0],"2 and 0.37 with 10 and 4",
  "Put the two parts of each factor back together.","2 plus 0.37 makes 2.37. Ten plus four makes 14.","The cells give 20, 3.7, 8 and 1.48. They total 33.18.",["2 and 37 with 1 and 4","2 and 0.37 with 10 and 4","2 and 0.037 with 10 and 4"]);
ask("Bottom right","In a grid for ~6.35\\times23~, multiply the decimal part by the ones part. Which cell value should you see?","s7PartsGrid",[635,2,23,0],"1.05",
  "Select 0.35 across and 3 down.","Three lots of 35 hundredths give 105 hundredths.","The cell shows 1.05. A full product needs the other three cells too.",["10.5","1.05","0.105"]);
ask("Missing cell","For ~4.2\\times15~, the recorded products are 40, 2 and 20. Which product is missing?","s7PartsGrid",[42,1,15,3],"0.2 × 5",
  "Make sure both rows account for 4 and 0.2.","The tens row contributes 40 and 2. The ones row has 20 so far.","The last entry is ~0.2\\times5=1~. The total is 63.",["4 × 10","0.2 × 10","0.2 × 5"]);

section("Build the grid yourself",reader,8,[29,30,31],"Draw the grid before revealing the cells. Add by rows and by columns. Check that both totals agree with a sensible estimate.",
  ["Two sums","~1.5\\times24~ gives rows of 30 and 6, or columns of 24 and 12. Both sums give 36."]);
ask("Row totals","For ~7.6\\times13~, enter the product with 10, the product with 3 and the final total, in order.","s7PartsGrid",[76,1,13,0],[76,22.8,98.8],
  "Complete each row before adding the rows.","The first row totals ~70+6=76~. The second totals ~21+1.8=22.8~.","Adding gives 98.8, just below 100.","ordered");
ask("Column totals","For ~2.08\\times26~, give the product with 2, the product with 0.08 and their sum.","s7PartsGrid",[208,2,26,0],[52,2.08,54.08],
  "Multiply each part of 2.08 by all 26.","Two copies of 26 give 52. Eight hundredths times 26 give 208 hundredths.","The decimal column is 2.08. The total is 54.08.","ordered");
ask("A zero column","Find ~0.73\\times42~. Which grid column contributes zero?","s7PartsGrid",[73,2,42,0],30.66,
  "Split 42 into 40 and 2.","~0.73\\times40=29.2~ and ~0.73\\times2=1.46~.","Add to get 30.66. The whole part of 0.73 is zero, so that column contributes zero.");

section("Check a real order",reader,10,[32,34,35,36],"Price one group, count the groups and check whether extras apply once or to each group. Keep the full price in cents until the final total. Look for a nearby product that checks the size.",
  ["An art club","Four groups need three packs each and one extra pack in all. At 2.40 dollars per pack the total for 13 packs is 31.20 dollars. Check as 12 packs plus one."]);
ask("Find a lower check","Which simple product proves that ~3.12\\times29~ is greater than 87?","s7ScaleProduct",[312,2,29,0],"3 × 29 = 87",
  "Keep 29 and use a smaller first factor.","Replacing 3.12 with 3 removes 0.12 from each of 29 groups.","The smaller product is 87. The original is ~87+3.48=90.48~.",["4 × 29 = 116","3 × 29 = 87","3 × 30 = 90"]);
product("Wire for a display","A display uses 18 lengths of wire at 0.85 m each. Find the total in metres.",[85,2,18],15.3,
  "It must take fewer than 18 metres.","~85\\times18=1700-170=1530~ centimetres.","That is 15.30 m or 15.3 m.");
ask("Repeat an arrangement","A workshop buys 24 packs of fasteners at 4.35 dollars each. Find the cost in dollars by splitting 24 into 20 and 4.","s7PartsGrid",[435,2,24,0],104.4,
  "Estimate with 4 dollars per pack before building the grid.","Twenty packs cost 87 dollars and four cost 17.40 dollars.","The total is 104.40 dollars. It is 8.40 more than the 96 dollar estimate.");
product("Simplify before checking","A café buys 32 glasses at 1.98 dollars each. Estimate with 2 dollars, then give the estimate and exact total in dollars.",[198,2,32],[64,63.36],
  "The estimated cost includes two extra cents per glass.","~2\\times32=64~. Take off ~32\\times0.02=0.64~.","The final bill is 63.36 dollars.");
ask("Build the workshop order","Seven teams each need four robot kits. The workshop also needs three spare kits in total. Each kit costs 6.25 dollars. Enter the number of kits and the total bill in dollars.","s7KitOrder",[7,4,625,3],[31,193.75],
  "Count the team kits first, then add the single group of spares.","~7\\times4+3=31~ kits. Thirty at 6.25 dollars cost 187.50 dollars.","Add 6.25 dollars for the last kit to get 193.75 dollars. Check as 175 dollars plus 18.75 dollars.","ordered");

section("Exit check",reader,5,[37,38,39],"Explain a place-value change, multiply with a grid and count the items in an order. Give a quick size check before each answer.");
product("Exit · tiny product","Find ~0.028\\times15~ using the product of 28 and 15.",[28,3,15],.42,
  "The expected value is just below 0.45.","~28\\times15=280+140=420~.","420 thousandths give 0.420, equal to 0.42.");
ask("Exit · two rows","Find ~5.04\\times17~. Check it against 5 times 17.","s7PartsGrid",[504,2,17,0],85.68,
  "The extra part is seventeen copies of 0.04.","The rows total 50.40 and 35.28.","The full product is 85.68, which exceeds 85 by 68 hundredths.");
ask("Exit · equipment cost","Five groups need three mats each. There are two extra mats for the whole class. Each costs 2.80 dollars. What is the total in dollars?","s7KitOrder",[5,3,280,2],47.6,
  "Treat each mat as one kit in the order model.","The order contains ~5\\times3+2=17~ mats. Fifteen cost 42 dollars.","The two extras cost 5.60 dollars, giving 47.60 dollars in all.");

export const decimalProductsDeck=assemble(lowerLessons[20],groups,cards,{model:"s7ScaleProduct",seed:[248,2,12,0]},{
  hook:"Two people multiply by 12. One starts with 248 and the other with 2.48. How could the first person check the second answer without repeating the multiplication?",
  objective:"Estimate and multiply decimals by whole numbers. Link the product to a whole-number calculation and explain how place value fixes its size.",
  success:"I can estimate, split a multiplier, explain each part of a grid and put the decimal point in the correct place.",
  codes:"7Nf.08",
  homework:"Make two related multiplications with the same whole-number multiplier, one starting with a whole number and the other with a decimal. Solve both, check with an estimate and challenge a partner to explain the scale factor. Draw a grid for one calculation.",
  examples,notes:[
    ["Estimate","Use a nearby whole number or a familiar fraction. Decide whether the exact answer should be larger or smaller."],
    ["Scale","Changing 28 to 0.28 divides the first factor by 100. With the same multiplier the product is divided by 100 as well."],
    ["Place value","Work in tenths, hundredths or thousandths. For example, 70 thousandths is 0.070, equal to 0.07."],
    ["Grid","Split the factors, multiply each pair and add every partial product. A row or column can have value zero."],
    ["Check","Divide the product by the multiplier when it is non-zero. You should recover the original decimal."],
    ["Orders","Find the total count before multiplying by a unit price. Add extras once if they are for the whole order."]
  ]
});
