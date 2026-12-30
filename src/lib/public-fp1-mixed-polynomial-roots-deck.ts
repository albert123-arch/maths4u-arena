import {advancedLessons} from "./public-advanced-lessons";
import type {FP1RootsMixedModel} from "./public-fp1-mixed-polynomial-roots-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<FP1RootsMixedModel>();
const a="fp1RootsSpacing",b="fp1RootsComplement",c="fp1RootsLogRatio",d="fp1RootsSquareShift",e="fp1RootsParameter";
const start=(...v:number[])=>[...v,0];

section("Translate a relationship into coefficients",undefined,10,[1,2,4],
  "For three roots in arithmetic progression, let the middle value be m and write the other two as ~m-d,m+d~. Their sum is ~3m~, their pair sum is ~3m^2-d^2~ and their product is ~m(m^2-d^2)~. These give three checks on a proposed cubic.",
  ["Recover an unknown constant","A monic cubic ~x^3-9x^2+23x+k=0~ has three real roots in arithmetic progression. The sum gives ~m=3~. The pair sum then gives ~27-d^2=23~, so take ~d=2~. The roots are ~1,3,5~ and their product is 15. Thus ~k=-15~. Expanding ~(x-3)((x-3)^2-4)~ confirms every coefficient."]);
ask("Use the middle position","A monic cubic with roots in arithmetic progression has square coefficient ~-6~ and linear coefficient eight. Give the middle root and the positive gap in order.",
  a,start(2,0),[2,2],"Use the sum first, then the pair sum.",
  "We have ~3m=6~, so ~m=2~.",
  "The second equation is ~3(2)^2-d^2=8~, giving ~d^2=4~ and ~d=2~.","ordered");
ask("Find the missing coefficient","The roots of ~x^3-9x^2+kx=0~ are distinct and in arithmetic progression. Find k.",
  a,start(3,1),18,"One root is zero. Determine the middle value from the sum.",
  "The middle value is three. Since zero is a root, the gap is three.",
  "The roots are ~0,3,6~, and the pair sum is ~18~.");
ask("Check a proposed progression","A cubic starts with ~2x^3-24x^2+88x~ and its three roots are in arithmetic progression. Find its constant term.",
  a,start(4,0),-96,"Divide out the leading coefficient before reading the sum and pair sum.",
  "The sum is 12 and the pair sum is 44. Hence ~m=4~ and ~d^2=48-44=4~.",
  "The product of ~2,4,6~ is 48. With leading coefficient two the constant is ~-96~.");
ask("Use a different relationship","The roots of ~x^3-3x^2+kx+12=0~ include an opposite pair. Find k.",
  a,start(1,1),-4,"The remaining root equals the total sum.",
  "The third root is three. The opposite pair has product ~-12/3=-4~.",
  "The products involving three cancel in the pair sum, so ~k=-4~.");
ask("Reject an impossible real gap","The roots of ~x^3-15x^2+77x+k=0~ are claimed to be real and in arithmetic progression. What value of ~d^2~ contradicts this claim?",
  a,start(5,0),-2,"The middle root would be five.",
  "Then ~3(5)^2-d^2=77~.",
  "This requires ~d^2=-2~, impossible for a real gap.");

section("Replace each pair by the omitted root",undefined,10,[6,7,9,10],
  "Let a cubic have roots ~a,b,c~, with sum S, pair sum B and product C. The three pair sums are ~S-a,S-b,S-c~. The products of pairs are ~C/a,C/b,C/c~ if none is zero. Direct expansion also gives their monic equation ~y^3-By^2+SCy-C^2=0~, valid even when C is zero.",
  ["Construct two related cubics","The roots of ~x^3-2x^2-5x+6=0~ are ~-2,1,3~. Their pair sums are ~4,1,-1~. Substitute ~x=2-y~ and change the overall sign to obtain ~y^3-4y^2-y+4=0~. Their pair products are ~3,-6,-2~. Since ~S=2,B=-5,C=-6~, the second cubic is ~y^3+5y^2-12y-36=0~."]);
ask("Identify the omitted value","A cubic has roots ~-2,1,3~. In that order omit one root at a time and sum the remaining two. Give the three results.",
  b,start(3,0),[4,1,-1],"Subtract each omitted root from the total.",
  "The sum is two, so omitting negative two gives four.",
  "The other results are ~2-1=1~ and ~2-3=-1~.","ordered");
