import {advancedLessons} from "./public-advanced-lessons";
import type {P3PolynomialDivisionModel} from "./public-p3-polynomial-division-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<P3PolynomialDivisionModel>();
const identity="p3DivisionIdentity",monic="p3MonicSteps",scaled="p3ScaledSteps",quadratic="p3QuadraticSteps",transfer="p3TransferTerm";
const start=(...v:number[])=>[...v,0];


section("Read a division identity",undefined,9,[1,2,4],
  "In ~P=DQ+R~, P is the dividend, D the non-zero divisor, Q the quotient and R the remainder. For polynomial division, R is zero or has degree less than D. Unlike the remainder of an ordinary positive integer division, its coefficients can be negative.",
  ["From numbers to expressions","Since ~93=8(11)+5~, dividing 93 by 8 gives quotient 11 and remainder 5. Now expand ~(x+3)(x-2)=x^2+x-6~. Dividing ~x^2+x-9~ by ~x+3~ gives quotient ~x-2~ and remainder ~-3~, a constant."]);
ask("A numerical warm-up","Divide 187 by 9. Enter the integer quotient and the non-negative remainder in order.",
  identity,start(1,0,0),[20,7],"Use the largest multiple of 9 at most 187.",
  "The product ~9(20)=180~ leaves ~187-180=7~.",
  "Since ~0\\le7<9~, the identity ~187=9(20)+7~ gives quotient 20 and remainder 7.","ordered");
ask("Inspect a product","Divide ~x^2-x-2~ by ~x+2~. Write ~Q=x+a~ and ~R=b~. Find a and b.",
  identity,start(-1,0,0),[-3,4],"Match the coefficient of x before comparing constants.",
  "In ~(x+2)(x+a)+b~, the coefficient of x is ~a+2=-1~, so ~a=-3~.",
  "The constant is ~2a+b=-2~, giving ~b=4~. Thus ~Q=x-3~ and ~R=4~.","ordered");
ask("Possible remainders","Which expressions could be remainders on division by ~x^2+2~? Select all that apply.",
  identity,start(2,2,0),"0|−5|2x − 3","Compare degrees, including the possibility of exact division.",
  "A non-zero remainder has degree below 2. Constants and linear expressions both qualify.",
  "Zero, ~-5~ and ~2x-3~ are possible. The quadratic ~x^2-1~ would still allow another division step.",
  ["0","−5","2x − 3","x² − 1"]);
ask("Fill the missing term","If ~2x^3+ax^2-x+1=(x-1)(2x^2-1)~, find a.",
  identity,start(-2,1,0),-2,"Which product contributes to the square term?",
  "Expand ~x(2x^2-1)-(2x^2-1)=2x^3-2x^2-x+1~.",
  "Compare the square coefficients. Thus ~a=-2~, and there is no remainder.");
ask("A quick disproof","A proposed division is ~2x^2-3x+1=(2x+1)(x-2)+4~. At ~x=0~, find the proposed right side minus the left side.",
  identity,start(0,3,1),1,"A single failure rules out an identity.",
  "At zero the right side is ~1(-2)+4=2~ and the left side is 1.",
  "The excess is ~2-1=1~. Expanding the product gives ~2x^2-3x-2~, so the correct remainder is 3.");

section("Clear one power at a time",undefined,11,[6,7,8,10],
  "Write the coefficients in descending order, using zero for each missing power. Divide the leading term by the leading term of D. Multiply D by that quotient term and subtract the whole product. Repeat until the remaining degree is small enough.",
  ["A first long division","Divide ~x^3-2x^2-5x+7~ by ~x-3~. Subtract ~x^2(x-3)~ to leave ~x^2-5x+7~. Subtract ~x(x-3)~ to leave ~-2x+7~. The last term is ~-2~, leaving 1. Thus ~Q=x^2+x-2~ and ~R=1~."]);
ask("The first subtraction","Divide ~x^3+x^2-5x+3~ by ~x-2~. What is the coefficient of ~x^2~ after subtracting the first product?",
  monic,start(0,0,1),3,"The first quotient term is a square.",
  "The leading division gives ~x^3/x=x^2~. Multiply to get ~x^2(x-2)=x^3-2x^2~.",
  "Subtract both terms. The residual is ~3x^2-5x+3~, with square coefficient ~1-(-2)=3~.");
