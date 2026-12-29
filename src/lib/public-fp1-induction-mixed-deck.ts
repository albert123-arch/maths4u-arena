import {advancedLessons} from "./public-advanced-lessons";
import type {FP1InductionMixedModel} from "./public-fp1-induction-mixed-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<FP1InductionMixedModel>();
const a="fp1ProofTrialFit",b="fp1ProofUpdateMod",c="fp1ProofLowerEntry",d="fp1ProofSecondProduct",e="fp1ProofGapUpdate";
const start=(...v:number[])=>[...v,0];

section("Challenge the pattern",undefined,10,[1,2,4],
  "Let ~S_n=\\sum_{r=1}^n r2^{r-1}~ for positive integers n. The values 1, 5 and 17 suggest looking at ~(S_n-1)/2^n~. A successful trial gives a conjecture. To establish it, prove the starting value and explain why the rule survives adding the next term.",
  ["Prove the weighted sum","Claim ~S_n=(n-1)2^n+1~. At one both sides give one. Assume this for an arbitrary positive k. Adding the next term gives ~S_{k+1}=(k-1)2^k+1+(k+1)2^k=k2^{k+1}+1~. This is the required formula at ~k+1~, proving it for all positive integers."]);
ask("Expose the simple pattern","The first three partial sums of ~r2^{r-1}~ are ~S_1=1,S_2=5,S_3=17~. Give the first three values of ~(S_n-1)/2^n~ in order.",
  a,start(3,0),[0,1,2],"Subtract one before dividing.",
  "The first two values are ~0/2=0~ and ~4/4=1~.",
  "The third is ~16/8=2~, suggesting ~n-1~.","ordered");
ask("Find a counterexample","A second candidate for ~S_n=(n-1)2^n+1~ adds ~(n-1)(n-2)(n-3)~ to this expression. At which smallest positive integer n do the candidates differ?",
  a,start(4,1),4,"Look for the first index where all three factors are non-zero.",
  "The added product is zero at one, two and three.",
  "At four the product is ~3(2)(1)=6~, so this is the first disagreement.");
ask("Check the fourth sum","For ~S_n=\\sum_{r=1}^n r2^{r-1}~, use ~S_3=17~ to calculate ~S_4~ by direct addition.",
  a,start(4,0),49,"Substitute four into the summand.",
  "The new term is ~4(2^3)=32~.",
  "Adding this to 17 gives 49.");
ask("Complete the induction step","Assume ~S_k=(k-1)2^k+1~ for the sum of ~r2^{r-1}~ from one to k. After adding the next term, write ~S_{k+1}=ck2^k+1~. Find c.",
  a,start(5,0),2,"Express the added term using the existing power of two.",
  "The next term is ~(k+1)2^k~. The two coefficients add to ~(k-1)+(k+1)=2k~.",
  "Thus ~c=2~, and the result is ~k2^{k+1}+1~.");
ask("Use the proved identity","Given ~\\sum_{r=1}^n r2^{r-1}=(n-1)2^n+1~, find ~\\sum_{r=1}^6 r2^r~.",
  a,start(6,0),642,"Compare corresponding summands.",
  "The required sum is twice the known one.",
  "At six this gives ~2(5(64)+1)=642~.");

section("Connect a recurrence to divisibility",undefined,10,[6,7,9,10],
  "Suppose ~u_0=2~ and ~u_{n+1}=3u_n+4~. The terms 2, 10, 34 and 106 all leave remainder two on division by eight. Try proving that observation directly. Then use the update to explain a second pattern in the differences.",
  ["Keep the remainder fixed","At zero, ~u_0=8(0)+2~. Assume ~u_k=8m+2~ for an integer m and an arbitrary non-negative k. Then ~u_{k+1}=3(8m+2)+4=8(3m+1)+2~. The new multiplier is an integer, so induction proves the remainder claim. Hence ~u_{k+1}-u_k=8(2m+1)~ is an odd multiple of eight."]);
ask("Generate evidence","With ~u_0=2~ and ~u_{n+1}=3u_n+4~, find ~u_2~ and the remainder when it is divided by eight, in that order.",
  b,start(2,0),[34,2],"Apply the update twice.",
  "The first two updates give ~u_1=10~ and ~u_2=34~.",
  "Since ~34=8(4)+2~, the remainder is two.","ordered");
ask("State the hypothesis precisely","To prove ~8\\mid(u_n-2)~ by induction, which statement is the useful hypothesis at an arbitrary non-negative k?",
  b,start(4,0),"The term is eight times an integer plus two","Translate the divisibility condition at the current index.",
  "The statement means ~u_k-2=8m~ for an integer m.",
  "Rearrange to ~u_k=8m+2~. Evenness alone would allow other remainders.",["The term is even","The term is eight times an integer plus two","The term is eight times an integer","The term at the next index leaves remainder two"]);
