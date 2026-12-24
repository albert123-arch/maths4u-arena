import {assemble,type Model} from "./public-lesson";
import {lowerLessons} from "./public-lower-lessons";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<Model>();
const reader="lower-0862-s8-factors-multiples",integers="lower-0862-s8-integer-calculations";

section("Prime copies and common groups",reader,11,[1,2,3,4,5],"Rebuild a number from primes and explain when to use the HCF or the LCM.",
  ["Two supplies","To make the greatest number of equal bags using 24 nuts and 42 bolts, choose the HCF, six. For deliveries every 24 and 42 days, choose the LCM, 168 days. In the first problem the answer divides both numbers. In the second both numbers divide the answer."]);
ask("Build the product","Write 270 as a product of prime factors. Use indices for repeated primes if you wish.","tree",[270,15,1],270,
  "Start with the pair 15 and 18.","The first branch gives three and five. The second gives two and two threes.","The prime product is ~2\\times3^3\\times5~.","product");
ask("Identify prime divisors","List all the different prime divisors of 252, with no repeats.","tree",[252,14,1],[2,3,7],
  "Look for a split into 14 and 18.","The full product is ~2^2\\times3^2\\times7~.","List each base once, giving 2, 3 and 7.");
ask("Find matching labels","A pupil makes complete prime trees for 140 and 210. List the different primes found in both trees.","overlap",[140,210],[2,5,7],
  "A matching label need only appear once on each side.","The first tree gives 2, 2, 5, 7. The second gives 2, 3, 5, 7.","The common labels are 2, 5 and 7.");
ask("Bundle the cards","A stall groups 66 red cards and 90 blue cards into identical packs, with none left. Give the greatest possible number of packs and the number of cards in each pack.","kits",[66,90,3],[6,26],
  "Start from the common factors.","The HCF is six. Each pack receives eleven red cards and fifteen blue cards.","The six packs contain 26 cards each.","ordered");
ask("Run the tests","Two machines run tests every 16 and 24 minutes. Starting together now, give the minutes until the next joint test and the number of 16-minute intervals completed by then.","cycles",[16,24,0],[48,3],
  "Check multiples of 24 until one divides exactly by 16.","The first shared positive multiple is 48.","The faster machine completes three intervals in that time.","ordered");

section("Signs, brackets and inverses",integers,15,[6,7,8,9,10,11,12,13,14],"Check signs before size. Reverse a calculation and explain which operation must be done first.",
  ["A bracket can change the sign","~(-18+6)\\div(-3)=4~. With no bracket, ~-18+6\\div(-3)=-20~. Check four by multiplying it by −3 to recover −12."]);
ask("Moving along a row","At row −11 the entry in column −2 is 22. Give the next three entries moving right by one column each time.","s8SignGrid",[-11,0,0],[11,0,-11],
  "Each step changes the entry by the row heading.","Subtract eleven from 22 to reach eleven.","Subtract eleven twice more for zero and −11.","ordered");
ask("What is squared?","Calculate ~(-13)^2-20~ and ~-13^2-20~ in order.","s8UndoPower",[-13,2,0],[149,-189],
  "Look at the brackets before squaring.","The first answer is ~169-20=149~.","The second gives ~-169-20=-189~.","ordered");
ask("Three then four factors","Find the product of −3, 9 and −4. Then multiply that result by −2.","s8Inverse",[-27,-4,3],[108,-216],
  "Identify pairs of negative factors.","The first two numbers give −27, then −27 times −4 is 108.","One extra negative changes the result to −216.","ordered");
ask("Credit changes","Seven entries together change a balance by −133 units. They are all equal. Give the change for one entry and for five entries.","s8Inverse",[-19,7,1],[-19,-95],
  "Reverse the seven equal changes.","Each change is ~-133\\div7=-19~.","Five such entries contribute ~5\\times(-19)=-95~.","ordered");
ask("Compare two expressions","Calculate ~2\\times(-3)^3~ and ~(2\\times(-3))^3~ in order.","s8UndoPower",[-3,3,0],[-54,-216],
  "Only the second power includes the factor two.","Twice −27 gives −54.","The second expression is the cube of −6, giving −216.","ordered");
