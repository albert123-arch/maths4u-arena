import {advancedLessons} from "./public-advanced-lessons";
import type {P1BinomialParametersModel} from "./public-p1-binomial-parameters-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<P1BinomialParametersModel>();
const fit="p1ParameterFit",both="p1SignPair",zero="p1KeepZero",power="p1IntegerPower",pair="p1PairAudit";
const start=(...v:number[])=>[...v,0];


section("Turn a coefficient into an equation",undefined,9,[1,3,4],
  "Let ~c_r~ mean the coefficient of ~x^r~. For ~(a+kx)^n~, the constant is ~c_0=a^n~ and ~c_1=na^{n-1}k~. For higher powers use ~c_r=\\binom nr a^{n-r}k^r~ when ~0\\le r\\le n~. Find the full coefficient before equating it to the given number. Unless restricted, parameters are real and n is a positive integer.",
  ["One unknown in two contributions","In ~(1+3x)(2+kx)^4~, the linear coefficient is ~32k+3(16)~. If it equals 112, solve ~32k+48=112~ to get ~k=2~. The original product then gives ~64+48=112~."]);
ask("Recover a signed multiplier","The coefficient of x in ~(2+kx)^4~ is ~-96~. Find k.",
  fit,start(1,1,0),-3,"Choose the variable part once. How many factors of 2 remain?",
  "The linear term is ~\\binom41 2^3kx=32kx~. Equate ~32k=-96~.",
  "Division gives ~k=-3~. The expansion of ~(2-3x)^4~ has linear coefficient ~4(8)(-3)=-96~.");
ask("An odd power of the parameter","The cubic coefficient in ~(1+kx)^5~ is 80. Find the real value of k.",
  fit,start(-2,2,0),2,"The factor k occurs three times in a contribution to the cube.",
  "The coefficient equation is ~\\binom53 k^3=80~, so ~k^3=8~.",
  "The real cube root is 2. With ~k=2~ the coefficient is ~10(2^3)=80~. The negative candidate gives the opposite sign.");
ask("Between two plotted candidates","In ~(3+kx)^3~, the coefficient of x is 18. Give the exact k, even if it lies between two integer trials.",
  fit,start(1,3,0),"2/3","The dots are integer samples. The parameter is real.",
  "The linear coefficient is ~3(3^2)k=27k~. Solve ~27k=18~.",
  "The exact value is ~18/27=2/3~. Multiplying ~27(2/3)~ gives 18, between the outputs at 0 and 1.");
ask("Include the outside x","In ~(1-2x)(1+kx)^6~, the linear coefficient is 16. Determine k.",
  fit,start(2,4,0),3,"Both ways of making a first power are needed.",
  "The inner row starts ~1+6kx~. The outside term ~-2x~ multiplies the constant, giving ~6k-2=16~.",
  "Then ~6k=18~ and ~k=3~. The two contributions are 18 and ~-2~, totalling 16.");
ask("Rebuild the next coefficient","In ~(1+x)(2+kx)^3~, the linear coefficient is ~-4~. Give k followed by the quadratic coefficient of the full product.",
  fit,start(1,5,0),[-1,-6],"The outside x multiplies the inner constant first and the inner linear term next.",
  "The first coefficient is ~12k+8=-4~, so ~k=-1~. The cube now starts ~8-12x+6x^2~.",
  "For degree two, the products give ~6-12=-6~. The linear check is ~-12+8=-4~. The pair is ~-1,-6~.","ordered");

section("Preserve both square-root branches",undefined,10,[6,7,9,10],
  "An even power gives the same value for opposite signs. Solve the equation first, then use any sign condition or extra coefficient. A positive square gives two real candidates, a zero square gives one and a negative square gives none. Keep each candidate beside its own reconstructed coefficients.",
  ["An extra coefficient selects one sign","For ~(1+kx)^4~, suppose ~c_2=54~. Then ~6k^2=54~ gives ~k=-3~ or ~k=3~. Their linear coefficients are ~-12~ and 12 respectively. If the linear coefficient is negative, only ~k=-3~ remains."]);