ask("Find the next integer multiplier","Given ~u_k=8m+2~ and ~u_{k+1}=3u_k+4~, the next term is ~8(3m+c)+2~. Determine c.",
  b,start(3,0),1,"Separate the required remainder two.",
  "Substitution gives ~24m+10=24m+8+2~.",
  "Factor eight from the first two terms. This gives ~c=1~.");
ask("Deduce a stronger restriction","If ~u_{k+1}-u_k=8(2m+1)~ for integer m, what is the remainder of this difference on division by 16?",
  b,start(5,0),8,"Expand the brackets.",
  "The expression is ~16m+8~.",
  "The remainder is eight. The difference is never divisible by 16.");
ask("Change the base case","For ~v_0=3~ and ~v_{n+1}=3v_n+4~, give the remainders of ~v_1~ and ~v_2~ on division by eight, in order.",
  b,start(1,1),[5,3],"Use the same update with the new start.",
  "We obtain ~v_1=13~ and ~v_2=43~.",
  "Since ~13=8+5~ and ~43=40+3~, the remainders are five and three.","ordered");

section("Use a changing sign in a matrix",undefined,11,[11,12,14,15],
  "Let ~A=\\begin{pmatrix}2&0\\\\3&-1\\end{pmatrix}~. Its diagonal powers are straightforward, but the lower left entries begin 3, 3, 9 and 15. Compare each with the difference between the two diagonal entries at the same power.",
  ["Prove all four entries together","Claim ~A^n=\\begin{pmatrix}2^n&0\\\\2^n-(-1)^n&(-1)^n\\end{pmatrix}~. At zero this is the identity. Assume the formula at any non-negative k. In ~A^kA~ the top row is ~(2^{k+1},0)~ and the lower right entry is ~(-1)^{k+1}~. The lower left is ~2(2^k-(-1)^k)+3(-1)^k=2^{k+1}-(-1)^{k+1}~. The claim follows by induction."]);
ask("Try the first product","For ~A=\\begin{pmatrix}2&0\\\\3&-1\\end{pmatrix}~, find the lower row of ~A^2~ in order.",
  c,start(1,0),[3,1],"Multiply the bottom row by each column.",
  "The lower left is ~3(2)+(-1)(3)=3~.",
  "The lower right is ~3(0)+(-1)(-1)=1~.","ordered");
ask("Make a conjecture","The diagonal entries of ~A^n~ are ~2^n~ and ~(-1)^n~. For ~n=1,2,3~ the lower left entries are 3, 3 and 9. If the lower left entry is always the first diagonal entry minus the second, predict its value at four.",
  c,start(2,0),15,"Use the sign for an even power.",
  "The two diagonal entries are 16 and one.",
  "Their difference is 15. The induction step still has to confirm the pattern.");
ask("Explain a sign change","With ~A=\\begin{pmatrix}2&0\\\\3&-1\\end{pmatrix}~, the lower right entry of ~A^k~ is ~(-1)^k~. Which number multiplies this entry in forming the lower right entry of ~A^kA~?",
  c,start(3,1),-1,"Use the second column of A.",
  "The dot product uses zero times the lower left entry and negative one times the lower right entry.",
  "This multiplies ~(-1)^k~ by ~-1~, giving ~(-1)^{k+1}~.");
ask("Collect the alternating terms","The new lower left entry is ~2(2^k-(-1)^k)+3(-1)^k~. Write it as ~2^{k+1}+c(-1)^k~. Find c.",
  c,start(4,0),1,"Collect the two contributions to the sign term.",
  "Their coefficients are negative two and positive three.",
  "The sum is one. Then ~(+1)(-1)^k=-(-1)^{k+1}~ gives the target form.");
ask("Apply the matrix result","For ~A^n=\\begin{pmatrix}2^n&0\\\\2^n-(-1)^n&(-1)^n\\end{pmatrix}~, calculate the second component of ~A^5\\begin{pmatrix}2\\\\3\\end{pmatrix}~.",
  c,start(5,0),63,"Use the second row of the fifth power.",
  "At power five the lower row is ~(33,-1)~.",
  "The second component is ~33(2)-3=63~.");

