import {advancedLessons} from "./public-advanced-lessons";
import type {FP1InductionPrincipleModel} from "./public-fp1-induction-principle-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<FP1InductionPrincipleModel>();
const a="fp1ProofStart",b="fp1ProofSquare",c="fp1ProofEven",d="fp1ProofTrial",e="fp1ProofParity";
const start=(...v:number[])=>[...v,0];

section("Specify the proposition and where it starts",undefined,10,[1,2,4],
  "A proposition ~P_n~ is a statement that can be true or false for each allowed integer n. A proof by induction needs an established starting case and a rule proving ~P_{k+1}~ from ~P_k~ for an arbitrary allowed k. The conclusion must identify exactly which indices are covered.",
  ["A sequence starting at zero","Define ~u_0=5~ and ~u_{n+1}=u_n+4~ for ~n\\ge0~. Let ~P_n~ state ~u_n=5+4n~. The formula gives five at zero. Assuming it for an arbitrary integer ~k\\ge0~ gives ~u_{k+1}=5+4k+4=5+4(k+1)~. Therefore the formula holds for every integer ~n\\ge0~ by induction."]);
ask("Read the starting index","A sequence is defined from ~u_0=5~. A proposed formula is to hold for every integer ~n\\ge0~. Which index must be checked first in a forward induction?",
  a,start(0,0),0,"Look for the least allowed integer.",
  "The required domain includes zero.",
  "The forward step cannot go backwards, so begin by proving the case ~n=0~.");
ask("Express the correct hypothesis","A claim is required for every integer ~n\\ge3~. After the base case, what should be assumed in the induction step?",
  a,start(3,1),"The claim holds at an arbitrary integer k at least three","The step must work wherever the claim is needed.",
  "Choose an arbitrary integer ~k\\ge3~ and temporarily assume ~P_k~.",
  "The task is to derive ~P_{k+1}~ from that assumption. Assuming the next case would be circular.",["The claim holds for three only","The claim holds at an arbitrary integer k at least three","The claim holds at k plus one","The claim holds at every index already"]);
ask("Inspect the lower boundary","A valid step proves ~P_k\\Rightarrow P_{k+1}~ for all integers ~k\\ge3~. Only ~P_3~ has been checked. Which statement about ~P_2~ follows?",
  a,start(2,1),"This argument does not establish it","Follow the implication in its stated direction.",
  "From three the step proves four, five and all larger indices.",
  "Two is below the starting index. Its truth is undecided by this proof.",["It must be true","It must be false","This argument does not establish it","It is the next case"]);
ask("Find the next value","Let ~u_0=5~ and ~u_{n+1}=u_n+4~. Assuming ~u_k=5+4k~, find ~u_{k+1}~ when ~k=5~.",
  a,start(5,0),29,"Use the recurrence after using the hypothesis.",
  "At five the hypothesis gives ~u_5=5+20=25~.",
  "The next term is ~25+4=29~. The same substitution works for arbitrary k.");
ask("Count applications of the step","A proof starts with ~P_3~. How many applications of ~P_k\\Rightarrow P_{k+1}~ establish ~P_8~ from it?",
  a,start(8,1),5,"Count forward moves, excluding the base itself.",
  "The new indices are four, five, six, seven and eight.",
  "There are ~8-3=5~ applications.");

section("Use the hypothesis to grow a square",undefined,10,[6,7,9,10],
  "Let ~P_n~ state that the sum of the first n positive odd numbers is ~n^2~. The base ~P_1~ is ~1=1^2~. Assume ~1+3+\\cdots+(2k-1)=k^2~ for an arbitrary positive integer k. Start the next sum with the part the hypothesis evaluates.",
  ["The missing corner","The new odd term is ~2(k+1)-1=2k+1~. A square of side k gains two strips of k tiles and one corner. Thus the new sum is ~k^2+2k+1=(k+1)^2~. This proves the step, so the identity holds for every positive integer n by induction."]);
ask("Find the next odd term","The current sum ends at ~2k-1~. At ~k=3~, which number must be added to include the fourth odd term?",
  b,start(3,0),7,"Increase the index by one before simplifying.",
  "The next term is ~2(k+1)-1=2k+1~.",
  "At ~k=3~ this gives seven.");