ask("Find both real values","The coefficient of ~x^2~ in ~(1+kx)^6~ equals 60. Give every possible k.",
  both,start(2,1,0),[-2,2],"Solve for the square first. The condition gives no sign for the parameter.",
  "Choosing two variable entries gives ~\\binom62 k^2=60~, hence ~15k^2=60~ and ~k^2=4~.",
  "Both ~-2~ and 2 give ~15(4)=60~. Their linear coefficients differ, but neither is restricted.");
ask("Use the sign of another term","For ~(2+kx)^5~, the quadratic coefficient is 720 and the linear coefficient is negative. Give k followed by the linear coefficient.",
  both,start(3,2,2),[-3,-240],"The linear coefficient has the same sign as k.",
  "The equation ~\\binom52 2^3k^2=720~ gives ~80k^2=720~ and ~k=\\pm3~.",
  "The linear coefficient is ~5(2^4)k=80k~. Only ~k=-3~ makes it negative, giving ~-240~.","ordered");
ask("Take a fourth root carefully","The coefficient of ~x^4~ in ~(1+kx)^5~ is 80. Which real values of k are possible?",
  both,start(-2,3,0),[-2,2],"Take a square root twice, remembering that a real square cannot be negative.",
  "Here ~5k^4=80~, so ~k^4=16~. Since ~k^2\\ge0~, it follows that ~k^2=4~.",
  "This gives ~k=-2~ or ~k=2~. Each fourth power equals 16, giving the required coefficient.");
ask("Count the distinct solutions","How many distinct real values of k make the quadratic coefficient in ~(3+kx)^3~ equal to zero?",
  both,start(1,4,0),1,"Two coincident roots represent one value.",
  "The quadratic coefficient is ~\\binom32 3k^2=9k^2~. The equation ~9k^2=0~ gives ~k=0~.",
  "With this value the expression is the constant 27. There is exactly one distinct real solution.");
ask("Diagnose an impossible observation","A proposed expansion of ~(1+kx)^4~ has quadratic coefficient ~-24~. Select every correct statement for real k.",
  both,start(-2,5,0),"The equation is ~6k^2=-24~.|There is no real solution.","Raising a negative multiplier to an even power gives a non-negative result.",
  "The quadratic coefficient is ~6k^2~. The stated value would require ~k^2=-4~.",
  "No real square is negative. The trials ~k=2~ and ~k=-2~ both give positive 24.",
  ["The equation is ~6k^2=-24~.","The answer is ~k=-2~.","Both signs of 2 work.","There is no real solution."]);

section("Factor before cancelling",undefined,10,[11,12,15],
  "When two coefficients involve k, move all terms to one side and factor. Dividing by k assumes ~k\\ne0~ and can lose a solution. Compare the exact conditions ~c_2=mc_1~ and ~c_2/c_1=m~. The ratio requires ~c_1\\ne0~, while the equality can hold when both coefficients vanish.",
  ["Equality or ratio?","In ~(1+kx)^4~, the condition ~c_2=3c_1~ gives ~6k^2=12k~, hence ~6k(k-2)=0~. The solutions are 0 and 2. If instead ~c_2/c_1=3~, then ~4k\\ne0~ and only 2 survives."]);
ask("Do not lose a root","In ~(1+kx)^5~, the coefficient of ~x^2~ is four times the coefficient of x. Find all real k.",
  zero,start(0,1,0),[0,2],"Keep a possible common factor until the equation is in factored form.",
  "The condition is ~10k^2=4(5k)~. Rearrange to ~10k(k-2)=0~.",
  "At ~k=0~ both coefficients vanish. At ~k=2~ they are 40 and 10. Both 0 and 2 satisfy the original equality.");
ask("Now a quotient is given","For ~(1+kx)^5~, the quadratic coefficient divided by the linear coefficient equals 4. Find k.",
  zero,start(0,1,1),2,"Write the restriction before simplifying the ratio.",
  "The denominator ~5k~ must be non-zero. Therefore ~10k^2/(5k)=2k~ is a valid simplification.",
  "Solving ~2k=4~ gives ~k=2~. It gives ~40/10=4~. Zero would give an invalid quotient.");