section("Prove a pattern in a product",undefined,10,[16,17,19],
  "Let ~f(x)=(x-1)^2 e^x~ and define ~P_n~ by ~f^{(n)}(x)=P_n(x)e^x~. The product rule gives ~P_{n+1}=P_n+P'_n~. Write ~y=x-1~. The first polynomials are ~y^2~, ~y^2+2y~ and ~y^2+4y+2~.",
  ["Follow two coefficients","Claim ~P_n=y^2+2ny+n(n-1)~. At zero this gives ~y^2~. Assume the claim at any non-negative k. Since ~\\mathrm dy/\\mathrm dx=1~, the derivative is ~2y+2k~. Adding this gives ~P_{k+1}=y^2+2(k+1)y+k(k+1)~. Thus the identity holds by induction, and at ~x=1~ it gives ~f^{(n)}(1)=n(n-1)e~."]);
ask("Form the update","For ~f^{(n)}(x)=P_n(x)e^x~, which expression gives the polynomial in the next derivative?",
  d,start(1,0),"The polynomial plus its derivative","Differentiate both factors in turn.",
  "We obtain ~P'_ne^x+P_ne^x~.",
  "Factor out the exponential to leave ~P_n+P'_n~.",["The square of the polynomial","The derivative of the polynomial alone","The polynomial times its derivative","The polynomial plus its derivative"]);
ask("Predict a linear coefficient","Let ~y=x-1~ and ~P_2=y^2+4y+2~. Use ~P_3=P_2+P'_2~ to find the coefficient of y in ~P_3~.",
  d,start(2,1),6,"The derivative of y with respect to x is one.",
  "Differentiate to get ~P'_2=2y+4~.",
  "The coefficient of y becomes ~4+2=6~.");
ask("Identify the next constant","For ~P_k=y^2+2ky+k(k-1)~ and ~y=x-1~, use ~P_{k+1}=P_k+P'_k~ at ~k=4~. Find the new constant term in powers of y.",
  d,start(4,1),20,"Only the linear term contributes a constant on differentiation.",
  "The current constant is ~4(3)=12~. The derivative contributes eight.",
  "The next constant is ~12+8=20~.");
ask("Use a convenient input","Given ~f^{(n)}(x)=((x-1)^2+2n(x-1)+n(n-1))e^x~, find ~f^{(5)}(1)/e~.",
  d,start(5,1),20,"At one, two terms in the polynomial vanish.",
  "The remaining factor is ~n(n-1)=5(4)~.",
  "Cancelling the exponential gives 20.");
ask("Check a different input","For ~f^{(n)}(x)=((x-1)^2+2n(x-1)+n(n-1))e^x~, evaluate ~f^{(3)}(0)~.",
  d,start(3,0),1,"At zero the shifted variable is negative one.",
  "The polynomial becomes ~1-6+6=1~.",
  "Since ~e^0=1~, the derivative also equals one.");

section("Use a bound to prove monotonicity",undefined,12,[21,22,24,26],
  "Define ~a_1=4~ and ~a_{n+1}=5-6/a_n~. Direct evaluation suggests a decrease towards three. First show that no term reaches or crosses three. Only then use signs to decide whether the terms decrease.",
  ["Prove and then use the bound","Since ~a_1=4>3~, the base holds. If ~a_k>3~ for any positive k, then ~a_{k+1}-3=2(a_k-3)/a_k>0~. Induction proves ~a_n>3~. Now ~a_{k+1}-a_k=-(a_k-2)(a_k-3)/a_k<0~. Hence the sequence is strictly decreasing, with three as a lower bound."]);
ask("Compute a first gap","Given ~a_1=4~ and ~a_{n+1}=5-6/a_n~, find ~a_2-3~ as a fraction.",
  e,start(1,0),"1/2","Apply the recurrence before subtracting three.",
  "We get ~a_2=5-6/4=7/2~.",
  "The gap is ~7/2-3=1/2~.");
ask("Preserve the lower bound","For ~a_{k+1}=5-6/a_k~, write ~a_{k+1}-3=c(a_k-3)/a_k~. Find c.",
  e,start(2,0),2,"Put both terms over the current input.",
  "We obtain ~2-6/a_k=(2a_k-6)/a_k~.",
  "Factor the numerator to give ~c=2~.");
ask("Check the denominator","Assume ~a_k>3~. Why is ~2(a_k-3)/a_k~ strictly positive?",
  e,start(3,0),"Both numerator and denominator are strictly positive","Use the hypothesis twice.",
  "It implies both ~a_k-3>0~ and ~a_k>0~.",
  "A positive numerator divided by a positive denominator is positive.",["The numerator is smaller than the denominator","All fractions are positive","Both numerator and denominator are strictly positive","The expression is a square"]);
