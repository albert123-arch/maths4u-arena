import {assemble,type Model} from "./public-lesson";
import {lowerLessons} from "./public-lower-lessons";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<Model>();
const reader="lower-0862-s9-products-and-decimals";

const order="lower-0862-s9-mixed-calculations",product="frProduct",divide="s7DivisionRoutes",line="s7QuotientLine",groupsOf="frDivide";
const power="s9PowerPair",road="s9Rovers",parcel="s9Parcel",compare="s9OperationRace",paths="s9BracketPaths";
section("Cancel and use an inverse",reader,12,[1,2,3,4,6,7],
  "Estimate the size of an answer first. To divide by a non-zero fraction, multiply by its reciprocal. Multiplying the result by the original divisor must recover the dividend. Cancel common factors between numerator and denominator before multiplying.",
  ["Why does the reciprocal work?","To divide 5/6 by 10/9, multiply by 9/10. Cancel 5 with 10 and 9 with 6 to get 3/4. This works because the product of 10/9 and 9/10 is 1, so multiplying the answer by 10/9 recovers 5/6."]);
ask("A size check","Before calculating, decide how ~\\frac78\\div\\frac35~ compares with 7/8. Explain using groups.",line,[7,8,3,5,0],"Greater",
  "A group is smaller than one whole.","There are more groups of size 3/5 in a fixed length than groups of size 1.","Multiplication by 5/3 increases the positive starting amount.",["Less","Equal","Greater"]);
ask("Two cancellations","Simplify ~\\frac{21}{26}\\times\\frac{13}{28}~ by cancelling before multiplying.",product,[21,26,13,28],"3/8",
  "Use 7 on one diagonal and 13 on the other.","Cancel 21 with 28 to leave 3 and 4. Cancel 13 with 26 to leave 1 and 2.","The result is (3 × 1)/(2 × 4) = 3/8.","reduced");
ask("Count equal pieces","Calculate ~\\frac56\\div\\frac34~ by first expressing both quantities in twelfths. Give a reduced fraction.",divide,[5,6,3,4,1],"10/9",
  "How many groups of nine twelfths fit into ten twelfths?","5/6 is 10/12 and 3/4 is 9/12. One full group uses nine pieces, leaving one piece.","The extra piece makes 1/9 of a group. Altogether the quotient is 10/9.","reduced");
ask("Cancel after turning","Calculate ~\\frac{14}{15}\\div\\frac{21}{20}~. Check by multiplying your answer by the divisor.",divide,[14,15,21,20,3],"8/9",
  "Turn over only the divisor.","14/15 × 20/21 becomes (2 × 4)/(3 × 3).","This gives 8/9. Multiplying by 21/20 reduces to 14/15 again.","reduced");
ask("Enough for full strips","A roll holds ~2\\frac12~ metres of tape. How many strips of length 5/6 metre can be cut with no waste?",groupsOf,[5,2,5,6],3,
  "Express both lengths in sixths of a metre.","The available amount is 15/6 metres. Each strip uses five sixths.","15 ÷ 5 = 3 complete strips.");
ask("Power of a fraction","Calculate ~\\left(\\frac35\\right)^2~ in simplest form.",power,[3,5,0,1,2,0],"9/25",
  "Write the power as two equal factors.","Both numerator and denominator are squared.","The product 3/5 × 3/5 is 9/25, below 3/5.","reduced");
ask("Convince a partner","Someone claims that dividing by 4/7 is the same as multiplying by 7/4. Which statement proves it for every dividend?",divide,[8,9,4,7,3],"The two factors multiply to 1",
  "Think about undoing the proposed calculation.","If you multiply an amount by 7/4 and then by 4/7, you multiply by 1 overall.","This recovers the original amount for any dividend, which is exactly the check for division.",["The two factors multiply to 1","Both fractions are positive","One example agrees"]);