ask("Allow a negative multiple","In ~(2+kx)^4~, the quadratic coefficient is minus three times the linear coefficient. Find every real k.",
  zero,start(-2,2,0),[-4,0],"The two coefficients have different powers of the constant 2.",
  "The condition is ~24k^2=-3(32k)~, or ~24k(k+4)=0~.",
  "The roots are ~-4~ and 0. At ~-4~ the coefficients are 384 and ~-128~, and at 0 both vanish.");
ask("A fractional branch","In ~(1+kx)^5~, the coefficient of ~x^2~ equals three times the coefficient of x. Find all real k.",
  zero,start(1,6,0),[0,"3/2"],"The integer trials miss a branch between 1 and 2. Use exact algebra.",
  "Write ~10k^2=15k~ and factor to give ~5k(2k-3)=0~.",
  "The roots are 0 and ~3/2~. For the latter ~c_2=45/2~ and ~3c_1=3(15/2)=45/2~. Zero satisfies the equality too.");
ask("A condition on the degree","Suppose ~(1+kx)^7~ has degree seven and its quadratic coefficient is minus three times its linear coefficient. Find k.",
  zero,start(0,4,1),-1,"Use the leading term to interpret the condition on degree.",
  "The equation ~21k^2=-21k~ becomes ~21k(k+1)=0~. It suggests ~k=0~ or ~k=-1~.",
  "The leading coefficient is ~k^7~. Zero would leave a constant. With ~k=-1~, the degree is seven and ~21=-3(-7)~.");

section("Recover a positive integer exponent",undefined,11,[16,18,19,20],
  "For ~(1+kx)^n~, the linear coefficient is ~nk~. The quadratic coefficient is ~n(n-1)k^2/2~, also zero at ~n=1~ when the row ends early. Keep only positive integers for n. When checking a missing integer, show why no value outside the tested range can work.",
  ["Reject a negative exponent","In ~(1+2x)^n~, let ~c_2=84~. Solve ~2n(n-1)=84~, so ~(n-7)(n+6)=0~. The allowed exponent is 7. Its quadratic coefficient is ~\\binom72 2^2=84~ and its linear coefficient is 14."]);
ask("One positive integer","In ~(1+x)^n~, the coefficient of ~x^2~ is 36. Find the positive integer n.",
  power,start(8,1,0),9,"Multiply the coefficient equation by two before factoring.",
  "From ~n(n-1)/2=36~ obtain ~n^2-n-72=0~, hence ~(n-9)(n+8)=0~.",
  "Discard ~-8~. The choice ~n=9~ gives ~9(8)/2=36~.");
ask("Include the square of the multiplier","For positive integer n, the coefficient of ~x^2~ in ~(1+2x)^n~ is 60. Give n followed by the linear coefficient.",
  power,start(5,2,0),[6,12],"The factor from two variable entries is four.",
  "Solve ~2n(n-1)=60~, giving ~(n-6)(n+5)=0~. Only ~n=6~ is positive.",
  "This gives ~c_1=6(2)=12~ and ~c_2=15(4)=60~. The requested pair is ~6,12~.","ordered");
ask("A negative inner entry","The quadratic coefficient of ~(1-3x)^n~ is 90. Find the linear coefficient for the allowed positive integer n.",
  power,start(5,3,0),-15,"The square removes the negative sign. The first power preserves it.",
  "Solve ~9n(n-1)/2=90~, or ~(n-5)(n+4)=0~. Hence ~n=5~.",
  "The coefficient of x is ~5(-3)=-15~. Checking the square gives ~10(9)=90~.");
ask("Rule out every integer","How many positive integers n make the coefficient of ~x^2~ in ~(1+x)^n~ equal to 26?",
  power,start(7,4,0),0,"Find neighbouring outputs and prove the sequence keeps increasing.",
  "At ~n=7~ and ~n=8~ the quadratic coefficients are 21 and 28. The target 26 is strictly between them.",
  "Moving from n to ~n+1~ adds ~n(n+1)/2-n(n-1)/2=n>0~. No other integer can reach 26, so the count is zero.");
