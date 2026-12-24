import {assemble,type Model} from "./public-lesson";
import {lowerLessons} from "./public-lower-lessons";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<Model>();
const reader="lower-0862-s8-integer-calculations";

section("Step through zero",reader,8,[1,3,5,7,9],"Predict the next term in a row by keeping the difference constant, even when a factor passes through zero.",
  ["Keep the change constant","Read the row for −4 with column headings 2, 1, 0, −1. The first three products are −8, −4, 0. Each step to the left adds four, so the next product is 4. This explains why ~(-4)\\times(-1)=4~."]);
ask("Three lost rounds","A team loses 6 points in each of three rounds. Give its overall change in points, including the sign.","ipTrail",[-6,3,0],-18,
  "Start at zero and count three jumps.","The running changes are −6, −12 and −18.","The total change is ~3\\times(-6)=-18~ points.");
ask("Count backwards","The terms ~5\\times(-3),4\\times(-3),3\\times(-3)~ are −15, −12 and −9. Give the next two terms as the first factor decreases by one each time.","s8SignGrid",[-3,2,0],[-6,-3],
  "Find the difference between consecutive products.","Each step adds three.","The next two products are ~2\\times(-3)=-6~ and ~1\\times(-3)=-3~.","ordered");
ask("Cross zero","In the −7 row the products at columns 2 and 1 are −14 and −7. Give the products at columns 0, −1 and −2 in that order.","s8SignGrid",[-7,0,0],[0,7,14],
  "Keep moving one column to the left.","Each move adds seven, so the first missing entry is zero.","The next two moves give 7 and 14.","ordered");
ask("The other direction","On the −8 row, how much must you add to the product when you move one column to the right? Give a signed integer.","s8SignGrid",[-8,-1,0],-8,
  "Read from the column headed zero to the one headed one.","The product changes from zero to −8.","Every rightward step adds −8, including steps between two negative headings.");
ask("Reverse one sign","Calculate ~(-6)\\times7~ and ~(-6)\\times(-7)~ in order.","s8SignGrid",[-6,7,0],[-42,42],
  "Find the size of the product first.","Six sevens give 42. Opposite signs give −42.","Reversing one sign changes the sign of the product to positive, giving 42.","ordered");
ask("Zero in the middle","For ~(-12)\\times0\\times(-9)~, what is the final value?","s8SignGrid",[-12,0,0],0,
  "Start with the first two factors.","Twelve negative units multiplied by zero give zero.","The last multiplication also gives zero.");
ask("Two changes of sign","Start with ~11\\times4~. Reverse only the first sign, then reverse the second as well. Give the two new products in order.","s8SignGrid",[11,4,1],[-44,44],
  "Each reversal keeps the size unchanged.","After one reversal ~(-11)\\times4=-44~.","After two, ~(-11)\\times(-4)=44~.","ordered");
ask("A missing heading","At column −5, a row has product 35. Find the row heading.","s8Inverse",[-7,-5,1],-7,
  "The factors must have the same sign.","The magnitude of the missing number is ~35\\div5=7~.","The required factor is −7.");
ask("Defend a rule","Why does a negative row give positive products to the left of column zero?","s8SignGrid",[-3,-1,0],"Each step left adds the opposite of the negative row heading",
  "Use the product at column zero as your anchor.","Rightward steps add the negative row heading.","Leftward steps undo that change, so the product rises from zero.",["All products are positive","Each step left adds the opposite of the negative row heading","Every row increases to the right"]);
ask("An exception","Which integer gives the same product with 12 as it does with −12?","s8SignGrid",[0,12,0],0,
  "The two products have opposite signs unless both are zero.","Any non-zero factor gives one positive and one negative product.","Only zero gives zero in both cases.");

section("Test sign patterns",reader,9,[12,16,19,20,23],"Predict a sign before calculating. Compare different ways of grouping factors with brackets that change the order of operations.",
  ["Three negatives","For ~(-2)\\times(-5)\\times(-3)~, the first two factors give positive ten. The last negative gives −30. Every pair of negatives contributes a positive factor. Check separately for a factor of zero."]);
