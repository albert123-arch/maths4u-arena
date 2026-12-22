import {assemble,course} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";
import type {CompletingModel} from "./public-completing-tools";

const {groups,cards,examples,section,ask}=lessonCards<CompletingModel>();
const form="manipulation-complete-square",solve="equations-quadratic";

section("Two strips and a corner",form,6,[1,2,3],"Expand a square and find the missing corner by halving the linear coefficient.",
  ["Extend a square","A square of side x gains a strip of width 3 along two adjacent edges. The two strips add 6x. The empty corner needs 9 more square units, so (x + 3)² = x² + 6x + 9."]);
ask("Edge strips","A square courtyard of side x metres gains two strips, each 4 m by x m, and a corner square of side 4 m. Its new area is x² + bx + c. Give b then c.",
  "csTiles",[4,12,0],[8,16],"There are two strips but only one corner.","The strips have total area 4x + 4x = 8x.","The corner adds 4² = 16. This agrees with (x + 4)².","ordered");
ask("Cut from both sides","Expand (x − 6)² as x² + bx + c. Give b then c. Explain why c is positive.",
  "csTiles",[-6,13,0],[-12,36],"The two removed strips overlap.","Taking away two strips subtracts 12x. That counts the 6 by 6 overlap twice.","Restore 36 once to obtain x² − 12x + 36.","ordered");
ask("Supply the corner","Find the number that makes x² − 9x + k a perfect square.",
  "csTiles",[-4.5,11,1],"81/4","Match 2h to −9 in (x + h)².","The shift is −9/2, so square −9/2.","The required constant is k = 81/4. Expand (x − 9/2)² to check.");

section("Keep the original value",form,6,[4,5],"Add the missing corner and remove the same amount. Use the resulting square to solve an equation.",
  ["Restore the constant","Writing x² + 10x + 7 as (x + 5)² adds 25 instead of 7. Subtract 18 to restore the original expression. At x = 0 both forms give 7."]);
ask("A repair to the constant","Mina writes x² − 14x + 20 = (x − 7)² + k. Find k.",
  "csMatch",[1,-14,20,1],-29,"Set x = 0 once the x terms agree.","The square contributes 49 to the constant, so 49 + k = 20.","Thus k = −29. Expanding gives x² − 14x + 49 − 29.");
ask("Read both roots","Complete the square to solve x² + 8x − 9 = 0. Give both roots in either order.",
  "csLevel",[-4,25,0],[-9,1],"What must be added to x² + 8x to make a square?","Move 9 to the right. Add 16 on both sides to give (x + 4)² = 25.","Then x + 4 = ±5, so x = 1 or x = −9. Their product is −9.");

section("Positive, negative and half shifts",form,8,[6,8,10],"Match the coefficient of x, then check the constant. Include odd coefficients.",
  ["Use a fraction throughout","To write x² − 5x + 8 as (x + h)² + k, match 2h = −5. Then h = −5/2 and k = 8 − 25/4 = 7/4."]);
function complete(title:string,a:number,b:number,c:number,text:string,h:string,k:string,method:string,check:string){
  ask(title,"Write "+text+" as "+(a===1?"":a===-1?"−":a<0?"−"+(-a):a)+"(x + h)² + k. Give h then k exactly.",
    "csMatch",[a,b,c,2],h+","+k,"Compare the coefficient of x with 2 × "+(a<0?"("+a+")":a)+" × h. Then match the constant.",method,check,"ordered");
}
complete("Positive shift",1,12,11,"x² + 12x + 11","6","-25","Half of 12 is 6. The square brings in 36.","Subtract 25 to restore 11, giving (x + 6)² − 25.");
complete("Move to the right",1,-8,19,"x² − 8x + 19","-4","3","Half of −8 is −4. The corner has area 16.","The remaining constant is 19 − 16 = 3. The result is (x − 4)² + 3.");
complete("No constant shown",1,7,0,"x² + 7x","7/2","-49/4","Use h = 7/2. The new constant would be 49/4.","The original constant is zero, so subtract 49/4. The two constants then cancel.");
ask("Which repair works?","Choose the identity true for every real x.",
  "csMatch",[1,-3,-5,1],"x² − 3x − 5 = (x − 3/2)² − 29/4","Compare the middle term before the constant.","The required shift is −3/2. Squaring adds 9/4.","Subtract 29/4 because 9/4 − 29/4 = −5.",["x² − 3x − 5 = (x − 3)² − 14","x² − 3x − 5 = (x + 3/2)² − 29/4","x² − 3x − 5 = (x − 3/2)² − 11/4","x² − 3x − 5 = (x − 3/2)² − 29/4"]);