ask("Complete the row","For ~x^3+x^2-5x+3~ divided by ~x-2~, write ~Q=x^2+ax+b~ and ~R=c~. Find a, b and c.",
  monic,start(2,0,2),[3,1,5],"Continue from the residual after clearing the cubic.",
  "Subtract ~x^2(x-2)~ to leave ~3x^2-5x+3~. Then subtract ~3x(x-2)~ to leave ~x+3~.",
  "Subtract ~1(x-2)~ to leave 5. Hence ~Q=x^2+3x+1~ and ~R=5~.","ordered");
ask("Missing square term","Divide ~x^3-x+2~ by ~x+2~. If ~Q=x^2+ax+b~ and ~R=c~, find a, b and c.",
  monic,start(0,1,2),[-2,3,-4],"Begin with coefficients 1, 0, −1, 2.",
  "Subtract ~x^2(x+2)~ to leave ~-2x^2-x+2~. Subtract ~-2x(x+2)~ to leave ~3x+2~.",
  "Subtract ~3(x+2)~. The result is ~Q=x^2-2x+3~ with remainder ~-4~.","ordered");
ask("Zero in the quotient","Divide ~2x^3-2x^2+3x-3~ by ~x-1~. Enter the coefficient of x in Q and then the remainder.",
  monic,start(1,2,2),[0,0],"Group the cubic and square terms first.",
  "Subtract ~2x^2(x-1)~ to leave ~3x-3~. There is no square term left to cancel.",
  "Subtract ~3(x-1)~ to leave zero. Thus ~Q=2x^2+0x+3~ and ~R=0~.","ordered");
ask("Quartic ladder","Divide ~x^4-1~ by ~x-1~. Give the sum of the coefficients of Q and then R.",
  monic,start(1,3,1),[4,0],"Follow what happens to the residual at each power.",
  "Subtract ~x^3(x-1)~ to leave ~x^3-1~. Subtract ~x^2(x-1)~ to leave ~x^2-1~.",
  "Subtract ~x(x-1)~ and then ~x-1~. Thus ~Q=x^3+x^2+x+1~ has coefficient sum 4, and ~R=0~.","ordered");

section("Handle a leading coefficient other than one",undefined,10,[11,12,13,15],
  "For a divisor ~ax+b~, divide the leading coefficient by a at every step. The next quotient term can be fractional. Keep it exact. Multiply back by the original divisor, including the factor a.",
  ["A non-monic divisor","Divide ~2x^3+5x^2-4x-1~ by ~2x+1~. The first product ~x^2(2x+1)~ leaves ~4x^2-4x-1~. The next product ~2x(2x+1)~ leaves ~-6x-1~. Subtract ~-3(2x+1)~ to leave 2. Thus ~Q=x^2+2x-3~ and ~R=2~."]);
ask("First two terms","For ~6x^3+x^2-4x+5~ divided by ~2x-1~, find the coefficients of ~x^2~ and x in Q, in order.",
  scaled,start(1,0,1),[3,2],"Divide the leading term by twice x each time.",
  "Start with ~6x^3/(2x)=3x^2~. Subtract ~6x^3-3x^2~ to leave ~4x^2-4x+5~.",
  "The next division gives ~4x^2/(2x)=2x~. The two requested coefficients are 3 and 2.","ordered");
ask("Subtract a negative multiple","Divide ~6x^3+x^2-4x+5~ by ~2x-1~. Enter the constant term of Q followed by R.",
  scaled,start(0,0,3),[-1,4],"After the first two steps compare the coefficients of x.",
  "Subtract ~(3x^2+2x)(2x-1)=6x^3+x^2-2x~ to leave ~-2x+5~.",
  "The next term is ~-1~. Subtract ~-2x+1~ to leave 4, so ~Q=3x^2+2x-1~ and ~R=4~.","ordered");
