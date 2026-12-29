import {advancedLessons} from "./public-advanced-lessons";
import type {FP1InductionRecurrencesModel} from "./public-fp1-induction-recurrences-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<FP1InductionRecurrencesModel>();
const a="fp1ProofOrigin",b="fp1ProofShift",c="fp1ProofNegative",d="fp1ProofRatio",e="fp1ProofCoupled";
const start=(...v:number[])=>[...v,0];

section("Align the formula with the initial index",undefined,10,[1,2,4],
  "A recurrence gives a new term from earlier information. An explicit formula gives the term directly from its index. To prove a candidate ~u_n=F(n)~, check the initial condition, then substitute ~u_k=F(k)~ into the actual recurrence and derive ~F(k+1)~ for arbitrary k.",
  ["A square with an offset","Let ~u_0=4~ and ~u_{n+1}=u_n+2n+3~ for ~n\\ge0~. The first values are 4, 7, 12 and 19. Subtracting three suggests ~u_n=(n+1)^2+3~. At zero this gives four. Assuming the formula for arbitrary ~k\\ge0~ gives ~u_{k+1}=(k+1)^2+3+2k+3=(k+2)^2+3~. This proves the conjecture by induction."]);
ask("Find the first update","For ~u_0=4~ and ~u_{n+1}=u_n+2n+3~, what is ~u_1~?",
  a,start(0,0),7,"The current index for the first update is zero.",
  "Substitute ~n=0~ into the increment.",
  "The new term is ~4+0+3=7~.");
ask("Identify a candidate pattern","The first four values of a sequence from index zero are 4, 7, 12 and 19. Subtracting a constant gives the first four positive squares. Find that constant.",
  a,start(2,0),3,"Compare the values with 1, 4, 9 and 16.",
  "The differences are ~4-1,7-4,12-9,19-16~.",
  "All four differences equal three. This suggests a conjecture.");
ask("Reject an index shift","A recurrence starts with ~u_0=4~. By how much does the incorrect formula ~u_n=(n+2)^2+3~ exceed this initial value at zero?",
  a,start(0,1),3,"Use the specified index instead of the position in a written list.",
  "At zero the expression gives ~2^2+3~.",
  "It gives seven, exceeding four by three. The formula fails the base case.");
ask("Collect the terms in the induction step","Assume ~u_k=(k+1)^2+3~. For ~u_{k+1}=u_k+2k+3~, the expanded next term is ~k^2+4k+c~. Find c.",
  a,start(3,0),7,"Keep every constant when expanding.",
  "The expression is ~k^2+2k+1+3+2k+3~.",
  "The constants total seven. This agrees with ~(k+2)^2+3~.");
ask("Use the proved expression","Given the proved formula ~u_n=(n+1)^2+3~, find ~u_5~.",
  a,start(5,0),39,"Use five throughout the formula.",
  "The shifted index is six.",
  "The term is ~6^2+3=39~.");

section("Find a fixed point and shift the sequence",undefined,10,[6,7,9,10],
  "For ~u_{n+1}=au_n+b~, a fixed point L satisfies ~L=aL+b~. Subtraction gives ~u_{n+1}-L=a(u_n-L)~. If the first index is one, the shifted sequence has formula ~(u_1-L)a^{n-1}~. Use this to conjecture the formula and then prove it by induction.",
  ["Doubling above a fixed value","Let ~u_1=5~ and ~u_{n+1}=2u_n-3~. The fixed point is three. Subtracting three gives 2, 4, 8 and 16. Conjecture ~u_n=3+2^n~. At one it gives five. Assuming it at any positive k gives ~u_{k+1}=2(3+2^k)-3=3+2^{k+1}~. Thus it holds for all positive n."]);
ask("Find a fixed point","Solve for the fixed value L of ~u_{n+1}=2u_n-3~.",
  b,start(3,0),3,"A fixed value is unchanged by the update.",
  "Set ~L=2L-3~.",
  "Subtracting L from both sides gives ~L=3~.");
ask("Read a shifted value","Let ~u_1=5~ and ~u_{n+1}=2u_n-3~. If ~w_n=u_n-3~, find ~w_3~.",
  b,start(3,1),8,"Shift the initial term before doubling.",
  "We have ~w_1=2~ and ~w_{n+1}=2w_n~.",
  "Two doublings give ~w_3=8~.");