ask("Find the original quantity","A number divided by 7/9 is 15/14. Find the number as a fraction in simplest form.",product,[15,14,7,9],"5/6",
  "Which operation reverses division by 7/9?","Multiply 15/14 by 7/9. Cancel 7 with 14 and 15 with 9.","This gives (5 × 1)/(2 × 3) = 5/6.","reduced");

section("Which step comes first?",order,17,[9,11,13,14,16,17,20],
  "Work inside brackets first, then evaluate powers. Multiplication and division have equal priority and go from left to right. Addition and subtraction follow. Cancel across a product of factors, never across a sum of terms.",
  ["Check the grouping","~\\frac34\\div\\frac12\\times\\frac13~ is ~\\frac32\\times\\frac13=\\frac12~. Putting brackets round the last two fractions changes it to ~\\frac34\\div\\frac16=\\frac92~."]);
ask("Estimate two factors","Estimate ~2\\frac1{12}\\times3\\frac35~ by rounding each factor to the nearest whole number.",product,[25,12,18,5],8,
  "Decide which whole is closest to each mixed number.","The first factor is near 2 and the second near 4.","The estimate is 2 × 4 = 8.");
ask("Calculate the product","Find the exact value of ~2\\frac1{12}\\times3\\frac35~ as a simplified improper fraction.",product,[25,12,18,5],"15/2",
  "Convert to improper fractions, then cancel.","25/12 × 18/5 becomes (5 × 3)/(2 × 1) after cancelling 5 and 6.","The result 15/2 is 7.5, close to the estimate 8.","reduced");
ask("Quotient before product","Simplify ~\\frac9{10}\\div\\frac35\\times\\frac49~.",divide,[9,10,3,5,3],"2/3",
  "Begin on the left, or write all the factors as a product.","9/10 × 5/3 = 3/2. Multiply by 4/9.","Cancel 3 with 9 and 4 with 2 to obtain 2/3.","reduced");
ask("Group the product","Simplify ~\\frac9{10}\\div(\\frac35\\times\\frac49)~.",divide,[9,10,4,15,3],"27/8",
  "The divisor is now an entire product.","The brackets give 12/45 = 4/15. Then multiply 9/10 by 15/4.","Cancelling 15 with 10 gives (9 × 3)/(2 × 4) = 27/8.","reduced");
ask("Spot invalid cancellation","Why is it wrong to cancel the 3 in the numerator of ~\\frac{3+5}{3\\times4}~ with the 3 below it?",product,[8,3,1,4],"It is a term of a sum and does not divide the whole numerator",
  "Try replacing 3 + 5 by its value.","The numerator equals 8, which has no factor 3. The denominator equals 12.","Only factors common to the complete numerator and denominator cancel. The result is 8/12 = 2/3.",["The denominator is larger","Only even numbers can cancel","It is a term of a sum and does not divide the whole numerator"]);
ask("Fill small pots","There are ~4\\frac12~ litres of paint. A full pot holds 3/8 litre. How many pots can be filled?",groupsOf,[9,2,3,8],12,
  "Count eighths, then make groups of three.","4½ litres is 36 eighths of a litre.","36 ÷ 3 = 12 pots.");
ask("Change the pot size","There are 4.5 litres of paint. If a full pot holds 5/8 litre, how many complete pots can be filled?",groupsOf,[9,2,5,8],7,
  "You have 36 eighths again.","36 ÷ 5 = 7 remainder 1.","Seven pots are full and 1/8 litre remains. A partial pot does not count.");
ask("How full is the last pot?","Use all 4.5 litres in pots that each hold 5/8 litre. What fraction of a full pot is the leftover after filling as many pots as possible?",groupsOf,[9,2,5,8],"1/5",
  "Distinguish litres from the fraction of one pot.","Seven full pots use 35/8 litres. This leaves 1/8 litre.","The fraction of a pot is (1/8) ÷ (5/8) = 1/5.","reduced");