ask("No linear term in P","For ~2x^3-x^2+7~ divided by ~2x+3~, write ~Q=x^2+ax+b~ and ~R=c~. Find a, b and c.",
  scaled,start(1,1,2),[-2,3,-2],"A zero coefficient in P need not remain zero.",
  "Subtract ~x^2(2x+3)~ to leave ~-4x^2+7~. Then subtract ~-2x(2x+3)~ to leave ~6x+7~.",
  "The last product ~3(2x+3)~ leaves ~-2~. The quotient is ~x^2-2x+3~.","ordered");
ask("A negative leading coefficient","Divide ~2x^3-9x^2+5x+7~ by ~3-2x~. Give the leading coefficient of Q and then R.",
  scaled,start(1,4,1),[-1,1],"Use the divisor in descending order.",
  "Divide by ~-2x+3~. Subtract ~-x^2(-2x+3)~ to leave ~-6x^2+5x+7~.",
  "Subtract ~3x(-2x+3)~ to get ~-4x+7~ and then ~2(-2x+3)~ to leave 1. Thus ~Q=-x^2+3x+2~.","ordered");
ask("Keep exact fractions","For ~x^2+1~ divided by ~2x-1~, write ~Q=ax+b~ and ~R=c~. Give a, b and c exactly.",
  scaled,start(1,0,2),["1/2","1/4","5/4"],"Start by dividing the square by twice x.",
  "The first term ~x/2~ produces ~x^2-x/2~, leaving ~x/2+1~.",
  "The next term ~1/4~ produces ~x/2-1/4~, leaving ~5/4~. Thus ~Q=x/2+1/4~.","ordered");

section("Divide by a quadratic",undefined,12,[16,17,19,20],
  "For a quadratic divisor, stop when the residual is at most linear. Multiplying a table of coefficients is a useful second method. Align each partial product by power, add the rows and compare with P. The last two columns give the remainder by subtraction.",
  ["A sparse quartic","Divide ~x^4+4~ by ~x^2-2x+1~. The products with ~x^2~ and ~2x~ leave ~2x^3-x^2+4~ and then ~3x^2-2x+4~. Subtract ~3(x^2-2x+1)~ to obtain ~4x+1~. Therefore ~Q=x^2+2x+3~ and ~R=4x+1~."]);
ask("Align the columns","Divide ~x^4+4x^2+3x+5~ by ~x^2+x+2~. After the first subtraction, give the cubic and square coefficients in order.",
  quadratic,start(0,0,1),[-1,2],"Align the product with the missing cubic term.",
  "The first term is ~x^2~, so subtract ~x^4+x^3+2x^2~.",
  "The residual is ~-x^3+2x^2+3x+5~. Its first two coefficients are ~-1~ and 2.","ordered");
ask("Read the last two columns","Find a and b if ~x^4+4x^2+3x+5~ leaves remainder ~ax+b~ on division by ~x^2+x+2~.",
  quadratic,start(1,0,2),[2,-1],"Clear the cubic and square columns in turn.",
  "Subtracting the products with ~x^2~ and then ~-x~ leaves ~-x^3+2x^2+3x+5~ and then ~3x^2+5x+5~.",
  "Subtract ~3(x^2+x+2)~. The remainder is ~2x-1~, and the quotient is ~x^2-x+3~.","ordered");
ask("Allow a missing middle term","Divide ~x^4+2x^3+2x^2-5x-3~ by ~x^2-2~. Give the constant term of Q followed by the coefficients of ~R=ax+b~.",
  quadratic,start(2,1,3),[4,-1,5],"Use a zero in the linear column of the divisor.",
  "The products with ~x^2~ and ~2x~ leave ~2x^3+4x^2-5x-3~ and then ~4x^2-x-3~.",
  "Subtract ~4(x^2-2)~ to leave ~-x+5~. Thus ~Q=x^2+2x+4~.","ordered");
