import {assemble,course} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";
import type {FormulaModel} from "./public-formula-tools";

const {groups,cards,examples,section,ask}=lessonCards<FormulaModel>();
const topic="equations-quadratic";
const formula="~x=\\frac{-b\\pm\\sqrt{b^2-4ac}}{2a}~";
type Coefficients=[number,number,number];
const signed=(n:number)=>n<0?"("+String(n).replace("-","−")+")":String(n);

section("Read the signs",topic,5,[1,2],"Write ax² + bx + c = 0, with a non-zero. Identify the three signed coefficients before substituting.",
  ["Before the formula","Move 7 across in 2x² − 5x = 7. In 2x² − 5x − 7 = 0 the coefficients are 2, −5 and −7. Use "+formula+". Here the number under the root is 25 + 56 = 81."]);
ask("First put zero on the right","Write 3x² − 7x = 4 with zero on the right. Keep the leading coefficient positive and do not rescale. Give a, b then c.",
  "qfSigns",[3,-7,-4,0],[3,-7,-4],"Subtract 4 from both sides.","The equation is 3x² − 7x − 4 = 0.","Read a = 3, b = −7, c = −4. The signs belong to the coefficients.","ordered");
ask("Two different signs","For 2x² − 9x + 5 = 0, give −b, then b² − 4ac, then 2a.",
  "qfSigns",[2,-9,5,0],[9,41,4],"Put brackets around the negative coefficient before squaring.","Use b = −9, so −b = 9 and b² = 81.","Here 4ac = 40. The number under the root is 81 − 40 = 41 and the denominator is 4.","ordered");

section("Keep both branches",topic,5,[3,4],"Use both signs in the numerator. Divide the entire numerator by 2a.",
  ["Two calculations","For 3x² + x − 2 = 0 the expression is (−1 ± √25)/6. The plus branch gives 4/6 = 2/3. The minus branch gives −6/6 = −1. Both solve the equation."]);
ask("Split the numerator","Use the formula to solve 2x² + 3x − 14 = 0. Give both roots in either order.",
  "qfBranches",[2,3,-14,0],[2,-3.5],"The product ac is negative.","Use (−3 ± √(9 + 112))/4 = (−3 ± 11)/4.","The roots are 8/4 = 2 and −14/4 = −7/2.");
ask("Reduce a surd fraction","For 3x² − 4x − 1 = 0, write the roots as (p ± √q)/r using the smallest possible positive integer r. Give p, q then r.",
  "qfBranches",[3,-4,-1,0],[2,7,3],"Simplify √28 before cancelling any factors.","The formula gives (4 ± √28)/6 = (4 ± 2√7)/6.","Divide the entire numerator and denominator by 2. The roots are (2 ± √7)/3.","ordered");
ask("When both branches meet","Solve 4x² + 12x + 9 = 0. Enter the repeated root once.",
  "qfCurve",[4,12,9,0],-1.5,"Check the number under the root.","Here 12² − 4 × 4 × 9 = 0, so both branches give −12/8.","The only distinct root is −3/2. This agrees with (2x + 3)² = 0.");

function pair(title:string,eq:string,abc:Coefficients,answers:(number|string)[],branches:string,check:string,prep=""){
  const [a,b,c]=abc,d=b*b-4*a*c;
  ask(title,"Solve "+eq+" using the quadratic formula. Give both exact roots in either order.",
    "qfBranches",[...abc,0],answers,"Identify a, b and c in a form with zero on the right. Keep brackets around negative numbers.",
    prep+"Use a = "+a+", b = "+b+", c = "+c+". Then b² − 4ac = "+signed(b)+"² − 4 × "+signed(a)+" × "+signed(c)+" = "+d+".",
    branches+" "+check);
}
section("Check against factors",topic,5,[6,9],"Compare a formula result with a quick independent check using factors or substitution.",
  ["Two ways","For x² + 3x − 10 = 0 the formula gives (−3 ± 7)/2. The factors (x + 5)(x − 2) confirm the roots −5 and 2."]);
pair("A small positive difference","x² − 9x + 18 = 0",[1,-9,18],[3,6],"(9 ± 3)/2 gives 6 and 3.","Check (x − 3)(x − 6).");
pair("Two negative answers","x² + 11x + 28 = 0",[1,11,28],[-7,-4],"(−11 ± 3)/2 gives −4 and −7.","The two factors are x + 4 and x + 7.");
pair("A missing constant","x² − 13x = 0",[1,-13,0],[0,13],"(13 ± 13)/2 gives 13 and 0.","Dividing by x would lose the zero root.");
pair("No middle term","x² − 36 = 0",[1,0,-36],[-6,6],"(0 ± 12)/2 gives 6 and −6.","Each root squares to 36.");
pair("Opposite signs","x² + 2x − 35 = 0",[1,2,-35],[-7,5],"(−2 ± 12)/2 gives 5 and −7.","The factors x − 5 and x + 7 reproduce the equation.");

