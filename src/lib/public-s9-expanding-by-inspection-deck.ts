import {assemble,type Model} from "./public-lesson";
import {lowerLessons} from "./public-lower-lessons";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<Model>();
const reader="lower-0862-s9-expressions";

const grid="s9ProductCells",pair="s9PairHunt",proof="s9BorderProof";
section("Read the middle term and the constant",reader,17,[1,2,3,4,5,8,10,12],
  "In ~(x+a)(x+b)~ the two cross products are ax and bx. Collecting them gives ~x^2+(a+b)x+ab~. Keep each sign with its number. For ~(px+a)(qx+b)~ the middle coefficient is pb + qa.",
  ["Read across the diagonals","In ~(2x-3)(x+8)~ the leading term is ~2x^2~, the cross terms are 16x and −3x and the constant is −24. The collected expression is ~2x^2+13x-24~."]);
ask("Locate the two products","Which pair of terms combines to give the middle term of ~(3x+4)(x-2)~?",grid,[3,4,1,-2,4,0,0],"−6x and 4x",
  "Each product must contain just one x.","Multiply 3x by −2, then 4 by x.","The results −6x and 4x combine to −2x.",["3x and 4x","−6x and 4x","−2x and 4x","−6x and −8"]);
ask("Read the signed sum","In ~(x-9)(x+4)~, find the coefficient of x.",grid,[1,-9,1,4,10,0,0],-5,
  "Use the two constants with their signs.","The linear terms are −9x and 4x.","Their sum is −5x, so the coefficient is −5.");
ask("One negative factor","Expand and collect ~(x-9)(x+4)~ by inspection.",grid,[1,-9,1,4,10,0,0],"x^2-5x-36",
  "Add the constants for the middle coefficient, then multiply them.","The sum −9 + 4 is −5. The product (−9) × 4 is −36.","With the leading square this gives ~x^2-5x-36~.","collected");
ask("Same signs","Find the expansion of ~(x-6)^2~.",grid,[1,-6,1,-6,8,0,0],"x^2-12x+36",
  "Write both brackets explicitly.","Both cross terms are −6x. The constant is (−6)(−6) = 36.","The result is ~x^2-12x+36~.","collected");
ask("Opposite signs","Expand ~(x+6)(x-6)~. Explain the missing term.",grid,[1,6,1,-6,8,0,0],"x^2-36",
  "Ask what happens when you add the two signed constants.","The middle terms are 6x and −6x. Their sum is zero.","The product of the constants is −36. This leaves ~x^2-36~.","collected");
function direct(title:string,expr:string,seed:number[],reason:string,answer:string){
  ask(title,"Expand and collect ~"+expr+"~ by inspection.",grid,[...seed,6,0,0],answer,
    "Multiply the first terms, combine the two cross products, then multiply the constants.",reason,"The collected result is ~"+answer+"~.","collected");
}
direct("Both positive","(x+11)(x+2)",[1,11,1,2],"The sum of the constants is 13 and their product is 22.","x^2+13x+22");
direct("Two negative constants","(x-8)(x-5)",[1,-8,1,-5],"The sum is −13 and the product is positive 40.","x^2-13x+40");
direct("Positive middle","(x-4)(x+12)",[1,-4,1,12],"The constants have opposite signs, giving sum 8 and product −48.","x^2+8x-48");
direct("A doubled leading term","(2x+1)(x-6)",[2,1,1,-6],"The middle terms are −12x and x. The leading coefficient is 2.","2x^2-11x-6");
direct("Two leading coefficients","(3x-2)(2x+7)",[3,-2,2,7],"The middle coefficient is 21 − 4 = 17. The outer coefficients are 6 and −14.","6x^2+17x-14");
direct("Square a difference","(4x-3)^2",[4,-3,4,-3],"Square 4x and −3 separately and include twice the product of 4x and −3.","16x^2-24x+9");
direct("Difference of two squares","(5x-4)(5x+4)",[5,-4,5,4],"The cross terms 20x and −20x cancel. Subtract 4 squared from the square of 5x.","25x^2-16");
ask("Test a sign change","For non-zero a and b, replace ~(x+a)(x+b)~ by ~(x-a)(x-b)~. What always happens?",grid,[1,-8,1,-3,4,0,0],"The middle coefficient is negated and the constant is unchanged",
  "Compare the sum and product of the signed constants.","The sum changes from a + b to −(a + b). The product becomes (−a)(−b) = ab.","The leading coefficient stays 1. A zero middle coefficient stays zero because it is its own negative.",["The middle coefficient is negated and the constant is unchanged","Only the constant is negated","All coefficients are negated"]);

section("Reverse the expansion",reader,20,[14,16,18,20,21,23,24,26],
  "To recover ~(x+a)(x+b)~ from ~x^2+sx+p~, find two signed numbers with product p and sum s. A width found from the constant term must also give the correct middle term. For physical lengths assume x is large enough to keep all sides positive.",
  ["Reject a tempting pair","For ~x^2-7x-18~ the numbers −6 and 3 give the correct product but the wrong sum. The numbers −9 and 2 meet both conditions, giving ~(x-9)(x+2)~."]);
