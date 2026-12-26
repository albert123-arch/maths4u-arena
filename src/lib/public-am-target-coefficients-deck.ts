import {additionalLessons} from "./public-additional-lessons";
import type {AmTargetCoefficientsModel} from "./public-am-target-coefficients-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<AmTargetCoefficientsModel>();
const index="amTermIndex",up="amWeightTarget",down="amReverseTarget",gap="amSkippedTarget",join="amCollectTarget";
const start=(...v:number[])=>[...v,0];

section("Which term do you need?",undefined,9,[1,3,4],
  "Write ~(a+b)^n~ in ascending powers of b. To make ~b^r~, choose b from r brackets. The remaining ~n-r~ supply a. There are ~{}^nC_r~ ways to choose those positions. Hence ~T_{r+1}={}^nC_r a^{n-r}b^r~ for integers ~0\\le r\\le n~. The first term uses no b at all, so its column is zero.",
  ["The fifth term of a sixth power","The fifth position has ~r=4~. For ~(a+b)^6~ take four b choices and two a choices. This gives ~T_5={}^6C_4a^2b^4=15a^2b^4~. Check that the two exponents add to six."]);
ask("Read a term number","In ~(a+b)^7~, in ascending powers of b, which column r gives the fourth term? Enter r and the power of a, in that order.",index,start(7,3),[3,4],
  "Write down the powers of b for the first four terms.","The powers of b are 0, 1, 2, 3. Thus the fourth term uses ~r=3~.",
  "Four brackets remain for a since ~7-3=4~. The term is ~35a^4b^3~.","ordered");
ask("Find the last position","In ~(a+b)^8~, with powers of b increasing, give the position of ~b^8~ and its coefficient.",index,start(8,8),[9,1],
  "The position counts from one. The column counts from zero.","All eight choices must be b. That is column 8 and position ~8+1=9~.",
  "Only one choice pattern works, so ~{}^8C_8=1~.","ordered");
ask("Reconstruct a term","Which is the third term of ~(p+q)^5~ when the powers of q increase?",index,start(5,2),"~10p^3q^2~",
  "The first term is the one containing no q.","The third term has two factors of q and three of p. There are ~{}^5C_2=10~ choices.",
  "It is ~10p^3q^2~. The expression ~10p^2q^3~ is one position later.",
  ["~5p^4q~","~10p^2q^3~","~10p^3q^2~","~5p^3q^2~"]);
ask("Check the degree","Select all products that occur with a non-zero coefficient in ~(a+b)^6~.",index,start(6,5),"~a^6~|~a^3b^3~|~ab^5~",
  "Each bracket supplies exactly one letter.","The exponents must be non-negative integers adding to 6. The pairs (6, 0), (3, 3) and (1, 5) work.",
  "Their coefficients are 1, 20 and 6. The product ~a^4b^3~ has degree seven, so it cannot occur.",
  ["~a^6~","~a^4b^3~","~a^3b^3~","~ab^5~"]);
ask("Reverse the search","The product ~a^2b^5~ appears in ~(a+b)^n~. Give n, the position in ascending powers of b and the coefficient.",index,start(7,5),[7,6,21],
  "Use the total degree to determine the power of the original bracket.","There are ~2+5=7~ factors. Five b choices mean the sixth position.",
  "Choose the two positions for a in ~7\\times6/2=21~ ways. The required term is ~21a^2b^5~.","ordered");

section("Keep both multipliers",undefined,11,[6,7,9,11],
  "A coefficient is the number multiplying a specified power. In ~(a+bx)^n~ the power of x is r. To find its coefficient, calculate ~{}^nC_r a^{n-r}b^r~. Keep a minus sign inside the powered bracket. State just the number when asked for a coefficient.",
  ["Keep the sign with the multiplier","For ~x^3~ in ~(2-3x)^5~, use three copies of ~-3x~ and two of 2. The coefficient is ~{}^5C_3\\times2^2\\times(-3)^3=10\\times4\\times(-27)=-1080~. The term is ~-1080x^3~."]);
