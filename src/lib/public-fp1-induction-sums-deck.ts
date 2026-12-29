import {advancedLessons} from "./public-advanced-lessons";
import type {FP1InductionSumsModel} from "./public-fp1-induction-sums-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<FP1InductionSumsModel>();
const a="fp1ProofNewTerm",b="fp1ProofLower",c="fp1ProofCollect",d="fp1ProofFactorial",e="fp1ProofFractions";
const start=(...v:number[])=>[...v,0];

section("Add one term to the assumed sum",undefined,10,[1,2,4],
  "If ~S_n=\\sum_{r=a}^n u_r~ and the claim is ~S_n=F(n)~, check ~S_a=F(a)~ first. Assume ~S_k=F(k)~ for an arbitrary integer ~k\\ge a~. Use the definition ~S_{k+1}=S_k+u_{k+1}~ and show that ~F(k)+u_{k+1}=F(k+1)~.",
  ["An arithmetic sum","Prove ~\\sum_{r=1}^n(4r-1)=n(2n+1)~ for positive n. At one both sides equal three. Assume the formula at an arbitrary positive k. Adding ~4(k+1)-1=4k+3~ gives ~k(2k+1)+4k+3=2k^2+5k+3=(k+1)(2k+3)~. This is the required next expression, completing the induction."]);
ask("Identify the new addend","A sum ends with the term ~4k-1~. For ~k=3~, find the next term of this arithmetic sequence.",
  a,start(3,0),15,"Replace k by its successor.",
  "The next addend is ~4(k+1)-1~.",
  "With ~k=3~ this gives ~16-1=15~.");
ask("Distinguish a sum from a term","For ~S_n=\\sum_{r=1}^n(4r-1)~, assume ~S_k=k(2k+1)~. At ~k=3~, what number does the hypothesis substitute for ~S_k~?",
  a,start(3,0),21,"Use the proposed expression for the entire sum.",
  "Substitute three into ~k(2k+1)~.",
  "This gives ~3(7)=21~, which includes the first three terms.");
ask("Diagnose an update error","A student adds ~4k-1~ to ~S_k~ instead of ~4(k+1)-1~. By how much is the new sum too small?",
  a,start(3,1),4,"Compare the two candidate addends.",
  "The difference is ~(4k+3)-(4k-1)~.",
  "This simplifies to four for every k.");
ask("Prepare the next target","If ~F(n)=n(2n+1)~, write ~F(k+1)=(k+1)(2k+c)~. Determine c.",
  a,start(5,0),3,"Substitute in the second factor too.",
  "We need ~2(k+1)+1~.",
  "Expanding gives ~2k+3~, so ~c=3~.");
ask("Finish a quadratic step","Update the assumed sum ~k(2k+1)~ by adding ~4k+3~. What is the coefficient of k in the expanded result?",
  a,start(5,0),5,"Separate quadratic and linear terms.",
  "The expansion is ~2k^2+k+4k+3~.",
  "The linear coefficient is five. This matches ~(k+1)(2k+3)~.");

section("Respect the lower limit",undefined,10,[6,7,9,10],
  "A summation starting at three has just one term when ~n=3~. Omitting a constant from a proposed formula may leave the difference ~F(k+1)-F(k)~ unchanged. The base case distinguishes two formulas with identical increments.",
  ["Begin at three","Prove ~\\sum_{r=3}^n r=n(n+1)/2-3~ for ~n\\ge3~. At three, both sides equal three. Assume the formula at an arbitrary ~k\\ge3~. Adding ~k+1~ gives ~k(k+1)/2-3+(k+1)=(k+1)(k+2)/2-3~. By induction the formula holds throughout the stated range."]);
ask("Check the actual first sum","For ~S_n=\\sum_{r=3}^n r~, what is ~S_3~?",
  b,start(3,0),3,"Compare the upper and lower limits.",
  "Both limits are three, so just one addend occurs.",
  "That addend is three.");
ask("Recover a missing constant","The formula ~\\sum_{r=3}^n r=n(n+1)/2-c~ holds for every integer ~n\\ge3~. Find c from the base case.",
  b,start(3,0),3,"Set n equal to the lower limit.",
  "The left side is three. The right side is ~6-c~.",
  "Hence ~c=3~.");
