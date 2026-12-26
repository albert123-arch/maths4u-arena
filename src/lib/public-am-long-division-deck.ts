import {additionalLessons} from "./public-additional-lessons";
import type {AmLongDivisionModel} from "./public-am-long-division-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<AmLongDivisionModel>();
const lead="amDivideLead",rows="amDivideRows",scaled="amDivideScale",build="amDivideRebuild",factor="amDivideFactor";
const start=(...v:number[])=>[...v,0];

section("Cancel the highest power",undefined,9,[1,2,3],
  "Write the dividend in descending powers. Leave a zero in each missing column. Divide the leading term by the leading term of the divisor. Multiply the whole divisor by your answer and subtract the whole product. The first column must now be zero. Try a different coefficient in the model and see which power survives.",
  ["A subtraction with two signs","Start dividing ~4x^3-3x^2+5x-6~ by ~2x-3~. The first term is ~4x^3/(2x)=2x^2~. Multiply to get ~4x^3-6x^2~. Subtracting this row leaves ~3x^2+5x-6~ because ~-3-(-6)=3~. The degree has fallen by one."]);
ask("Remove the cubic term","Start dividing ~3x^3-4x^2+2x-7~ by ~x-2~. If the first quotient term is ~kx^2~, find k and the coefficient of ~x^2~ left after this subtraction, in order.",lead,start(3,-4,2,-7,1,-2,1),[3,2],
  "Multiply your proposed term by both parts of the divisor.","The leading terms give ~3x^3/x=3x^2~, so ~k=3~. The product is ~3x^3-6x^2~.",
  "Subtracting leaves ~2x^2+2x-7~. In the square column the calculation is ~-4-(-6)=2~.","ordered");
ask("Choose a product row","When dividing ~6x^3+5x^2-7x+2~ by ~2x+3~, which complete row should be subtracted first?",lead,start(6,5,-7,2,2,3,2),"~6x^3+9x^2~",
  "The first quotient term is the ratio of the leading terms.","Divide ~6x^3~ by ~2x~ to get ~3x^2~. Multiplying by ~2x+3~ gives ~6x^3+9x^2~.",
  "This is the row to subtract. After subtraction the new leading term is ~-4x^2~.",
  ["~3x^2~","~6x^3+3x^2~","~6x^3+9x^2~","~6x^3-9x^2~"]);
ask("Hold an empty column","In ~2x^3-7x+4~ divided by ~x+3~, find the coefficient of ~x^2~ left after the first subtraction.",lead,start(2,0,-7,4,1,3,-2),-6,
  "Put zero between the coefficients 2 and ~-7~.","The first quotient term is ~2x^2~, giving the product ~2x^3+6x^2~.",
  "The square column gives ~0-6=-6~. The row left is ~-6x^2-7x+4~.");
ask("Start with a fraction","Divide ~5x^3-x^2+2x-7~ by ~3x-2~. Give the first quotient coefficient and the new square coefficient after one subtraction, in order.",lead,start(5,-1,2,-7,3,-2,2),["5/3","7/3"],
  "Use the exact fraction that produces a leading coefficient of 5.","The first term is ~\\frac{5}{3}x^2~. Its product with ~3x-2~ is ~5x^3-\\frac{10}{3}x^2~.",
  "The square coefficient left is ~-1-(-10/3)=7/3~.","ordered");
ask("Correct the trial sign","A trial first term ~2x^2~ is used for ~(-4x^3+7x^2+3x-9)\\div(2x-1)~. Give the cubic coefficient left by this trial and the correct first quotient coefficient, in order.",lead,start(-4,7,3,-9,2,-1,2),[-8,-2],
  "Measure what survives the trial. Then divide the original leading terms.","The trial product is ~4x^3-2x^2~, leaving a cubic coefficient of ~-4-4=-8~.",
  "To cancel the original cubic, divide ~-4x^3~ by ~2x~. The correct first term is ~-2x^2~, with coefficient ~-2~.","ordered");