ask("Use the assumed square","Assume the first k positive odd numbers sum to ~k^2~. At ~k=4~, what total does the hypothesis supply before adding the next term?",
  b,start(4,0),16,"Separate the old sum from the new addend.",
  "The hypothesis replaces just the first four terms by ~4^2~.",
  "That gives sixteen. The next odd number is not included yet.");
ask("Spot a missing tile","A square of side five is enlarged by adding two strips of five tiles. No corner tile is added. How many tiles are still missing from a square of side six?",
  b,start(5,1),1,"Compare the number placed with the target square.",
  "The incomplete construction has ~25+10=35~ tiles.",
  "The target has 36 tiles, so one tile is missing.");
ask("State the general increment","What expression must be added to ~k^2~ to produce ~(k+1)^2~ for every positive integer k?",
  b,start(5,0),"Twice k plus one","Expand the target and subtract the known square.",
  "The difference is ~k^2+2k+1-k^2~.",
  "This simplifies to ~2k+1~, the next odd number.",["Twice k","The square of k","Twice k minus one","Twice k plus one"]);
ask("Complete a numerical step","Assume the first seven odd numbers sum to 49. Use the next odd number to calculate the sum through the eighth term.",
  b,start(7,0),64,"Identify term number eight.",
  "The new term is ~2(8)-1=15~.",
  "Adding gives ~49+15=64=8^2~.");

section("Write the new target explicitly",undefined,11,[11,12,14,15],
  "For the sum ~S_n=2+4+\\cdots+2n~, let ~P_n~ be ~S_n=n(n+1)~. Before manipulating the sum, replace n by ~k+1~ throughout the target to obtain ~(k+1)(k+2)~. The target guides the algebra. It cannot be taken as a premise.",
  ["A complete step for the even numbers","At one, ~S_1=2=1(2)~. Assume ~S_k=k(k+1)~ for an arbitrary integer ~k\\ge1~. Then ~S_{k+1}=S_k+2(k+1)=k(k+1)+2(k+1)=(k+1)(k+2)~. Therefore ~S_n=n(n+1)~ for every positive integer n by induction."]);
ask("Write the target value","For the assertion ~S_n=n(n+1)~, find the target value at ~n=k+1~ when ~k=4~.",
  c,start(4,0),30,"Replace both occurrences of n.",
  "The target is ~(k+1)(k+2)~.",
  "At four the factors are five and six. Their product is 30.");
ask("Find the next even number","The current sum is ~2+4+\\cdots+2k~. Which number must be added when ~k=4~ to form ~S_{k+1}~?",
  c,start(4,0),10,"Use the next index in the term rule.",
  "The new addend is ~2(k+1)~.",
  "For ~k=4~ this gives ~2(5)=10~.");
ask("Diagnose a repeated term","At ~k=4~ a student adds ~2k~ to ~k(k+1)~ to form the next even sum. By how much is the result below the correct target?",
  c,start(4,1),2,"Compare the term used with the term needed.",
  "The calculation gives ~20+8=28~.",
  "The target is ~5(6)=30~, so the result is short by two.");
ask("Expose the common factor","After using the hypothesis, the next sum is ~k(k+1)+2(k+1)~. Write it as ~(k+1)(k+c)~. Find c.",
  c,start(6,0),2,"Identify the factor repeated in both terms.",
  "Taking out ~k+1~ leaves ~k+2~.",
  "Comparing with ~k+c~ gives ~c=2~.");
ask("Locate the use of induction","For ~S_n=2+4+\\cdots+2n~, which action uses the hypothesis in a proof of ~S_n=n(n+1)~?",
  c,start(6,0),"Replace the sum through k by k times its successor","The hypothesis supplies the value of a specific earlier sum.",
  "The sum definition gives ~S_{k+1}=S_k+2(k+1)~.",
  "The substitution ~S_k=k(k+1)~ uses the assumed statement. Factoring afterwards is algebra.",["Replace the sum through k by k times its successor","Write down the next term","Multiply out the target","Check the first term"]);

section("Test a conjecture without mistaking tests for proof",undefined,10,[16,17,19],
  "A finite list of successful checks can suggest a rule. One counterexample disproves a universal statement. A general proof must explain every required step, including changes in the defining rule.",
  ["A pattern with a boundary","Start with ~a_0=2~. Add three to reach each index from 1 through 4, then add four on every further step. The conjecture ~a_n=2+3n~ holds through index four. At five the recurrence gives ~14+4=18~ while the conjecture gives 17. The claim fails at five."]);