const rows:[number,number,number][]=[[9,-8,1],[-13,-4,-1],[-7,6,1],[5,-11,-1],[-12,3,-1],[8,9,1],[-6,-12,1],[-15,0,-1]];
for(const [a,b,step] of rows){
  const first=a*b,second=a*(b+step);
  ask("Row "+a+" from column "+b,"In the multiplication table, read row "+a+". Give its products at columns "+b+" and "+(b+step)+", in that order.",
    "s8SignGrid",[a,b,0],[first,second],"Check the signs of the two headings before multiplying.",
    "The first product is ~"+a+"\\times("+b+")="+first+"~.",
    "Move one column "+(step===1?"right":"left")+". The change is "+a*step+", giving "+second+".","ordered");
}
ask("Diagonal squares","Give the products at the intersections of row and column −3, row and column zero, then row and column 3.","s8SignGrid",[-3,-3,0],[9,0,9],
  "Each entry uses the same number twice.","The product of two negative threes is nine. Zero squared is zero.","The last pair also gives nine. Opposite numbers have equal squares.","ordered");
ask("A bracket makes a difference","Evaluate ~-4+3\\times(-5)~ and ~(-4+3)\\times(-5)~ in order.","s8SignGrid",[3,-5,0],[-19,5],
  "In the first expression do the multiplication first.","The product is −15, so the first answer is ~-4-15=-19~.","The bracket gives −1, and ~(-1)\\times(-5)=5~.","ordered");
ask("Pairs of negatives","Give the product of −2, −4 and −6. Then give the new product if a fourth factor of −1 is included.","s8Inverse",[8,-6,3],[-48,48],
  "Pair two negative factors.","The first pair gives eight, and eight times −6 gives −48.","The extra factor −1 reverses the sign, giving 48.","ordered");
ask("A square or its opposite","Evaluate ~(-3)^2\\times(-4)~ and ~-3^2\\times(-4)~ in order.","signPower",[3,2,0],[-36,36],
  "Identify what the exponent acts on.","The bracketed square gives nine, so the first result is −36.","In the second expression the square is negated, giving ~(-9)\\times(-4)=36~.","ordered");
ask("A repeated operation","Calculate ~5-2\\times(-7)~. Then calculate ~(5-2)\\times(-7)~.","s8SignGrid",[2,-7,0],[19,-21],
  "In the first expression the product is negative.","Subtract −14 from five to get 19.","In the second expression the bracket gives three, then ~3\\times(-7)=-21~.","ordered");

section("Estimate and check",reader,6,[24,26,28,30],"Use nearby numbers to check both the scale and sign of a result.",
  ["A quick check","Estimate ~(-38)\\times21~ with ~(-40)\\times20=-800~. The exact calculation is ~-760-38=-798~. A positive result or a result near −80 deserves another look."]);
const quick:[number,number,number,number][]=[[-29,8,-30,8],[41,-19,40,-20],[-62,-11,-60,-10],[93,-6,90,-6]];
for(const [a,b,x,y] of quick){
  ask("Estimate near "+x,"Estimate ~"+a+"\\times("+b+")~ using "+x+" and "+y+". Give the estimate and then the exact product.",
    "s8Estimate",[a,b,0,x,y,0],[x*y,a*b],"Use the specified rounded values before doing the exact calculation.",
    "The estimate is ~"+x+"\\times("+y+")="+x*y+"~.",
    "For the exact calculation split "+a+" into "+x+" and "+(a-x)+". The two products are "+x*b+" and "+(a-x)*b+", which add to "+a*b+".","ordered");
}
ask("An impossible receipt","A shop refunds 23 credits on each of 19 orders. Which estimate is closest to the signed change in the shop's balance?","s8Estimate",[-23,19,0,-20,20,0],"−400 credits",
  "A refund reduces the balance.","Twenty credits on twenty orders would be 400 credits returned.","The estimate must be negative. The actual change is −437 credits.",["400 credits","−400 credits","−40 credits"]);
ask("Explain the sign","Without finding the size of ~(-17)\\times(-8)\\times3\\times(-5)~, choose the sign.","s8Inverse",[-17,-8,3],"Negative",
  "Make pairs of negative factors.","Two negatives give a positive product. The factor three keeps the sign.","One negative is left unpaired and there is no zero, so the product is negative.",["Zero","Positive","Negative"]);
ask("A whole row","Which row heading makes a multiplication table decrease by nine each time the column heading increases by one?","s8SignGrid",[-9,1,0],-9,
  "Look at columns zero and one.","Every row has zero at column zero. The next value must be −9.","The product with one equals the row heading, so the heading is −9.");