complete("Keep the quarter",1,-11,7,"x² − 11x + 7","-11/2","-93/4","Here 2h = −11, so h² = 121/4.","The correction is 7 − 121/4 = (28 − 121)/4 = −93/4.");
ask("Work backwards","For all x, x² + bx + 12 = (x + h)² − 4. Give both possible values of b.",
  "csMatch",[1,8,12,0],[-8,8],"First compare the constants, then use b = 2h.","We need h² − 4 = 12, hence h = 4 or h = −4.","The linear coefficient is 2h, so b is 8 or −8. Both choices restore 12.");

section("Scale the whole square",form,8,[12,14,16],"Factor the leading coefficient from the variable terms before halving. Include its sign in the correction.",
  ["A doubled corner","For 2x² − 12x + 1, start with 2(x² − 6x) + 1. Inside, x² − 6x = (x − 3)² − 9. Double both parts to get 2(x − 3)² − 17."]);
complete("Take out three",3,12,5,"3x² + 12x + 5","2","-7","Use 3(x² + 4x) + 5. The shift is 2.","The square contributes 3 × 4 = 12, so k = 5 − 12 = −7.");
complete("Four equal copies",4,-8,-3,"4x² − 8x − 3","-1","-7","Write 4(x² − 2x) − 3 and use h = −1.","The four copies add 4. Thus k = −3 − 4 = −7.");
complete("Odd after division",2,10,-1,"2x² + 10x − 1","5/2","-27/2","Inside the bracket the coefficient is 5. Use h = 5/2.","The scaled square adds 2 × 25/4 = 25/2. Hence k = −1 − 25/2 = −27/2.");
complete("Thirds stay exact",3,-4,6,"3x² − 4x + 6","-2/3","14/3","Use 2 × 3 × h = −4, so h = −2/3.","The scaled constant is 3 × 4/9 = 4/3. Subtract it from 6 to get 14/3.");
complete("A negative multiplier",-2,12,8,"−2x² + 12x + 8","-3","26","Take out −2 to get −2(x² − 6x) + 8.","The scaled corner is −18. Restore the original 8 with k = 8 − (−18) = 26.");
ask("A shifted arch","The height of a model arch is H = −x² + 10x − 9 cm for 1 ≤ x ≤ 9. Complete the square. Give x at the highest point, then its height in cm.",
  "csVertex",[5,16,0,2],[5,16],"A negative square cannot exceed zero.","H = −(x − 5)² + 25 − 9 = 16 − (x − 5)².","At x = 5 the square vanishes and H is 16 cm. The value 5 is in the allowed interval.","ordered");

section("Spot the lost multiplier",form,4,[18],"Test an identity at a revealing value and explain exactly which constant went wrong.",
  ["A quick test","If the bracket is (x + 2), try x = −2. The whole square vanishes. This finds the required outer constant, but you still need to check the other coefficients."]);
ask("Diagnose the error","A student writes 3x² − 12x + 7 = 3(x − 2)² + 3. Which statements are true? Select all that apply.",
  "csMatch",[3,-12,7,2],"The shift is correct.|The constant outside must be −5.|At x = 2 the two sides differ by 8.","Expand the right side or set x = 2.","The right side expands to 3x² − 12x + 15. It is 8 too large for every x.","Use 7 − 3 × 4 = −5 outside. At x = 2 the left side is −5 and the proposed right side is 3.",["The shift is correct.","The shift should be −6.","The constant outside must be −5.","At x = 2 the two sides differ by 8."]);

section("Two roots, one or none",solve,8,[19,21,22,24],"Make a square on one side. Interpret the right side before taking both square roots.",
  ["Distance from a centre","From x² − 6x = 7 obtain (x − 3)² = 16. Both points at distance 4 from 3 work. They are −1 and 7. Their midpoint is 3."]);