section("Divide every term",topic,5,[11,14],"Use a denominator other than two. Simplify each rational answer separately.",
  ["A fraction is exact","For 2x² − 7x + 3 = 0, calculate (7 ± 5)/4. This gives 3 and 1/2. Check the smaller root using 2(1/2)² − 7/2 + 3 = 0."]);
pair("A negative fraction","3x² − 11x − 4 = 0",[3,-11,-4],[4,"-1/3"],"(11 ± 13)/6 gives 4 and −1/3.","Check (3x + 1)(x − 4).");
pair("A pair of proper fractions","6x² − x − 2 = 0",[6,-1,-2],["2/3","-1/2"],"(1 ± 7)/12 gives 2/3 and −1/2.","Check (3x − 2)(2x + 1).");
pair("Two positive fractions","6x² − 13x + 6 = 0",[6,-13,6],["3/2","2/3"],"(13 ± 5)/12 gives 3/2 and 2/3.","The factors are 2x − 3 and 3x − 2.");
pair("Keep a negative denominator","−2x² + 5x + 3 = 0",[-2,5,3],["-1/2",3],"(−5 ± 7)/(−4) gives −1/2 and 3.","With a negative denominator the plus sign gives the smaller root.");
pair("Recover the fifth","5x² + 13x − 6 = 0",[5,13,-6],[-3,"2/5"],"(−13 ± 17)/10 gives 2/5 and −3.","Check (5x − 2)(x + 3).");

section("Predict the number of roots",topic,5,[16,19],"Use the number D = b² − 4ac under the root to predict how many distinct real solutions are possible.",
  ["The graph test","For x² − 4x + c = 0, D = 16 − 4c. At c = 4 the graph just touches the x-axis. Increasing c lifts the graph above it."]);
ask("Count before solving","How many distinct real roots does 3x² + 4x + 2 = 0 have?",
  "qfCurve",[3,4,2,0],0,"Compare b² with 4ac.","D = 16 − 24 = −8.","A negative number has no real square root. The graph does not meet the x-axis.");
ask("Find the tangency","Find c so that 2x² − 12x + c = 0 has one distinct real root.",
  "qfSigns",[2,-12,12,0],18,"Set the number under the root to zero.","D = 144 − 8c. Equate this to 0.","Then c = 18. Indeed 2x² − 12x + 18 = 2(x − 3)².");
ask("Select the crossings","For which values of c does x² + 6x + c = 0 have two distinct real roots? Select all that apply.",
  "qfCurve",[1,6,9,0],"−3|8","Both branches must give different real answers.","We need 36 − 4c > 0, so c < 9.","Only −3 and 8 work. At 9 the roots coincide, and at 12 there are no real roots.",["−3","8","9","12"]);
ask("Choose a shorter route","For 4x² − 20x + 25 = 0, which factorisation verifies the result from the formula?",
  "qfCurve",[4,-20,25,0],"(2x − 5)²","A repeated root means a repeated linear factor.","D = 400 − 400 = 0. The formula gives x = 20/8 = 5/2.","The repeated factor is 2x − 5. Its square gives the required coefficients.",["(4x − 5)²","(2x + 5)²","(2x − 5)²","(2x − 5)(2x + 5)"]);
ask("Scale an equation","If every coefficient of x² + 3x − 1 = 0 is multiplied by 2, give the new value of b² − 4ac. Explain why the roots stay the same.",
  "qfSigns",[2,6,-2,0],52,"Use the new coefficients 2, 6 and −2.","The new value is 36 + 16 = 52, four times the original 13.","The square root doubles, as do −b and 2a. The quotient for each root is unchanged.");

section("Give exact answers",topic,6,[21,23,25],"Simplify the radical before cancelling a common factor of the whole numerator and denominator.",
  ["One factor for both signs","The expression (10 ± √48)/8 becomes (10 ± 4√3)/8. All three integer coefficients have a factor of 2, giving (5 ± 2√3)/4."]);
