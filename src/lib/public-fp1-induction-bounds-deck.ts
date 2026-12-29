import {advancedLessons} from "./public-advanced-lessons";
import type {FP1InductionBoundsModel} from "./public-fp1-induction-bounds-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<FP1InductionBoundsModel>();
const a="fp1ProofApproach",b="fp1ProofInterval",c="fp1ProofMonotone",d="fp1ProofOscillate",e="fp1ProofExponent";
const start=(...v:number[])=>[...v,0];

section("Preserve a strict bound",undefined,10,[1,2,4],
  "To prove ~u_n<L~ by induction, check the first value strictly. For arbitrary k assume ~u_k<L~ and use the recurrence to prove ~u_{k+1}<L~. A useful approach is to show that the new gap ~L-u_{k+1}~ is positive.",
  ["Averaging with six","Let ~u_0=2~ and ~u_{n+1}=(u_n+6)/2~. The base satisfies ~2<6~. If ~u_k<6~, then ~6-u_{k+1}=(6-u_k)/2>0~. Thus every term lies below six by induction. Also ~u_{k+1}-u_k=(6-u_k)/2>0~, so the sequence is strictly increasing."]);
ask("Check the first movement","A sequence starts with ~u_0=2~ and uses ~u_{n+1}=(u_n+6)/2~. Calculate ~u_1-u_0~.",
  a,start(0,0),2,"Apply the averaging rule once.",
  "The first new term is ~(2+6)/2=4~.",
  "The change is ~4-2=2~.");
ask("Find the new gap","If ~6-u_k=1~ and ~u_{k+1}=(u_k+6)/2~, find ~6-u_{k+1}~.",
  a,start(2,0),"1/2","Write the new gap in terms of the old gap.",
  "Subtract the average from six to get ~(6-u_k)/2~.",
  "The gap becomes one half.");
ask("State the strict assumption","Which assumption at an arbitrary non-negative integer k is the exact induction hypothesis for proving every term is strictly below six?",
  a,start(4,0),"The term at k is less than six","Identify the assertion at the current index.",
  "The proposition at n is ~u_n<6~.",
  "Replace n by k to obtain ~u_k<6~. The next case is the target.",["The term at k is less than six","The next term is less than six","The term at k equals six","The term at k is positive"]);
ask("Deduce a direction","Given ~u_{k+1}-u_k=(6-u_k)/2~ and ~u_k<6~ for all k, which description follows?",
  a,start(3,0),"Strictly increasing","Look at the sign of the change.",
  "The numerator is strictly positive and the denominator is positive.",
  "Each difference is positive, giving strict increase.",["Strictly decreasing","Constant","Strictly increasing","Alternating around six"]);
ask("Change only the starting side","A sequence now starts at ten with the same rule ~u_{n+1}=(u_n+6)/2~. Find the signed first change.",
  a,start(0,1),-2,"Subtract the old value from the new one.",
  "The new term is eight.",
  "The change is ~8-10=-2~. Beginning above six reverses the direction.");

section("Protect both sides of an interval",undefined,10,[6,7,9,10],
  "For a rational recurrence, check the sign of the denominator before using an inequality. Prove a lower and upper bound together if one is needed to justify the other. For ~F(x)=(3x+2)/(x+2)~, the assumption ~0\\le x<2~ makes the numerator positive and the denominator positive.",
  ["The distance from two","We have ~2-F(x)=(2-x)/(x+2)~. For ~0\\le x<2~ this is strictly positive. As ~F(x)>0~ as well, the update lies in the interval ~0<F(x)<2~. For example ~F(3/2)=13/7~, leaving a gap of ~1/7~."]);
ask("Determine the denominator","For ~F(x)=(3x+2)/(x+2)~, give the denominator before simplification at ~x=3/2~.",
  b,start(6,0),"7/2","Substitute into the original bottom line.",
  "It becomes ~3/2+2~.",
  "This is ~7/2~, which is positive.");
ask("Compute the exact gap","For ~F(x)=(3x+2)/(x+2)~, calculate ~2-F(3/2)~ exactly.",
  b,start(6,0),"1/7","Use the gap formula with one common denominator.",
  "The gap equals ~(2-3/2)/(2+3/2)~.",
  "Dividing ~1/2~ by ~7/2~ gives ~1/7~.");