section("Complete the division",undefined,12,[6,7,9,10],
  "Repeat the same three operations on the row left each time. Divide the leading terms, multiply, then subtract. For a cubic divided by a linear polynomial, record the quotient as ~ax^2+bx+c~. Keep a place for b even when it is zero. Stop when only a constant R remains or the entire row is zero.",
  ["Three rows with a gap","Divide ~x^3-8x+5~ by ~x-2~. Subtract ~x^2(x-2)~ to leave ~2x^2-8x+5~. Subtract ~2x(x-2)~ to leave ~-4x+5~. Subtract ~-4(x-2)~ to leave ~-3~. Thus ~Q=x^2+2x-4~ and ~R=-3~. Check the last value with ~P(2)=8-16+5=-3~."]);
ask("Find the quadratic quotient","Divide ~x^3+2x^2-11x-12~ by ~x-3~. For quotient ~ax^2+bx+c~, give a, b and c in order.",rows,start(1,2,-11,-12,-3),[1,5,4],
  "After the first subtraction, the sign of the divisor makes the square coefficient larger.","Subtract ~x^2(x-3)~ to get ~5x^2-11x-12~. Then subtract ~5x(x-3)~ to get ~4x-12~.",
  "The final term is 4 since ~4(x-3)=4x-12~. The quotient is ~x^2+5x+4~ and the remainder is zero.","ordered");
ask("Use the missing square","Division of ~x^3-7x+6~ by ~x+3~ gives ~x^2+bx+c~. Give b and c in order.",rows,start(1,0,-7,6,3),[-3,2],
  "Use the initial coefficients ~1,0,-7,6~.","Subtracting ~x^2(x+3)~ leaves ~-3x^2-7x+6~. Subtracting ~-3x(x+3)~ then leaves ~2x+6~.",
  "The last row is ~2(x+3)~. The quotient is ~x^2-3x+2~, giving ~b=-3~ and ~c=2~.","ordered");
ask("Keep a place for x","For ~2x^3-5x^2+3~ divided by ~x-1~, give the coefficient of x left after the second subtraction, then the final remainder.",rows,start(2,-5,0,3,-1),[-3,0],
  "The original linear coefficient is zero. Subtract the product of the second quotient term and the divisor.","Subtract ~2x^2(x-1)~ to leave ~-3x^2+0x+3~. The next product is ~-3x^2+3x~.",
  "The row left is ~-3x+3~ because ~0-3=-3~. This equals ~-3(x-1)~, so the final remainder is 0.","ordered");
ask("Keep a zero in the quotient","For ~x^3-2x^2+5x-6~ divided by ~x-2~, the quotient is ~x^2+bx+c~. Give b, c and the remainder in order.",rows,start(1,-2,5,-6,-2),[0,5,4],
  "If the first product removes both high powers, the next non-zero term in the quotient is a constant.","Subtract ~x^2(x-2)~. Only ~5x-6~ remains, so ~b=0~.",
  "Subtract ~5(x-2)=5x-10~ to leave 4. Hence ~c=5~ and ~R=4~.","ordered");
ask("Subtract a negative product","Find the constant term of the quotient and the remainder, in order, when ~x^3+4x^2-2x+7~ is divided by ~x+2~.",rows,start(1,4,-2,7,2),[-6,19],
  "Keep the sign of the final product when you subtract it.","First subtract ~x^2(x+2)~, then ~2x(x+2)~. The successive rows are ~2x^2-2x+7~ and ~-6x+7~.",
  "The last term is ~-6~. Subtract ~-6x-12~ to leave ~7-(-12)=19~. Check ~P(-2)=-8+16+4+7=19~.","ordered");
ask("Find the first faulty line","A student divides ~3x^3+x^2-9x+5~ by ~x-1~. They subtract ~3x^3-3x^2~ and write ~-2x^2-9x+5~. What should the square coefficient be, and what is the constant term of the completed quotient?",rows,start(3,1,-9,5,-1),[4,-5],
  "Subtracting the negative square term changes its sign.","The square coefficient should be ~1-(-3)=4~. Now subtract ~4x(x-1)~ from ~4x^2-9x+5~.",
  "The result is ~-5x+5=-5(x-1)~. The quotient is ~3x^2+4x-5~, so its constant term is ~-5~.","ordered");