ask("Check for exact division","For ~2x^4-x^2+3x-1~ divided by ~x^2-x+1~, write ~Q=2x^2+ax+b~. Find a, b and the value of the remainder at zero.",
  quadratic,start(0,2,2),[2,-1,0],"Check whether the last product removes every remaining term.",
  "Subtract ~2x^2(x^2-x+1)~ and then ~2x(x^2-x+1)~. The residuals are ~2x^3-3x^2+3x-1~ and ~-x^2+x-1~.",
  "The latter equals ~-1~ times the divisor. Thus ~Q=2x^2+2x-1~ and ~R=0~ at every input.","ordered");
ask("A scaled quadratic","Divide ~2x^4-4x^3+7x^2+x-1~ by ~2x^2+1~. Enter the constant term of Q followed by a and b for ~R=ax+b~.",
  quadratic,start(2,3,3),[3,3,-4],"Each leading coefficient is divided by 2.",
  "The first term ~x^2~ leaves ~-4x^3+6x^2+x-1~. Subtract ~-2x(2x^2+1)~ to leave ~6x^2+3x-1~.",
  "Subtract ~3(2x^2+1)~. This gives ~Q=x^2-2x+3~ and ~R=3x-4~.","ordered");

section("Repair and verify an identity",undefined,11,[21,22,25],
  "Even when ~P=DQ+R~ is true, the proposed remainder may have too high a degree. To repair it, transfer a multiple of D out of R and add the multiplier to Q. Confirm the degree condition and the complete expansion.",
  ["Move a multiple across","Suppose ~P=(x+2)(x^2-1)+3x+8~. The leftover term is linear like the divisor. Write ~3x+8=3(x+2)+2~. The quotient becomes ~x^2-1+3=x^2+2~ and the remainder is 2."]);
ask("Choose a transfer","For ~D=x^2-x+2~, a proposed remainder is ~2x^2+x+2~. Find c so that subtracting ~cD~ leaves a valid remainder.",
  transfer,start(0,0,0),2,"Remove the square term from the proposed remainder.",
  "The square coefficient becomes ~2-c~, so choose ~c=2~.",
  "Subtracting ~2x^2-2x+4~ leaves ~3x-2~, which has degree below 2.");
ask("Repair the quotient too","In ~P=(x^2-x+2)(2x-1)+2x^2+x+2~, enter the constant term of the corrected quotient, followed by a and b for ~R=ax+b~.",
  transfer,start(1,0,-2),[1,3,-2],"What must be added to the quotient when two divisors are removed?",
  "Write ~2x^2+x+2=2(x^2-x+2)+3x-2~.",
  "So the quotient becomes ~2x-1+2=2x+1~ and the remainder becomes ~3x-2~.","ordered");
ask("Move a negative multiple","Given ~P=(x+1)(x^2+x+2)-3x+2~, find the constant term of the final quotient followed by the remainder.",
  transfer,start(-2,1,0),[-1,5],"Express the last two terms using the divisor.",
  "Rewrite ~-3x+2=-3(x+1)+5~.",
  "Add ~-3~ to the proposed quotient. This gives ~Q=x^2+x-1~ and ~R=5~.","ordered");
ask("The leftover is a multiple","Suppose ~P=(x-2)(2x^2+3x-3)+4x-8~. Find the final constant term of Q followed by R.",
  transfer,start(0,3,1),[1,0],"Factor the last two terms.",
  "Since ~4x-8=4(x-2)~, add 4 to the proposed quotient.",
  "The result is ~Q=2x^2+3x+1~ with no remainder.","ordered");
ask("Check all coefficients","A proposed identity uses ~D=x^2+3~, ~Q=x+3~ and ~R=2x~. Give the coefficients of x and the constant in P, in order.",
  transfer,start(-2,4,3),[5,9],"Rebuild the dividend rather than dividing again.",
  "Expand ~(x^2+3)(x+3)=x^3+3x^2+3x+9~.",
  "Add ~2x~ to get ~P=x^3+3x^2+5x+9~. The last two coefficients are 5 and 9.","ordered");
ask("Separate a fraction","Write ~\\frac{x^3+2x^2+4}{x+1}=x^2+x+a+\\frac{b}{x+1}~. Find a, b and the excluded input.",
  transfer,start(-3,1,2),[-1,5,-1],"Divide first and retain the original restriction.",
  "The product ~(x+1)(x^2+x-1)=x^3+2x^2-1~ leaves 5.",
  "Thus ~a=-1~ and ~b=5~. The fraction is defined only for ~x\\ne-1~.","ordered");