ask("Control the inequality sign","When proving ~F(x)<2~ for ~0\\le x<2~, why may both sides be multiplied by ~x+2~ without reversing the sign?",
  b,start(4,0),"The denominator is strictly positive","Check the sign on the whole interval.",
  "From ~x\\ge0~ we get ~x+2\\ge2~.",
  "Multiplication by a positive number preserves the inequality.",["The numerator is a linear expression","The denominator is strictly positive","The denominator is negative","All rational functions preserve order"]);
ask("Test the boundary","For ~F(x)=(3x+2)/(x+2)~, find the gap ~2-F(2)~.",
  b,start(8,0),0,"At the endpoint the numerator of the gap can vanish.",
  "The gap is ~(2-2)/(2+2)~.",
  "This equals zero, so the strict upper bound needs the strict hypothesis.");
ask("Step outside the interval","For ~F(x)=(3x+2)/(x+2)~, calculate ~2-F(5/2)~ exactly.",
  b,start(8,1),"-1/9","The denominator remains positive but the numerator changes sign.",
  "The gap is ~(-1/2)/(9/2)~.",
  "The result is ~-1/9~, so the output is above two.");

section("Deduce monotonicity from the bound",undefined,11,[11,12,14,15],
  "Let ~v_0=0~ and ~v_{n+1}=(3v_n+2)/(v_n+2)~. The initial term lies in ~[0,2)~. For arbitrary k, if ~0\\le v_k<2~, the interval argument shows ~0<v_{k+1}<2~. Induction proves the range. Now determine the sign of the difference.",
  ["A factored difference","Subtraction gives ~v_{n+1}-v_n=(2+v_n-v_n^2)/(v_n+2)=(2-v_n)(v_n+1)/(v_n+2)~. All three factors are positive by the bound. Hence ~v_{n+1}>v_n~ for every non-negative n. The proof uses the established bound at every index."]);
ask("Generate the first two iterates","Starting at ~v_0=0~, use ~v_{n+1}=(3v_n+2)/(v_n+2)~. Find ~v_2~ exactly.",
  c,start(1,0),"5/3","Update twice.",
  "The first term after zero is ~v_1=2/2=1~.",
  "Then ~v_2=(3+2)/(1+2)=5/3~.");
ask("Factor the difference numerator","The numerator of ~F(x)-x~ is ~2+x-x^2~. Write it as ~(2-x)(x+c)~. Find c.",
  c,start(1,0),1,"Compare the constant terms.",
  "The proposed product has constant ~2c~, so ~2c=2~.",
  "Taking ~c=1~ also gives the correct linear coefficient.");
ask("Calculate a positive difference","The recurrence ~v_{n+1}=(3v_n+2)/(v_n+2)~ has ~v_1=1~. Find ~v_2-v_1~.",
  c,start(1,0),"2/3","Use the factored expression at one.",
  "The difference is ~(2-1)(1+1)/(1+2)~.",
  "This equals ~2/3~, which is positive.");
ask("Identify the decisive factor","For ~0\\le v_n<2~, which factor in ~(2-v_n)(v_n+1)/(v_n+2)~ is strictly positive specifically because of the upper bound?",
  c,start(3,0),"Two minus the old term","Separate the implications of the lower and upper bounds.",
  "The lower bound already ensures ~v_n+1>0~ and ~v_n+2>0~.",
  "The strict upper bound is used to give ~2-v_n>0~.",["The denominator","The second factor of the numerator","The old term itself","Two minus the old term"]);
ask("Start above two","For ~v_0=3~ and ~v_{n+1}=(3v_n+2)/(v_n+2)~, find ~v_1-v_0~ exactly.",
  c,start(0,1),"-4/5","Substitute into the update or the difference.",
  "We obtain ~v_1=11/5~.",
  "Subtract three to get ~-4/5~. The earlier bound does not hold at this base.");