section("Divide by a non-monic bracket",undefined,11,[12,13,14,16],
  "A non-monic divisor ~mx+n~ has a leading coefficient other than 1. Divide by ~mx~ at every stage. Keep fractional coefficients exact. The check ~P(-n/m)=R~ works for the remainder, while multiplying back also checks the quotient.",
  ["Divide by the leading coefficient each time","Divide ~6x^3+7x^2-4x+1~ by ~2x+1~. Subtract ~3x^2(2x+1)~ to leave ~4x^2-4x+1~. Subtract ~2x(2x+1)~ to leave ~-6x+1~. The last term is ~-6/2=-3~. Subtracting ~-6x-3~ gives ~R=4~. The quotient is ~3x^2+2x-3~."]);
ask("Divide by two each time","Divide ~4x^3-8x^2-x+3~ by ~2x-1~. Give the three coefficients of the quotient in descending powers, then the remainder.",scaled,start(4,-8,-1,3,2,-1),[2,-3,-2,1],
  "The leading coefficient of every new row must be divided by 2.","Subtract ~2x^2(2x-1)~ to leave ~-6x^2-x+3~. The next term is ~-3x~. Subtracting its product leaves ~-4x+3~.",
  "Subtract ~-2(2x-1)~ to leave 1. The quotient is ~2x^2-3x-2~ and the remainder is 1.","ordered");
ask("Extract a quadratic factor","Given that ~3x-2~ divides ~6x^3+5x^2-18x+8~ exactly, find the quadratic factor. Enter its three coefficients in descending powers.",scaled,start(6,5,-18,8,3,-2),[2,3,-4],
  "The first quotient term is ~2x^2~. Check that the last subtraction leaves zero.","Subtract ~2x^2(3x-2)~ to get ~9x^2-18x+8~. Subtract ~3x(3x-2)~ to get ~-12x+8~.",
  "This equals ~-4(3x-2)~. The quadratic factor is ~2x^2+3x-4~.","ordered");
ask("Keep thirds through the rows","For ~3x^3-5x+1~ divided by ~3x+1~, find the coefficient of x in the quotient and the remainder, in order.",scaled,start(3,0,-5,1,3,1),["-1/3","23/9"],
  "After subtracting the first product, the square coefficient is ~-1~. Divide this by 3.","Subtract ~x^2(3x+1)~ to leave ~-x^2-5x+1~. The next term is ~-x/3~. Subtracting its product gives ~-14x/3+1~.",
  "The constant quotient term is ~-14/9~. The remainder is ~1-(-14/9)=23/9~. Check ~P(-1/3)=-1/9+5/3+1=23/9~.","ordered");
ask("A constant that starts at zero","For ~x^3-x^2+4x~ divided by ~2x-1~, find the exact remainder by long division.",scaled,start(1,-1,4,0,2,-1),"15/8",
  "Keep a zero in the constant column until the final subtraction.","The first term is ~x^2/2~. Subtract its product to leave ~-x^2/2+4x~. The next term is ~-x/4~, which leaves ~15x/4~ after subtraction.",
  "The last term is ~15/8~. Subtracting ~15x/4-15/8~ leaves ~15/8~. Check ~P(1/2)=1/8-1/4+2=15/8~.");
ask("Challenge a factor claim","A student says ~2x+3~ is a factor of ~2x^3-3x^2+x-6~. Give the constant quotient term and the signed remainder, in order.",scaled,start(2,-3,1,-6,2,3),[5,-21],
  "A complete quadratic quotient does not by itself prove exact division.","The first product ~x^2(2x+3)~ leaves ~-6x^2+x-6~. The next product ~-3x(2x+3)~ leaves ~10x-6~.",
  "The constant term is 5. Subtract ~10x+15~ to leave ~-21~. The non-zero remainder disproves the claim.","ordered");