section("Read a pyramid both ways",reader,9,[31,34,36,39,42,44],"Link the two products in a pyramid and recover a covered value by division.",
  ["A shared factor","The base −4, 3, 2 gives −12 and 6 on the next row, then −72 at the top. If the 3 is hidden, use ~-12\\div(-4)=3~ and confirm ~6\\div2=3~."]);
const pyramids=[[-2,3,-4],[5,-2,3],[-4,-3,2],[6,0,-5],[-1,-5,-3]];
for(const [a,b,c] of pyramids){
  ask("Build from "+[a,b,c].join(", "),"The base bricks from left to right are "+[a,b,c].join(", ")+". Each upper brick is the product of its two neighbours below. Give the middle row from left to right, then the top.",
    "s8Bricks",[a,b,c,6],[a*b,b*c,a*b*b*c],"Use the middle base number twice, once in each pair.",
    "The first pair gives "+a*b+" and the second pair gives "+b*c+".",
    "Multiply the two results to obtain ~"+a*b+"\\times("+b*c+")="+a*b*b*c+"~.","ordered");
}
ask("Recover both factors","The product of two numbers is −84. One is 7. Give the other number, then the quotient of −84 divided by that other number.","s8Inverse",[-12,7,1],[-12,7],
  "A positive times a negative gives a negative.","Divide −84 by seven to find −12.","Divide −84 by −12 to recover seven.","ordered");
ask("Two negative divisors","Calculate ~96\\div(-8)~ and ~(-96)\\div(-8)~ in order.","s8Inverse",[-12,-8,1],[-12,12],
  "Find what multiplies by −8 to produce each dividend.","A factor of −12 produces 96.","A factor of 12 produces −96.","ordered");
ask("A product and an inverse","The two factors are −11 and −9. Give the product, then the result of dividing the product by −11.","s8Inverse",[-9,-11,3],[99,-9],
  "Pair the two negative signs.","Their product is positive 99.","Dividing by −11 leaves the other factor, −9.","ordered");
ask("Which order?","Calculate ~(-48)\\div6~ and ~48\\div(-8)~ in that order.","s8Inverse",[-8,6,1],[-8,-6],
  "For each quotient, check its sign then multiply it by the divisor.","The first quotient is −8 since ~6\\times(-8)=-48~.","The second is −6 since ~(-8)\\times(-6)=48~.","ordered");
ask("The equal penalty","After nine identical penalties the change in score is −117. Give the change for one penalty.","s8Inverse",[-13,9,1],-13,
  "The count of penalties is positive.","Divide −117 by nine.","Each change is −13 points.");
ask("How many turns?","Each turn changes a score by −14. A run of turns changes it by −112. How many turns were taken?","s8Inverse",[8,-14,1],8,
  "Use total change divided by change per turn.","Both changes have negative signs.","Their quotient is positive eight. Eight losses of 14 give a loss of 112.");
ask("A zero dividend","What is ~0\\div(-13)~?","s8Inverse",[0,-13,1],0,
  "Which number times −13 gives zero?","The known factor is non-zero.","Only a factor of zero works.");
ask("A zero divisor","Which statement about ~17\\div0~ is correct?","s8Inverse",[17,0,0],"No number times zero gives 17",
  "Use multiplication to test a possible quotient.","Every number multiplied by zero gives zero.","There is no quotient that works. Division by zero is undefined.",["The quotient is zero","No number times zero gives 17","The quotient is 17"]);
ask("Test a generalisation","A pupil says division always makes a number smaller. Which calculation gives a larger result than the starting dividend?","s8Inverse",[-4,3,1],"−12 ÷ 3",
  "On a number line, a number closer to zero can be larger than a negative starting value.","Dividing −12 by three gives −4, to the right of −12.","This single example disproves the claim.",["18 ÷ 2","−12 ÷ 3","18 ÷ 1"]);
ask("Count the sign changes","What is ~(-144)\\div(-12)\\div(-3)~?","s8Inverse",[-12,12,2],-4,
  "Evaluate the two divisions from left to right.","The first division gives 12.","Dividing 12 by −3 gives −4.");

section("Find the missing entries",reader,10,[46,49,53,54,56],"Use a known product and a non-zero factor to work backwards. Check both sides of the same pyramid.",
  ["Read down from the top","The top is 120 and the middle left is −10. The middle right must be −12. With base centre −2, the right end of the base is ~-12\\div(-2)=6~."]);
