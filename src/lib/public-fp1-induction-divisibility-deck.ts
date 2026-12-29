import {advancedLessons} from "./public-advanced-lessons";
import type {FP1InductionDivisibilityModel} from "./public-fp1-induction-divisibility-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<FP1InductionDivisibilityModel>();
const a="fp1ProofRemainders",b="fp1ProofCubic",c="fp1ProofSinglePower",d="fp1ProofTwoPowers",e="fp1ProofBaseTrap";
const start=(...v:number[])=>[...v,0];

section("State divisibility as an integer multiple",undefined,10,[1,2,4],
  "Saying that d divides ~f(k)~ means that ~f(k)=dm~ for some integer m. The integer m may depend on k. To prove the next case, produce another integer quotient. A decimal approximation of a quotient cannot establish divisibility.",
  ["A product of neighbours","Let ~f(n)=n(n+1)~. The base is ~f(1)=2~. For arbitrary positive k, assume ~f(k)=2m~ for an integer m. Then ~f(k+1)-f(k)=2(k+1)~, so ~f(k+1)=2(m+k+1)~. Since ~m+k+1~ is an integer, induction proves that every such product is even."]);
ask("Choose a valid hypothesis","To prove ~k(k+1)~ is even by induction, which statement is the correct divisibility hypothesis at an arbitrary positive k?",
  a,start(3,0),"The product equals twice some integer","A quotient by two must have a specific property.",
  "Writing the product as twice a real number is possible for any real value.",
  "Writing ~k(k+1)=2m~ for some integer m is exactly the assertion of evenness.",["The index k must be even","The product equals twice a real number","The product equals twice some integer","The next product is even"]);
ask("Read the quotient","For ~k=3~, calculate m in ~k(k+1)=2m~.",
  a,start(3,0),6,"Find the product before dividing.",
  "The product is ~3(4)=12~.",
  "The integer quotient is ~12/2=6~.");
ask("Update the witness","Suppose ~k(k+1)=2m~. The next product is ~2(m+k+1)~. For ~k=4~, find the new integer quotient.",
  a,start(4,0),15,"First calculate m from the given index.",
  "We have ~m=4(5)/2=10~.",
  "The new quotient is ~10+4+1=15~.");
ask("Reject a stronger claim","Find the smallest positive n for which ~n(n+1)~ is not divisible by four.",
  a,start(1,1),1,"Start at the first allowed index.",
  "At one the product is two.",
  "Its remainder on division by four is two. This single case refutes the stronger claim.");
ask("Interpret a remainder","For ~n=6~, what remainder is obtained when ~n(n+1)~ is divided by four?",
  a,start(6,1),2,"Identify the nearest lower multiple of four.",
  "The product is ~6(7)=42~.",
  "Since ~42=4(10)+2~, the remainder is two.");

section("Subtract successive polynomial values",undefined,10,[6,7,9,10],
  "For a polynomial, expand ~f(k+1)-f(k)~ and factor the result. The leading powers cancel. If the difference is a multiple of d and the previous value is also a multiple of d, adding them establishes the next case.",
  ["A cubic divisible by six","Take ~f(n)=n^3-n~. At one, ~f(1)=0=6(0)~. Assume ~f(k)=6m~ for some integer m and arbitrary positive k. The difference is ~3k(k+1)~. One of k and ~k+1~ is even, so ~h=k(k+1)/2~ is an integer. Thus ~f(k+1)=6(m+h)~, proving the result for all positive integers."]);
ask("Expand the cubic change","For ~k=3~, calculate ~(k+1)^3-k^3~ before allowing for any linear term.",
  b,start(3,0),37,"Subtract the two cubes.",
  "At three the cubes are 64 and 27.",
  "Their difference is 37.");
ask("Restore the missing subtraction","For ~f(n)=n^3-n~, find ~f(4)-f(3)~.",
  b,start(3,0),36,"The linear term changes as well.",
  "The cube increases by 37 while n increases by one.",
  "The total change is ~37-1=36~.");
