import {assemble,type Model} from "./public-lesson";
import {lowerLessons} from "./public-lower-lessons";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<Model>();
const reader="lower-0862-s9-products-and-decimals";

const grid="s9Lattice",race="s9OperationRace",sheet="s9MetalSheet",fuel="s9FuelBill";
const times="s8MultiplyPlaces",over="s8DivScale";
section("Build the product",reader,11,[1,3,5,6,7],
  "Break a factor into place values or multiply the integer digit blocks first. If the two factors have p and q decimal places, the integer product must be divided by ~10^{p+q}~. In a lattice put tens above each diagonal and units below. Work from the bottom right, carrying into the next diagonal.",
  ["A decimal lattice","For ~2.7\\times1.4~, multiply 27 and 14. The cells contain 02, 07, 08 and 28. From the right, write 8. Next ~2+7+8=17~, so write 7 and carry 1. The next total is 3. The whole product 378 gives 3.78, close to ~3\\times1.3~."]);
ask("Split a rectangle","A rectangle is 4.7 cm by 3.2 cm. Partition each side into a whole part and a decimal part. Add the four areas to give the total in cm².","s8DecArea",[47,32,0],15.04,
  "Expand ~(4+0.7)(3+0.2)~.","The whole rectangle contributes 12, the two strips contribute 0.8 and 2.1 and the corner adds 0.14.","Together they make 15.04 cm². The small corner matters.");
ask("Use a whole product","Given ~36\\times47=1692~, calculate ~3.6\\times47~.",times,[36,1,47,0,0],169.2,
  "Only one factor has been divided by ten.","The product is also divided by ten.","The result is 169.2, between ~3\\times47~ and ~4\\times47~.");
ask("Scale both factors","Use ~36\\times47=1692~ to evaluate ~3.6\\times0.47~.",times,[36,1,47,2,0],1.692,
  "Compare the factors with 36 and 47.","They have been divided by 10 and 100 respectively.","Divide 1692 by 1000 to get 1.692.");
ask("Compensating shifts","Find ~0.36\\times470~ without repeating the full multiplication of 36 by 47.",times,[36,2,470,0,0],169.2,
  "Try multiplying the first factor by ten and dividing the second by ten.","The product is unchanged because the two scale factors multiply to 1.","This gives ~3.6\\times47=169.2~.");
ask("Read a diagonal","Set up a lattice for ~48\\times37~. Find the sum of the tens diagonal including the tens digit of ~8\\times7~. Give the whole sum before carrying.",grid,[48,37,0,0,2,0],17,
  "Use the units digits of the two neighbouring cells.","The bottom-right product 56 contributes 5 tens. The products 28 and 24 contribute 8 and 4 tens.","The sum is ~5+8+4=17~. Write 7 and carry 1 to the hundreds diagonal.");
ask("Apply the carry","Use the same lattice to calculate ~4.8\\times3.7~. Check the answer with a nearby whole-number product.",grid,[48,37,1,1,1,0],17.76,
  "Start at the bottom right and carry out of any sum of at least ten.","The integer diagonals give 6, then 17, then ~2+2+2+1=7~, then 1. The integer product is 1776.","Two decimal places give 17.76. This is reasonably close to ~5\\times4=20~.");
ask("Test the decimal point","Which product is equal to 0.0728? Select all correct calculations.",grid,[28,26,2,2,1,0],"0.28 × 0.26|2.8 × 0.026",
  "Find ~28\\times26~ first.","The integer product is 728. For 0.0728 the factors must together supply four decimal places.","The pairs of place counts (2, 2) and (1, 3) work. Three places would give 0.728.",["0.28 × 0.26","2.8 × 0.26","2.8 × 0.026","28 × 0.026"]);

section("Predict the size",reader,8,[8,10,11],
  "For division, multiply dividend and divisor by the same non-zero number. To predict an effect on a positive starting value, compare the multiplier or divisor with 1. Explain what reverses when you switch from multiplication to division.",
  ["Make the divisor whole","For ~12.24\\div0.6~, multiply both numbers by 10. This gives ~122.4\\div6=20.4~. Check by multiplying 20.4 by 0.6 to recover 12.24."]);
ask("Measure a quotient","Calculate ~18.72\\div0.8~ without rounding. Show an equivalent division with a whole-number divisor.",over,[1872,2,8,0,1,0],23.4,
  "Scale both quantities by ten.","The equivalent calculation is ~187.2\\div8~.","The result is 23.4 since ~23.4\\times0.8=18.72~.");
ask("Check a decimal entry","A calculator user enters ~2.76\\div1.2~ but reports 23. What should the display show?",over,[276,2,12,0,1,0],2.3,
  "The divisor exceeds 1. Which way should the answer change?","The quotient must be smaller than 2.76. After scaling it is ~27.6\\div12~.","Since ~12\\times2.3=27.6~, the correct display is 2.3.");