function roots(title:string,equation:string,mid:number,d:number,answers:number[],first:string,last:string){
  ask(title,"Solve "+equation+" by completing the square. Give both roots in either order.","csLevel",[mid,d,0],answers,
    "Collect the variable terms. Make the leading coefficient 1. Add the square of half the x coefficient on both sides.",first,last);
}
roots("Roots either side of zero","x² + 6x = 16",-3,25,[-8,2],"Add 9 to both sides, giving (x + 3)² = 25.","Then x = −3 ± 5, so the roots are −8 and 2.");
roots("Two positive roots","x² − 12x + 32 = 0",6,4,[4,8],"Rearrange to x² − 12x = −32. Add 36 to make (x − 6)² = 4.","Thus x = 6 ± 2. Both 4 and 8 are positive.");
roots("A variable on each side","x² + 11x = 3x − 7",-4,9,[-7,-1],"Subtract 3x. Add 16 on both sides to obtain (x + 4)² = 9.","So x = −4 ± 3, giving −7 and −1.");
ask("One contact","For which value of c does x² − 10x + c = 0 have just one distinct real root? Give c then that root.",
  "csLevel",[5,0,0],[25,5],"A square equal to zero gives one distinct root.","Complete the square to get (x − 5)² = 25 − c.","Exactly one real root requires 25 − c = 0. Thus c = 25 and x = 5.","ordered");
ask("Check the sign first","How many real solutions does x² + 2x + 6 = 0 have? Give a number.",
  "csLevel",[-1,-5,0],0,"Can the square of a real number be negative?","Rewrite the equation as (x + 1)² = −5.","Every real square is at least 0, so there are 0 real solutions.");
roots("An odd coefficient","x² − 7x = −10",3.5,2.25,[2,5],"Add 49/4, giving (x − 7/2)² = 9/4.","Both x = (7 − 3)/2 and x = (7 + 3)/2 work. They give 2 and 5.");

section("Fractions and non-unit coefficients",solve,8,[25,27,29],"Divide every term by the leading coefficient. Check each solution in the original equation.",
  ["Divide first","For 2x² + 6x = 8, divide by 2. Then x² + 3x = 4 gives (x + 3/2)² = 25/4, so x = 1 or x = −4."]);
roots("A common factor","3x² − 6x = 24",1,9,[-2,4],"Divide by 3 to obtain x² − 2x = 8. Add 1, giving (x − 1)² = 9.","Now x − 1 = ±3, hence x = −2 or x = 4.");
roots("A negative leading term","−2x² − 8x + 10 = 0",-2,9,[-5,1],"Divide by −2 to get x² + 4x = 5. Then (x + 2)² = 9.","Subtract 2 from each of ±3 to get −5 and 1.");
roots("Two half-integers","4x² − 4x = 3",0.5,1,[-0.5,1.5],"Divide by 4 and add 1/4. Then (x − 1/2)² = 1.","So x = 1/2 ± 1, giving −1/2 and 3/2.");
roots("Clear a denominator","x²/2 + 3x = −4",-3,1,[-4,-2],"Multiply by 2 and add 9 to obtain (x + 3)² = 1.","Then x = −3 ± 1. Both −4 and −2 make the original left side −4.");
roots("Expand then regroup","2x(x − 1) = 6x + 10",2,9,[-1,5],"Expand, subtract 6x and divide by 2. This gives x² − 4x = 5.","Add 4 to get (x − 2)² = 9. Thus x = −1 or x = 5.");

section("Exact roots and a physical choice",solve,6,[30,32,34],"Leave irrational answers in simplified surd form. Retain only values permitted by a model.",
  ["Simplify both branches","If (x + 1)² = 12, then x = −1 ± √12. Since 12 = 4 × 3, the two exact roots are −1 − 2√3 and −1 + 2√3."]);
ask("Extract the square factor","Solve x² − 8x − 2 = 0. Give a, b and c for the roots a ± b√c, with b positive and c square-free.",
  "csLevel",[4,18,1],[4,3,2],"After completing the square, find the largest square factor of the right side.","Add 16 to x² − 8x = 2 to get (x − 4)² = 18.","Thus x = 4 ± √18 = 4 ± 3√2. The entries are 4, 3, 2.","ordered");