ask("Multiply before adding","Work out ~\\frac{7}{12}+\\frac56\\times\\frac3{10}~ as a reduced fraction.",product,[5,6,3,10],"5/6",
  "Multiply the last two fractions first.","The product simplifies to 1/4. In twelfths this is 3/12.","7/12 + 3/12 = 10/12 = 5/6.","reduced");
ask("Undo a product","A positive number multiplied by ~1\\frac15~ gives ~2\\frac14~. Find it as a simplified fraction.",divide,[9,4,6,5,3],"15/8",
  "Divide by the multiplier, not the product.","9/4 ÷ 6/5 = 9/4 × 5/6.","Cancel 3 from 9 and 6. The result is 15/8.","reduced");
ask("Divide a difference","Simplify ~\\left(\\frac{11}{12}-\\frac13\\right)\\div\\frac79~.",divide,[7,12,7,9,1],"3/4",
  "Start with a common denominator inside the brackets.","11/12 − 4/12 = 7/12. Multiply this by 9/7.","The sevens cancel to leave 9/12 = 3/4.","reduced");
ask("Square the entire sum","Evaluate ~\\left(\\frac12+\\frac13\\right)^2~. Use the diagram to explain which regions would be missed by squaring separately.",power,[1,2,1,3,2,0],"25/36",
  "Add first, then square the result.","1/2 + 1/3 = 5/6. Squaring gives 25/36.","Squaring separately gives 13/36 and misses two rectangles each of area 1/6. Together these supply the missing 12/36.","reduced");
ask("Two successive divisions","Find ~\\frac58\\div\\frac56\\div\\frac32~ in its simplest form.",divide,[5,8,5,6,3],"1/2",
  "Both divisions can be expressed as multiplications.","5/8 × 6/5 = 3/4, then multiply by 2/3.","After cancelling, the result is 1/2. Multiplication by 3/2 and then by 5/6 recovers 5/8.","reduced");

const race="Two rovers travel along one track in the same direction. A starts at the zero mark at 0.85 m/s. B starts 2.4 m ahead at 0.55 m/s. They start moving together and keep constant speeds. ";
section("Measure a moving gap",reader,11,[22,24,25,27,28],
  "Distance travelled equals speed multiplied by time. Position on a straight track must also include the starting position. Measure the gap by subtracting the smaller position from the larger. Test predictions by advancing the clock.",
  ["Account for a lead","A cart at 1.25 m/s gains 0.45 m each second on a cart at 0.8 m/s. To make up a 1.8 m lead takes 1.8 ÷ 0.45 = 4 seconds. Multiply both numbers in the division by 100 to see 180 ÷ 45."]);
ask("First rover",race+"How many metres does A travel in 5 seconds?",road,[240,85,55,5,0],4.25,
  "Estimate just under 5 m.","5 × 85 cm = 425 cm.","This is 4.25 m from the start.");
ask("Second rover",race+"How many metres does B travel during the first 5 seconds?",road,[240,85,55,5,0],2.75,
  "For the distance travelled leave out the head start.","5 × 0.55 = 2.75.","B travels 2.75 m. Its position is 2.4 + 2.75 = 5.15 m.");
ask("Two positions",race+"How far apart are they in metres after 5 seconds?",road,[240,85,55,5,0],0.9,
  "Compare positions measured from the zero mark.","A is at 4.25 m and B is at 2.4 + 2.75 = 5.15 m.","The gap is 5.15 − 4.25 = 0.90 m. B is still ahead.");
ask("When do they meet?",race+"After how many seconds does A draw level?",road,[240,85,55,6,0],8,
  "Find the amount gained in a single second.","The closing speed is 0.85 − 0.55 = 0.30 m/s.","The time is 2.4 ÷ 0.30 = 8 s. Both are at 6.8 m.");