ask("Which make it bigger?","Start with 0.72. Choose the operations that give a value strictly greater than 0.72. Explain a rule for any positive starting number.",race,[72,180,30,0],"Multiply by 1.8|Divide by 0.3",
  "Compare 1.8 and 0.3 with 1.","Multiplying by a number above 1 increases a positive input. Dividing by a number between 0 and 1 multiplies by a factor above 1.","The increases here are ~0.72\\times1.8=1.296~ and ~0.72\\div0.3=2.4~.",["Multiply by 1.8","Multiply by 0.3","Divide by 1.8","Divide by 0.3"]);
ask("Rank all four","Order these four answers from smallest to largest. A is ~0.72\\times1.8~, B is ~0.72\\times0.3~, C is ~0.72\\div1.8~ and D is ~0.72\\div0.3~.",race,[72,180,30,0],"B, C, A, D",
  "Separate the two below 0.72 from the two above it.","We have B = 0.216, C = 0.4, A = 1.296 and D = 2.4.","Thus the order is B, C, A, D. For the same positive factors, changing the common positive starting value preserves this order.",["C, B, A, D","B, C, A, D","B, C, D, A","D, A, C, B"]);

section("Estimate, then check",reader,12,[12,13,16,17,20,21,23],
  "For these estimates round each input to one significant figure before calculating. Keep unrounded values for the exact question. Look out for a reasonable estimate paired with a wrong decimal point.",
  ["Choose the right scale","Estimate ~7.91\\times0.19~ as ~8\\times0.2=1.6~. The integer product is ~791\\times19=15029~. Four decimal places give 1.5029. The estimate rules out 15.029."]);
function pair(label:string,expression:string,product:boolean,seed:number[],estimate:number,exact:number,work:string,calculation:string,check:string){
  const lab=product?times:over;
  ask(label+" · Estimate","Estimate ~"+expression+"~ by rounding both inputs to one significant figure.",lab,seed,estimate,
    "Locate the first non-zero digit in each input.",work,"This gives an estimate of "+estimate+".");
  ask(label+" · Exact","Now evaluate ~"+expression+"~ exactly. Use your estimate to check the size.",lab,seed,exact,
    "Use the original figures throughout.",calculation,check);
}
pair("Card A","5.84\\times7",true,[584,2,7,0,0],42,40.88,
  "Use ~6\\times7~.","The integer product ~584\\times7=4088~ has to be divided by 100.","The result is 40.88. It is below 42 because 5.84 is below 6.");
pair("Card B","18.6\\times0.41",true,[186,1,41,2,0],8,7.626,
  "Use ~20\\times0.4~.","Compute ~186(40+1)=7626~ and divide by 1000.","The exact result is 7.626, within 0.4 of the estimate.");
pair("Card C","0.79\\times0.062",true,[79,2,62,3,0],0.048,0.04898,
  "Use ~0.8\\times0.06~.","The product of the digit blocks is 4898. Use five decimal places.","The answer 0.04898 is below either factor, as expected for two positive factors below 1.");
pair("Card D","43.2\\div8",false,[432,1,80,0,1,0],5,5.4,
  "Use ~40\\div8~.","Split 43.2 into 40 and 3.2. Their quotients are 5 and 0.4.","Adding gives 5.4. Multiplying by 8 recovers 43.2.");
pair("Card E","6.24\\div0.3",false,[624,2,3,0,1,0],20,20.8,
  "Use ~6\\div0.3~.","Scale both entries by 10 to give ~62.4\\div3~.","The quotient is 20.8, a little above 20 since 6.24 exceeds 6.");
pair("Card F","0.816\\div1.6",false,[816,3,16,0,2,0],0.4,0.51,
  "Use ~0.8\\div2~.","Divide 8.16 by 16. The parts 8 and 0.16 contribute 0.5 and 0.01.","This gives 0.51. Rounding the divisor up to 2 made the estimate smaller.");

section("Cut, share and compare",reader,12,[24,25,26,27,28,32,35],
  "Read the units of a quotient. A cut count must be whole. A share can be fractional. Test equivalent products by tracking the combined scale, and equivalent divisions by tracking whether both quantities change by the same factor.",
  ["A ribbon order","A roll of 5.7 m yields ~5.7\\div0.8=7.125~ lengths of 0.8 m in theory. Cut seven complete lengths and check that the remainder ~5.7-7(0.8)=0.1~ m is less than the length of one piece."]);
ask("Wire · Equal shares","Cut 19.8 m of wire into six equal lengths with no waste. Find one length in metres.",over,[198,1,60,0,1,0],3.3,
  "There are six shares.","Divide 198 tenths by 6 to get 33 tenths.","Each length is 3.3 m. The six pieces total 19.8 m.");