function hunt(title:string,expr:string,sum:number,constant:number,trial:number[],p:number,q:number,why:string){
  ask(title,"Write ~"+expr+"~ as ~(x+a)(x+b)~. Enter the two signed integers a and b in either order.",pair,[sum,constant,...trial,0,0],[p,q],
    "List signed pairs for the constant and then check their sums.",why,"Check that ("+p+") + ("+q+") = "+sum+" and ("+p+") × ("+q+") = "+constant+".");
}
hunt("Two positive integers","x^2+12x+27",12,27,[1,10],3,9,"Both signs are positive. Among 1 and 27 or 3 and 9, only 3 and 9 add to 12.");
hunt("Two negative integers","x^2-13x+36",-13,36,[-6,-6],-4,-9,"The product is positive and the sum negative. The factors 4 and 9 with two minus signs give −13.");
hunt("A positive sum","x^2+3x-40",3,-40,[-4,10],-5,8,"The signs differ. The factors 5 and 8 differ by 3. Make the larger one positive.");
hunt("A negative sum","x^2-6x-16",-6,-16,[-4,4],-8,2,"Use opposite signs on 8 and 2. The larger magnitude must be negative.");
hunt("No linear term","x^2-49",0,-49,[0,0],-7,7,"The sum is zero, so use opposites. Their absolute value is the square root of 49.");
ask("A repeated factor","Find the single signed integer a for which ~(x+a)^2=x^2+12x+36~ for every x.",pair,[12,36,4,9,0,0],6,
  "The middle coefficient is twice a.","The two identical constants give 2a = 12, so a = 6.","The product check is 6 × 6 = 36. The value −6 gives the wrong middle sign.");
ask("A factor pair fails","Does ~x^2+5x+9~ equal ~(x+a)(x+b)~ for some integers a and b?",pair,[5,9,3,3,0,0],"No, neither possible positive pair sums to 5",
  "A positive product and positive sum force two positive integers.","The only possibilities up to order are 1 and 9 or 3 and 3.","Their sums are 10 and 6. Neither gives 5, so integer constants cannot work.",["Yes, 3 and 3","Yes, 2 and 3","No, neither possible positive pair sums to 5"]);
ask("Recover a width","A rectangle of area ~x^2+14x+45~ cm² has length (x + 9) cm. Find its width in centimetres as an expression in x.",pair,[14,45,9,1,0,0],"x+5",
  "The leading term of the width must be x.","If the width is x + b, then 9b = 45, giving b = 5.","The sum 9 + 5 = 14 confirms the middle term. The width is ~x+5~.","collected");
ask("A shorter side","A panel of area ~x^2+2x-24~ cm² has base (x + 6) cm. For x greater than 4 give its height in centimetres.",pair,[2,-24,6,1,0,0],"x-4",
  "Find a constant which multiplies 6 to give −24.","This constant is −4. Its sum with 6 is 2.","The height is ~x-4~, positive for the specified x.","collected");
ask("A proposed panel","A panel of area ~2x^2+11x+12~ cm² is labelled (2x + 3) cm by (x + 4) cm. Find the middle coefficient from the labelled lengths.",grid,[2,3,1,4,3,0,0],11,
  "Use both cross products.","2x × 4 gives 8x and 3 × x gives 3x.","The middle coefficient is 11. The leading term and constant are also correct.");
ask("Check the panel size","For the panel with sides (2x + 3) cm and (x + 4) cm, find the area in square centimetres when x = 5.",grid,[2,3,1,4,5,0,0],117,
  "Substitute directly into each dimension.","The sides become 13 cm and 9 cm.","The area is 13 × 9 = 117 cm². Substitution into ~2x^2+11x+12~ gives 50 + 55 + 12 = 117.");
ask("Reject an incorrect label","A rectangle should have area ~3x^2+10x+8~ cm². The proposed sides are (3x + 2) and (x + 4) cm. What coefficient of x do these proposed sides actually give?",grid,[3,2,1,4,2,0,0],14,
  "Matching the leading term and constant is insufficient.","12x and 2x combine to give 14x.","The coefficient 14 disagrees with 10, even though 2 × 4 gives the required constant.");
ask("Restore the width","The correct area is ~3x^2+10x+8~ cm² and the length is (3x + 4) cm. Find the missing width in centimetres.",grid,[3,4,1,1,3,0,0],"x+2",
  "Compare the first and last terms to find the form of the width.","The width starts with x. Its constant must be 8 ÷ 4 = 2.","The cross products 6x and 4x give 10x. The width is ~x+2~.","collected");

section("Identity or coincidence?",reader,15,[27,29,30,31,32,33],
  "An identity is true for every allowed input. To prove one, work with letters and explain the cancellation. A single numerical match checks only that case. A single valid counterexample is enough to refute a general claim.",
  ["Use a convenient centre","~46\\times54=(50-4)(50+4)=50^2-4^2=2484~. The two cross products cancel because one is 200 and the other is −200."]);