ask("Left to right","Calculate ~-96\\div4\\times3~ and ~-96\\div(4\\times3)~ in order.","s8Inverse",[-24,4,1],[-72,-8],
  "Give the bracket priority where it appears.","The first expression gives −24, then −72.","In the second expression divide −96 by 12 to get −8.","ordered");
ask("Solve then check","An unknown integer is multiplied by −8 and then increased by 6. The result is 78. Give the intermediate product and the integer.","s8Inverse",[-9,-8,1],[72,-9],
  "Reverse the last change first.","Subtract six to recover 72.","Divide 72 by −8 to get −9. Multiplying back and adding six restores 78.","ordered");
ask("A signed estimate","Estimate ~(-294)\\div(-14)~ using −300 and −15. Then give the exact result.","s8Estimate",[-294,-14,1,-300,-15,0],[20,21],
  "The signs match.","The friendly numbers give 20.","Fourteen times 21 is 294, so the exact quotient is 21.","ordered");
ask("A covered base","A product pyramid has middle bricks −28 and 35. The base centre is −7. Give the left and right ends of the base, then the top.","s8Bricks",[4,-7,-5,1],[4,-5,-980],
  "Each middle brick is the product of the two just below.","Divide −28 by −7 for four. Divide 35 by −7 for −5.","The top is ~-28\\times35=-980~.","ordered");

section("Roots and equations",integers,14,[15,16,17,18,19,20,21,22],"Count every real solution but return only the non-negative root for the square root symbol.",
  ["The sign matters","~\\sqrt{81}=9~ and ~\\sqrt[3]{-729}=-9~. The equation ~x^2=81~ allows both nine and −9. Choose the sign from the instruction."]);
ask("Remove a constant","Find all real values of ~x~ with ~x^2-31=225~.","s8UndoPower",[16,2,0],[-16,16],
  "Add 31 to both sides.","This gives ~x^2=256~.","Either 16 or −16 gives that square.");
ask("Reverse a square","Given ~p=-21~, find ~\\sqrt{p^2}~ and then ~-\\sqrt{p^2}~.","s8UndoPower",[-21,2,0],[21,-21],
  "Both root symbols select a non-negative value.","The square is 441, with square root 21.","Applying the second minus sign gives −21.","ordered");
ask("Match two cubes","Give the real solutions of ~a^3=-512~ and ~b^3=1331~ in order.","s8UndoPower",[-8,3,0],[-8,11],
  "Find three equal factors of each magnitude.","Eight cubed is 512, so the first solution is −8.","Eleven cubed is 1331. The second solution is eleven.","ordered");
ask("Two cubes in a row","Give the signed cube of −9, then the cube root of its positive opposite.","s8UndoPower",[-9,3,0],[-729,9],
  "Use three factors of −9.","The first number is ~81\\times(-9)=-729~.","The opposite is 729, with cube root nine.","ordered");
ask("A longer bar","Evaluate ~\\sqrt{36}+64~ and ~\\sqrt{36+64}~.","s8UndoPower",[10,2,0],[70,10],
  "Check whether sixty-four is included in the square root.","Six plus 64 gives 70.","The second value is the square root of 100, giving ten.","ordered");
ask("Cube after dividing","Calculate ~\\sqrt[3]{-216}\\div2~ and ~\\sqrt[3]{-216\\div8}~.","s8UndoPower",[-6,3,0],[-3,-3],
  "In the second case, carry out the division under the bar first.","The first expression is −6 divided by two, giving −3.","The second is the cube root of −27, also −3.","ordered");
ask("Combine two powers","Find ~(-5)^2+(-3)^3~ and ~(-5)^2-(-3)^3~.","signPower",[3,3,25],[-2,52],
  "Start with 25 and a negative cube.","The sum is ~25+(-27)=-2~.","Subtracting the negative cube gives ~25+27=52~.","ordered");
ask("Square after adding","Give ~4^2+3^2~ followed by ~(4+3)^2~.","twoSquares",[4,3],[25,49],
  "Separate the two squares in the first expression.","Sixteen plus nine gives 25.","The second squares seven, giving 49.","ordered");