ask("Calculate the final matching case","Start at ~a_0=2~. Add three on each step up to and including index four. What is ~a_4~?",
  d,start(4,0),14,"The first four increases are equal.",
  "The total increase is ~4(3)=12~.",
  "Including the initial two gives fourteen.");
ask("Find the first counterexample","Start with two at index zero. Add three to reach indices one through four, then add four on each step. At what index does ~a_n=2+3n~ first fail?",
  d,start(5,0),5,"Check the first index after the increment changes.",
  "Through four, the conjecture and the recurrence agree.",
  "At five the actual term is eighteen and the claim gives seventeen. The first failure is five.");
ask("Measure the discrepancy","Starting at ~a_0=2~, add three per step through index four, then four thereafter. At ~n=6~, find the actual value minus ~2+3n~.",
  d,start(6,0),2,"There are two steps with the new increment.",
  "The actual term is ~14+2(4)=22~.",
  "The proposed expression gives 20, leaving a difference of two.");
ask("Repair the formula","A sequence starts at two at index zero and gains three per step through four, then four per step. In ~a_n=2+3n+\\max(0,n-c)~, what c accounts for the change?",
  d,start(7,1),4,"Count steps taken after the original rule ends.",
  "There is no correction at four, then one extra unit at five.",
  "The number of extra units is ~\\max(0,n-4)~, so ~c=4~.");
ask("Plan a valid general step","A recurrence changes its increment after reaching index four. Which method proves a formula for every non-negative integer?",
  d,start(8,1),"Verify the base and prove the step in both index ranges","The update from k depends on its range.",
  "The transition to ~k+1~ adds three when ~k<4~ and four when ~k\\ge4~.",
  "Check the initial value and handle both step ranges. The boundary transition is then covered.",["Check through eight and stop","Use the old increment forever","Verify the base and prove the step in both index ranges","Assume the corrected formula at the next index"]);

section("Check what the implication can reach",undefined,12,[21,22,24,26],
  "A rule proving ~P_{k+2}~ from ~P_k~ preserves parity. A base at one propagates to the positive odd indices. Proving every positive index with this step requires an even starting case as well. Every positive integer then belongs to one of the two progressions.",
  ["A recurrence that skips an index","Suppose ~u_1=3~, ~u_2=5~ and ~u_{n+2}=u_n+4~ for ~n\\ge1~. The formula ~u_n=2n+1~ agrees at one and two. Assuming ~u_k=2k+1~ gives ~u_{k+2}=2k+5=2(k+2)+1~. The two bases and this step prove the formula for every positive integer."]);
ask("Check a missing parity","Only ~P_1~ and the implication ~P_k\\Rightarrow P_{k+2}~ for all positive integers k are known. Which indices are guaranteed?",
  e,start(6,0),"All positive odd indices","Trace the progression starting at one.",
  "The successive conclusions are ~P_3,P_5,P_7,\\ldots~.",
  "Every positive odd index is reached. No even index follows from this information alone.",["All positive indices","All positive odd indices","All positive even indices","Only index one"]);
ask("Supply the missing base","To prove all positive cases using ~P_k\\Rightarrow P_{k+2}~, which smallest additional base is needed alongside ~P_1~?",
  e,start(6,1),2,"Find the smallest unproved positive integer.",
  "The first progression never reaches an even index.",
  "Proving ~P_2~ starts the even progression, covering every remaining positive integer.");
ask("Count two-step moves","Starting from ~P_1~, how many applications of ~P_k\\Rightarrow P_{k+2}~ give ~P_9~?",
  e,start(9,0),4,"Each application adds two to the index.",
  "After m applications the index is ~1+2m~.",
  "Solving ~1+2m=9~ gives four.");
ask("Follow the even progression","Suppose ~u_2=5~ and ~u_{n+2}=u_n+4~. Find ~u_8~.",
  e,start(8,1),17,"Start from the known even index.",
  "The indices are 2, 4, 6 and 8, giving three increases.",
  "Thus ~u_8=5+3(4)=17~.");