ask("Wire · Whole pieces","Now cut 19.8 m of wire into pieces of 1.6 m. Ignoring any cutting loss, what is the greatest number of complete pieces?",over,[198,1,16,0,3,0],12,
  "Distinguish the quotient from a whole-piece count.","The calculation ~198\\div16~ gives 12.375.","Only 12 pieces can be finished. Thirteen would need 20.8 m.");
ask("Wire · Leftover","After cutting as many complete 1.6 m lengths as possible from 19.8 m, how many metres of wire remain?",times,[16,1,12,0,0],0.6,
  "Subtract the total length used.","Twelve lengths use ~12\\times1.6=19.2~ m.","The remainder is ~19.8-19.2=0.6~ m. The 0.375 in the quotient is the fraction of a piece.");
ask("Share a charge","Seven players share a court fee of 32.55 dollars equally. Find one share in dollars.",over,[3255,2,70,0,2,0],4.65,
  "Change the total to cents.","There are 3255 cents. Dividing by 7 gives 465 cents.","Each player pays 4.65 dollars.");
ask("Equal products · Choose","Which expressions have exactly the same value as ~6.3\\times0.48~? Select all that fit.",times,[63,1,48,2,0],"63 × 0.048|0.63 × 4.8",
  "Check whether the two factors change in opposite directions by matching powers of ten.","Multiplying one input by 10 and dividing the other by 10 gives the same product.","Both ~63\\times0.048~ and ~0.63\\times4.8~ preserve the value.",["63 × 0.048","63 × 4.8","0.63 × 4.8","0.63 × 0.048"]);
ask("Equal products · Check","Use the equivalent factors 0.63 and 4.8 to calculate ~6.3\\times0.48~.",times,[63,2,48,1,0],3.024,
  "Calculate ~63\\times48~ by subtracting twice 63 from fifty times 63.","The integer product is ~3150-126=3024~.","Three decimal places give 3.024 in both arrangements.");
ask("Equal quotients · Choose","Which divisions are equivalent to ~7.56\\div0.9~? Select all that fit.",over,[756,2,9,0,1,0],"75.6 ÷ 9|756 ÷ 90",
  "Change dividend and divisor by the same factor.","Multiplying both by 10 gives ~75.6\\div9~. Multiplying both by 100 gives ~756\\div90~.","Changing the dividend alone would change the answer.",["75.6 ÷ 9","75.6 ÷ 0.9","756 ÷ 90","0.756 ÷ 9"]);
ask("Equal quotients · Check","Evaluate ~7.56\\div0.9~ using a whole-number divisor.",over,[756,2,9,0,1,0],8.4,
  "Multiply both numbers by ten.","Divide 75.6 by 9. The 72 gives 8 and the remaining 3.6 gives 0.4.","The result is 8.4, and ~8.4\\times0.9=7.56~.");
ask("Recover a factor","Complete ~1.26\\times3.4=12.6\\times k~. Enter k.",times,[126,2,34,1,0],0.34,
  "The first factor is ten times as large.","To preserve a product, divide the second by the same factor.","Thus ~k=3.4/10=0.34~.");
ask("Recover a divisor","Complete ~1.26\\div3.4=12.6\\div k~. Enter k.",over,[126,2,34,0,3,0],34,
  "Both terms of a ratio need the same scale.","The first term was multiplied by 10.","The divisor becomes ~3.4\\times10=34~. This is the reverse of the product adjustment.");
ask("A fixed product","Two positive factors are both multiplied by ten. Divide the new product by the original product.",grid,[24,35,2,2,1,0],100,
  "Test 0.24 and 0.35, then state a rule.","Each factor contributes a multiplier of 10.","The combined multiplier is 100. In symbols, ~(10a)(10b)=100ab~.");
ask("A fixed quotient","Two positive numbers are both multiplied by ten. Divide their new quotient by the original quotient.",over,[24,2,35,0,3,0],1,
  "Write the quotient as a fraction.","The fraction ~10a/(10b)~ reduces to ~a/b~.","The two quotients are equal, so the ratio is 1.");

section("Make a practical decision",reader,10,[36,37,38,40,41],
  "Specify the allowed layout before claiming a best fit. For a journey, distinguish an estimate for planning from a bill using quoted rates. Keep intermediate figures unrounded and round money to the nearest cent, halfway up.",
  ["A cutting check","A 3.2 m by 2.1 m sheet gives three complete columns and four rows of pieces 1 m wide and 0.5 m high. The count is 12. A division of total areas gives 13.44, which ignores the shapes of the offcuts."]);
const stock="A metal sheet measures 8.4 m across and 5.4 m down. Cut identical panels 0.9 m across and 1.5 m down. All panels must follow the same orientation in straight rows. Ignore cutting loss. ";
ask("Keep the panels upright",stock+"How many whole panels fit in the stated direction?",sheet,[84,54,9,15,0,0],27,
  "Count across and down independently.","There are 9 full columns since ~9(0.9)=8.1~. There are 3 full rows since ~4(1.5)>5.4~.","The layout yields ~9\\times3=27~ panels.");