ask("Test an incorrect difference","A learner uses ~3k^2+3k+1~ as the increment of ~n^3-n~. At ~k=4~, what remainder does that proposed increment leave on division by six?",
  b,start(4,1),1,"Evaluate the proposed expression exactly.",
  "It gives ~48+12+1=61~.",
  "The remainder is one because ~61=6(10)+1~. The linear subtraction was missed.");
ask("Explain the factor of two","Why is ~3k(k+1)~ divisible by six for every positive integer k?",
  b,start(5,0),"One of two consecutive integers is even","Account separately for the factors two and three.",
  "The leading three supplies one factor.",
  "The product of neighbours supplies a factor of two, giving a multiple of six.",["One of two consecutive integers is even","Both consecutive integers are odd","The factor three is even","The index k must be a multiple of six"]);
ask("Find the new quotient","Let ~f(n)=n^3-n~. Using ~f(6)=6(35)~, calculate ~f(7)/6~ from the increment.",
  b,start(6,0),56,"Divide the change by six before adding.",
  "The quotient increases by ~6(7)/2=21~.",
  "Thus the new quotient is ~35+21=56~.");

section("Choose a multiplier that removes a power",undefined,11,[11,12,14,15],
  "To prove divisibility of ~f(n)=5^n-1~ by four, subtract five copies of the previous expression. This cancels the exponential term. The ordinary difference also works, so compare what remains in each method.",
  ["A short scaled step","At zero, ~f(0)=0~ is divisible by four. Assume ~f(k)=4m~ for some integer m and arbitrary ~k\\ge0~. Since ~f(k+1)-5f(k)=4~, we have ~f(k+1)=4(5m+1)~. The new quotient is integral, proving the statement for all non-negative integers."]);
ask("Select the cancelling multiplier","For ~f(n)=5^n-1~, choose c so that ~f(k+1)-cf(k)~ has no power of five involving k.",
  c,start(2,0),5,"Write the larger power in terms of the smaller.",
  "We have ~5^{k+1}=5\\cdot5^k~.",
  "The coefficient ~5-c~ vanishes when ~c=5~.");
ask("Keep the signs of the constants","Find the constant value of ~f(k+1)-5f(k)~ for ~f(n)=5^n-1~.",
  c,start(2,0),4,"Distribute the minus sign across the entire bracket.",
  "The powers cancel, leaving ~-1-5(-1)~.",
  "This equals four.");
ask("Compare direct subtraction","For ~f(n)=5^n-1~, calculate ~f(3)-f(2)~ without scaling the earlier expression.",
  c,start(2,1),100,"Factor out the smaller power of five.",
  "The constants cancel and the difference is ~5^2(5-1)~.",
  "This gives ~25(4)=100~.");
ask("Produce an integer quotient","Assume ~5^k-1=4m~. The scaled update gives ~5^{k+1}-1=4(5m+1)~. When ~m=6~, what is the next quotient?",
  c,start(2,0),31,"Substitute in the bracket.",
  "The next multiplier of four is ~5(6)+1~.",
  "Thus the next quotient is 31, giving ~124=4(31)~.");
ask("Accept a zero base","The claim is that four divides ~5^n-1~ for every integer ~n\\ge0~. Which integer m verifies ~5^0-1=4m~?",
  c,start(0,0),0,"A multiple can have quotient zero.",
  "The left side equals ~1-1=0~.",
  "Taking ~m=0~ verifies the base.");

section("Cancel either of two powers",undefined,10,[16,17,19],
  "Let ~f(n)=7^n-2^n~. Subtracting seven copies of ~f(k)~ cancels the powers of seven. Subtracting two copies cancels the powers of two. In both cases, show that the remainder has the required divisor as a factor.",
  ["Two valid routes to a factor of five","At one, ~f(1)=5~. Assume ~f(k)=5m~ for arbitrary positive k and integer m. Subtracting seven copies gives ~f(k+1)-7f(k)=5\\cdot2^k~. Thus ~f(k+1)=5(7m+2^k)~, which proves the claim by induction. Subtracting two copies instead gives ~5\\cdot7^k~ as the difference."]);