ask("Extract a single number","Find the coefficient of ~x^2~ in ~(1+3x)^6~.",up,start(6,2,1,3),135,
  "Find the number of pairs of brackets. Then square the 3.","Choose two brackets in ~{}^6C_2=15~ ways. Each selection contributes ~3^2x^2=9x^2~.",
  "The coefficient is ~15\\times9=135~. The other four factors are all 1.");
ask("Restore a missing factor","A learner gives ~{}^5C_2=10~ as the coefficient of ~x^2~ in ~(3+x)^5~. Enter the missing numerical factor and the correct coefficient.",up,start(5,2,3,1),[27,270],
  "After selecting two copies of x, what comes from the three remaining brackets?","The other three brackets supply ~3^3=27~. Each of the ten choices gives ~27x^2~.",
  "The coefficient is ~10\\times27=270~.","ordered");
ask("Choose the coefficient only","What is the coefficient of ~x^3~ in ~(1-2x)^7~?",up,start(7,3,1,-2),"~-280~",
  "An odd number of negative choices gives a negative product.","Three copies of ~-2x~ give ~-8x^3~. The number of choices is ~{}^7C_3=35~.",
  "Multiplying gives the term ~-280x^3~, whose coefficient is ~-280~.",
  ["~280~","~-280x^3~","~-280~","~-70~"]);
ask("Trace the three factors","In ~(2-3x)^4~, find the coefficient of ~x^2~. Give the combination count, the two powered numerical factors in bracket order, then the answer.",up,start(4,2,2,-3),[6,4,9,216],
  "Exactly two factors supply the x term.","There are ~{}^4C_2=6~ choices. The other factors give ~2^2=4~ and the two signed multipliers give ~(-3)^2=9~.",
  "The coefficient is ~6\\times4\\times9=216~. Both negative signs are needed.","ordered");
ask("Compare two powers","Find the coefficients of ~x^5~ and ~x^6~, in order, in ~(2-x)^6~.",up,start(6,5,2,-1),[-12,1],
  "Compare one remaining 2 with no remaining 2.","For the fifth power choose one 2 in six ways. This gives ~6\\times2\\times(-1)^5=-12~.",
  "For the sixth power there is just one pattern. Its multiplier is ~(-1)^6=1~.","ordered");
ask("Locate a late term","The terms of ~(3-2x)^7~ are written in ascending powers of x. Find the coefficient of the sixth term.",up,start(7,5,3,-2),-6048,
  "Turn the position into the number of x choices.","The sixth term uses ~r=5~. There are ~{}^7C_5=21~ choices for the five x terms.",
  "The multiplier is ~21\\times3^2\\times(-2)^5=21\\times9\\times(-32)=-6048~.");

section("When x comes first",undefined,9,[12,14,16],
  "In ~(ax+b)^n~ the column r still counts second choices. The power of x is now ~n-r~. To get ~x^k~, solve ~n-r=k~. Equivalently, put the constant first and choose the k positions carrying x. Both methods must give the same number.",
  ["Two ways to target a square","In ~(3x-2)^5~ solve ~5-r=2~. With ~r=3~ the multiplier is ~{}^5C_3\\times3^2\\times(-2)^3=-720~. In ~(-2+3x)^5~, choosing two copies of ~3x~ gives ~{}^5C_2\\times(-2)^3\\times3^2=-720~."]);
ask("Switch the order","For ~x^2~ in ~(2x+1)^6~, give the column r counting second choices, then the coefficient.",down,start(6,2,2,1),[4,60],
  "Six minus the column number must equal two.","Solve ~6-r=2~, giving ~r=4~. Choose four constants and two x terms.",
  "The coefficient is ~{}^6C_4\\times2^2\\times1^4=15\\times4=60~.","ordered");