ask("A missing square is information","In ~(1-2x)^n~, n is a positive integer and the quadratic coefficient is zero. Find n.",
  power,start(2,5,0),1,"A first power ends before the square. Include it among the candidates.",
  "The condition ~2n(n-1)=0~ gives 0 or 1 for n.",
  "Only 1 is positive. Direct expansion gives ~1-2x~, which indeed has no quadratic term.");

section("Keep parameter pairs together",undefined,14,[21,23,24,27],
  "For ~(a+bx)^n~, use ~a^n~ for the constant and ~na^{n-1}b~ for the linear coefficient. For every possible a, solve for its corresponding b. When a could be zero, check that case before division. Substitute each full pair into both original conditions. The grid samples integers, while the algebra decides all real cases.",
  ["Two signs, two pairs","If ~(a+bx)^2~ starts ~4+12x~, then ~a=2~ or ~a=-2~. Solve ~2ab=12~ for each sign. The pairs are ~(2,3)~ and ~(-2,-3)~. Both give ~b^2=9~, whereas mixing the signs would give the wrong linear term."]);
ask("Select every linked pair","The expansion of ~(a+bx)^4~ starts ~16+96x~. Select all possible real pairs ~(a,b)~.",
  pair,start(2,1,3),"~(2,3)~|~(-2,-3)~","Find a from the constant. Use that same signed a in the linear coefficient.",
  "Solve ~a^4=16~ to get ~a=2~ or ~a=-2~. The linear condition is ~4a^3b=96~.",
  "With ~a=2~ this gives ~32b=96~, so ~b=3~. With ~a=-2~ it gives ~-32b=96~, so ~b=-3~. Only the paired signs work.",
  ["~(2,3)~","~(2,-3)~","~(-2,3)~","~(-2,-3)~"]);
ask("A unique coefficient from two pairs","For real a and b, ~(a+bx)^4~ starts ~16+96x~. Find the coefficient of ~x^2~.",
  pair,start(-2,1,-3),216,"Try reversing the signs of both entries. Which quantities are unchanged?",
  "The equations ~a^4=16~ and ~4a^3b=96~ give ~(2,3)~ and ~(-2,-3)~.",
  "Both pairs have ~a^2=4~ and ~b^2=9~. Thus ~\\binom42 a^2b^2=6(4)(9)=216~.");
ask("A negative constant in a cube","The constant and linear terms in ~(a+bx)^3~ are ~-8~ and ~36x~. Give a and b in that order.",
  pair,start(-2,3,-3),[-2,3],"The cube fixes the sign of a. The linear coefficient contains its square.",
  "The equation ~a^3=-8~ gives ~a=-2~. Then ~3a^2b=36~ becomes ~12b=36~.",
  "Hence ~b=3~. Directly ~(-2)^3=-8~ and ~3(-2)^2(3)=36~, so the pair is ~-2,3~.","ordered");
ask("Test an extra observation","It is claimed that ~(a+bx)^4~ has constant 1, linear coefficient ~-8~ and quadratic coefficient 20. How many real pairs satisfy all three claims?",
  pair,start(1,2,-2),0,"The grid checks the first two conditions. Calculate the square for both surviving pairs.",
  "From ~a^4=1~ and ~4a^3b=-8~, the pairs are ~(1,-2)~ and ~(-1,2)~.",
  "Both give ~6a^2b^2=6(1)(4)=24~. Neither gives 20, so the number of pairs is zero.");
ask("A zero linear coefficient","For real a and b, ~(a+bx)^6~ has constant term 1 and no linear term. Select every possible pair.",
  pair,start(1,4,1),"~(-1,0)~|~(1,0)~","Test whether the constant allows a to vanish.",
  "Since ~a^6=1~, we have ~a=\\pm1~. The condition ~6a^5b=0~ therefore forces ~b=0~.",
  "Both ~(-1,0)~ and ~(1,0)~ produce the constant 1. The pairs with ~a=0~ fail the constant condition.",
  ["~(-1,0)~","~(1,0)~","~(0,1)~","~(0,-1)~"]);