ask("Cancel the first base","For ~f(n)=7^n-2^n~, what multiple of ~f(k)~ should be subtracted from ~f(k+1)~ to eliminate the powers of seven? Give the multiplier.",
  d,start(2,0),7,"Factor ~7^k~ from the relevant terms.",
  "In ~f(k+1)-cf(k)~ its coefficient is ~7-c~.",
  "This vanishes for ~c=7~.");
ask("Evaluate the first difference","Let ~f(n)=7^n-2^n~. Find ~f(3)-7f(2)~.",
  d,start(2,0),20,"The remaining expression involves a power of two.",
  "The difference is ~(7-2)2^2~.",
  "It equals ~5(4)=20~.");
ask("Cancel the second base","For ~f(n)=7^n-2^n~, evaluate ~f(3)-2f(2)~.",
  d,start(2,1),245,"The powers of two now cancel.",
  "The difference is ~(7-2)7^2~.",
  "It equals ~5(49)=245~.");
ask("Check that the routes agree","For ~f(n)=7^n-2^n~, use ~f(2)=45~ and ~f(3)-7f(2)=20~ to find ~f(3)/5~.",
  d,start(2,0),67,"Reconstruct the next value before dividing.",
  "The next value is ~7(45)+20=335~.",
  "Dividing gives 67. The other route gives the same value from ~2(45)+245~.");
ask("Identify an integer expression","If ~f(k)=7^k-2^k=5m~, then ~f(k+1)=5(2m+7^k)~. Why is this sufficient for the inductive step?",
  d,start(3,1),"The bracket is an integer and the factor five is explicit","Check the definition of divisibility.",
  "Both m and ~7^k~ are integers for the allowed indices.",
  "The displayed product is therefore an integer multiple of five. No extra factor of five is required.",["The two powers are equal","The bracket is an integer and the factor five is explicit","The bracket must also be divisible by five","The new quotient equals the old one"]);

section("Check whether the base carries the right remainder",undefined,12,[21,22,24,26],
  "If all increments are multiples of three, all values have the same remainder on division by three. That remainder need not be zero. The starting value decides which remainder propagates.",
  ["Two nearly identical claims","Set ~f(n)=4^n+2~ and ~g(n)=4^n+1~ for ~n\\ge0~. Both increments equal ~3\\cdot4^k~. Since ~f(0)=3~, assuming ~f(k)=3m~ gives ~f(k+1)=3(m+4^k)~. Hence all f values are divisible by three. But ~g(0)=2~, so g always leaves remainder two."]);
ask("Check the proposed base","For ~f(n)=4^n+2~, find the integer quotient ~f(0)/3~.",
  e,start(0,0),1,"Evaluate the zeroth power first.",
  "The base value is ~1+2=3~.",
  "Dividing by three gives one.");
ask("Compare the neighbouring claim","At index zero, find the remainder of ~4^n+1~ on division by three.",
  e,start(0,1),2,"Use the same index but a different constant.",
  "The starting value is ~4^0+1=2~.",
  "Two is below three, so the remainder is two.");
ask("Follow an incorrect starting remainder","For ~g(n)=4^n+1~, find the remainder of ~g(3)~ on division by three.",
  e,start(3,1),2,"Use the constant remainder or calculate directly.",
  "We have ~g(3)=64+1=65~.",
  "Since ~65=3(21)+2~, the remainder is two.");
ask("Find the change in the quotient","For ~f(n)=4^n+2~, calculate ~[f(5)-f(4)]/3~.",
  e,start(4,0),256,"Factor out the smaller power.",
  "The numerator is ~4^4(4-1)=3\\cdot4^4~.",
  "Dividing by three gives ~4^4=256~.");
ask("Judge the proof structure","A proof establishes that ~g(k+1)-g(k)~ is divisible by three for every non-negative k. No value of g has been checked. What is guaranteed for an integer sequence?",
  e,start(5,1),"Every term has the same remainder on division by three","Adding an integer multiple of three preserves the remainder.",
  "Write the first term as ~3m+r~ with ~0\\le r<3~.",
  "Each step changes only the quotient. Determining r requires information about a starting term.",["Every term is divisible by three","Every term is positive","The first term is zero","Every term has the same remainder on division by three"]);