ask("Check the sign at a high power","Find the coefficient of ~x^5~ in ~(x-3)^7~.",down,start(7,5,1,-3),189,
  "The exponent on the signed constant determines the sign.","Five copies of x leave two copies of ~-3~. There are ~{}^7C_2=21~ ways to place them.",
  "The coefficient is positive since ~21\\times(-3)^2=189~.");
ask("Diagnose a reversed column","To find the coefficient of ~x^3~ in ~(3x-1)^6~, one learner counts three constants. Would the same rule of setting r equal to the target power work for ~x^2~? Enter the correct r and coefficient for ~x^2~.",down,start(6,2,3,-1),[4,135],
  "For the middle term only, the two exponents happen to be equal.","No. For the square the first exponent must be 2, giving ~r=6-2=4~. The other four factors are constants.",
  "The coefficient is ~{}^6C_4\\times3^2\\times(-1)^4=135~. Choosing only two constants would give a fourth power.","ordered");
ask("Choose equivalent calculations","Select both calculations for the coefficient of ~x~ in ~(3x-2)^5~.",down,start(5,1,3,-2),"~{}^5C_4\\times3\\times(-2)^4~|~{}^5C_1\\times(-2)^4\\times3~",
  "You can choose the single x position or the four constant positions.","There is one factor ~3x~ and four factors ~-2~. Choose the four constants in ~{}^5C_4~ ways or the single x term in ~{}^5C_1~ ways.",
  "Both counts give five. The required coefficient is ~5\\times3\\times16=240~.",
  ["~{}^5C_4\\times3\\times(-2)^4~","~{}^5C_1\\times3^4\\times(-2)~","~{}^5C_1\\times(-2)^4\\times3~","~{}^5C_4\\times3\\times2~"]);
ask("Compare opposite ends","Find the coefficients of ~x^7~ and ~x~ in ~(2x-3)^8~, in that order.",down,start(8,7,2,-3),[-3072,-34992],
  "The powers of the signed constant are one and seven.","For ~x^7~, choose the one constant. This gives ~8\\times2^7\\times(-3)=-3072~.",
  "For ~x~, choose the one x term. This gives ~8\\times2\\times(-3)^7=-34992~.","ordered");

section("Test whether a power occurs",undefined,10,[17,18,19,21],
  "For ~(1+bx^m)^n~, each second choice adds m to the power of x. To target ~x^k~, solve ~mr=k~. The result must be an integer between zero and n. If there is no suitable column, the coefficient is zero.",
  ["Check for a gap first","The powers in ~(1-2x^3)^5~ are 0, 3, 6, 9, 12 and 15. The power 8 is missing. For ~x^9~, use ~3r=9~, so ~r=3~. Its coefficient is ~{}^5C_3(-2)^3=-80~."]);
ask("Jump in twos","Find the coefficient of ~x^6~ in ~(1+2x^2)^5~.",gap,start(5,6,2,2),80,
  "Each second choice contributes two to the exponent.","Solve ~2r=6~ to get three second choices. The other two brackets contribute 1.",
  "This gives ~{}^5C_3\\times2^3=10\\times8=80~.");
ask("Spot the gap","Find the coefficient of ~x^7~ in ~(1-3x^2)^6~.",gap,start(6,7,2,-3),0,
  "Check the exponent before using a combination.","The equation ~2r=7~ gives ~r=3.5~. A choice count must be a whole number.",
  "Every power is even, so no term contains ~x^7~. Its coefficient is zero.");
ask("Test both restrictions","Which listed powers have non-zero coefficients in ~(1+x^3)^4~?",gap,start(4,12,3,1),"~x^3~|~x^9~|~x^{12}~",
  "Test divisibility by three and check the largest available power.","The possible exponents are ~0,3,6,9,12~ because ~0\\le r\\le4~ and the exponent is ~3r~.",
  "Of the listed powers, 3, 9 and 12 work. The exponent 8 is between columns. The exponent 15 would require a fifth bracket.",
  ["~x^3~","~x^8~","~x^9~","~x^{12}~","~x^{15}~"]);