ask("Complete a proof","In ~(x+a)^2=x^2+\\square+a^2~, write the missing term using x and a. Explain why it occurs twice in the product.",grid,[1,5,1,5,4,0,0],"2ax",
  "Consider both ways of selecting x from one bracket and a from the other.","The product is ~x^2+xa+ax+a^2~.","Since xa = ax, the two cross products combine to 2ax for all x and a.","collected");
ask("Square near a hundred","Use the square of a sum to calculate 103² mentally.",proof,[100,3,0,0],10609,
  "Use 100 and 3.","(100 + 3)² = 10000 + 2 × 100 × 3 + 9.","The sum is 10000 + 600 + 9 = 10609.");
ask("Square just below a multiple of ten","Use a square identity to find 68².",proof,[68,0,0,0],4624,
  "Write 68 as 70 − 2.","~(70-2)^2=70^2-2\\times70\\times2+2^2~.","4900 − 280 + 4 = 4624.");
ask("Prove the cancellation","Which pair of terms disappears when expanding ~(u-v)(u+v)~? Use it to prove the identity.",grid,[1,-4,1,4,5,0,0],"uv and −uv",
  "Follow the two products containing exactly one v.","The four products are ~u^2~, −uv, uv and ~-v^2~.","Adding the opposite terms gives zero for all u and v. Hence the product is ~u^2-v^2~.",["uv and −uv","u² and −v²","uv and uv"]);
ask("Equal shifts","Use the difference of squares to evaluate 93 × 107.",proof,[100,0,7,0],9951,
  "Both factors are 7 away from 100.","~(100-7)(100+7)=100^2-7^2~.","10000 − 49 = 9951. Compare the two strips in the model.");
ask("A fixed perimeter","A square has side (x + 6) cm. A rectangle is made by lengthening one dimension by 4 cm and shortening the other by 4 cm. How much smaller is the rectangle’s area in square centimetres?",proof,[5,6,4,0],16,
  "Write s for the original side.","The area changes from ~s^2~ to ~(s+4)(s-4)=s^2-16~.","The decrease is always 16 cm². The equal changes in length keep the perimeter fixed.");
ask("Does an area prove a square?","A rectangle has area 144 cm². Which observation disproves the claim that it must be a square?",proof,[12,0,0,0],"Sides 9 cm and 16 cm give the same area",
  "To disprove the claim find one non-square rectangle.","A square with this area does have side 12 cm. Other pairs of positive lengths may multiply to 144.","9 × 16 = 144 and the lengths differ. Area alone cannot establish equal sides.",["12 × 12 = 144","Sides 9 cm and 16 cm give the same area","A 10 cm square has a different area"]);

section("Exit check",reader,8,[34,35,36],
  "Explain an expansion, reverse it and transfer a special product to mental arithmetic.");
ask("Exit · A signed square","Expand and collect ~(2x-7)^2~.",grid,[2,-7,2,-7,4,0,0],"4x^2-28x+49",
  "Double the product of the two signed terms.","The cross terms are both −14x. The constant is positive 49.","The expression is ~4x^2-28x+49~.","collected");
ask("Exit · Reverse an expansion","Find the signed integers a and b in ~(x+a)(x+b)=x^2-x-56~. Give them in either order.",pair,[-1,-56,-4,14,0,0],[-8,7],
  "The magnitudes differ by one and multiply to 56.","The magnitudes are 7 and 8. Their sum with signs must be −1.","The values are −8 and 7. Their product is −56.");
ask("Exit · Missing area","A rectangle measures 44 cm by 56 cm. Compare it with the square of the same perimeter. How many square centimetres greater is the area of the square?",proof,[50,0,6,0],36,
  "Equal perimeters give a square side halfway between 44 and 56.","The square has side 50 cm. The rectangle has area (50 − 6)(50 + 6) = 2500 − 36.","The area difference is 36 cm².");
export const inspect9Deck=assemble(lowerLessons[210],groups,cards,{model:pair,seed:[12,27,1,10,0,0]},{
  hook:"Two brackets produce three coefficients. Can you predict all three, then use them to find a missing side?",
  objective:"Expand by inspection, recover missing factors and justify the square and difference of squares identities.",
  success:"I can use signed cross products, test both the sum and the product, and distinguish a proof from a numerical check.",
  codes:"9Ae.02 · TWM.02",
  homework:"Create four products by changing the signs in (x + 3)(x + 10). Predict the changes before expanding. Give the answers to a partner to recover the factors. Then prove the area change when a square side s becomes two sides s + d and s − d for 0 < d < s.",
  examples,notes:[
    ["Read across","Multiply the outer pair and the inner pair, then collect the two cross terms."],
    ["Reverse","For a leading coefficient 1, match the signed sum and the product of the constants."],
    ["Square","~(a+b)^2=a^2+2ab+b^2~."],
    ["Opposites","~(a-b)(a+b)=a^2-b^2~."],
    ["Justify","An identity needs a general argument. A false claim needs only one counterexample."]
  ]
});