ask("Identify a persistent error","At ~n=5~, how much larger is ~n(n+1)/2~ than ~\\sum_{r=3}^n r~?",
  b,start(5,1),3,"List the terms counted in only one expression.",
  "The formula counts 1 and 2 as well as 3, 4 and 5.",
  "Its excess is ~1+2=3~.");
ask("Challenge a false proof","A learner proves the correct increment but uses ~F(n)=n(n+1)/2~ for a sum starting at three. Why does the proof fail?",
  b,start(6,1),"The proposed expression fails the base case","Compare the two sides at the first allowable index.",
  "At three the proposed expression is six and the sum is three.",
  "Adding the same next term to both preserves the error. The base case fails.",["The next addend should be three","An induction cannot start at three","The proposed expression fails the base case","A sum cannot have a constant correction"]);
ask("Preserve a correction","Assume ~\\sum_{r=3}^k r=k(k+1)/2-3~. Use the induction step at ~k=6~ to calculate the sum through seven.",
  b,start(6,0),25,"The lower limit is fixed.",
  "Through six the sum is ~6(7)/2-3=18~.",
  "Add seven to obtain 25, agreeing with ~7(8)/2-3~.");

section("Keep useful factors visible",undefined,11,[11,12,14,15],
  "When both the assumed sum and the new term contain a product, factor it before expanding. Taking out a common denominator changes the multiplier left by the new term. Write the target at ~k+1~ so that you know which factor is needed.",
  ["Products of neighbours","Prove ~\\sum_{r=1}^n r(r+1)=n(n+1)(n+2)/3~ for positive n. At one both sides equal two. Assume the formula at an arbitrary positive k. The new term is ~(k+1)(k+2)~. The updated sum is ~\\frac{(k+1)(k+2)}3(k+3)~, the formula at ~k+1~. This proves the identity by induction."]);
ask("Test a product at the base","For ~\\sum_{r=1}^n r(r+1)~, what value must the proposed expression give at one?",
  c,start(2,0),2,"Only the first term is present.",
  "It equals ~1(1+1)~.",
  "This is two, matching ~1(2)(3)/3~.");
ask("Update both factors","The summand is ~r(r+1)~. For ~k=2~, what term is added to pass from ~S_k~ to ~S_{k+1}~?",
  c,start(2,0),12,"Increase the index in both factors.",
  "The term is ~(k+1)(k+2)~.",
  "At two this gives ~3(4)=12~.");
ask("Choose a multiplier","Factor ~\\frac{(k+1)(k+2)}3~ out of the new term ~(k+1)(k+2)~. What multiplier remains?",
  c,start(4,0),3,"Divide the new term by the proposed factor.",
  "The two products cancel.",
  "Dividing by one third leaves three.");
ask("Repair the bracket","An attempted step for ~\\sum r(r+1)~ gives ~\\frac{(k+1)(k+2)}3(k+1)~. By how much must the final bracket increase to reach the target at ~k+1~?",
  c,start(5,1),2,"Compare with the product of three consecutive integers.",
  "The target ends with the bracket ~k+3~.",
  "The missing amount is ~(k+3)-(k+1)=2~.");
ask("Verify the updated product","Given ~S_k=k(k+1)(k+2)/3~, add ~(k+1)(k+2)~ at ~k=5~. What is the new sum?",
  c,start(5,0),112,"Calculate both contributions.",
  "The assumed sum is ~5(6)(7)/3=70~. The new term is 42.",
  "The result is ~112=6(7)(8)/3~.");

section("Handle a factorial summand",undefined,10,[16,17,19],
  "Recall ~m!=1\\cdot2\\cdots m~ for a positive integer m, so ~(m+1)!=(m+1)m!~. In the term ~r\\,r!~, the multiplier and the factorial both depend on r. Update both, then factor the common factorial.",
  ["A sum ending one below a factorial","Prove ~\\sum_{r=1}^n r\\,r!=(n+1)!-1~. The base is ~1=2!-1~. Assuming the formula for an arbitrary positive k and adding the next term gives ~(k+1)!-1+(k+1)(k+1)!=(k+2)(k+1)!-1=(k+2)!-1~. This is the required result for the successor, completing the induction."]);