ask("Try a quarter-turn",stock+"Rotate every panel through a right angle. Find the new count and the unused area in m². Explain which of the two allowed layouts wins.",sheet,[84,54,9,15,0,0],[30,4.86],
  "The new width is 1.5 m and the new height is 0.9 m.","The new layout gives ~5\\times6=30~ panels, three more than before.","The sheet area is 45.36 m². Thirty panels use ~30(1.35)=40.5~ m². This leaves 4.86 m².","ordered");
const trip="A car travels 375 km, using 6.8 litres per 100 km. Fuel costs 1.74 dollars per litre. ";
ask("Estimate the purchase",trip+"For planning, round consumption to the nearest litre per 100 km and price to the nearest ten cents. Keep the distance fixed. Give the estimated cost rounded to the nearest cent in dollars.",fuel,[375,68,174,1,0],44.63,
  "Use 7 litres per 100 km and 1.70 dollars per litre.","The estimate is ~3.75\\times7\\times1.70=44.625~ dollars.","Round halfway up to get 44.63 dollars.");
ask("Use the meter",trip+"Find the predicted number of litres using the quoted consumption without rounding.",fuel,[375,68,174,0,0],25.5,
  "Divide the distance by 100.","The journey covers 3.75 groups of 100 km.","Multiply ~3.75\\times6.8=25.5~ litres.");
ask("Check the budget",trip+"Using the quoted rates, how much of a 45 dollar budget remains? Give the amount in dollars.",fuel,[375,68,174,0,0],0.63,
  "Calculate the bill for 25.5 litres.","The cost is ~25.5\\times1.74=44.37~ dollars.","The budget leaves ~45-44.37=0.63~ dollars.");
ask("Test a price change",trip+"The price rises by 0.04 dollars per litre. With the distance and consumption unchanged, how far over a 45 dollar budget is the new bill, in dollars?",fuel,[375,68,178,0,0],0.39,
  "Use the unrounded fuel requirement.","The new price is 1.78 dollars per litre. The bill is ~25.5\\times1.78=45.39~ dollars.","The excess is 0.39 dollars. As a check, the increase of 1.02 dollars exceeded the previous 0.63 dollars of spare money.");

section("Exit check",reader,7,[42,43,44],
  "Give a short explanation of the scale, calculate, then check that your answer is sensible in the original units.");
ask("Exit · A lattice check","Use a lattice or an area split to evaluate ~6.7\\times0.38~.",grid,[67,38,1,2,1,0],2.546,
  "Find ~67\\times38~ first.","The whole product is ~2680-134=2546~.","Divide by 1000 for the three decimal places to get 2.546.");
ask("Exit · Scaling the division","Evaluate ~4.62\\div0.7~.",over,[462,2,7,0,1,0],6.6,
  "Multiply both parts by 10.","The calculation becomes ~46.2\\div7~.","The quotient is 6.6. It exceeds 4.62 because the original divisor is between 0 and 1.");
ask("Exit · Pack a new sheet","Cut panels 1.2 m by 0.8 m from a 6 m by 4 m sheet. Use straight rows, with every panel facing the same way. Give the count for width 1.2 m first, then the count after turning all panels.",sheet,[60,40,12,8,0,0],[25,21],
  "Use only whole columns and rows.","With width 1.2 m, five fit across and five fit down. This makes 25 panels.","After turning, seven fit across and three fit down. This makes 21 panels.","ordered");

export const furtherDecimal9Deck=assemble(lowerLessons[199],groups,cards,{model:race,seed:[72,180,30,0]},{
  hook:"How can a division make a positive decimal grow, and why might the largest whole number below an area quotient still be too high?",
  objective:"Estimate, multiply and divide decimals by integers and decimals, then interpret the result in context.",
  success:"I can justify a decimal point, compare four operations, test an equivalent calculation and refine a plan after checking units.",
  codes:"9Nf.06",
  homework:"Choose a new positive starting decimal and two positive factors, one on each side of 1. Predict, rank and calculate the two products and two quotients. Repeat with a different start. Explain which relationships must persist. Explore what changes for a negative start.",
  examples,notes:[
    ["Estimate","Round the inputs as directed to predict the size of the result."],
    ["Product","Count the decimal places in both factors and account for both scales."],
    ["Quotient","Multiplying both parts by the same non-zero factor preserves the quotient."],
    ["Generalise","For a positive input, multiplying by a factor between 0 and 1 shrinks the value. Dividing by it enlarges the value."],
    ["Interpret","Allow only complete pieces for cutting. Keep unrounded figures until a final price is requested."]
  ]
});
