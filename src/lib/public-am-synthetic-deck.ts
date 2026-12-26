import {additionalLessons} from "./public-additional-lessons";
import type {AmSyntheticModel} from "./public-am-synthetic-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<AmSyntheticModel>();
const grid="amMatchProduct",system="amMatchSystem",row="amSyntheticRow",scale="amSyntheticScale",order="amFactorOrder";
const start=(...v:number[])=>[...v,0];

section("See where each coefficient comes from",undefined,8,[1,2,4],
  "Two polynomials are identical if their coefficients agree at every power. In the product ~(mx+n)(ax^2+bx+c)~, the square term comes from two cells of the multiplication grid. Their sum is ~mb+na~. Predict how that sum changes when b increases by one. Check your prediction by changing the trial value.",
  ["Trace the square terms","The coefficient of ~x^2~ in ~(2x-3)(x^2+bx+5)~ is 5. The two contributions are ~2bx^2~ and ~-3x^2~. Thus ~2b-3=5~, so ~b=4~. Check ~2(4)-3=5~. The constant 5 in the quadratic affects the lower powers only."]);
ask("Find the two contributions","The product ~(x-3)(2x^2+bx-4)~ has square coefficient ~-1~. Which equation determines b?",grid,start(1,-3,2,-4,-1,2),"~b-6=-1~",
  "Only products whose powers add to 2 belong in this column.","The product of x and ~bx~ is ~bx^2~. Multiplying ~-3~ by ~2x^2~ also contributes ~-6x^2~.",
  "Hence ~b-6=-1~, which gives ~b=5~. Check ~5-6=-1~.",
  ["~b-3=-1~","~b-6=-1~","~2b-4=-1~","~b+6=-1~"]);
ask("Match a negative target","The coefficient of ~x^2~ in ~(2x+1)(3x^2+bx+1)~ is ~-5~. Find b.",grid,start(2,1,3,1,-5,1),-4,
  "The leading 2 multiplies b. The other contribution is positive.","The square terms are ~2bx^2~ and ~3x^2~. Therefore ~2b+3=-5~.",
  "It follows that ~2b=-8~ and ~b=-4~. The two numbers in the square column sum to ~-8+3=-5~.");
ask("A missing middle term","The product ~(x+4)(x^2+bx-7)~ has square coefficient 4. Find b.",grid,start(1,4,1,-7,4,-4),0,
  "The constant 4 in the first bracket already supplies one contribution.","Matching the square terms gives ~b+4=4~.",
  "Consequently ~b=0~. The quadratic is ~x^2-7~ and the square term in the product is ~4x^2~.");
ask("Move between integer trials","The square coefficient of ~(3x-2)(2x^2+bx+5)~ is 1. Find the exact value of b.",grid,start(3,-2,2,5,1,-1),"5/3",
  "If adjacent integer trials lie on either side of 1, solve the coefficient equation exactly.","The two contributions give ~3b-4=1~. Thus ~3b=5~.",
  "Hence ~b=5/3~. Check ~3(5/3)-4=1~. Trials 1 and 2 give square coefficients ~-1~ and 2.");
ask("Repair a trial coefficient","For ~(2x+3)(-x^2+bx+2)~, a trial uses ~b=4~. Give the resulting square coefficient, then the value of b needed for a square coefficient of 9.",grid,start(2,3,-1,2,9,4),[5,6],
  "Keep the negative sign of the leading term in the quadratic.","The square coefficient is ~2b-3~. The trial gives ~2(4)-3=5~.",
  "For the required product, ~2b-3=9~ gives ~b=6~. Raising b by 2 has raised the coefficient by 4.","ordered");

section("Recover the whole quadratic",undefined,11,[6,7,9,10],
  "Write ~P(x)=(mx+n)(ax^2+bx+c)+R~. In descending powers the four coefficients of P are ~ma~, ~mb+na~, ~mc+nb~ and ~nc+R~. Work from the highest power down. The constant checks exact division. If n is zero, the constant alone tells you nothing about c.",
  ["Check a missing term","Write ~x^3+2x^2-9x-18=(x+2)(ax^2+bx+c)~. Comparing cubic terms gives ~a=1~. Next ~b+2a=2~, so ~b=0~. The linear terms give ~c+2b=-9~, so ~c=-9~. The constant ~2c=-18~ agrees. Thus the quadratic factor is ~x^2-9~."]);