ask("Compare two step sizes","Find the coefficients of ~x^6~ in ~(1-2x^2)^4~ and ~(1-2x^3)^4~, in that order.",gap,start(4,6,2,-2),[-32,24],
  "Use the same target with two different exponent equations.","With steps of two use ~r=3~. This gives ~{}^4C_3(-2)^3=-32~.",
  "With steps of three use ~r=2~. This gives ~{}^4C_2(-2)^2=24~. The number of negative choices is now even.","ordered");
ask("Find a pair near the end","For ~(1-3x^3)^6~, give the coefficients of ~x^{15}~ and ~x^{18}~.",gap,start(6,15,3,-3),[-1458,729],
  "Divide each target exponent by three.","For 15 use five second choices. The coefficient is ~6\\times(-3)^5=-1458~.",
  "For 18 all six brackets supply the second term. This gives ~(-3)^6=729~.","ordered");

section("Combine two contributions",undefined,14,[22,23,25,27],
  "Let ~c_k~ be the coefficient of ~x^k~ in a polynomial P. In ~(u+vx)P~ there are two routes to ~x^k~. The constant gives ~uc_k~. The x term raises the power by one, so it gives ~vc_{k-1}~. Add the results. Treat any missing power of P as having coefficient zero.",
  ["A negative contribution can cancel part of another","For ~x^2~ in ~(2-x)(1+2x)^4~, the inner square coefficient is ~6\\times4=24~ and the linear coefficient is ~4\\times2=8~. The first route gives ~2\\times24=48~. The second gives ~-1\\times8=-8~. Together they give 40."]);
ask("Find the two source powers","To make ~x^4~ in ~(2+2x)(1+x)^6~, which inner exponents go with 2 and with ~2x~, respectively?",join,start(6,4,2,2,1),[4,3],
  "Add exponents when multiplying powers of x.","Multiplication by the constant 2 leaves the exponent unchanged. It needs the inner power four.",
  "Multiplication by ~2x~ increases the exponent by one. It needs the inner power three.","ordered");
ask("Add both routes","Find the coefficient of ~x^3~ in ~(1+2x)(1+x)^5~. Enter each contribution in outside bracket order, then the total.",join,start(5,3,1,2,1),[10,20,30],
  "Pair 1 with the cubic and ~2x~ with the square.","The cubic gives ~1\\times{}^5C_3=10~. The square gives ~2\\times{}^5C_2=20~.",
  "Adding the two products gives ~10+20=30~.","ordered");
ask("Carry two minus signs","Find the coefficient of ~x^2~ in ~(2-x)(1-2x)^5~.",join,start(5,2,2,-1,-2),90,
  "Write the signed inner linear coefficient before multiplying by the outside sign.","The inner square coefficient is ~10\\times4=40~. The inner linear coefficient is ~5(-2)=-10~.",
  "Use ~2\\times40+(-1)(-10)=90~. The two negatives in the second contribution give a positive product.");
ask("Make a term disappear","In ~(1-x)(1+x)^5~, give the contributions to ~x^3~ from 1 and ~-x~, then the resulting coefficient.",join,start(5,3,1,-1,1),[10,-10,0],
  "Both source terms exist. Check whether their contributions cancel.","The inner coefficients of the cube and square are both 10. Multiplying by the two outside terms gives 10 and ~-10~.",
  "The sum is zero. This missing power is caused by cancellation, even though both routes exist.","ordered");
ask("Go one beyond the inner degree","Find the coefficient of ~x^5~ in ~(2-2x)(1+2x)^4~.",join,start(4,5,2,-2,2),-32,
  "Only one outside term can raise a fourth power to a fifth power.","The inner polynomial has degree four. The outside constant therefore contributes zero to the fifth power.",
  "Multiply the leading inner term ~16x^4~ by ~-2x~ to get ~-32x^5~. Its coefficient is ~-32~.");