function exact(title:string,eq:string,abc:Coefficients,key:[number,number,number,number],sub:string,reason:string){
  ask(title,"Solve "+eq+" exactly. Write both roots as ~\\frac{p\\pm q\\sqrt{r}}{s}~ with q and s positive, r square-free and no common factor of p, q and s. Give p, q, r then s.",
    "qfBranches",[...abc,0],key,"Use the formula. Take square factors outside the radical, then reduce the fraction.",sub,reason,"ordered");
}
exact("A reduced whole shift","x² − 6x + 2 = 0",[1,-6,2],[3,1,7,1],
  "The formula gives (6 ± √28)/2. Since 28 = 4 × 7, use √28 = 2√7.",
  "Cancel 2 to get 3 ± √7. Both the coefficient of √7 and the final denominator are 1.");
exact("A larger square factor","x² + 8x − 4 = 0",[1,8,-4],[-4,2,5,1],
  "Here D = 64 + 16 = 80, so x = (−8 ± 4√5)/2.",
  "This reduces to −4 ± 2√5. The denominator is 1.");
exact("Keep the denominator","x² − 3x − 8 = 0",[1,-3,-8],[3,1,41,2],
  "D = 9 + 32 = 41. The number 41 has no square factor greater than 1.",
  "The exact roots (3 ± √41)/2 cannot be reduced. The coefficient of √41 is 1.");
exact("Factor out two","2x² + 6x − 1 = 0",[2,6,-1],[-3,1,11,2],
  "Use x = (−6 ± √44)/4 and simplify √44 to 2√11.",
  "Divide both terms above and the denominator by 2 to get (−3 ± √11)/2.");
exact("Check a common divisor","3x² − 6x − 5 = 0",[3,-6,-5],[3,2,6,3],
  "D = 36 + 60 = 96, giving (6 ± 4√6)/6.",
  "The common factor is 2. The reduced form is (3 ± 2√6)/3.");
exact("A common factor of four","4x² + 4x − 5 = 0",[4,4,-5],[-1,1,6,2],
  "D = 16 + 80 = 96. Use (−4 ± 4√6)/8.",
  "Both numerator terms and the denominator divide by 4. The result is (−1 ± √6)/2.");

section("Round only at the end",topic,6,[27,29,31],"Keep the radical unrounded until both divisions are complete. Record the requested number of decimal places.",
  ["Protect small roots","For x² − 10x + 1 = 0, the smaller root is (10 − √96)/2 ≈ 0.10102. Rounding √96 to 10 first would produce 0, which fails substitution."]);
function rounded(title:string,eq:string,abc:Coefficients,dp:number,key:string,sub:string,check:string){
  ask(title,"Solve "+eq+" using the formula. Give the smaller root first, both to "+dp+" decimal places.",
    "qfBranches",[...abc,0],key,"Use both signs with the full square root. Sort the two values before rounding.",sub,check,"precision");
}
rounded("A small positive root","x² − 7x + 3 = 0",[1,-7,3],2,"0.46,6.54",
  "Here D = 37, so calculate (7 − √37)/2 and (7 + √37)/2.",
  "The values begin 0.4586… and 6.5413…. They round to 0.46 and 6.54.");
rounded("Two below zero","2x² + 7x + 2 = 0",[2,7,2],2,"-3.19,-0.31",
  "Use (−7 ± √33)/4 since D = 49 − 16 = 33.",
  "The values begin −3.1861… and −0.3138…. Write −3.19 and −0.31.");
rounded("Keep the final zero","3x² − 2x − 6 = 0",[3,-2,-6],3,"-1.120,1.786",
  "Calculate (2 ± √76)/6. The values begin −1.11963… and 1.78629….",
  "To three decimal places they are −1.120 and 1.786. The zero shows the required accuracy.");
rounded("Check the midpoint","x² + 4x − 9 = 0",[1,4,-9],2,"-5.61,1.61",
  "D = 52, so x = (−4 ± √52)/2 = −2 ± √13.",
  "The values round to −5.61 and 1.61. Their midpoint is −2 as expected.");
rounded("Order with a negative divisor","−3x² + 5x + 7 = 0",[-3,5,7],3,"-0.907,2.573",
  "Here x = (−5 ± √109)/(−6). The plus sign gives the smaller value.",
  "The roots begin −0.90671… and 2.57338…. To three places they are −0.907 and 2.573.");
rounded("A small interval","5x² + x − 3 = 0",[5,1,-3],2,"-0.88,0.68",
  "The expression is (−1 ± √61)/10. Both roots lie between −1 and 1.",
  "To two decimal places the answers are −0.88 and 0.68.");

section("Audit an entry",topic,3,[33],"Find a calculator entry that applies the denominator to only one term.",
  ["Use a fraction bar","Write (−3 + √17)/4 with brackets around the numerator. Without them, −3 + √17/4 divides only the radical by 4."]);