ask("Evaluate the new factorial term","For the summand ~r\\,r!~, evaluate the new term when moving from index three to four.",
  d,start(3,0),96,"Both appearances of the index change.",
  "The required term is ~4(4!)~.",
  "Since ~4!=24~, the addend equals 96.");
ask("Update the full factorial sum","Assume ~S_k=(k+1)!-1~ for ~S_k=\\sum_{r=1}^k r\\,r!~. Use the next term at ~k=3~ to find ~S_4~.",
  d,start(3,0),119,"Retain the subtraction of one.",
  "We have ~S_3=4!-1=23~.",
  "Add ~4(4!)=96~ to obtain ~119=5!-1~.");
ask("Measure a factorial error","At ~k=3~ the term ~(k+1)k!~ is used in place of ~(k+1)(k+1)!~. By how much is the update too small?",
  d,start(3,1),72,"Compare the two addends alone.",
  "The incorrect addend is ~4(6)=24~ and the correct one is ~4(24)=96~.",
  "The shortfall is ~96-24=72~.");
ask("Find the common factorial coefficient","Write ~(k+1)!+(k+1)(k+1)!~ as ~(k+c)(k+1)!~. Determine c.",
  d,start(4,0),2,"Factor out the whole factorial.",
  "The coefficients remaining are one and ~k+1~.",
  "Their sum is ~k+2~, so ~c=2~.");
ask("Explain the last equality","Which identity turns ~(k+2)(k+1)!-1~ into the claim at the next index?",
  d,start(6,0),"The next factorial is its index times the preceding factorial","Use the definition of factorial.",
  "The expression ~(k+2)!~ is the product from one through ~k+2~.",
  "The last factor is ~k+2~ and the preceding product is ~(k+1)!~. The subtraction of one remains.",["The next factorial is its index times the preceding factorial","Factorials distribute across addition","Successive factorials differ by one","A factorial equals the square of its index"]);

section("Align denominators before cancelling",undefined,12,[21,22,24,26],
  "To prove a sum of fractions, use a common denominator for the known sum and the new term. Keep each denominator factored. After combining numerators, look for a factor shared by the entire numerator and denominator.",
  ["An identity with shifted factors","Prove ~\\sum_{r=1}^n 1/((r+1)(r+2))=n/(2(n+2))~. At one both sides equal ~1/6~. Assume it at any positive k. Adding ~1/((k+2)(k+3))~ gives ~\\frac{k(k+3)+2}{2(k+2)(k+3)}~. Since ~k(k+3)+2=(k+1)(k+2)~, the sum becomes ~\\frac{k+1}{2(k+3)}~. This proves the identity for all positive integers."]);
ask("Substitute the next index","For ~\\sum_{r=1}^n1/((r+1)(r+2))~, what fraction is added when k increases from two to three?",
  e,start(2,0),"1/20","Use r equal to three in the summand.",
  "The denominator is ~(3+1)(3+2)=20~.",
  "The new addend is ~1/20~.");
ask("Build a denominator","For ~k=2~, evaluate the common denominator ~2(k+2)(k+3)~ used to combine ~k/(2(k+2))~ and ~1/((k+2)(k+3))~.",
  e,start(2,0),40,"Keep the factor two.",
  "The factors become 2, 4 and 5.",
  "Their product is 40.");
ask("Restore the numerator","Rewrite ~1/((k+2)(k+3))~ with denominator ~2(k+2)(k+3)~. Which numerator is required?",
  e,start(3,1),2,"The denominator has been doubled.",
  "The value of the fraction must stay fixed.",
  "Multiplying numerator and denominator by two gives numerator two.");
ask("Find the updated numerator","After adding the new term in the fraction proof, the numerator is ~k(k+3)+2~. Evaluate it at ~k=3~.",
  e,start(3,0),20,"Use the product before adding two.",
  "At three the numerator is ~3(6)+2~.",
  "This equals 20, matching ~4(5)~.");