ask("Apply an inequality to a pair","The square ~(a+bx)^2~ begins ~9-24x~. Given ~a<0~, give a followed by b.",
  pair,start(3,5,-4),[-3,4],"The extra condition selects the sign of a before you solve for b.",
  "From ~a^2=9~ and ~a<0~, take ~a=-3~. Now ~2ab=-24~ gives ~-6b=-24~.",
  "Thus ~b=4~. Check ~(-3+4x)^2=9-24x+16x^2~, which has the required first terms.","ordered");
ask("A fifth power reconstruction","The expansion of ~(a+bx)^5~ starts ~32-80x~. Give b followed by the coefficient of ~x^2~.",
  pair,start(2,6,1),[-1,80],"The constant fixes a uniquely. Use the signed linear coefficient before finding the quadratic one.",
  "From ~a^5=32~, get ~a=2~. The equation ~5(2^4)b=-80~ gives ~b=-1~.",
  "Then ~\\binom52 a^3b^2=10(8)(1)=80~. The requested pair is ~-1,80~.","ordered");

section("Exit check",undefined,6,[28,29,30],
  "Reconstruct a coefficient for every retained solution. Distinguish a sign restriction from a non-zero restriction, and check the exponent against the stated domain.",
  ["A final check of a ratio","For ~(1+kx)^3~, the ratio ~c_2/c_1=3k^2/(3k)~ equals k only for ~k\\ne0~. If the required ratio is 2, then ~k=2~ gives ~12/6=2~. A zero trial has no such ratio."]);
ask("A negative cube","In ~(1+kx)^5~, the coefficient of ~x^3~ is ~-270~. Find the real k.",
  fit,start(3,6,0),-3,"An odd power keeps the sign of its base.",
  "The coefficient equation is ~10k^3=-270~, which gives ~k^3=-27~.",
  "The real solution is ~k=-3~. Check ~10(-3)^3=-270~.");
ask("All branches of an equality","In ~(1+kx)^3~, the quadratic coefficient is three times the linear coefficient. Give every real k.",
  zero,start(1,3,0),[0,3],"The condition is an equality, so test zero.",
  "Use ~3k^2=3(3k)~. Factoring gives ~3k(k-3)=0~.",
  "At 0 both sides are zero. At 3 the coefficients are 27 and 9, with ~27=3(9)~. Both roots work.");
ask("Recover n and verify the sign","For positive integer n, the coefficient of ~x^2~ in ~(1+3x)^n~ is 252. Give n and the linear coefficient, in that order.",
  power,start(6,6,0),[8,24],"Divide by the square of 3 before solving for n.",
  "From ~9n(n-1)/2=252~ obtain ~n(n-1)=56~. Thus ~(n-8)(n+7)=0~ and the positive solution is 8.",
  "The linear coefficient is ~8(3)=24~. The quadratic check gives ~\\binom82(9)=252~.","ordered");

export const p1BinomialParametersDeck=assemble(advancedLessons.find(l=>l.id==="p1BinomialParameters")!,groups,cards,{model:fit,seed:start(1,1,0)},{
  hook:"A quadratic coefficient fits two opposite signs. Can the linear term tell you which one was used?",
  objective:"Recover unknown constants and positive integer exponents from coefficient data without losing any allowed case.",
  success:"I can explain when zero is allowed, keep signs paired and test each solution in the original expansion.",
  codes:"9709 P1 · 1.6 Series · Unknown parameters",
  homework:"Find every real k for which the quadratic coefficient in ~(1+kx)^6~ equals five times the linear one. Find the positive integer n if the quadratic coefficient of ~(1-2x)^n~ is 144. Find all real pairs if ~(a+bx)^4~ begins ~81-216x~ and check their quadratic coefficients.",
  examples,notes:[
    ["Translate","For ~(a+kx)^n~, the first coefficients are ~a^n~ and ~na^{n-1}k~."],
    ["Signs","An even power can leave two opposite signs. Test both against every condition."],
    ["Zero","Factor an equality before cancelling. Check denominators in a ratio."],
    ["Exponent","Keep n a positive integer. An absent square can mean ~n=1~."],
    ["Rebuild","Substitute each complete pair back into the original coefficients."]
  ]
});