ask("Check the calculator line","For 3x² − 5x − 1 = 0, which entry gives the larger root?",
  "qfBranches",[3,-5,-1,0],"(5 + √37)/6","Check −b, the number under the root and the denominator.","The formula gives (5 ± √(25 + 12))/6.","The denominator is positive. Use the plus sign and enclose the whole numerator.",["5 + √37/6","(5 + √37)/6","(−5 + √37)/6","(5 + √13)/6"]);

section("First make one side zero",topic,5,[34,36,38],"Move all terms to one side, collect like terms and clear numerical denominators before using the formula.",
  ["A term on both sides","For 2x² + 3x = x² + 8x − 2, subtract the whole right side to obtain x² − 5x + 2 = 0. Use (5 ± √17)/2."]);
pair("A term changes sides","x² + 6x = 7x + 12",[1,-1,-12],[-3,4],"(1 ± 7)/2 gives −3 and 4.","At 4, each side equals 40.","Subtract 7x and 12. ");
pair("Leave a positive constant","5x² + 9 = 3x² + 11x + 4",[2,-11,5],["1/2",5],"(11 ± 9)/4 gives 1/2 and 5.","Check (2x − 1)(x − 5).","Collect terms to get 2x² − 11x + 5 = 0. ");
pair("Move the negative term","3x² + 2x = 8 − 8x",[3,10,-8],[-4,"2/3"],"(−10 ± 14)/6 gives −4 and 2/3.","Check (3x − 2)(x + 4).","Add 8x and subtract 8. ");
ask("An impossible meeting","Where the curves y = 4x² + 8x and y = 7x² + 5x + 6 meet, their y values agree. How many real intersections are there?",
  "qfCurve",[3,-3,6,0],0,"Subtract the first expression from the second.","Solving for an intersection requires 3x² − 3x + 6 = 0.","D = 9 − 72 = −63. There are no real intersections.");
pair("Clear decimal coefficients","1.5x² = 2 − 0.5x",[3,1,-4],[1,"-4/3"],"(−1 ± 7)/6 gives 1 and −4/3.","Check (x − 1)(3x + 4).","Double every term and rearrange to 3x² + x − 4 = 0. ");
pair("Clear each third","(x² − x)/3 = 4x/3 + 2",[1,-5,-6],[-1,6],"(5 ± 7)/2 gives −1 and 6.","At 6 both sides equal 10.","Multiply throughout by 3, including the 2. Obtain x² − 5x − 6 = 0. ");

section("Expand or clear a denominator",topic,5,[41,43,45],"Expand both brackets or state excluded values before multiplying through by a variable expression.",
  ["Preserve the restriction","For 2/x = x − 1, require x ≠ 0. Multiplying by x gives x² − x − 2 = 0. Both formula roots, 2 and −1, are allowed."]);
pair("Expand two brackets","(x + 5)(x − 2) = 2x − 4",[1,1,-6],[-3,2],"(−1 ± 5)/2 gives −3 and 2.","At −3 both sides are −10.","Expand to x² + 3x − 10 and subtract 2x − 4, giving x² + x − 6 = 0. ");
ask("Remember the middle term","Solve (2x − 1)² = 3x + 4. Write the roots as (p ± √q)/8. Give p then q.",
  "qfBranches",[4,-7,-3,0],[7,97],"The middle term in the expansion is −4x.","Expand to 4x² − 4x + 1 = 3x + 4, giving 4x² − 7x − 3 = 0.","Use D = 49 + 48 = 97. The roots are (7 ± √97)/8.","ordered");
pair("Cancellation after expansion","x(3x + 2) = 2(x² + x + 8)",[1,0,-16],[-4,4],"(0 ± 8)/2 gives −4 and 4.","Both numbers square to 16.","The 2x terms cancel, leaving x² − 16 = 0. ");
pair("An excluded denominator","12/(x + 1) = x",[1,1,-12],[-4,3],"(−1 ± 7)/2 gives −4 and 3.","Neither is −1. Both are valid.","Exclude −1 and multiply by x + 1 to get x² + x − 12 = 0. ");
pair("A reciprocal term","x + 6/x = 5",[1,-5,6],[2,3],"(5 ± 1)/2 gives 2 and 3.","Both are non-zero. Substitution gives 5 in each case.","Require x ≠ 0. Multiply by x and rearrange to x² − 5x + 6 = 0. ");
ask("Discard a forbidden value","A student solves (x² − 5x + 6)/(x − 3) = 0. They use the formula on the numerator and get 2 and 3. Give the only valid solution of the original equation.",
  "qfCurve",[1,-5,6,0],2,"The original denominator must stay non-zero.","The numerator vanishes at both 2 and 3, but the denominator vanishes at 3.","Reject 3. At x = 2 the fraction is 0/(−1) = 0.");