ask("Beyond the meeting",race+"How many metres apart are the two rovers at 12 seconds?",road,[240,85,55,12,0],1.2,
  "The leader may have changed.","A is at 0.85 × 12 = 10.2 m. B is at 2.4 + 0.55 × 12 = 9 m.","Now A leads. The gap is 10.2 − 9 = 1.2 m.");
ask("A second time",race+"At what time in seconds after the start is A exactly 0.9 m ahead of B?",road,[240,85,55,9,0],11,
  "A must gain the head start plus another 0.9 m.","The total gain needed is 2.4 + 0.9 = 3.3 m. A gains 0.30 m every second.","3.3 ÷ 0.30 = 11 s. This is different from the earlier 0.9 m gap with B ahead.");
ask("Four operations","Start with 0.8. Multiply or divide by either 0.4 or 2.5. How many of the four results are greater than 0.8? State a rule for other positive starting values.",compare,[80,40,250,0],2,
  "Predict the effects of a multiplier or divisor smaller than 1.","0.8 × 0.4 and 0.8 ÷ 2.5 both give 0.32. The other two calculations both give 2.","Two results are larger. Multiplication by a factor greater than 1 and division by a positive number below 1 both increase a positive starting value.");

const orderText="A workshop receives 14 bags of glass beads, each weighing 1.35 kg. The beads are repacked into packets of 0.8 kg. ";
section("Decimals, powers and measures",order,13,[29,30,32,34,35,36,37],
  "Rewrite fractions and decimals in a convenient common form. Multiplying both numbers in a division by the same power of ten leaves the quotient unchanged. In a packing problem use the units to distinguish a fraction of a pack from the remaining mass.",
  ["Decide which unit is left","From 7.6 kg, make packs of 0.45 kg. In hundredths of a kilogram, 760 = 16 × 45 + 40. There are 16 full packs and 0.40 kg left. The extra 40/45 of a pack represents this same mass."]);
ask("Square a decimal sum","Find ~(0.4+\\frac34)^2~ as a decimal.",power,[2,5,3,4,2,0],1.3225,
  "Use 0.75 for three quarters.","0.4 + 0.75 = 1.15.","The square is 1.15 × 1.15 = 1.3225. It is just above 1 as expected.");
ask("A cube and a divisor","Evaluate ~\\left(\\frac34-0.25\\right)^3\\div0.05~.",power,[1,2,0,1,3,0],2.5,
  "Start inside the brackets. Use B = 0 in the power model to check a single cube.","0.75 − 0.25 = 0.5 and 0.5 cubed is 0.125.","0.125 ÷ 0.05 = 125 ÷ 50 = 2.5.");
ask("Keep the scale","Calculate ~0.84\\div\\frac7{10}\\times0.25~.",product,[6,5,1,4],0.3,
  "The quotient comes before the final multiplication.","0.84 ÷ 0.7 = 84 ÷ 70 = 6/5.","Multiplying 6/5 by 1/4 gives 3/10 or 0.3.");
ask("Delivery estimate",orderText+"Estimate the total mass in kilograms by rounding only the mass of each bag to the nearest tenth, rounding a half up.",parcel,[14,135,80,1,0],19.6,
  "Keep the exact number of bags.","1.35 kg rounds to 1.4 kg to the nearest tenth.","14 × 1.4 = 19.6 kg. This is an overestimate.");
ask("Check the delivery",orderText+"What is the exact total mass of beads in kilograms?",parcel,[14,135,80,1,0],18.9,
  "Calculate the mass of ten bags and four bags.","10 × 1.35 = 13.5 and 4 × 1.35 = 5.4.","The total is 13.5 + 5.4 = 18.9 kg.");
ask("Count full packets",orderText+"How many complete packets can be made?",parcel,[14,135,80,14,0],23,
  "Divide the total mass by 0.8 and count only complete groups.","18.9 ÷ 0.8 = 189 ÷ 8 = 23.625.","There are 23 complete packets. Rounding to the nearest integer would use too many beads.");