ask("Select both exact roots","Solve 2x² + 12x + 4 = 0 by completing the square. Select both exact solutions.",
  "csLevel",[-3,7,0],"−3 − √7|−3 + √7","Divide all three terms by 2 first.","From x² + 6x = −2 obtain (x + 3)² = 7.","Subtract 3 after taking both roots. The answers are −3 − √7 and −3 + √7.",["3 − √7","−3 − √7","−3 + √7","3 + √7"]);
ask("A surd over two","Solve x² − 5x + 3 = 0. The roots are (p ± √q)/2. Give p then q.",
  "csLevel",[2.5,3.25,0],[5,13],"Keep the denominator 4 when adding the missing square.","Add 25/4 to x² − 5x = −3 to get (x − 5/2)² = 13/4.","So x = 5/2 ± √13/2 = (5 ± √13)/2.","ordered");
ask("A frame that fits","A rectangular sign has width x m, length (x + 4) m and area 11 m². Choose the exact width.",
  "csLevel",[-2,15,1],"√15 − 2","Write the area equation before imposing x > 0.","From x² + 4x = 11 get (x + 2)² = 15, giving x = −2 ± √15.","Only √15 − 2 is positive. The check is (√15 − 2)(√15 + 2) = 11.",["2 + √15","−2 − √15","√15 − 2","√11 − 2"]);
ask("Design a pair of roots","The roots of x² + bx + c = 0 are 4 units apart and their midpoint is −3. Give b then c.",
  "csLevel",[-3,4,0],[6,5],"Half the gap is the distance of either root from its midpoint.","The roots are 2 units from −3. Write (x + 3)² = 4.","Expanding and subtracting 4 yields x² + 6x + 5 = 0. Its roots are −5 and −1.","ordered");

section("Independent check",solve,6,[35,36,37],"Check a scaled identity, give two exact roots and justify the number of real solutions.");
complete("Exit · keep the scale",2,-6,7,"2x² − 6x + 7","-3/2","5/2","Factor out 2 from the variable terms and use h = −3/2.","The scaled square adds 9/2, so k = 7 − 9/2 = 5/2.");
ask("Exit · keep the surd","Solve x² + 4x − 16 = 0. Give a, b then c for roots a ± b√c with b positive and c square-free.",
  "csLevel",[-2,20,1],[-2,2,5],"Find a square factor of 20.","Adding 4 gives (x + 2)² = 20. Its square roots are ±2√5.","Hence x = −2 ± 2√5. Give −2, 2, 5.","ordered");
ask("Exit · when is it possible?","For what values of t does x² − 6x + 13 = t have two distinct real solutions?",
  "csVertex",[3,4,1,2],"t > 4","Compare the horizontal line with the minimum.","Rewrite the equation as (x − 3)² = t − 4.","There are two distinct real roots exactly when t − 4 is positive. At t = 4 the roots coincide.",["t ≥ 4","t < 4","t > 4","t = 4"]);

export const completingDeck=assemble(course[78],groups,cards,{model:"csTiles",seed:[3,12,0]},{
  hook:"Two strips almost make a larger square. What must you add, and how can you keep the original value unchanged?",
  objective:"Complete the square for a quadratic and solve equations exactly, including those with irrational roots.",
  success:"I can justify the correction, find both roots when they exist and check which solutions fit a context.",
  codes:"Extended · E2.2.5 · E2.5.6 · E1.18",
  homework:"Construct a quadratic with leading coefficient 2 and roots 1 ± √6. Expand it, then recover its roots by completing the square. Explain what changes if the constant increases by 12.",
  examples,notes:[
    ["Key idea","In a(x + h)² + k the x coefficient is 2ah. For ax² + bx + c with a ≠ 0, use ~h=\\frac{b}{2a}~ and ~k=c-ah^2~."],
    ["Common mistake","An outer factor multiplies the correction too. Check the constant by setting x = 0 and verify the x coefficient separately."],
    ["Read the graph","The turning point of y = a(x + h)² + k is (−h, k). It is a minimum for a > 0 and a maximum for a < 0."],
    ["Exact solutions","For (x − m)² = d, compare d with zero. When d > 0 the roots are m ± √d. At zero there is one distinct root. A negative d gives no real roots."]
  ]
});