ask("Choose a valid constant","Find the least non-negative integer c such that ~4^n+c~ is divisible by three for every non-negative n.",
  e,start(6,0),2,"The base at zero gives a necessary condition.",
  "We need ~1+c~ to be a multiple of three. The smallest choice is two.",
  "The increments are ~3\\cdot4^k~, so the base condition is also sufficient.");
ask("Recover a quotient with remainder","If ~4^k+1=3m+2~, write ~4^{k+1}+1=3(m+h)+2~. Find h when ~k=7~.",
  e,start(7,1),16384,"Subtract the expressions before dividing by three.",
  "Their difference is ~3\\cdot4^k~, so ~h=4^k~.",
  "At seven this is 16384.");

section("Audit a scaled divisibility proof",undefined,7,[28,29,30],
  "In a proof of divisibility by d, identify a valid first multiple and show ~f(k+1)=cf(k)+dh(k)~ for integer c and integer-valued h. The quotient of the next term is then ~cm+h(k)~ whenever ~f(k)=dm~. State the range of k before drawing the conclusion.",
  ["A second proof for the valid claim","For ~f(n)=4^n+2~, the scaled difference ~f(k+1)-4f(k)~ is ~2-8=-6~. At zero the quotient by three is one. Assuming ~f(k)=3m~ gives ~f(k+1)=3(4m-2)~. Since the quotient is integral for every allowed k, the claim holds for all integers ~n\\ge0~."]);
ask("Exit · compute the scaled difference","For ~f(n)=4^n+2~, calculate ~f(k+1)-4f(k)~.",
  e,start(2,0),-6,"Multiply both parts of the old expression by four.",
  "The powers cancel and the constants give ~2-4(2)~.",
  "The difference is negative six, still a multiple of three.");
ask("Exit · update the quotient","For ~f(n)=4^n+2~, suppose ~f(3)=3(22)~. Using ~f(k+1)=4f(k)-6~, calculate ~f(4)/3~.",
  e,start(3,0),86,"Divide the update by three.",
  "The quotient changes by the rule ~m\\mapsto4m-2~.",
  "At ~m=22~ this gives ~88-2=86~.");
ask("Exit · complete the implication","A divisibility proof starts at zero and shows ~f(k+1)=3(4m-2)~ whenever ~f(k)=3m~ for arbitrary non-negative k and integer m. What must the base check establish?",
  e,start(5,0),"The initial value is three times an integer","The step preserves being a multiple of three.",
  "To start this implication we need ~f(0)=3m_0~ for an integer ~m_0~.",
  "Once that case is verified, induction proves the claim for every non-negative index.",["The initial value is three times an integer","The initial value is positive","The initial value is exactly zero","All quotients are identical"]);

export const fp1InductionDivisibilityDeck=assemble(advancedLessons.find(l=>l.id==="fp1InductionDivisibility")!,groups,cards,{model:a,seed:start(3,0)},{
  hook:"Two sequences have identical changes between consecutive terms. Must both be divisible by three at every index?",
  objective:"Prove divisibility using explicit integer quotients, polynomial differences and scaled subtraction.",
  success:"I can choose a multiplier, identify the remaining integer factor and check whether the base has the required remainder.",
  codes:"9231 Further Pure Mathematics 1 · 1.7 Proof by induction · Divisibility",
  homework:"Let ~h(n)=9^n-4^n~ for positive integers n. Verify the first case for divisibility by five. Prove the result by subtracting nine times the previous expression. Give a second proof that instead eliminates the powers of four.",
  examples,notes:[
    ["Divisibility","Exhibit a product of the proposed divisor and an integer."],
    ["Difference","Subtract the previous value to cancel a leading polynomial term."],
    ["Scaled step","Multiply the earlier value by a suitable base to remove an exponential."],
    ["Signs","When subtracting a bracket, change every sign inside it."],
    ["Remainder","Check the starting case even when every difference is divisible."]
  ]
});