ask("Recover the ratio","For ~w_n=u_n-3~ and ~u_{n+1}=2u_n-3~, determine the constant c satisfying ~w_{n+1}=cw_n~ for all starting values.",
  b,start(4,1),2,"Subtract three from the recurrence.",
  "The right side becomes ~2u_n-6~.",
  "Factor to obtain ~2(u_n-3)=2w_n~, giving two.");
ask("Preserve an initial condition","For ~u_1=5~ and ~u_{n+1}=2u_n-3~, write the conjecture as ~u_n=3+C2^{n-1}~. Find C.",
  b,start(5,0),2,"Evaluate the proposed formula at one.",
  "The exponent at the first index is zero.",
  "We get ~5=3+C~, so ~C=2~.");
ask("Confirm the next case","Suppose ~u_k=3+2^k~ for ~u_{k+1}=2u_k-3~. Which operation justifies replacing the old term in the recurrence?",
  b,start(6,0),"Apply the inductive hypothesis at k","Keep the proof direction clear.",
  "The recurrence gives the next term from the old one.",
  "Only the expression at k is being assumed. Substitution and algebra give ~3+2^{k+1}~.",["Apply the inductive hypothesis at k","Assume the formula at the next index","Use only the first three numerical terms","Divide the entire recurrence by k"]);

section("Keep the sign of a multiplier",undefined,11,[11,12,14,15],
  "For a negative multiplier, the signed deviation from a fixed point can change sign each time. Parentheses matter. The expression ~(-2)^n~ alternates signs, while ~-2^n~ is negative at every non-negative integer index. Test an odd and an even index before writing the proof.",
  ["Alternating about three","Let ~v_0=4~ and ~v_{n+1}=9-2v_n~. The deviations from three start at 1, −2, 4 and −8. Conjecture ~v_n=3+(-2)^n~. Its base is ~3+1=4~. Assuming it for arbitrary ~k\\ge0~, we get ~9-2(3+(-2)^k)=3+(-2)^{k+1}~. This proves the formula for all non-negative indices."]);
ask("Track the sign","For ~v_0=4~ and ~v_{n+1}=9-2v_n~, find ~v_3~.",
  c,start(3,0),-5,"Update one term at a time.",
  "The first two updates give ~v_1=1~ and ~v_2=7~.",
  "Then ~v_3=9-14=-5~.");
ask("Find a missed sign","The proposed rule ~v_n=3+2^n~ is tested against ~v_0=4~, ~v_{n+1}=9-2v_n~. Find the first index where it fails.",
  c,start(1,1),1,"The base value is correct.",
  "The proposed rule gives five at one, but the recurrence gives one.",
  "The earliest mismatch is index one.");
ask("Find the centre of alternation","For ~v_{n+1}=9-2v_n~, determine the fixed value L.",
  c,start(4,0),3,"Replace both terms by the same value.",
  "Solving ~L=9-2L~ gives ~3L=9~.",
  "Hence the fixed value is three.");
ask("Identify a signed ratio","For ~v_{n+1}=9-2v_n~, write ~v_{n+1}-3=c(v_n-3)~. Find c.",
  c,start(5,0),-2,"Subtract the fixed point first.",
  "The left side becomes ~6-2v_n~.",
  "Factoring gives ~-2(v_n-3)~, so the ratio is minus two.");
ask("Explain an accidental match","A learner replaces ~3+(-2)^n~ by ~3+2^n~. At which non-negative indices will the formulas still agree?",
  c,start(6,1),"All even indices including zero","Compare the powers of minus two and positive two.",
  "The sign factor is ~(-1)^n~.",
  "That factor is one at exactly the even indices, including zero.",["Only odd indices","All even indices including zero","Every positive index","No index"]);

section("Check a rational recurrence",undefined,10,[16,17,19],
  "A rational update requires non-zero denominators. Substitute the hypothesis as a complete fraction. Multiply numerator and denominator by the same non-zero expression to clear the small fractions. Check that the resulting expression matches the new index.",
  ["A fraction approaching one","Let ~u_1=1/2~ and ~u_{n+1}=1/(2-u_n)~. The next terms are ~2/3~ and ~3/4~. The claim ~u_n=n/(n+1)~ holds at one. For arbitrary positive k assume the formula. Then ~2-u_k=(k+2)/(k+1)>0~. Taking the reciprocal gives ~u_{k+1}=(k+1)/(k+2)~, establishing the next case and the formula for all positive n."]);