ask("Solve from the top","Given ~2x^3-x^2-13x+14=(x-2)(ax^2+bx+c)~, give a, b and c in order.",system,start(2,-1,-13,14,1,-2),[2,3,-7],
  "Use the cubic term first, then use each new result in the next equation.","The cubic gives ~a=2~. The square coefficient gives ~b-2a=-1~, so ~b=3~.",
  "The linear equation ~c-2b=-13~ gives ~c=-7~. Finally ~-2c=14~, confirming the identity.","ordered");
ask("Force a zero square coefficient","Find b and c in order if ~x^3-19x+30=(x+5)(x^2+bx+c)~.",system,start(1,0,-19,30,1,5),[-5,6],
  "The missing square term supplies an equation.","Since the square coefficient is zero, ~b+5=0~ and ~b=-5~.",
  "Then ~c+5b=-19~ gives ~c=6~. Check the constant ~5c=30~.","ordered");
ask("Handle a zero constant in the divisor","For ~3x^3-12x^2+9x=x(ax^2+bx+c)~, which coefficient of the cubic polynomial determines c?",system,start(3,-12,9,0,1,0),"The coefficient of x",
  "Expand the product with x. Decide which power receives the term c.","The expansion is ~ax^3+bx^2+cx~. The constant equation is just ~0=0~.",
  "The coefficient of x gives ~c=9~. The quadratic factor is ~3x^2-12x+9~.",
  ["The coefficient of ~x^3~","The coefficient of ~x^2~","The coefficient of x","The constant term"]);
ask("Compare all four columns","The cubic ~6x^3-x^2+6x+4~ has factor ~2x+1~. Find the complementary quadratic factor. Give its coefficients in descending powers.",system,start(6,-1,6,4,2,1),[3,-2,4],
  "The leading multiplier 2 affects all three equations for the quotient.","Set the quotient to ~ax^2+bx+c~. Then ~2a=6~ and ~2b+a=-1~ give ~a=3~ and ~b=-2~.",
  "The equation ~2c+b=6~ gives ~c=4~. The constant term is ~1(4)=4~, so the factor is ~3x^2-2x+4~.","ordered");
ask("Catch a false identity","A student claims ~2x^3-3x^2-9x+5=(x-3)(2x^2+bx+c)~. Match the three highest powers. Give b, c and the remainder needed to correct the claim, in order.",system,start(2,-3,-9,5,1,-3),[3,0,5],
  "After using the linear coefficient, compare the constants separately.","We have ~b-6=-3~, so ~b=3~. Then ~c-3b=-9~ gives ~c=0~.",
  "The product has constant ~-3c=0~. Add ~R=5~ to recover the original cubic. The proposed factor leaves a remainder.","ordered");

section("Turn the equations into synthetic division",undefined,12,[11,12,13,15],
  "For ~P(x)=Ax^3+Bx^2+Cx+D~ and divisor ~x-r~, the same comparisons give ~a=A~, ~b=B+ra~, ~c=C+rb~ and ~R=D+rc~. This is synthetic division. Copy A down. Multiply each new entry by r and add the next coefficient. Keep every missing power as zero. The final entry is the remainder.",
  ["Use the zero of the bracket","Divide ~2x^3+x^2-5x+2~ by ~x+2~. Use ~r=-2~ with coefficients ~2,1,-5,2~. Bring down 2. Then ~1-4=-3~, ~-5+6=1~ and ~2-2=0~. The bottom row is ~2,-3,1,0~. Hence ~P=(x+2)(2x^2-3x+1)~."]);
ask("Read the last two columns","Use synthetic division on ~x^3-5x^2+2x+8~ with divisor ~x-2~. Give the constant term of the quotient and the remainder, in order.",row,start(1,-5,2,8,2),[-4,0],
  "Start with 1 and use the multiplier 2.","Bring down 1. Then ~-5+2(1)=-3~ and ~2+2(-3)=-4~.",
  "The last entry is ~8+2(-4)=0~. The quotient is ~x^2-3x-4~, with constant term ~-4~.","ordered");
ask("Use a negative multiplier","Divide ~2x^3+3x^2-11x-6~ by ~x+3~. Enter the multiplier for synthetic division and then the constant term of the quotient.",row,start(2,3,-11,-6,-3),[-3,-2],
  "Choose the zero of the divisor. Start the bottom row with 2.","The zero of ~x+3~ is ~-3~. Then ~3+(-3)(2)=-3~ and ~-11+(-3)(-3)=-2~.",
  "The last entry is ~-6+(-3)(-2)=0~. Thus the quotient is ~2x^2-3x-2~.","ordered");