ask("Construct a pair-sum equation","A cubic has roots ~a,b,c~ with sum five, pair sum three and product ~-4~. Find the square coefficient and constant of the monic cubic for ~a+b,b+c,c+a~.",
  b,start(4,0),[-10,-19],"Use the original polynomial ~P(x)=x^3-5x^2+3x+4~.",
  "The sum of the new roots is twice five. Their product is ~P(5)=125-125+15+4=19~.",
  "The required coefficients are ~-10,-19~.","ordered");
ask("Check the product formula","The roots of a cubic have product ~-6~. Find the product of the three new roots ~ab,bc,ca~.",
  b,start(3,1),36,"Count how often each old root occurs.",
  "The new product is ~a^2b^2c^2=(abc)^2~.",
  "This is ~(-6)^2=36~.");
ask("Build an equation from the pair products","For ~x^3-4x^2-7x+10=0~, the new roots are all three pair products. Give the square, linear and constant coefficients of the new monic cubic.",
  b,start(5,1),[7,-40,-100],"Use the sum, pair sum and product of the old roots.",
  "We have ~S=4,B=-7,C=-10~. The new sum is B and the new pair sum is ~SC=-40~.",
  "The new product is ~C^2=100~, giving coefficients ~7,-40,-100~.","ordered");
ask("Handle an old zero","If the old roots are ~0,2,-3~, how many zero roots occur in the cubic for the three pair products?",
  b,start(2,1),2,"Compute directly without dividing by an omitted root.",
  "The products are ~0,-6,0~.",
  "The equation is ~y^2(y+6)=0~, with zero of multiplicity two.");

section("Combine a shift with reciprocals",undefined,11,[11,12,14,15],
  "To evaluate ~\\sum 1/(r-h)~, check ~P(h)\\ne0~ and set ~y=1/(x-h)~. For a cubic, the leading coefficient of the cleared equation is ~P(h)~ and the next is ~P'(h)~, the derivative evaluated at h. The sum is therefore ~-P'(h)/P(h)~. Reversing each difference changes the sign.",
  ["Deduce a sum without solving","Take ~P(x)=x^3-6x^2+3x+10~. At one, ~P(1)=8~ and ~P'(1)=-6~. Substituting ~x=1+1/y~ and multiplying by ~y^3~ gives ~8y^3-6y^2-3y+1=0~. The desired sum is ~6/8=3/4~. The original roots ~-1,2,5~ verify it as ~-1/2+1+1/4~."]);
ask("Verify a shifted sum","For the roots ~-1,2,5~, calculate the sum of the reciprocals of the roots after subtracting one from each.",
  c,start(1,0),"3/4","Find the three divisors first.",
  "They are ~-2,1,4~.",
  "The sum is ~-1/2+1+1/4=3/4~.");
ask("Reverse every difference","For the same specified values ~r=-1,2,5~, calculate ~\\sum 1/(1-r)~.",
  c,start(1,1),"-3/4","Each divisor is the negative of ~r-1~.",
  "The three terms are ~1/2,-1,-1/4~.",
  "Their sum is ~-3/4~.");
ask("Check the domain before a ratio","Let ~P(x)=x^3-6x^2+3x+10~ with roots r. What prevents using ~-P'(2)/P(2)~ as the sum of ~1/(r-2)~?",
  c,start(2,0),"Two is a root of the original equation","Evaluate the denominator.",
  "We have ~P(2)=8-24+6+10=0~.",
  "At least one divisor is zero because two is an old root. The full sum does not exist.",["The roots are all equal","Two is a root of the original equation","The derivative is always zero","The leading coefficient is one"]);
ask("Use the coefficient ratio","For roots r of ~P(x)=x^3-4x+6~, find ~\\sum 1/(r-3)~.",
  c,start(3,0),"-23/21","Evaluate the polynomial and its derivative at three.",
  "We get ~P(3)=27-12+6=21~ and ~P'(3)=27-4=23~.",
  "The sum is ~-P'(3)/P(3)=-23/21~.");
ask("Deduce a reversed sum for four roots","For the roots r of ~P(x)=x^4-3x^2+2~, find ~\\sum 1/(4-r)~. You may use ~P'(4)/P(4)~.",
  c,start(4,1),"116/105","The difference is four minus the root.",
  "We have ~P(4)=256-48+2=210~ and ~P'(4)=256-24=232~.",
  "The reversed sum is ~232/210=116/105~.");