section("Which answer makes sense?",topic,5,[46,48],"Translate a situation into an equation. Apply the original restrictions before rounding.",
  ["A square panel","A square has area 18 cm². The algebraic roots of x² = 18 are ±3√2. Only 3√2 cm is a possible side length."]);
ask("A rectangular noticeboard","The length of a rectangular board is 5 m more than its width. Its area is 20 m². Find the width in metres to two decimal places.",
  "qfWindow",[1,5,-20,0],"2.62","Use width x and length x + 5.","The equation x² + 5x − 20 = 0 gives (−5 ± √105)/2.","Only the positive root is possible. Its value 2.62347… gives 2.62 m.","precision");
ask("A tray with a longer side","A tray is x cm wide and (2x + 3) cm long. Its area is 15 cm². Find the width in cm to two decimal places.",
  "qfWindow",[2,3,-15,0],"2.09","The length depends on x too.","From x(2x + 3) = 15, obtain x = (−3 ± √129)/4.","Reject the negative width. The positive value 2.08945… rounds to 2.09 cm.","precision");
ask("When does it land?","A toy is launched at time t = 0. Its height in metres is 3 + 14t − 5t², with t in seconds. When does it reach the ground? Give the time in seconds.",
  "qfWindow",[-5,14,3,0],3,"Height is zero at ground level, and time cannot be negative.","Use a = −5, b = 14 and c = 3. The roots are (−14 ± 16)/(−10).","The times are −0.2 and 3. Only 3 seconds is after launch.");
ask("Do not round into the interval","A sensor accepts 0 ≤ x ≤ 1.23 exactly. Can any root of 3x² + 2x − 7 = 0 be accepted?",
  "qfWindow",[3,2,-7,1],"Neither root","Compare the unrounded roots with both endpoints.","The two values are (−2 ± √88)/6. The smaller is negative. The larger begins 1.23013….","The larger value exceeds 1.23 despite rounding to 1.23. Neither root is allowed.",["Both roots","Only the larger root","Only the smaller root","Neither root"]);

section("Independent check",topic,5,[50,51,52],"Check the sign of c, simplify an exact pair and interpret a root.");
ask("Exit · the missing sign","For 5x² − 2x = 4, give b² − 4ac after moving 4 to the left without rescaling.",
  "qfSigns",[5,-2,-4,0],84,"Use c = −4.","Compute (−2)² − 4 × 5 × (−4).","That is 4 + 80 = 84.");
ask("Exit · simplify both roots","For 2x² − 8x + 1 = 0 write the roots as (p ± √q)/2. Give p then q.",
  "qfBranches",[2,-8,1,0],[4,14],"Simplify √56 first.","The roots are (8 ± √56)/4 = (8 ± 2√14)/4.","Divide the whole numerator and denominator by 2 to obtain (4 ± √14)/2.","ordered");
ask("Exit · reject a length","A rectangle of area 12 cm² has sides x cm and (x + 4) cm. Give x in cm.",
  "qfWindow",[1,4,-12,0],2,"Form x(x + 4) = 12.","The roots of x² + 4x − 12 = 0 are (−4 ± 8)/2, giving −6 and 2.","Reject −6. The valid dimensions are 2 cm by 6 cm.");

export const formulaDeck=assemble(course[79],groups,cards,{model:"qfSigns",seed:[2,-5,-7,0]},{
  hook:"A calculator reports one value. How can you tell whether a second value is missing, or whether neither value is allowed?",
  objective:"Use the quadratic formula after rearranging. Choose between exact and rounded roots and interpret them in context.",
  success:"I can identify signed coefficients, evaluate both branches and defend my choice of answers.",
  codes:"Extended · E2.5.6 · E1.18",
  homework:"Design an equation with a = 2 and b = −6. Choose three different integer values of c so that there are two, one and no real roots. Explain how the graph changes and solve the first equation exactly.",
  examples,notes:[
    ["Set up","Write ax² + bx + c = 0 with a ≠ 0. An absent x or constant term has coefficient zero."],
    ["Quadratic formula",formula+". Keep each sign in brackets. Divide the whole numerator by 2a."],
    ["Predict","The discriminant D = b² − 4ac gives two distinct real roots for D > 0, one for D = 0 and none for D < 0."],
    ["Accuracy","Simplify square factors for exact roots. For decimals, keep all digits until the last step. Apply restrictions before rounding."]
  ]
});