ask("Determine the factorisation","For all k, ~k(k+3)+2=(k+1)(k+c)~. Find c.",
  e,start(4,0),2,"Compare the constant terms.",
  "The left side has constant two and the right side has constant c.",
  "Thus ~c=2~. Both expansions now give ~k^2+3k+2~.");
ask("Cancel a common factor","For ~k=4~, simplify ~\\frac{(k+1)(k+2)}{2(k+2)(k+3)}~ to an exact fraction.",
  e,start(4,0),"5/14","Cancel the complete common factor.",
  "After cancellation the value is ~(k+1)/(2(k+3))~.",
  "Substitute four to obtain ~5/14~.");
ask("Check the direction of change","The proposed partial sum is ~F(n)=n/(2(n+2))~. Find ~F(6)-F(5)~ exactly.",
  e,start(5,0),"1/56","The change should equal the term with index six.",
  "Calculate ~6/16-5/14=3/8-5/14~.",
  "The difference is ~(21-20)/56=1/56~.");

section("Write the argument as a proof",undefined,7,[28,29,30],
  "Close the argument by stating the base, the range of the arbitrary index, the implication proved and the resulting conclusion. As a separate check, subtract successive proposed totals. That difference should equal the new summand everywhere in the range.",
  ["Check the difference","For ~F(n)=n/(2(n+2))~, subtract ~F(k)~ from ~F(k+1)~. The numerator over ~2(k+2)(k+3)~ is ~(k+1)(k+2)-k(k+3)=2~. Hence the change is ~1/((k+2)(k+3))~, exactly the next summand. Together with ~F(1)=1/6~ this establishes the identity by induction."]);
ask("Exit · verify the first value","For ~F(n)=n/(2(n+2))~, find the value used as the base in a proof starting at one.",
  e,start(1,0),"1/6","Use the first permitted positive integer.",
  "Putting ~n=1~ gives ~1/(2(1+2))~.",
  "The first value is ~1/6~.");
ask("Exit · identify the obligation","For the claim ~S_n=F(n)~, where ~S_n=\\sum_{r=1}^n u_r~, which statement remains to be shown after assuming the claim at an arbitrary positive k?",
  e,start(4,0),"The assumed total plus the next term equals the next target","Use the definition of the sum at the next index.",
  "It gives ~S_{k+1}=S_k+u_{k+1}~.",
  "Apply the hypothesis and show ~F(k)+u_{k+1}=F(k+1)~.",["The next term equals the old sum","The assumed total plus the next term equals the next target","The old sum is zero","The first case implies the second without any further work"]);
ask("Exit · check a general difference","When subtracting ~k/(2(k+2))~ from ~(k+1)/(2(k+3))~, what numerator is obtained over ~2(k+2)(k+3)~?",
  e,start(6,0),2,"Expand the products in the numerator.",
  "They give ~k^2+3k+2~ and ~k^2+3k~.",
  "The difference is two. Cancelling the two gives the required next term.");

export const fp1InductionSumsDeck=assemble(advancedLessons.find(l=>l.id==="fp1InductionSums")!,groups,cards,{model:a,seed:start(3,0)},{
  hook:"How can two proposed sums have exactly the same next term while only one formula is correct?",
  objective:"Prove summation identities by induction with a fixed lower limit and a correctly factored new term.",
  success:"I can distinguish the summand from a partial sum and convert the updated expression to the precise next target.",
  codes:"9231 Further Pure Mathematics 1 · 1.7 Proof by induction · Summations",
  homework:"For integers ~n\\ge2~, consider ~S_n=\\sum_{r=2}^n(6r-2)~. Calculate the first three sums. Prove ~S_n=3n^2+n-4~ by induction. Explain why omitting the final four would leave the step intact but invalidate the proof.",
  examples,notes:[
    ["First index","Substitute the actual lower limit into both sides."],
    ["Update","Keep the earlier sum and add the summand evaluated at the next index."],
    ["Factoring","Look for the factors in the target before expanding."],
    ["Factorial","Update both the multiplier and the factorial when the index changes."],
    ["Fractions","Put both terms over a common denominator before cancelling."]
  ]
});