ask("Restore an omitted column","A division of ~x^3-13x+12~ by ~x-3~ starts with the incorrect list ~1,-13,12~. Correct it, then enter the three coefficients of the quotient in order.",row,start(1,0,-13,12,3),[1,3,-4],
  "The missing square power has coefficient zero.","Write ~1,0,-13,12~. Bring down 1, giving ~0+3(1)=3~ and ~-13+3(3)=-4~.",
  "The remainder is ~12+3(-4)=0~. The quadratic is ~x^2+3x-4~.","ordered");
ask("Use zero before the constant","Choose the complete bottom row for the division of ~x^3-3x^2+4~ by ~x-2~.",row,start(1,-3,0,4,2),"~1,-1,-2,0~",
  "The original coefficients are ~1,-3,0,4~. The bottom row has four entries too.","With multiplier 2, copy 1 and compute ~-3+2=-1~. The next entry is ~0+2(-1)=-2~.",
  "Finally ~4+2(-2)=0~. The quotient is ~x^2-x-2~ and the factor test succeeds.",
  ["~1,-1,2,8~","~1,-5,10,-16~","~1,-1,-2,0~","~1,-1,2,0~"]);
ask("Reject a proposed factor","For ~2x^3-7x^2+5x+6~ divided by ~x+1~, give the last quotient coefficient and the remainder, in order.",row,start(2,-7,5,6,-1),[14,-8],
  "A positive constant in the divisor gives a negative multiplier here.","Use ~-1~. Starting with 2 gives ~-7-2=-9~ and ~5+9=14~.",
  "The final value is ~6-14=-8~. This agrees with ~P(-1)=-2-7-5+6=-8~, so the proposed factor fails.","ordered");
ask("A zero before the end","For ~x^3+2x^2-8x-12~ divided by ~x-2~, give the third and fourth entries of the synthetic bottom row.",row,start(1,2,-8,-12,2),[0,-12],
  "A zero in the third position belongs to the quotient. There is still one column to process.","Use 2 with ~1,2,-8,-12~. The first entries are 1, then ~2+2=4~, then ~-8+8=0~.",
  "Finish with ~-12+2(0)=-12~. The quotient is ~x^2+4x~ and the remainder is ~-12~.","ordered");

section("Scale the quotient for a non-monic factor",undefined,11,[17,18,19,21],
  "Let ~r=-n/m~. Then ~mx+n=m(x-r)~. A synthetic row using r gives ~P=(x-r)H+R~. To write ~P=(mx+n)Q+R~, take ~Q=H/m~. Divide the first three bottom entries by m. The last entry R is already the value of P at r.",
  ["Two divisors with one root","For ~2x^3+x^2-14x+12~ and divisor ~2x-3~, use ~r=3/2~. Bring down 2, then calculate ~1+3=4~, ~-14+6=-8~, ~12-12=0~. The row gives ~H=2x^2+4x-8~. Since ~2x-3=2(x-3/2)~, the required quotient is ~H/2=x^2+2x-4~."]);
ask("Halve the quotient entries","Use synthetic division to find the quadratic factor of ~2x^3+7x^2-10x+3~ paired with ~2x-1~. Give its coefficients in descending powers.",scale,start(2,7,-10,3,2,-1),[1,4,-3],
  "Use the input ~1/2~. The synthetic row initially corresponds to ~x-1/2~.","Bring down 2. Then ~7+1=8~, ~-10+4=-6~ and ~3-3=0~.",
  "Divide ~2,8,-6~ by 2 to obtain ~1,4,-3~. Check ~(2x-1)(x^2+4x-3)=2x^3+7x^2-10x+3~.","ordered");
ask("Rescale a third","For ~6x^3+7x^2-9x+2~ divided by ~3x-1~, give the multiplier in the synthetic row, then the coefficient of x in the required quotient.",scale,start(6,7,-9,2,3,-1),["1/3",3],
  "The multiplier is a root of the divisor. The new quotient must have leading coefficient 2.","Solve ~3x-1=0~ to get ~r=1/3~. Bring down 6, then ~7+2=9~, ~-9+3=-6~ and ~2-2=0~.",
  "The required quotient is ~(6x^2+9x-6)/3=2x^2+3x-2~. Its linear coefficient is 3.","ordered");
ask("Reverse the sign of a half","Which quadratic factor goes with ~2x+1~ in ~4x^3+4x^2-7x-4~?",scale,start(4,4,-7,-4,2,1),"~2x^2+x-4~",
  "Use the zero of ~2x+1~ and remember which divisor the bottom row uses.","With ~r=-1/2~, the entries are 4, ~4-2=2~, ~-7-1=-8~ and ~-4+4=0~.",
  "The quotient for ~x+1/2~ is ~4x^2+2x-8~. Halving its coefficients gives ~2x^2+x-4~ for ~2x+1~.",
  ["~4x^2+2x-8~","~2x^2+x-4~","~2x^2-x-4~","~4x^2+x-4~"]);