section("Rebuild the dividend",undefined,9,[17,18,20],
  "Check a division using ~P(x)=D(x)Q(x)+R~. Multiply Q by each term of the divisor D and add like powers. Only the constant column receives R. If the square coefficient is wrong, changing the remainder cannot repair the division.",
  ["Check every column","For ~D=x-2~, ~Q=2x^2+3x-1~ and ~R=-5~, the two products are ~2x^3+3x^2-x~ and ~-4x^2-6x+2~. Add them to get ~2x^3-x^2-7x+2~. Restoring the remainder gives ~P=2x^3-x^2-7x-3~. Indeed ~P(2)=16-4-14-3=-5~."]);
ask("Recover two coefficients","Division by ~x-3~ gives quotient ~2x^2+x-5~ and remainder 4. Give the square coefficient and constant term of the dividend, in order.",build,start(1,-3,2,1,-5,4),[-5,19],
  "Write the products with x and with ~-3~ on separate rows.","The products are ~2x^3+x^2-5x~ and ~-6x^2-3x+15~. The square coefficient is ~1-6=-5~.",
  "Only the constant receives the remainder. It becomes ~15+4=19~. Thus ~P=2x^3-5x^2-8x+19~.","ordered");
ask("Find the missing powers","A division gives divisor ~x+2~, quotient ~x^2-2x+3~ and remainder ~-6~. Which polynomial was divided?",build,start(1,2,1,-2,3,-6),"~x^3-x~",
  "Watch both the square column and the constant column.","The product is ~x^3-2x^2+3x+2x^2-4x+6=x^3-x+6~.",
  "Add ~-6~ to get ~P=x^3-x~. Both the square term and the constant have disappeared.",
  ["~x^3-x+6~","~x^3-x~","~x^3+x~","~x^3-x-6~"]);
ask("Recover a negative remainder","For ~P(x)=6x^3-x^2-5x-1~, division by ~2x-1~ gives quotient ~3x^2+x-2~. Find R by multiplying back.",build,start(2,-1,3,1,-2,-3),-3,
  "Subtract the constant in the product from the constant in P.","Multiply to get ~(2x-1)(3x^2+x-2)=6x^3-x^2-5x+2~. All three non-constant coefficients match.",
  "The correction is ~R=-1-2=-3~. Adding it gives the original polynomial.");
ask("Which column is wrong?","A student writes ~(3x+2)(x^2-x+4)+5=3x^3-x^2+12x+13~. What should the coefficient of x be?",build,start(3,2,1,-1,4,5),10,
  "Find both products that contribute a linear term.","Multiplying by ~3x~ contributes ~12x~. Multiplying by 2 also contributes ~-2x~.",
  "Their sum is ~10x~. The remainder cannot change this coefficient. The correct result is ~3x^3-x^2+10x+13~.");
ask("Make a factor without changing Q","Dividing ~P(x)=2x^3-7x^2+7x+5~ by ~x-2~ gives quotient ~2x^2-3x+1~. Which constant should be added to P to make the division exact?",build,start(1,-2,2,-3,1,7),-7,
  "The product must be the final dividend, so find the change from the given constant to the product constant.","Multiplying gives ~(x-2)(2x^2-3x+1)=2x^3-7x^2+7x-2~.",
  "The constant must change from 5 to ~-2~. Add ~-2-5=-7~. This removes the remainder of 7.");

section("Find a linear and a quadratic factor",undefined,12,[22,23,24,26],
  "If a candidate r gives ~P(r)=0~, divide by ~x-r~. Long division must leave zero. The quotient is the quadratic factor. Check the product before trying to factorise any further. Each bar in the model represents a single integer input. Testing these inputs alone cannot rule out fractional or irrational roots.",
  ["From a root to a product","For ~P(x)=2x^3+5x^2-4x-12~, calculate ~P(-2)=-16+20+8-12=0~. Divide by ~x+2~. Subtract ~2x^2(x+2)~ to leave ~x^2-4x-12~. Subtract ~x(x+2)~ to leave ~-6x-12=-6(x+2)~. Hence ~P(x)=(x+2)(2x^2+x-6)~."]);