ask("Work backwards from a coefficient","In ~(2+px)(1-2x)^4~ the coefficient of ~x^3~ is ~-16~. Find p.",join,start(4,3,2,0,-2),2,
  "Keep p in the second contribution until the end.","The inner cubic and square coefficients are ~4(-2)^3=-32~ and ~6(-2)^2=24~. Hence ~-64+24p=-16~.",
  "Solving gives ~24p=48~, so ~p=2~. Substitute to check that ~-64+48=-16~.");

section("Exit check",undefined,7,[28,29,30],
  "Name the target power. Decide which part of each bracket supplies x and how much the exponent increases. Check every column is possible. Keep each sign attached to its factor and add every contribution to the same power.",
  ["Distinguish two reasons for zero","The coefficient of ~x^3~ in ~(1+x^2)^4~ vanishes because ~2r=3~ has no integer solution. In ~(1-x)(1+x)^3~ the coefficient of ~x^2~ also vanishes, this time because the two routes give ~3-3=0~."]);
ask("Exit · count from the correct end","In ~(2x-1)^7~, give the number of constant choices needed for ~x^4~, then its coefficient.",down,start(7,4,2,-1),[3,-560],
  "The number of constant choices is the difference between the degree and the target.","Use ~7-r=4~, so ~r=3~. The four remaining choices each supply ~2x~.",
  "The coefficient is ~{}^7C_3\\times2^4\\times(-1)^3=-560~.","ordered");
ask("Exit · check the exponent","Give the coefficients of ~x^8~ and ~x^9~ in ~(1-2x^3)^6~, in that order.",gap,start(6,8,3,-2),[0,-160],
  "Only exponents of the form ~3r~ can appear.","Eight is not divisible by three, so the first coefficient is zero. Nine requires ~r=3~.",
  "Choose three brackets from six. The second coefficient is ~20\\times(-2)^3=-160~.","ordered");
ask("Exit · assemble a product","Find the coefficient of ~x^4~ in ~(2-x)(1+2x)^5~. Give both signed contributions in order, then the total.",join,start(5,4,2,-1,2),[160,-80,80],
  "Use the inner fourth power with 2 and the inner cube with ~-x~.","The inside coefficients are ~{}^5C_4\\times2^4=80~ and ~{}^5C_3\\times2^3=80~.",
  "The two routes contribute ~2\\times80=160~ and ~-1\\times80=-80~. Their sum is 80.","ordered");

export const amTargetCoefficientsDeck=assemble(additionalLessons[42],groups,cards,{model:index,seed:start(6,4)},{
  hook:"Can you find the coefficient of ~x^5~ in ~(3-2x)^7~ without finding any other coefficient?",
  objective:"Use the general term to select a power, calculate its signed coefficient and combine contributions from a linear multiplier.",
  success:"I can justify the column I use, distinguish a term from its coefficient and explain why a power might be missing.",
  codes:"0606 · 12.2 · Selecting coefficients",
  homework:"Find the coefficient of ~x^3~ in ~(2x-3)^6~, then those of ~x^7~ and ~x^8~ in ~(1-2x^2)^5~. Finally choose p so the square term in ~(1+px)(1+2x)^5~ vanishes. Verify it by writing out just the two contributions.",
  examples,notes:[
    ["Position","In ascending powers of b, column r gives term ~r+1~ of ~(a+b)^n~."],
    ["General term","Use ~{}^nC_r a^{n-r}b^r~ with an integer ~0\\le r\\le n~."],
    ["Exponent","In ~(ax+b)^n~ the power of x is ~n-r~. In ~(1+bx^m)^n~ it is ~mr~."],
    ["Signs","Raise the entire numerical multiplier to its power."],
    ["Product","For ~(u+vx)P~, combine the inner coefficients as ~uc_k+vc_{k-1}~."]
  ]
});