section("Separate a bound from a direction",undefined,10,[16,17,19],
  "A sequence can stay inside a fixed interval and still change direction. An upper bound is a comparison with one number. Strict increase compares every pair of consecutive terms. For a decreasing update function, calculate how both endpoints move.",
  ["An alternating example","Let ~w_0=0~ and ~w_{n+1}=3-w_n/2~. If ~0\\le w_k\\le3~, multiplying by minus one half reverses the order. Thus ~3/2\\le w_{k+1}\\le3~. The base and this step prove ~0\\le w_n\\le3~ for all n. Yet the first terms 0, 3, 1.5 show a rise followed by a fall."]);
ask("Find the first fall","For ~w_0=0~ and ~w_{n+1}=3-w_n/2~, calculate ~w_2-w_1~.",
  d,start(1,0),-1.5,"Generate both terms in order.",
  "The first term after zero is three, and the next is ~3-3/2=1.5~.",
  "The change is ~1.5-3=-1.5~.");
ask("Reverse an inequality safely","Given ~0\\le w_k\\le3~, find the lowest and highest possible values of ~3-w_k/2~ in order, allowing any input in that interval.",
  d,start(2,0),[1.5,3],"The largest input gives the smallest output.",
  "At input three the output is ~3-3/2=1.5~.",
  "At input zero the output is three. The range is from 1.5 to 3.","ordered");
ask("Locate the fixed value","Find the value L that is unchanged by the update ~x\\mapsto3-x/2~.",
  d,start(3,0),2,"Solve the fixed point equation.",
  "We require ~L=3-L/2~.",
  "Then ~3L/2=3~, giving ~L=2~.");
ask("Explain the change of side","Let ~d_n=w_n-2~ for ~w_{n+1}=3-w_n/2~. Find c in ~d_{n+1}=cd_n~.",
  d,start(4,0),"-1/2","Subtract the fixed point two.",
  "The new deviation is ~1-w_n/2~.",
  "This equals ~-(w_n-2)/2~, so ~c=-1/2~.");
ask("Start at the fixed value","For ~w_0=2~ and ~w_{n+1}=3-w_n/2~, find ~w_5-w_4~.",
  d,start(4,1),0,"Test whether the initial value changes.",
  "The update sends two to two, and each later update repeats it.",
  "All terms equal two, so every change is zero. There is no strict increase.");

section("Compare an exponential with a polynomial",undefined,12,[21,22,24,26],
  "To prove ~2^n\\ge n^2~ for every integer ~n\\ge4~, use the exponential recurrence first. Assuming ~2^k\\ge k^2~, multiplication by two gives ~2^{k+1}\\ge2k^2~. This is an intermediate bound. It must still be compared with ~(k+1)^2~.",
  ["Verify the remaining inequality","The base is ~2^4=16=4^2~. For arbitrary ~k\\ge4~, ~2k^2-(k+1)^2=(k-1)^2-2\\ge9-2=7>0~. Together with the hypothesis this yields ~2^{k+1}>(k+1)^2~. Induction proves the weak inequality for every integer from four, with strict inequality from five."]);
ask("Check equality at the base","Calculate ~2^4-4^2~ for the proposed bound ~2^n\\ge n^2~.",
  e,start(4,0),0,"Evaluate each side.",
  "Both the power and the square equal sixteen.",
  "The difference is zero. The base permits equality.");
ask("Reject an earlier base","At index three, calculate the signed difference ~2^3-3^2~.",
  e,start(3,0),-1,"Do not take an absolute value.",
  "The power is eight and the square is nine.",
  "The difference is minus one, so this base does not establish the claim.");
ask("Use the assumed lower bound","Assuming ~2^k\\ge k^2~, the proof derives ~2^{k+1}\\ge2k^2~. What is this lower estimate when ~k=5~?",
  e,start(5,0),50,"Multiply the assumed square by two.",
  "The assumed lower bound is 25.",
  "Doubling gives 50. The actual power is larger.");
ask("Compare the intermediate estimate","At ~k=4~, calculate ~2k^2-(k+1)^2~.",
  e,start(4,0),7,"Evaluate the lower estimate and the next square separately.",
  "The lower estimate is 32 and the next square is 25.",
  "The difference is seven.");