ask("Find a skipped index","A proof establishes ~P_1~ and only a step of size two. What is the least positive index greater than three not established by that proof?",
  e,start(5,0),4,"Write the reached indices in order.",
  "They are 1, 3, 5, 7 and so on.",
  "The first unreached index above three is four.");
ask("Match a recurrence update","Assume ~u_k=2k+1~ and ~u_{k+2}=u_k+c~. Which constant c produces ~u_{k+2}=2(k+2)+1~?",
  e,start(7,1),4,"Subtract the assumed term from the new target.",
  "The target expands to ~2k+5~.",
  "The increase over ~2k+1~ is four.");
ask("Finish with the right scope","The bases ~P_1,P_2~ are true and ~P_k\\Rightarrow P_{k+2}~ holds for every positive integer k. What is the strongest guaranteed conclusion?",
  e,start(6,1),"Every positive integer is covered","Combine the two progressions.",
  "One covers every positive odd index and the other every positive even index.",
  "Together they cover all positive integers. Neither reaches zero or a negative index.",["Every positive integer is covered","Only the first two cases hold","All integers including negatives are covered","Only positive odd cases are covered"]);

section("Audit a complete proof",undefined,7,[28,29,30],
  "Check that the base matches the requested domain, the assumed index is arbitrary, the correct increment is justified and the final conclusion states the full range. An implication without a starting case cannot establish a sequence of conclusions.",
  ["A sequence beginning at three","For ~v_3=10~ and ~v_{n+1}=v_n+3~ when ~n\\ge3~, prove ~v_n=3n+1~. At three, ~3(3)+1=10~. Assume ~v_k=3k+1~ for arbitrary ~k\\ge3~. Then ~v_{k+1}=3k+1+3=3(k+1)+1~. By induction the identity holds for all integers ~n\\ge3~."]);
ask("Exit · check the first case","Starting at ~v_3=10~, the proposed formula is ~v_n=3n+1~ for ~n\\ge3~. What number must the formula produce at the base?",
  a,start(3,1),10,"Use the required first index.",
  "Substitute three into the proposed expression.",
  "It gives ~3(3)+1=10~, agreeing with the stated value.");
ask("Exit · identify a circular step","To prove ~v_n=3n+1~, a learner assumes ~v_{k+1}=3(k+1)+1~ and rewrites the right side. What is wrong?",
  a,start(4,1),"The learner assumes the statement that must be shown","Separate the available hypothesis from the target.",
  "The permissible assumption is the formula at k.",
  "The formula at ~k+1~ is the goal. Rewriting that assumption does not derive it from the previous case.",["The base must always be zero","The learner assumes the statement that must be shown","The formula cannot contain a constant","An inductive step cannot use algebra"]);
ask("Exit · select a justified conclusion","A proof verifies ~P_3~ and proves ~P_{k+1}~ from ~P_k~ for every integer ~k\\ge3~. Which conclusion is justified?",
  a,start(8,1),"Every integer from three onwards","Identify where the implication starts and its step size.",
  "The base covers three and each step advances by one.",
  "Induction therefore covers all integers ~n\\ge3~.",["Every integer","Every non-negative integer","Only the cases tested numerically","Every integer from three onwards"]);

export const fp1InductionPrincipleDeck=assemble(advancedLessons.find(l=>l.id==="fp1InductionPrinciple")!,groups,cards,{model:a,seed:start(0,0)},{
  hook:"If the first five values match a proposed rule, what could still go wrong at the next step?",
  objective:"State a proposition, establish its first case and use an arbitrary hypothesis to prove the next case.",
  success:"I can write a complete induction proof, identify a circular step and describe the range reached by an implication.",
  codes:"9231 Further Pure Mathematics 1 · 1.7 Proof by induction · Foundations",
  homework:"Define ~w_2=7~ and ~w_{n+1}=w_n+5~ for integers ~n\\ge2~. Calculate the next three terms. Conjecture and prove a linear formula by induction. Explain exactly which indices would be reached from the same base using only the implication from k to k plus two.",
  examples,notes:[
    ["Proposition","State both the mathematical claim and the range of integers."],
    ["Base","Verify the first required case directly."],
    ["Hypothesis","Assume the claim at an arbitrary allowed index k."],
    ["Step","Use that assumption to derive the next claim and show the algebra."],
    ["Conclusion","State precisely which indices follow from the base and the step."]
  ]
});