ask("Use the known root","For ~P(x)=x^3+x^2-10x+8~, the input 1 is a root. Write ~P(x)=(x-1)(x^2+bx+c)~. Find b and c in order.",factor,start(1,1,-10,8,1),[2,-8],
  "Check the root, then divide by ~x-1~.","We have ~P(1)=1+1-10+8=0~. Subtract ~x^2(x-1)~ to leave ~2x^2-10x+8~.",
  "Subtracting ~2x(x-1)~ leaves ~-8x+8=-8(x-1)~. Thus ~P=(x-1)(x^2+2x-8)~.","ordered");
ask("Choose the negative root","For ~x^3-4x^2+x+6~, test ~-1~ and use the corresponding linear factor. Enter the coefficients of the quadratic factor in descending powers.",factor,start(1,-4,1,6,-1),[1,-5,6],
  "The divisor for a root of ~-1~ has a plus sign.","Substitution gives ~-1-4-1+6=0~. Divide by ~x+1~. Subtracting ~x^2(x+1)~ leaves ~-5x^2+x+6~.",
  "Subtract ~-5x(x+1)~ to obtain ~6x+6=6(x+1)~. The quadratic factor is ~x^2-5x+6~.","ordered");
ask("Retain the leading two","Given the factor ~x-2~ of ~2x^3+x^2-13x+6~, choose the complementary quadratic factor.",factor,start(2,1,-13,6,2),"~2x^2+5x-3~",
  "The product must begin with ~2x^3~ and end with 6. Use the middle columns to decide the sign.","Subtract ~2x^2(x-2)~ to leave ~5x^2-13x+6~. Subtracting ~5x(x-2)~ leaves ~-3x+6~.",
  "The last row is ~-3(x-2)~. This gives ~P=(x-2)(2x^2+5x-3)~.",
  ["~2x^2-5x-3~","~2x^2+5x+3~","~2x^2+5x-3~","~x^2+5x-3~"]);
ask("Discover a repeated factor","For ~P(x)=x^3-12x-16~, divide by ~x+2~ and call the quotient Q. Enter the coefficient of x in Q and the value ~Q(-2)~, in order.",factor,start(1,0,-12,-16,-2),[-2,0],
  "Use a zero square coefficient in P. Test the same input again in the quotient.","Subtract ~x^2(x+2)~ to leave ~-2x^2-12x-16~. Subtract ~-2x(x+2)~ to get ~-8x-16~. Thus ~Q=x^2-2x-8~ with zero remainder.",
  "Now ~Q(-2)=4+4-8=0~. The quotient contains another factor ~x+2~, so ~P=(x+2)^2(x-4)~.","ordered");
ask("Try the opposite input","For ~P(x)=x^3-2x^2-3x+10~, a proposed factor is ~x-2~. Find the remainder for this proposal, then give the constant term of the quadratic factor obtained using the opposite input.",factor,start(1,-2,-3,10,2),[4,5],
  "Compare ~P(2)~ and ~P(-2)~. Divide by the bracket that actually gives zero.","Here ~P(2)=8-8-6+10=4~. Also ~P(-2)=-8-8+6+10=0~, so divide by ~x+2~.",
  "After subtracting ~x^2(x+2)~ and ~-4x(x+2)~ the row left is ~5x+10~. Hence ~P=(x+2)(x^2-4x+5)~ and the constant is 5.","ordered");
ask("Check multiplicity by division","The polynomial ~2x^3-7x^2+8x-3~ has factor ~x-1~. How many times can you divide by this same factor with zero remainder?",factor,start(2,-7,8,-3,1),2,
  "Test the quotient at 1 after each exact division.","Subtracting ~2x^2(x-1)~ leaves ~-5x^2+8x-3~. The next product ~-5x(x-1)~ leaves ~3x-3~. The first quotient is ~2x^2-5x+3~.",
  "This quotient equals ~(x-1)(2x-3)~. The linear quotient has value ~-1~ at 1, so the factor occurs exactly twice.");