ask("Keep the remainder unchanged","Divide ~x^3+3x^2-2x+5~ by ~2x-1~. Give the constant term in the quotient, then the exact remainder.",scale,start(1,3,-2,5,2,-1),["-1/8","39/8"],
  "Use ~1/2~ as the multiplier. Only the quotient entries need to be halved.","Bring down 1. Next ~3+1/2=7/2~, ~-2+7/4=-1/4~ and ~5-1/8=39/8~.",
  "The constant in Q is ~(-1/4)/2=-1/8~. The remainder stays ~39/8~. Indeed ~P(1/2)=1/8+3/4-1+5=39/8~.","ordered");
ask("Correct a factorisation","A student uses the bottom row ~3,3,-6,0~ to claim ~3x^3+x^2-8x+4=(3x-2)(3x^2+3x-6)~. Enter the three coefficients of the corrected quadratic factor.",scale,start(3,1,-8,4,3,-2),[1,1,-2],
  "Compare the leading terms on both sides of the proposed identity.","The multiplier ~2/3~ gives 3, ~1+2=3~, ~-8+2=-6~ and ~4-4=0~. The displayed row is correct for ~x-2/3~.",
  "For ~3x-2~, divide the first three entries by 3. The quadratic is ~x^2+x-2~, which restores the leading term ~3x^3~.","ordered");

section("Compare different factor orders",undefined,11,[22,23,25],
  "If two distinct roots are known, choose either one for the first division. Compare coefficients to check the quadratic, or run the synthetic row again with the other root. The intermediate quadratic can change. Removing the same two factors gives the same final linear factor. For a repeated root, check the second division separately.",
  ["Start at either end","For ~P=x^3+3x^2-13x-15~, roots 3 and ~-1~ are given. Using 3 produces the row ~1,6,5,0~. The quotient is ~(x+1)(x+5)~. Starting with ~-1~ gives ~1,2,-15,0~, so the quotient is ~(x-3)(x+5)~. Both orders leave ~x+5~ after two divisions."]);
ask("Change the first root","The cubic ~x^3+5x^2-2x-24~ has roots 2 and ~-3~. Give the coefficient of x in the quadratic quotient when you use 2 first, then when you use ~-3~ first.",order,start(1,4,2,-3,0),[7,2],
  "In each new division the first entry is 1. The next entry changes with the root.","Using 2 gives the row ~1,7,12,0~ because ~5+2=7~, ~-2+14=12~ and ~-24+24=0~.",
  "Using ~-3~ gives ~1,2,-8,0~. The coefficients of x are 7 and 2. Both quadratics contain the factor ~x+4~.","ordered");
ask("Find a common last factor","The cubic ~2x^3-3x^2-11x+6~ has factors ~x+2~ and ~x-3~. Find the final linear factor ~mx+n~. Give m and n in order.",order,start(2,-1,-2,3,0),[2,-1],
  "Use the multiplier ~-2~ first, then 3 on the quadratic coefficients.","The first row is ~2,-7,3,0~. Divide ~2x^2-7x+3~ by ~x-3~ using ~2,-7+6,3-3~.",
  "The second row is ~2,-1,0~. Thus the final factor is ~2x-1~. Its leading coefficient and constant give ~m=2~ and ~n=-1~.","ordered");
ask("Begin with a zero root","For ~x^3-3x^2-10x~, remove x first and ~x+2~ second. Enter the constant of the intermediate quadratic and the constant of the final linear factor.",order,start(1,-5,0,-2,0),[-10,-5],
  "Using zero in a synthetic row copies the remaining coefficients.","Removing x leaves ~x^2-3x-10~, with constant ~-10~.",
  "Using ~-2~ gives ~1,-5,0~ since ~-3-2=-5~ and ~-10+10=0~. The last factor is ~x-5~.","ordered");
ask("Check a repeated root twice","For ~P=x^3-x^2-8x+12~, it is claimed that ~P=(x-2)^2(x+k)~. Find k and verify the repetition.",order,start(1,3,2,2,0),3,
  "Apply the multiplier 2 twice. A repeated root must give zero on both occasions.","The first synthetic row is ~1,1,-6,0~. The quotient ~x^2+x-6~ has value ~4+2-6=0~ at 2.",
  "A second row gives ~1,3,0~. The remaining factor is ~x+3~, so ~k=3~ and both divisions are exact.");