ask("What proves the result?","Which checks together always establish a polynomial division with non-zero D? Select the two requirements.",
  transfer,start(0,2,-1),"Match all coefficients|Check the remainder degree","Distinguish an identity from a single numerical test.",
  "Matching every coefficient proves ~P=DQ+R~. One test value alone cannot do that.",
  "In addition, R must be zero or have degree below D. A negative coefficient in R is allowed.",
  ["Test only x = 0","Match all coefficients","Check the remainder degree","Require positive coefficients"]);

section("Use both checks under time pressure",undefined,7,[28,29,30],
  "Keep a placeholder for every missing power. Compare the leading terms first and subtract the entire product each time. At the end, check the highest remaining power and rebuild P.",
  ["Check a quartic by expansion","Take ~D=x+1~ and ~Q=x^3-4x^2+3x-1~. Adding the rows ~xQ~ and Q gives ~x^4-3x^3-x^2+2x-1~. To recover ~x^4-3x^3-x^2+2x-2~ the remainder must be ~-1~."]);
ask("Exit · four steps","For ~x^4+3~ divided by ~x+2~, enter the constant term of Q followed by R.",
  monic,start(0,1,3),[-8,19],"Use zero placeholders and repeat the leading division.",
  "Subtract the products with ~x^3~ and ~-2x^2~, leaving ~-2x^3+3~ then ~4x^2+3~.",
  "Subtract the products with ~4x~ and ~-8~ to leave ~-8x+3~ then 19. Thus ~Q=x^3-2x^2+4x-8~.","ordered");
ask("Exit · non-monic divisor","Write ~3x^3+7x^2-x+4=(3x+1)(x^2+ax+b)+c~. Find a, b and c.",
  scaled,start(0,2,1),[2,-1,5],"Match square, linear and constant coefficients.",
  "The square coefficient gives ~3a+1=7~, so ~a=2~. The linear coefficient gives ~3b+a=-1~, so ~b=-1~.",
  "The constant gives ~b+c=4~, so ~c=5~. This is a valid constant remainder.","ordered");
ask("Exit · quadratic divisor","Divide ~2x^4-3x^3-x^2+3x~ by ~x^2-2x+2~. Give the constant term of Q followed by a and b for ~R=ax+b~.",
  quadratic,start(1,4,2),[-3,-5,6],"Include the zero constant in the dividend.",
  "The products with ~2x^2~ and x leave ~x^3-5x^2+3x~ and then ~-3x^2+x~.",
  "Subtract ~-3(x^2-2x+2)~ to leave ~-5x+6~. Thus ~Q=2x^2+x-3~ and ~R=-5x+6~.","ordered");

export const p3PolynomialDivisionDeck=assemble(advancedLessons.find(l=>l.id==="p3PolynomialDivision")!,groups,cards,{model:transfer,seed:start(0,0,1)},{
  hook:"An expansion matches every coefficient of the dividend. How could the proposed remainder still be wrong?",
  objective:"Divide polynomials of degree at most four by linear or quadratic polynomials and check the resulting identity.",
  success:"I can align missing powers, find both the quotient and remainder, and verify the identity and the degree condition.",
  codes:"9709 P3 · 3.1 Algebra · Polynomial division",
  homework:"Find Q and R when ~2x^3-5x^2-5x+12~ is divided by ~x-3~. Repeat for ~6x^3+9x^2-2x+1~ divided by ~2x+3~. Divide ~2x^4+4x^3+7x^2+13x+1~ by ~x^2+3~ and verify by expansion.",
  examples,notes:[
    ["Identity","Dividend equals divisor times quotient plus remainder."],
    ["Long division","Use zero placeholders. Subtract every coefficient of the product."],
    ["Leading term","Divide by the full leading term of the divisor, including its coefficient."],
    ["Degree","A linear divisor leaves at most a constant. A quadratic can leave a linear expression."],
    ["Verification","Check the complete product and the remainder degree. Zero means exact division."]
  ]
});