section("Select an index law",integers,14,[23,24,25,26,27,28],"Decide whether the factors form a longer chain, cancel in pairs or repeat in groups.",
  ["Compare operations","~7^3\\times7^2=7^5~, ~7^3\\div7^2=7~ and ~(7^3)^2=7^6~. The same two index numbers can lead to different results."]);
ask("Chain the fives","For ~5^3\\times5^2~, give the final index on five, then the exact value.","s8Copies",[5,3,2,0,0],[5,3125],
  "Multiply factors with the same base.","The index is three plus two, or five.","The result is ~125\\times25=3125~.","ordered");
ask("A complete cancellation","Write ~11^4\\div11^4~ as a power of eleven. Give its index and its value.","cancelPowers",[4,4],[0,1],
  "The same non-zero quantity appears above and below.","All four matching factors cancel. The remaining index is zero.","The quotient equals one.","ordered");
ask("Go backwards","Give the two values immediately before 100 in a table of consecutive powers of ten. Write them in increasing order.","s8PowerSteps",[10,0,0],[1,10],
  "Step backwards twice.","Dividing by ten gives ten, then one.","In increasing order the values are 1 and 10.","ordered");
ask("Hidden exponent","Find ~k~ in ~2^k\\times2^3=2^9~. Then give ~2^k~.","s8Copies",[2,6,3,0,0],[6,64],
  "The product contains nine twos.","Six copies are missing because ~9-3=6~.","The missing power is ~2^6=64~.","ordered");
ask("A composite base","Rewrite ~27^2\\div3^4~ as a power of three. Give its index and value.","s8Copies",[3,6,4,1,0],[2,9],
  "Each 27 contains three threes.","Six threes appear above and four below.","Two remain, giving nine.","ordered");
ask("Repeat then join","In ~(4^2)^3\\times4~, give the index on four after the first operation and the final index.","s8Copies",[4,2,3,2,0],[6,7],
  "Expand the bracketed group.","Repeating two copies three times gives six copies.","The extra four gives one further copy and a final index of seven.","ordered");

section("Exit · one choice at a time",integers,6,[29,30,31],"Use a common factor, a signed root and an index rule independently.");
ask("Exit · stock for a class","Use all 54 badges and 72 bands in the greatest possible number of identical sets. Give the set count, badges per set and bands per set.","kits",[54,72,3],[18,3,4],
  "The largest suitable count is a common divisor.","The HCF of 54 and 72 is 18.","Each set has three badges and four bands.","ordered");
ask("Exit · check the signs","Calculate ~\\sqrt[3]{-125}\\times(-6)-\\sqrt{144}~.","s8UndoPower",[-5,3,0],18,
  "Take both roots first.","The product is ~(-5)\\times(-6)=30~.","Subtract twelve to obtain eighteen.");
ask("Exit · justify an exponent","Which argument correctly simplifies ~3^6\\div3^2~?","s8Copies",[3,6,2,1,0],"Cancel two threes and leave four",
  "Count shared factors.","Two matching factors of three cancel from each side.","Four remain in the numerator. The quotient is 81.",["Divide six by two to leave three","Cancel two threes and leave four","Multiply the indices to make twelve"]);

export const integerCheckpointDeck=assemble(lowerLessons[92],groups,cards,{model:"s8Bricks",seed:[4,-7,-5,1]},{
  hook:"A single minus sign can change an answer or leave it unchanged. How can you decide before calculating?",
  objective:"Connect prime factors, operations on signed integers, roots and laws of indices in a mixed review.",
  success:"I can identify the operation, explain my method and use an inverse calculation to check the result.",
  codes:"8Ni.01 · 8Ni.02 · 8Ni.03 · 8Ni.05 · 8Ni.06 · 8Ni.07",
  homework:"Write two different expressions with the same integer value. Use a root in one and an index law in the other. Exchange with a partner and verify both without a calculator.",
  examples,notes:[
    ["Groups and cycles","HCF for the largest matching group count. LCM for the next common event."],
    ["Signs","For two non-zero factors, equal signs give a positive product and opposite signs give a negative product."],
    ["Roots","Square roots have a non-negative value. Cube roots keep the sign."],
    ["Indices","For the same base, add indices in a product and subtract them in a quotient. Multiply indices for a power of a power."]
  ]
});