ask("Compare opposite roots","For ~3x^3+2x^2-3x-2~, give the constant of the quadratic after removing ~x+1~, then after removing ~x-1~ from the original cubic.",order,start(3,2,1,-1,1),[-2,2],
  "Start from the original coefficients both times.","With ~-1~ the row is ~3,-1,-2,0~. The constant in the first quotient is ~-2~.",
  "With 1 the row is ~3,5,2,0~. The constant is 2. Both quotients contain ~3x+2~.","ordered");
ask("Check by comparing the outer terms","For ~2x^3+x^2-16x-15=(x-3)(x+1)(mx+n)~, find m and n in order. Check one middle coefficient.",order,start(2,5,3,-1,0),[2,5],
  "Multiply the two monic brackets first, then match the highest and lowest powers.","The first product is ~x^2-2x-3~. The cubic coefficient gives ~m=2~ and the constant gives ~-3n=-15~, so ~n=5~.",
  "The square coefficient is ~n-2m=5-4=1~ and the linear coefficient is ~-2n-3m=-10-6=-16~. Both agree.","ordered");

section("Exit check",undefined,7,[28,29,30],
  "Choose a method before opening the model. Write the divisor, the multiplier if you use a synthetic row, and the quadratic factor. Check the result by a different method. Explain what you did with the last entry.",
  ["A final consistency check","For ~P=x^3-4x^2+3x+5~, synthetic division by ~x-1~ gives ~1,-3,0,5~. Multiplication confirms ~P=(x-1)(x^2-3x)+5~. The zero belongs to the quotient and the last entry rules out a factor."]);
ask("Exit · compare coefficients","Complete ~6x^3-11x^2-3x+2=(3x-1)(ax^2+bx+c)~. Give a, b and c in order.",system,start(6,-11,-3,2,3,-1),[2,-3,-2],
  "Match the cubic and constant terms first.","From ~3a=6~ and ~-c=2~ we obtain ~a=2~ and ~c=-2~. Comparing the square terms gives ~3b-a=-11~.",
  "Thus ~3b=-9~ and ~b=-3~. Check the linear term ~3c-b=-6+3=-3~.","ordered");
ask("Exit · scale a synthetic row","Use synthetic division to remove ~2x-1~ from ~4x^3-4x^2-11x+6~. Give the three quadratic coefficients in descending powers.",scale,start(4,-4,-11,6,2,-1),[2,-1,-6],
  "Use a half and account for the leading multiplier of the divisor.","Bring down 4. Continue with ~-4+2=-2~, ~-11-1=-12~ and ~6-6=0~.",
  "The required quadratic is ~(4x^2-2x-12)/2=2x^2-x-6~. Its product with ~2x-1~ recovers the cubic.","ordered");
ask("Exit · choose a route","The cubic ~2x^3+x^2-12x+9~ has roots 1 and ~-3~. Find the remaining factor ~mx+n~. Give m and n in order.",order,start(2,-3,1,-3,0),[2,-3],
  "Use a synthetic row for 1, then compare the quadratic with ~(x+3)(mx+n)~.","Using 1 gives ~2,3,-9,0~. The quadratic factor is ~2x^2+3x-9~.",
  "In ~(x+3)(mx+n)~, the leading coefficient is ~m=2~ and ~3n=-9~, giving ~n=-3~. The linear coefficient ~n+3m=3~ confirms the result.","ordered");

export const amSyntheticDeck=assemble(additionalLessons[30],groups,cards,{model:grid,seed:start(2,-3,1,5,5,1)},{
  hook:"What do a multiplication grid and a row of synthetic division have in common? Trace one coefficient through both.",
  objective:"Find a quadratic factor of a cubic by comparing coefficients and by synthetic division, then check the result independently.",
  success:"I can derive the multiply-and-add rule, keep missing powers, scale the quotient for a non-monic divisor and explain the effect of changing factor order.",
  codes:"0606 · 3.2 · Comparing coefficients and synthetic division",
  homework:"Let ~P(x)=3x^3-2x^2-19x-6~. Use synthetic division to remove ~3x+1~. Verify the quadratic by matching all four coefficients. Start again with ~x-3~ and find the remaining linear factor after removing both brackets. Explain why the order gives the same last factor.",
  examples,notes:[
    ["Expand","For ~(mx+n)(ax^2+bx+c)~, the middle coefficients are ~mb+na~ and ~mc+nb~."],
    ["Input","Use the zero of the divisor. For ~mx+n~, take ~r=-n/m~."],
    ["Row","Copy the leading coefficient, then multiply by r and add the next coefficient. Include zeros."],
    ["Scale","Divide the quotient entries by m for the divisor ~mx+n~. Leave the remainder unchanged."],
    ["Test","A zero last entry confirms a factor. Check by multiplying the factors back together."]
  ]
});