section("Exit check",undefined,7,[28,29,30],
  "Work through the division unaided. Show a zero for every missing column. Check the constant by substitution and the quadratic by multiplication. A valid factorisation must account for every coefficient.",
  ["Spot a lost remainder","A proposed identity is ~2x^3-x^2-5x+6=(2x-3)(x^2+x-1)~. Expansion on the right gives ~2x^3-x^2-5x+3~. The quotient is correct, but the identity needs a remainder of 3. The input ~3/2~ confirms it."]);
ask("Exit · divide with a gap","For ~x^3+2x-7~ divided by ~x+2~, give the coefficient of x in the quotient and the remainder, in order.",rows,start(1,0,2,-7,2),[-2,-19],
  "Insert the square column before subtracting the first product.","Subtracting ~x^2(x+2)~ leaves ~-2x^2+2x-7~. Subtract ~-2x(x+2)~ to leave ~6x-7~.",
  "The final product is ~6x+12~, giving remainder ~-19~. Thus ~Q=x^2-2x+6~ and ~P(-2)=-8-4-7=-19~.","ordered");
ask("Exit · check the leading multiplier","Divide ~6x^3-7x^2-6x+3~ by ~3x+1~. Give the constant quotient term and the remainder, in order.",scaled,start(6,-7,-6,3,3,1),[-1,4],
  "The first quotient coefficient is 2. Divide the next two leading coefficients by 3 too.","Subtract ~2x^2(3x+1)~ to leave ~-9x^2-6x+3~. The next term ~-3x~ gives a product of ~-9x^2-3x~, leaving ~-3x+3~.",
  "The last term is ~-1~. Subtract ~-3x-1~ to leave 4. Check ~(3x+1)(2x^2-3x-1)+4=6x^3-7x^2-6x+3~.","ordered");
ask("Exit · finish the factorisation","For ~x^3-3x^2-6x+8~, establish that ~-2~ is a root and divide by the corresponding factor. Give the three coefficients of the quadratic factor in descending powers.",factor,start(1,-3,-6,8,-2),[1,-5,4],
  "Test the negative input first. Then divide by ~x+2~.","At ~-2~ the value is ~-8-12+12+8=0~. Subtract ~x^2(x+2)~ to leave ~-5x^2-6x+8~.",
  "Subtracting ~-5x(x+2)~ leaves ~4x+8=4(x+2)~. Thus ~P=(x+2)(x^2-5x+4)~. Multiplication recovers all four original terms.","ordered");

export const amLongDivisionDeck=assemble(additionalLessons[29],groups,cards,{model:lead,seed:start(4,-3,5,-6,2,-3,1)},{
  hook:"One quotient term can remove a whole power of x. How can a single sign error put that power back?",
  objective:"Divide a cubic by a linear polynomial, recover the quadratic factor when division is exact and verify the complete identity.",
  success:"I can keep missing powers aligned, subtract complete product rows and check the quotient and remainder independently.",
  codes:"0606 · 3.2 · Polynomial long division",
  homework:"For ~P(x)=3x^3-5x^2-12x+20~, verify the root 2 and divide to obtain the quadratic factor. Check by multiplication. Then divide ~P(x)+7~ by the same divisor. Explain which column changes and why. Finally divide the original P by ~3x-5~ and compare the two quadratic factors.",
  examples,notes:[
    ["Align","Write the coefficients in descending powers. Use zero for any missing power."],
    ["Divide","Divide the leading term of the row by the leading term of the divisor."],
    ["Subtract","Multiply back and subtract every term in the product. The leading column must cancel."],
    ["Check","For a linear divisor D, verify ~P=DQ+R~ and check R at the zero of D."],
    ["Factor","If ~P(r)=0~, exact division by ~x-r~ gives ~P(x)=(x-r)Q(x)~."]
  ]
});