ask("Left in the hopper",orderText+"How many grams remain after making the maximum number of full packets?",parcel,[14,135,80,14,0],500,
  "Find the mass actually packed before converting the unit.","23 × 0.8 = 18.4 kg. Subtract this from 18.9 kg to get 0.5 kg.","Multiply by 1000 to obtain 500 g. The 0.625 extra packet in the division means 0.625 × 0.8 kg.");
ask("Order four results","Which is the smallest of the four calculations?",compare,[120,30,250,0],"1.2 × 0.3",
  "First identify the two operations that reduce the starting amount.","The products are 0.36 and 3. The quotients are 4 and 0.48.","The smallest is 0.36. Both a small multiplier and a large divisor can reduce the amount, so compare the actual factors.",["1.2 × 0.3","1.2 ÷ 0.3","1.2 × 2.5","1.2 ÷ 2.5"]);
ask("Regroup mentally","Calculate ~3.85+\\frac3{20}-0.6\\div0.4~ without a calculator.",paths,[4,1,3,2,0,1,0,0],2.5,
  "The division is one term. Can the other two terms make a whole?","0.6 ÷ 0.4 = 1.5. Also 3/20 = 0.15, which completes 3.85 to 4.","4 − 1.5 = 2.5. Check by adding 1.5 back.");

section("Exit check",reader,7,[38,39,40],
  "Choose an efficient representation and check by reversing the calculation or estimating its size.");
ask("Exit · Recover a divisor","A number x satisfies ~\\frac79\\div x=\\frac{14}{15}~. Find x as a simplified fraction.",divide,[7,9,14,15,3],"5/6",
  "The dividend equals the quotient times the divisor.","Divide 7/9 by 14/15. Multiply 7/9 by 15/14 to obtain 5/6.","The check is 14/15 × 5/6 = 7/9.","reduced");
ask("Exit · An index and a sum","Evaluate ~0.6^2+\\left(\\frac25\\right)^2~ as a decimal.",power,[3,5,2,5,2,0],0.52,
  "Each square applies to just one term.","0.6 squared is 0.36. Squaring 0.4 gives 0.16.","The sum is 0.52. Squaring the sum of the two starting terms would instead give 1.");
ask("Exit · A new delivery","Nine bags of 1.2 kg are repacked into portions of 0.45 kg. How many complete portions are possible?",parcel,[9,120,45,1,0],24,
  "Estimate about ten kilograms divided by just under half a kilogram.","9 × 1.2 = 10.8 kg. Divide by 0.45, giving 1080 ÷ 45.","There are 24 complete portions. Check that 24 × 0.45 = 10.8 kg.");
export const inverse9Deck=assemble(lowerLessons[208],groups,cards,{model:road,seed:[240,85,55,0,0]},{
  hook:"Can division make an amount larger? Compare a fraction of a group, a moving gap and a packet that cannot be filled.",
  objective:"Estimate products and quotients, use reciprocals and cancellation, then combine powers, fractions and decimals in context.",
  success:"I can justify a reciprocal, predict a scaling effect and choose the correct operation, unit and rounding for a result.",
  codes:"9Nf.03 · 9Nf.04 · 9Nf.06 · TWM.02 · TWM.04",
  homework:"Choose a positive amount, one factor above 1 and another between 0 and 1. Order all four products and quotients. Choose a second pair that makes two answers coincide. Convince a partner using reciprocals. Then write and check a packing problem with some material left.",
  examples,notes:[
    ["Reciprocal","To divide by a non-zero fraction multiply by its reciprocal."],
    ["Cancellation","Cancel common factors between a numerator and a denominator in a product."],
    ["Order","Evaluate brackets, then indices. Work left to right within each remaining priority level."],
    ["Scale","Multiply both dividend and divisor by the same power of ten."],
    ["Interpret","Keep track of units. A positive part of a group may be less than one full unit of mass."]
  ]
});