section("Work in two short stages",undefined,10,[16,17,19],
  "To form an equation for ~(r-h)^2~, first put ~u=x-h~, so the intermediate polynomial is ~P(u+h)~. Next separate powers of u into even and odd parts and put ~y=u^2~. Check the new sum with ~\\sum(r-h)^2=\\sum r^2-2h\\sum r+nh^2~ for n positions.",
  ["Shift first, then square","Let ~P(x)=x^3-7x+6~. Put ~u=x-2~. Then ~P(u+2)=u^3+6u^2+5u~. For ~y=u^2~, the equation becomes ~36y^2=y(y+5)^2~, or ~y^3-26y^2+25y=0~. The new sum is 26. The old roots ~-3,1,2~ give the three images ~25,1,0~."]);
ask("Verify the intermediate equation","For ~P(x)=x^3-7x+6~, set ~u=x-2~. Give the coefficients of ~u^2,u~ and the constant in ~P(u+2)~.",
  d,start(2,0),[6,5,0],"Expand the cubic before combining terms.",
  "The result is ~u^3+6u^2+12u+8-7u-14+6~.",
  "Collecting gives ~6,5,0~ after the leading term.","ordered");
ask("Change the order","If ~r=-3,1,2~, find the sum of the values ~r^2-2~.",
  d,start(2,1),8,"Square the old roots first.",
  "The sum of the three squares is ~9+1+4=14~.",
  "Subtracting two three times gives ~14-6=8~.");
ask("Predict a linear coefficient","The new roots are ~(r-1)^2~ for ~r=-3,1,2~. Find the linear coefficient of their monic cubic.",
  d,start(1,0),16,"Use the three pair products of the new values.",
  "The new roots are ~16,0,1~.",
  "Only ~16(1)~ contributes to the pair sum, which is 16.");
ask("Find a positive shift","Three roots have sum zero and square sum fourteen. The sum of ~(r-h)^2~ over them is 41. Find the positive h.",
  d,start(3,0),3,"The cross terms cancel after adding.",
  "The equation becomes ~14+3h^2=41~.",
  "This gives ~h^2=9~, and positivity selects three.");
ask("Find a collision","For which h do the two different roots ~-3~ and one give the same value of ~(r-h)^2~?",
  d,start(4,0),-1,"Their signed displacements must be opposites.",
  "Since the roots differ, equality requires ~-3-h=-(1-h)~.",
  "Then ~2h=-2~, so ~h=-1~. This is their midpoint.");

section("Recover a parameter from a transformed sum",undefined,12,[21,22,24,26],
  "For ~P(x)=x^3-4x^2+px+2~, suppose the three numbers ~1/(r-1)~ have a stated sum. Use the first two coefficients after substitution, solve the resulting equation for p, then test that the leading coefficient remains non-zero. A cancelled denominator must still be checked.",
  ["Impose a zero sum","At ~h=1~, substitution gives ~(p-1)y^3+(p-5)y^2-y+1=0~. The sum is ~-(p-5)/(p-1)~, provided ~p\\ne1~. A zero sum gives ~p=5~. The leading coefficient four confirms all three values exist, and the transformed equation is ~4y^3-y+1=0~."]);
ask("Find the leading coefficient","Let ~P(x)=x^3-4x^2+px+2~ with ~p=5~. Find the leading coefficient of ~y^3P(1+1/y)~.",
  e,start(5,0),4,"Use the old polynomial at the shift.",
  "The leading term is ~P(1)=1-4+5+2~.",
  "This is four.");
ask("Exclude a parameter","For ~P(x)=x^3-4x^2+px+2~, which p makes at least one value ~1/(r-1)~ impossible at a root r?",
  e,start(1,0),1,"Check whether one is an old root.",
  "The test is ~P(1)=p-1=0~.",
  "Hence ~p=1~ must be excluded.");
ask("Impose a different sum","For ~p\\ne1~, the sum of three transformed roots is ~(5-p)/(p-1)~. Find p for which the sum is one.",
  e,start(3,0),3,"Cross multiply only within the permitted domain.",
  "The equation is ~5-p=p-1~.",
  "Then ~2p=6~, so ~p=3~. The denominator is two.");