ask("Use the reciprocal update","If ~u_3=3/4~ and ~u_{n+1}=1/(2-u_n)~, find ~u_4~.",
  d,start(3,0),"4/5","Calculate the denominator first.",
  "The denominator is ~2-3/4=5/4~.",
  "Taking its reciprocal gives ~4/5~.");
ask("Check the forbidden value","Which value of ~u_k~ would make the update ~u_{k+1}=1/(2-u_k)~ undefined?",
  d,start(2,0),2,"Set the denominator equal to zero.",
  "The equation is ~2-u_k=0~.",
  "The forbidden value is two. The proposed terms ~k/(k+1)~ stay below one.");
ask("Restore the factor of two","For ~u_k=k/(k+1)~, multiply the numerator and denominator of ~1/(2-u_k)~ by ~k+1~. What is the resulting denominator at ~k=3~?",
  d,start(3,1),5,"Multiply the constant two by the full factor.",
  "The denominator becomes ~2(k+1)-k=k+2~.",
  "At three this gives five. Omitting the two would give one.");
ask("Find the next target","For the conjecture ~u_n=n/(n+1)~, calculate ~u_{k+1}~ from the formula when ~k=5~.",
  d,start(5,0),"6/7","Increase both index occurrences.",
  "The next expression is ~(k+1)/(k+2)~.",
  "Substitution gives ~6/7~.");
ask("Prove a denominator stays positive","Which statement about ~2-k/(k+1)~ is true for every positive integer k?",
  d,start(6,0),"It is greater than one","Use a single denominator.",
  "The numerator is ~2(k+1)-k=k+2~.",
  "Since ~k+2>k+1>0~, the fraction exceeds one. In particular the update has a positive denominator.",["It is zero","It is negative","It is between zero and one","It is greater than one"]);

section("Carry two consecutive cases",undefined,12,[21,22,24,26],
  "If an update uses two preceding terms, a natural hypothesis is a pair of consecutive formulas. Prove both starting cases. Show that a correct pair at k and ~k+1~ produces a correct pair at ~k+1~ and ~k+2~. This is induction on the statement about a pair.",
  ["Squares from a second difference","Let ~w_1=1~, ~w_2=4~ and ~w_{n+2}=2w_{n+1}-w_n+2~. The first pair agrees with the squares. For arbitrary positive k assume ~w_k=k^2~ and ~w_{k+1}=(k+1)^2~. Then ~w_{k+2}=2(k+1)^2-k^2+2=(k+2)^2~. The shifted pair is proved, so ~w_n=n^2~ for all positive integers."]);
ask("Generate two more terms","Given ~w_1=1~, ~w_2=4~ and ~w_{n+2}=2w_{n+1}-w_n+2~, find ~w_3~ and ~w_4~ in that order.",
  e,start(4,0),[9,16],"Keep track of which of the preceding terms is doubled.",
  "First ~w_3=2(4)-1+2=9~.",
  "Next ~w_4=2(9)-4+2=16~.","ordered");
ask("State the base pair","To prove ~w_n=n^2~ by induction on consecutive pairs starting at index one, which two values must be verified in order?",
  e,start(2,0),[1,4],"The first pair consists of indices one and two.",
  "The proposed values are ~1^2~ and ~2^2~.",
  "Both must agree with the starting data 1 and 4.","ordered");
ask("Expand the shifted square","Write ~2(k+1)^2-k^2+2=k^2+ck+4~. Find c.",
  e,start(3,0),4,"Expand the squared bracket first.",
  "We have ~2k^2+4k+2-k^2+2~.",
  "Collecting terms gives ~k^2+4k+4~, so c equals four.");
ask("Change one initial condition","A recurrence has ~w_1=1~, ~w_2=5~ and ~w_{n+2}=2w_{n+1}-w_n+2~. Find ~w_4~.",
  e,start(4,1),19,"Only the second starting value has changed.",
  "The third term is ~2(5)-1+2=11~.",
  "The fourth is ~2(11)-5+2=19~.");