const inverses=[[-15,6],[18,-5],[-16,-4],[7,13],[24,-6],[-9,-17],[19,-3],[-22,5]];
for(const [x,y] of inverses){
  const n=x*y;
  ask("Divide "+n+" by "+y,"A product is "+n+". One factor is "+y+". Give the missing factor, then the new product if that missing factor increases by one.",
    "s8Inverse",[x,y,1],[x,n+y],"Undo the multiplication. Increasing a negative factor by one moves it towards zero.",
    "The missing factor is ~"+n+"\\div("+y+")="+x+"~.",
    "The new factor is "+(x+1)+". The product changes by "+y+", so it becomes "+(n+y)+".","ordered");
}
ask("Work in two directions","A product pyramid has base −6, a hidden middle number and 4. Its middle left brick is 30. Give the hidden number, the middle right brick and the top.","s8Bricks",[-6,-5,4,2],[-5,-20,-600],
  "Divide 30 by the left base value.","The central number is −5, so the other middle product is −20.","Multiply 30 by −20 for a top of −600.","ordered");
ask("Use the top","In a product pyramid the top is −288. The middle left is −12 and the base centre is −4. Give the middle right, then the left and right ends of the base.","s8Bricks",[3,-4,-6,5],[24,3,-6],
  "Recover the second middle brick before the base.","The right middle is ~-288\\div(-12)=24~. The left end is ~-12\\div(-4)=3~.","The right end is ~24\\div(-4)=-6~.","ordered");
ask("Reverse the centre","A product pyramid has base 2, −3, −5. Give its top. Then reverse only the sign of the base centre and give the new top.","s8Bricks",[2,-3,-5,6],[-90,-90],
  "The centre appears in two different products.","First multiply −6 by 15 to obtain −90.","The new middle row is 6 and −15. Both signs change and the top stays −90.","ordered");

section("Reason with operations",reader,8,[57,59,62,64],"Compare orders of operations and justify an extreme value using every available choice.",
  ["Compare possible quotients","For the cards −8, 2 and 4, the negative quotients −4, −2, −0.25 and −0.5 are smaller than either positive quotient. Of the positives, ~4\\div2=2~ is greater than ~2\\div4=0.5~."]);
ask("Division before addition","Evaluate ~24+(-48)\\div6~ and ~(24-48)\\div6~.","s8Inverse",[-8,6,1],[16,-4],
  "Check the part divided by six.","First add −8 to 24 to get 16.","The bracket gives −24, which divided by six is −4.","ordered");
ask("Two ways to group","Evaluate ~72\\div(-3)\\times2~ and ~72\\div((-3)\\times2)~.","s8Inverse",[-24,-3,1],[-48,-12],
  "Multiplication and division have equal priority.","Working left to right gives −24, then −48.","The second divisor is −6. The quotient is −12.","ordered");
ask("Two root signs","Calculate ~\\sqrt{81}\\times(-4)~ and ~\\sqrt[3]{-64}\\times(-4)~.","s8Inverse",[9,-4,3],[-36,16],
  "Evaluate each root before applying the multiplier.","Nine times −4 gives −36.","The cube root of −64 is −4. Its product with −4 is 16.","ordered");
ask("Divide by a square","Calculate ~-100\\div(-5)^2~ and ~(-100\\div(-5))^2~.","s8Inverse",[-4,25,1],[-4,400],
  "Look for the base of each square.","The first divisor is 25, so the quotient is −4.","Inside the second bracket the quotient is 20. Squaring gives 400.","ordered");
ask("One change each day","An account changes by −132 credits over 11 days at a constant rate. Give the change per day and the change over four days.","s8Inverse",[-12,11,1],[-12,-48],
  "The signs should match the original loss.","The change per day is ~-132\\div11=-12~.","Four such changes give −48.","ordered");
ask("Largest and smallest","Choose two different cards from −24, −3 and 6. Divide one by the other. Give the largest and smallest possible answers in order.","s8Inverse",[8,-3,1],[8,-4],
  "Compare both orders for each pair. Fractions are allowed.","The positives are 8 and 1/8. The negatives are −4, −1/4, −1/2 and −2.","Eight is greatest and −4 is least. The six orders account for every case.","ordered");
ask("Reverse two signs","Give ~(-156)\\div12~ and the quotient when the signs of both numbers are reversed.","s8Inverse",[-13,12,1],[-13,-13],
  "Which factor must be negative in each check?","The first answer is −13.","The new calculation is ~156\\div(-12)=-13~. Reversing both signs preserves the quotient.","ordered");