ask("Factor the change","For ~a_{k+1}=5-6/a_k~, write ~a_{k+1}-a_k=-(a_k-p)(a_k-q)/a_k~ where ~p<q~. Find p and q in order.",
  e,start(4,0),[2,3],"Combine the three terms over the denominator.",
  "Taking out a minus sign leaves ~a_k^2-5a_k+6~ in brackets.",
  "Its factors are ~a_k-2~ and ~a_k-3~, so the ordered values are 2 and 3.","ordered");
ask("Use the proved bound","If all terms satisfy ~a_k>3~ and ~a_{k+1}-a_k=-(a_k-2)(a_k-3)/a_k~, how does the sequence behave?",
  e,start(5,0),"It decreases strictly","Determine the sign of each factor.",
  "Both factors in brackets and the denominator are positive.",
  "The leading minus sign makes the whole change negative, so each term is smaller than the previous one.",["It increases strictly","It decreases strictly","It is constant","It alternates about three"]);
ask("Test a changed start","Start instead at ~a_1=5/2~ with ~a_{n+1}=5-6/a_n~. Find ~a_2-a_1~ exactly.",
  e,start(1,1),"1/10","Calculate the second term as a fraction.",
  "It is ~5-12/5=13/5~.",
  "The first change is ~13/5-5/2=1/10~, so the earlier decreasing conclusion cannot be reused.");
ask("Establish a new interval","If ~2<a_k<3~ and ~a_{k+1}=5-6/a_k~, which pair of bounds follows for the next term?",
  e,start(2,1),"Strictly between two and three","Compare the next term with each endpoint separately.",
  "We have ~a_{k+1}-2=3(a_k-2)/a_k>0~.",
  "Also ~a_{k+1}-3=2(a_k-3)/a_k<0~. The next term stays strictly between two and three.",["Strictly between two and three","Strictly above three","Strictly below two","Equal to three"]);

section("Finish a linked argument",undefined,7,[28,29,30],
  "In a multi-part question, identify exactly which result from the earlier part is needed. State its range before using it. Test a new conjecture at the first permitted index and include the algebra that connects arbitrary consecutive cases.",
  ["Recover a sum from its differences","For ~S_n=(n-1)2^n+1~, subtract to find ~S_{k+1}-S_k=k2^{k+1}-(k-1)2^k=(k+1)2^k~. Together with ~S_1=1~, this verifies the proposed formula for the weighted sum by induction. Subtracting two such sums now gives the total over any shorter interval."]);
ask("Exit · use the earlier result","Given ~S_n=\\sum_{r=1}^n r2^{r-1}=(n-1)2^n+1~, find ~\\sum_{r=4}^5 r2^{r-1}~.",
  a,start(5,0),112,"Remove the terms up to and including index three.",
  "The required sum is ~S_5-S_3~.",
  "It equals ~129-17=112~.");
ask("Exit · carry an integer through","Suppose ~u_k=8m+2~ and ~u_{k+1}=3u_k+4~. If ~m=13~, find ~(u_{k+1}-2)/8~.",
  b,start(3,0),40,"Use the new integer multiplier from the induction step.",
  "It is ~3m+1~.",
  "At thirteen this is ~3(13)+1=40~.");
ask("Exit · recover the sign","A matrix power has lower left entry ~2^n-(-1)^n~. Find the entry at the sixth power.",
  c,start(6,0),63,"Check the parity before subtracting.",
  "The sign term is positive one because six is even.",
  "The entry is ~64-1=63~.");

export const fp1InductionMixedDeck=assemble(advancedLessons.find(l=>l.id==="fp1InductionMixed")!,groups,cards,{model:a,seed:start(3,0)},{
  hook:"How can two formulas agree on every trial you made and still give different predictions at the next index?",
  objective:"Choose and justify an induction step, then use the proved statement to solve a related problem.",
  success:"I can challenge a conjecture, prove all required cases and use the established result without assuming more than it says.",
  codes:"9231 Further Pure Mathematics 1 · 1.7 Proof by induction · Conjectures and linked problems",
  homework:"Let ~w_0=1~ and ~w_{n+1}=3w_n+6~. Generate the next three terms and use the ratios of ~w_n+3~ to conjecture a formula. Prove the formula by induction. Hence show that every term leaves remainder one on division by eight.",
  examples,notes:[
    ["Trials","A counterexample disproves a formula. Agreement in a few cases suggests a conjecture."],
    ["Starting index","Test the first case required by the statement."],
    ["Update","Match the operation to the sum, recurrence, matrix or derivative."],
    ["Signs","Prove the bound before using it to determine a direction of change."],
    ["Deduction","Identify the exact earlier result and show how it answers the next part."]
  ]
});