ask("Detect a broken base pair","For ~w_1=1~, ~w_2=5~ and ~w_{n+2}=2w_{n+1}-w_n+2~, find the first index where the square formula fails.",
  e,start(5,1),2,"Test the proposed starting pair.",
  "The first value agrees with ~1^2~.",
  "The second value is five, which differs from ~2^2=4~. Failure occurs at index two.");
ask("Identify the carried statement","In a proof using the pair ~w_k=k^2~, ~w_{k+1}=(k+1)^2~, which equality is carried directly into the next pair?",
  e,start(6,0),"The equation at index k plus one","Write out the indices of both pairs.",
  "The old pair has indices k and ~k+1~. The new pair has ~k+1~ and ~k+2~.",
  "The shared case is the one at ~k+1~. The recurrence supplies the other case.",["The equation at index zero","The equation at index k","The equation at index k plus one","The equation at index k plus two"]);
ask("Recover the constant update","For the square sequence ~w_n=n^2~, find the constant d for which ~w_{n+2}=2w_{n+1}-w_n+d~.",
  e,start(7,0),2,"Rearrange for the second difference.",
  "We need ~(n+2)^2-2(n+1)^2+n^2~.",
  "Expanding cancels all terms involving n and leaves two.");

section("Test and prove a new conjecture",undefined,7,[28,29,30],
  "A formula must reproduce all initial data as well as the recurrence. If an expression almost fits, examine the difference sequence. Prove an amended formula by showing that its correction obeys the difference rule.",
  ["The extra unit propagates","Change the square recurrence to ~w_1=1~, ~w_2=5~. Set ~d_n=w_n-n^2~. Subtraction gives ~d_{n+2}=2d_{n+1}-d_n~ with ~d_1=0~, ~d_2=1~. Assuming ~d_k=k-1~ and ~d_{k+1}=k~ gives ~d_{k+2}=2k-(k-1)=k+1~. Thus ~w_n=n^2+n-1~ for every positive integer."]);
ask("Exit · observe the discrepancy","A modified recurrence gives ~w_4=19~. Find ~d_4=w_4-4^2~.",
  e,start(4,1),3,"Compare with the original square sequence.",
  "At four the square is sixteen.",
  "The difference is ~19-16=3~.");
ask("Exit · prove the next difference","Suppose ~d_{n+2}=2d_{n+1}-d_n~ and the pair at k is ~d_k=k-1,d_{k+1}=k~. Evaluate ~d_{k+2}~ at ~k=4~.",
  e,start(6,1),5,"Substitute the two assumed values.",
  "The recurrence gives ~d_{k+2}=2k-(k-1)=k+1~.",
  "At four this gives five.");
ask("Exit · apply a corrected formula","A sequence has proved formula ~w_n=n^2+n-1~. Evaluate ~w_8~.",
  e,start(8,1),71,"Include the linear correction to the square.",
  "The square at eight is 64. The correction is seven.",
  "Together they give 71.");

export const fp1InductionRecurrencesDeck=assemble(advancedLessons.find(l=>l.id==="fp1InductionRecurrences")!,groups,cards,{model:a,seed:start(0,0)},{
  hook:"Can two sequences follow the same update rule but have different explicit formulas?",
  objective:"Use starting values and an update rule to conjecture and prove explicit formulas for recursively defined sequences.",
  success:"I can check the initial index, substitute my hypothesis into the recurrence and justify each denominator or extra starting case.",
  codes:"9231 Further Pure Mathematics 1 · 1.7 Proof by induction · Recurrences",
  homework:"Let ~z_0=7~ and ~z_{n+1}=12-2z_n~. Compute the next three terms. Find the fixed point and conjecture a formula for the signed deviation. Prove the explicit formula by induction for every non-negative integer.",
  examples,notes:[
    ["Starting data","Test the actual initial indices before using the update."],
    ["Fixed point","Subtract a value left unchanged by the recurrence."],
    ["Sign","Keep parentheses around a negative base raised to a variable power."],
    ["Rational rule","Check all denominators before taking reciprocals."],
    ["Pairs","When two previous terms are needed, carry a statement about two consecutive indices."]
  ]
});