ask("A second set of cards","Use two different cards from −16, 2, 8 and −4. Divide one by the other. Give the greatest possible positive answer, then the least possible negative answer.","s8Inverse",[-8,2,1],[4,-8],
  "Consider the largest possible magnitude with equal signs, then opposite signs.","Equal signs give at most four, from 8 divided by 2 or −16 divided by −4.","The largest magnitude with opposite signs is 16 divided by 2. The least answer is −8.","ordered");

section("Choose a useful estimate",reader,6,[65,67,71,73],"Check a quotient with a nearby exact division and use multiplication to establish its exact value.",
  ["Compatible numbers","For ~-252\\div7~, use −280 divided by seven for an estimate of −40. The original dividend is 28 greater. Four more groups of seven take the quotient from −40 to −36."]);
const estimates=[[-168,8,-160,8],[252,-12,240,-12],[-312,-13,-300,-15],[432,16,450,15],
  [378,-9,360,-9],[-486,18,-500,20],[-672,-21,-600,-20],[756,-27,750,-25]];
for(const [n,b,x,y] of estimates){
  ask("Check a quotient of "+n,"Estimate ~"+n+"\\div("+b+")~ using ~"+x+"\\div("+y+")~. Give the estimate first, then the exact quotient.",
    "s8Estimate",[n,b,1,x,y,0],[x/y,n/b],"Decide the sign first. Use the specified friendly numbers.",
    "The estimate is "+x/y+" because ~"+x/y+"\\times("+y+")="+x+"~.",
    "The exact quotient is "+n/b+". Check by multiplying back to get ~"+n/b+"\\times("+b+")="+n+"~.","ordered");
}
ask("Find the error","A calculator display shows −16 for ~(-384)\\div(-24)~. Use ~-400\\div(-25)~ as an estimate. Give the estimate and then the corrected exact result.","s8Estimate",[-384,-24,1,-400,-25,0],[16,16],
  "A negative divided by a negative is positive.","The estimate is 16.","The exact answer is also 16 because ~16\\times(-24)=-384~. The displayed sign is wrong.","ordered");

section("Exit · justify each sign",reader,4,[74,75,76],"Use a pattern, undo a product and check the order of operations.");
ask("Exit · extend the row","In the row headed −13, give the products at columns 1, 0 and −1 in order.","s8SignGrid",[-13,0,0],[-13,0,13],
  "Move left one step at a time.","The value at column one is −13.","Add 13 at each step to get zero and then 13.","ordered");
ask("Exit · cover a factor","A signed number times −18 is 306. What is the number?","s8Inverse",[-17,-18,1],-17,
  "Positive product, negative known factor.","The missing factor must be negative.","Since ~18\\times17=306~, the answer is −17.");
ask("Exit · brackets","Evaluate ~(-42+6)\\div(-3)~. Then give the result if only the 6 is divided by −3 before adding to −42.","s8Inverse",[12,-3,1],[12,-44],
  "Check which terms are inside the bracket.","The sum is −36. Dividing by −3 gives 12.","Dividing six first gives −2, so ~-42+(-2)=-44~.","ordered");

export const signedOperationsDeck=assemble(lowerLessons[89],groups,cards,{model:"s8SignGrid",seed:[-4,0,0]},{
  hook:"Why does a row of negative products turn positive when you cross zero? Follow one row and predict the covered entry.",
  objective:"Use a pattern to explain signs, multiply and divide integers, estimate results and check the effect of brackets and powers.",
  success:"I can explain two negative factors, reverse a multiplication and show why an extreme quotient cannot be beaten.",
  codes:"8Ni.02 · 8Ni.01 · TWM.03 · TWM.02 · TWM.04",
  homework:"Make a product pyramid with base −4, 5, 3. Reverse one sign at a time. Record the possible tops. Explain the effect of reversing the middle sign and test a second example.",
  examples,notes:[
    ["Table step","Across a row, adding one to the column heading adds the row heading to the product."],
    ["Signs","For two non-zero integers, like signs give a positive product or quotient. Unlike signs give a negative one."],
    ["Zero","Zero divided by a non-zero number is zero. Division by zero is undefined."],
    ["Inverse","Check a quotient by multiplying it by the divisor to recover the dividend."],
    ["Order","Work inside brackets first, then powers and roots. Multiply and divide from left to right before adding and subtracting."],
    ["Estimation","Use nearby numbers that make the calculation simple, retaining the signs. Check the exact result against the estimate."]
  ]
});