ask("Complete the square","Write ~2k^2-(k+1)^2=(k-1)^2-c~. Find c.",
  e,start(6,0),2,"Expand each side as a quadratic.",
  "The left side gives ~k^2-2k-1~. The square gives ~k^2-2k+1~.",
  "Subtract two from the square to match, so ~c=2~.");
ask("Audit a conditional argument","At ~k=3~, the estimate ~2k^2\\ge(k+1)^2~ is true. Why does this not prove the claim starting at three?",
  e,start(3,0),"The old inequality at three is false","The intermediate estimate is only one part of the argument.",
  "Using it requires ~2^k\\ge k^2~ at the old index.",
  "At three, eight is less than nine. A valid implication cannot supply its missing hypothesis.",["The estimate must be an equality","The old inequality at three is false","Multiplication by two reverses the inequality","The next square is negative"]);
ask("Separate equality from strictness","Find the smallest integer N such that ~2^n>n^2~ for every integer ~n\\ge N~.",
  e,start(5,1),5,"Use the strict result of the step and check the preceding case.",
  "At four the two sides agree, so strictness cannot hold from there.",
  "The step from four onward gives a strict inequality at every successor. Thus ~N=5~.");

section("Check the logical order",undefined,7,[28,29,30],
  "First establish the range in which the recurrence is defined. Then use the proved bounds to sign a difference. For a separate inequality proof, check both the intermediate estimate and the required final comparison.",
  ["A second look at the average","For ~a_0=10~ and ~a_{n+1}=(a_n+6)/2~, the initial value exceeds six. The gap satisfies ~a_{n+1}-6=(a_n-6)/2~, so induction proves ~a_n>6~. Then ~a_{n+1}-a_n=-(a_n-6)/2<0~. The terms decrease while remaining above six."]);
ask("Exit · confirm the first gap","For ~a_0=10~ and ~a_{n+1}=(a_n+6)/2~, find ~a_1-6~.",
  a,start(1,1),2,"Compute the new term before the gap.",
  "The next value is eight.",
  "The gap above six is two.");
ask("Exit · retain a strict inequality","Starting at ten, each update averages the current value with six. What is ~a_3-6~?",
  a,start(3,1),"1/2","Halve the positive gap three times.",
  "The initial gap is four, followed by gaps two and one.",
  "After the third update the gap is one half.");
ask("Exit · complete the reasoning","Suppose ~a_n>6~ for every n and ~a_{n+1}-a_n=-(a_n-6)/2~. What conclusion follows?",
  a,start(5,1),"The sequence is strictly decreasing and bounded below by six","Use the sign of the entire expression.",
  "The positive gap is multiplied by a negative number, giving a strictly negative change.",
  "Every term exceeds six, and every step decreases. Both parts of the conclusion are justified.",["The sequence is strictly decreasing and bounded below by six","The sequence is increasing","The sequence must reach six","The terms eventually lie below six"]);

export const fp1InductionBoundsDeck=assemble(advancedLessons.find(l=>l.id==="fp1InductionBounds")!,groups,cards,{model:a,seed:start(0,0)},{
  hook:"Can a sequence be trapped between two numbers forever and still keep changing direction?",
  objective:"Prove recurrence bounds by induction, use them to sign consecutive differences and justify an exponential inequality.",
  success:"I can control the signs in a rational update and distinguish a preserved bound from a monotonicity argument.",
  codes:"9231 Further Pure Mathematics 1 · 1.7 Proof by induction · Bounds and monotonicity",
  homework:"For ~x_0=3~ and ~x_{n+1}=(2x_n+3)/(x_n+4)~, prove ~1<x_n<2~ for every positive index, starting with the first update. Factor the next difference and deduce the behaviour of the sequence. Test whether the same reasoning gives strict decrease when the initial value equals the positive fixed point.",
  examples,notes:[
    ["Strictness","A positive gap gives a strict bound. A zero gap gives equality."],
    ["Denominator","Establish its sign before multiplying an inequality."],
    ["Direction","Use the difference of consecutive terms and justify the sign of each factor."],
    ["Counterexample","One bounded oscillation rules out a general claim of monotonicity."],
    ["Induction step","A useful intermediate bound must still reach the target."]
  ]
});