ask("Move the shift to two","Let ~P(x)=x^3-4x^2+px+2~ with roots r. Find p if the sum of ~1/(r-2)~ is zero.",
  e,start(4,1),4,"Use the derivative at two and check the polynomial there.",
  "We get ~P'(2)=12-16+p=p-4~ and ~P(2)=2p-6~.",
  "Zero sum needs ~p=4~. The denominator is then two, so this works.");
ask("Detect a forbidden denominator","For ~P(x)=x^3-4x^2+px+2~, find p such that ~y^3P(2+1/y)~ has no cubic term.",
  e,start(3,1),3,"Set the leading coefficient equal to zero.",
  "The coefficient is ~P(2)=2p-6~.",
  "Hence ~p=3~, at which one original root is two.");
ask("Calculate an exact parameter sum","For roots r of ~x^3-4x^2+5x+2=0~, evaluate ~\\sum 1/(r-2)~.",
  e,start(5,1),"-1/4","The sum is ~-P'(2)/P(2)~.",
  "The values are ~P'(2)=12-16+5=1~ and ~P(2)=8-16+10+2=4~.",
  "This gives ~-1/4~.");
ask("Explain a sum that cannot occur","For ~p\\ne1~, can ~(5-p)/(p-1)~ equal negative one?",
  e,start(2,0),"No, the equation would require five to equal one","Cross multiply in the allowed domain.",
  "The equation becomes ~5-p=1-p~.",
  "Cancelling the variable gives ~5=1~, so no permitted parameter works.",["Yes, at zero","Yes, at one","Yes, at five","No, the equation would require five to equal one"]);

section("Choose the shortest valid route",undefined,7,[28,29,30],
  "Begin with the requested result. A sum often needs only two coefficients. An equation needs every position and every coefficient. A relationship among roots can determine missing data before any substitution. State the domain and use a second method to check the answer.",
  ["Combine two deductions","For ~x^3-4x^2-7x+10=0~, the old sum is four, pair sum negative seven and product negative ten. The three pair products have equation ~y^3+7y^2-40y-100=0~. Their square sum is ~(-7)^2-2(-40)=129~. Their reciprocal sum is ~-40/100=-2/5~. The old roots ~-2,1,5~ give products ~-2,-10,5~, confirming both results."]);
ask("Exit · complete a cubic","A monic cubic has roots in arithmetic progression. Their sum is nine and their pair sum is 23. Find the constant.",
  a,start(3,0),-15,"Use the mean and the gap.",
  "The mean is three and the gap satisfies ~27-d^2=23~.",
  "The roots are one, three and five. Their product is 15, so the constant is ~-15~.");
ask("Exit · look one stage further","The pair products of three roots have monic equation ~y^3+7y^2-40y-100=0~. Find the sum of their squares.",
  b,start(5,1),129,"Use the first two coefficient ratios.",
  "The sum is ~-7~ and the pair sum is ~-40~.",
  "The result is ~(-7)^2-2(-40)=129~.");
ask("Exit · recover the reciprocal sum","The three pair products are roots of ~y^3+7y^2-40y-100=0~. Find the sum of their reciprocals.",
  c,start(0,0),"-2/5","The product is non-zero.",
  "Divide the pair sum ~-40~ by the product 100.",
  "This gives ~-40/100=-2/5~.");

export const fp1RootsMixedDeck=assemble(advancedLessons.find(l=>l.id==="fp1RootsMixed")!,groups,cards,{model:a,seed:start(2,0)},{
  hook:"How can you turn a question about a pair of roots into a substitution involving just one root?",
  objective:"Select and combine coefficient relations, transformations and domain checks to solve multi-part problems.",
  success:"I can justify the choice of method and verify the resulting equation or sum without relying on a numerical approximation.",
  codes:"9231 Further Pure Mathematics 1 · 1.1 Roots of polynomial equations · Mixed problems",
  homework:"The cubic ~x^3-12x^2+44x+k=0~ has three real roots in arithmetic progression. Find k. Form the monic equation whose roots are the three pair sums. Then find the sum of the reciprocals of those pair sums after subtracting one from each.",
  examples,notes:[
    ["Progression","Express the three roots using a middle value and a gap."],
    ["Pairs","Omit one position at a time and use the other two."],
    ["Fractions","Check every divisor before combining terms."],
    ["Composition","Give each intermediate variable a separate name."],
    ["Parameter","Check the candidate value in the original restriction."]
  ]
});
