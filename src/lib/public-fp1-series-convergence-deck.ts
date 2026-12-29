import {advancedLessons} from "./public-advanced-lessons";
import type {FP1SeriesConvergenceModel} from "./public-fp1-series-convergence-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<FP1SeriesConvergenceModel>();
const a="fp1SeriesFiniteLimit",b="fp1SeriesFirstOmitted",c="fp1SeriesDivergence",d="fp1SeriesSignedError",e="fp1SeriesAccuracy";
const start=(...v:number[])=>[...v,0];

section("Take the limit of the partial sums",undefined,10,[1,2,4],
  "Write ~S_n=u_1+\\cdots+u_n~. A series converges if ~S_n~ tends to a finite number L as n increases without bound. Its sum to infinity is L. First obtain the finite sum, then find the limit. Removing a finite number of initial terms changes the total by exactly their sum.",
  ["A finite expression with a moving endpoint","Suppose ~S_n=n/(n+2)~. Rewrite it as ~1-2/(n+2)~. The fraction tends to zero, so the sum to infinity is one. The first term is ~S_1=1/3~. The series starting at the second term therefore sums to ~1-1/3=2/3~. At the same final index the omitted tail is unchanged."]);
ask("Read a partial sum","For ~S_n=n/(n+2)~, give ~S_4~ as a fraction.",
  a,start(4,0),"2/3","Substitute the index into the whole expression.",
  "The numerator is four and the denominator is six.",
  "Reduce ~4/6~ to ~2/3~.");
ask("Find the limiting total","The partial sums of a series are ~S_n=3n/(n+2)~. Find the sum to infinity.",
  a,start(5,0),3,"Divide the numerator and denominator by n.",
  "The expression becomes ~3/(1+2/n)~.",
  "The denominator tends to one, giving a finite limit of three.");
ask("Change the starting position","If ~\\sum_{r=1}^n u_r=n/(n+2)~, find ~\\sum_{r=2}^{\\infty}u_r~.",
  a,start(3,1),"2/3","Determine the original limit and the first term.",
  "The original limit is one and the first term is ~1/3~.",
  "Removing it leaves ~2/3~.");
ask("Start after several terms","Given ~S_n=n/(n+2)~ for a series beginning at one, find the sum of all terms from index five onwards.",
  a,start(6,1),"1/3","Remove the partial sum through four.",
  "The sum to infinity is one and ~S_4=4/6~.",
  "The required total is ~1-2/3=1/3~.");
ask("Justify a finite limit","Why does ~S_n=5-7/(n+1)~ give a convergent series?",
  a,start(7,0),"The subtracted fraction tends to zero so the partial sums tend to five","Examine the complete expression as n grows.",
  "The denominator grows without bound while the numerator seven is fixed.",
  "The fraction tends to zero, leaving a finite limiting sum of five.",["The first term is positive","The subtracted fraction tends to zero so the partial sums tend to five","Every partial sum equals five","The denominator stays fixed"]);

section("Identify the whole tail",undefined,10,[6,7,9,10],
  "If ~S_n\\to L~, define the remainder ~R_n=L-S_n=\\sum_{r=n+1}^{\\infty}u_r~. The first omitted term is ~u_{n+1}=R_n-R_{n+1}~. It accounts for only part of a positive tail whenever subsequent terms are also positive.",
  ["Use telescoping to read the tail","For ~u_r=2/[r(r+1)(r+2)]~, subtraction of consecutive terms of ~1/[r(r+1)]~ gives ~S_n=1/2-1/[(n+1)(n+2)]~. Thus ~L=1/2~ and ~R_n=1/[(n+1)(n+2)]~. After three terms the tail is ~1/20~. The next term is ~1/60~ and the following tail is ~1/30~. Their sum is ~1/20~."]);
ask("Find a remainder","A series has ~S_n=1/2-1/[(n+1)(n+2)]~. Find ~R_3~.",
  b,start(3,0),"1/20","First find the limit L.",
  "The product in the denominator grows without bound, so ~L=1/2~.",
  "The remainder is the subtracted fraction, giving ~1/(4\\cdot5)=1/20~.");
ask("Locate the first omitted term","After summing ~u_1~ through ~u_4~, what is the index of the first term in the remainder?",
  b,start(4,0),5,"The partial sum includes its final index.",
  "All indices up to four are included.",
  "The next integer is five.");
ask("Recover one term from two tails","For a convergent series with ~R_3=1/20~ and ~R_4=1/30~, find ~u_4~.",
  b,start(3,1),"1/60","Subtract the shorter tail from the longer one.",
  "Since ~R_3=u_4+R_4~, the required term is ~1/20-1/30~.",
  "This is ~3/60-2/60=1/60~.");
ask("Use a repeated product","If ~R_n=1/[(n+1)(n+2)]~, find ~\\sum_{r=6}^\\infty u_r~.",
  b,start(5,0),"1/42","The tail begins one index after the completed partial sum.",
  "This is the remainder after five terms.",
  "Thus ~R_5=1/(6\\cdot7)=1/42~.");
ask("Compare a term with the tail","For a series whose terms are all strictly positive and whose sum is finite, how does ~R_n~ compare with ~u_{n+1}~?",
  b,start(6,1),"The remainder is larger","Separate the first omitted term.",
  "We have ~R_n=u_{n+1}+R_{n+1}~.",
  "The remaining terms are positive, so ~R_{n+1}>0~ and ~R_n>u_{n+1}~.",["They are always equal","The remainder is smaller","The remainder is larger","The remainder is negative"]);

section("Test a tempting conclusion",undefined,11,[11,12,14,15],
  "If a series converges then ~u_n=S_n-S_{n-1}~ tends to zero, since both partial sums approach the same limit. The reverse implication can fail. A slowly decreasing positive term can keep adding enough to make the partial sums unbounded.",
  ["A shrinking term with a growing sum","Take ~u_r=1/(\\sqrt{r+1}+\\sqrt r)~. The denominator grows, so ~u_r\\to0~. Rationalising gives ~u_r=\\sqrt{r+1}-\\sqrt r~. After cancellation, ~S_n=\\sqrt{n+1}-1~. The surviving square root grows without bound. Thus the series diverges even though its terms approach zero."]);
ask("Take the term limit","What is the limit of ~u_r=1/(\\sqrt{r+1}+\\sqrt r)~ as r tends to infinity?",
  c,start(4,0),0,"Compare the numerator and denominator separately.",
  "The numerator remains one while both square roots increase without bound.",
  "The reciprocal tends to zero.");
ask("Recover the boundary expression","If ~u_r=\\sqrt{r+1}-\\sqrt r~, find c such that ~\\sum_{r=1}^n u_r=\\sqrt{n+1}-c~.",
  c,start(5,1),1,"Identify the initial negative contribution.",
  "All interior roots cancel in pairs.",
  "The negative contribution left at the start is ~-\\sqrt1~, so ~c=1~.");
ask("Evaluate the apparent slow growth","For ~S_n=\\sqrt{n+1}-1~, find ~S_8~.",
  c,start(8,0),2,"Use the partial sum rather than an individual term.",
  "Substituting gives ~\\sqrt9-1~.",
  "The value is ~3-1=2~.");
ask("Decide convergence","A series has ~u_n\\to0~ and ~S_n=\\sqrt{n+1}-1~. Which conclusion is justified?",
  c,start(6,0),"The series diverges because its partial sums are unbounded","Check the sequence of totals.",
  "For any proposed upper bound, n can be chosen large enough that the square root exceeds that bound by more than one.",
  "The partial sums have no finite limit, so the series diverges.",["The sum to infinity is zero","The sum to infinity is one","The sum is the first term","The series diverges because its partial sums are unbounded"]);
ask("Show that a threshold is crossed","Find the least positive integer n with ~\\sqrt{n+1}-1>9~.",
  c,start(7,1),100,"Rearrange before squaring the positive sides.",
  "We require ~\\sqrt{n+1}>10~, so ~n>99~.",
  "At 99 equality holds. The first index giving a strict excess is 100.");

section("Separate sign and distance",undefined,10,[16,17,19],
  "The signed remainder is ~R_n=L-S_n~. An overshoot makes this negative. When a question asks about accuracy regardless of direction, use the absolute error ~\\lvert R_n\\rvert~. Alternating partial sums can converge if their distance from the limit tends to zero.",
  ["Approach a limit from both sides","Take ~S_n=2+(-1)^n/(n+1)~. The size of the extra term is ~1/(n+1)~, which tends to zero. Hence ~L=2~. At four the partial sum is ~11/5~, so ~R_4=-1/5~. At five it is ~11/6~, so ~R_5=1/6~. The signs differ, and the absolute error decreases."]);
ask("Find the direction of the error","For ~S_n=2+(-1)^n/(n+1)~, calculate the signed remainder ~R_4~.",
  d,start(4,0),"-1/5","Subtract the partial sum from its limit.",
  "The limit is two and the fourth partial sum is ~2+1/5~.",
  "Thus ~R_4=2-(2+1/5)=-1/5~.");
ask("Move to an odd index","For ~S_n=2+(-1)^n/(n+1)~, find ~R_5~.",
  d,start(5,0),"1/6","At an odd index the extra term is negative.",
  "The fifth partial sum is ~2-1/6~.",
  "Subtracting this from two gives ~1/6~.");
ask("Use a magnitude","For ~S_n=2+(-1)^n/(n+1)~, what is the absolute error after six terms?",
  d,start(6,1),"1/7","The absolute value removes the alternating sign.",
  "At six the signed remainder is ~-1/7~.",
  "The distance from two is ~1/7~.");
ask("Recover a term from alternating errors","If ~R_3=1/4~ and ~R_4=-1/5~, find the term ~u_4~.",
  d,start(3,1),"9/20","Use ~u_{n+1}=R_n-R_{n+1}~.",
  "Subtracting a negative remainder gives ~1/4+1/5~.",
  "This is ~5/20+4/20=9/20~.");
ask("Identify an overshoot","For ~S_n=2+(-1)^n/(n+1)~, which positive indices give a negative remainder?",
  d,start(7,0),"Even indices","A negative remainder occurs when the partial sum is too high.",
  "For even n the extra fraction is positive, so ~S_n>2~.",
  "Hence ~2-S_n<0~ exactly at even indices.",["Even indices","Odd indices","Every index","No index"]);

section("Prove that an index is the least",undefined,12,[21,22,24,26],
  "Identify the exact remainder and decide whether the requested bound is strict. Multiply only by quantities known to be positive. Test the proposed index and its predecessor, and explain why all earlier errors are at least as large as the preceding one.",
  ["Strict versus inclusive accuracy","If ~R_n=1/(n+1)~, the requirement ~R_n<1/10~ gives ~10<n+1~, or ~n>9~. The least integer is ten. At nine the remainder equals the threshold, while at ten it is ~1/11~. The remainders decrease, so no earlier index works. Allowing equality would give nine."]);
ask("Inspect equality","For ~R_n=1/(n+1)~, which index gives exactly ~R_n=1/10~?",
  e,start(9,0),9,"Set the positive denominators equal.",
  "The equation is ~n+1=10~.",
  "The index is nine.");
ask("Find a strict minimum","For ~R_n=1/(n+1)~, find the least positive integer n for which ~R_n<1/10~.",
  e,start(10,0),10,"The two denominators are positive.",
  "Cross multiplication gives ~n+1>10~.",
  "Nine gives equality and ten gives ~1/11~. Since the remainders decrease, ten is the least valid index.");
ask("Allow the endpoint","For ~R_n=1/(n+1)~, find the least positive integer n for which ~R_n\\le1/10~.",
  e,start(9,1),9,"Equality now satisfies the requirement.",
  "The equivalent condition is ~n+1\\ge10~.",
  "At nine the error equals the bound. At eight it is larger, as at every earlier index.");
ask("Change the numerator","For ~R_n=3/(n+2)~, find the least positive integer n giving a remainder less than ~1/20~.",
  e,start(6,0),59,"Cross multiply using positive denominators.",
  "The condition is ~60<n+2~, or ~n>58~.",
  "At 58 the remainder is exactly ~1/20~. At 59 it is smaller, and the remainder decreases with n.");
ask("Use a product bound","The exact remainder is ~1/[(n+1)(n+2)]~. Find the least positive n for which it is at most ~1/90~.",
  e,start(8,1),8,"The denominator must be at least 90.",
  "At seven the product is ~8(9)=72~. At eight it is ~9(10)=90~.",
  "The product is increasing, so eight is the first index meeting the inclusive bound.");
ask("Exclude a product equality","For ~R_n=1/[(n+1)(n+2)]~, find the least positive integer n giving ~R_n<1/90~.",
  e,start(9,0),9,"Compare successive denominator products with 90.",
  "At eight the product equals 90. At nine it is ~10(11)=110~.",
  "The product increases with n. The strict inequality therefore first holds at nine.");
ask("Check absolute accuracy","If ~R_n=(-1)^{n+1}/(n+1)~, find the least positive n with ~\\lvert R_n\\rvert<1/100~.",
  e,start(10,0),100,"Remove the sign before solving.",
  "The absolute error is ~1/(n+1)~, so ~n+1>100~.",
  "The decreasing errors give equality at 99 and a strict pass at 100.");

section("Return to the finite sum",undefined,7,[28,29,30],
  "A complete solution displays a finite sum, identifies its limiting value and subtracts to get the exact tail. An accuracy claim should use that exact expression. Rounding before comparison can hide the distinction between equality and a strict inequality.",
  ["A new initial index","Let ~S_n=\\sum_{r=3}^n 4/[r(r+1)]~ for ~n\\ge3~. The difference ~4/r-4/(r+1)~ gives ~S_n=4/3-4/(n+1)~. The limit is ~4/3~ and the tail after upper index n is ~4/(n+1)~. Since the sum starts at three it contains ~n-2~ terms."]);
ask("Exit · keep the first survivor","Calculate ~\\sum_{r=3}^{\\infty}4/[r(r+1)]~.",
  a,start(4,0),"4/3","Consider the sum through a finite upper index n.",
  "The partial sum is ~4/3-4/(n+1)~ by cancellation.",
  "The subtracted fraction tends to zero, so the limit is ~4/3~.");
ask("Exit · identify the tail","The sum from index three through n is ~4/3-4/(n+1)~. Find the remainder after the term at index seven.",
  b,start(6,0),"1/2","Keep the upper index separate from the number of terms.",
  "The limiting sum is ~4/3~, so the tail is ~4/(n+1)~.",
  "At index seven this is ~4/8=1/2~.");
ask("Exit · report a count","A series starts at index three. After index n its remainder is ~4/(n+1)~. What is the smallest number of terms needed for a remainder strictly less than ~1/5~?",
  e,start(8,0),18,"Find the upper index first, then count from three.",
  "The inequality gives ~n+1>20~. The first possible upper index is 20 because 19 gives equality and the remainder decreases.",
  "The number of terms is ~20-3+1=18~.");

export const fp1SeriesConvergenceDeck=assemble(advancedLessons.find(l=>l.id==="fp1SeriesConvergence")!,groups,cards,{model:a,seed:start(4,0)},{
  hook:"Can the terms approach zero while their running total eventually exceeds any number you choose?",
  objective:"Establish convergence from partial sums, find an exact remainder and justify the least number of terms for a required accuracy.",
  success:"I can distinguish the term from the total, use the correct sign and test a strict or inclusive error bound exactly.",
  codes:"9231 Further Pure Mathematics 1 · 1.3 Summation of series · Convergence and remainders",
  homework:"For ~u_r=6/[(r+1)(r+2)]~ starting at one, obtain the finite sum and the sum to infinity. Write the exact remainder. Find the least number of terms for an error strictly less than ~1/50~ and verify the previous index.",
  examples,notes:[
    ["Convergence","A finite limit of the partial sums gives the sum to infinity."],
    ["Terms","Terms tending to zero alone cannot establish convergence."],
    ["Remainder","Subtract the partial sum from the limiting sum."],
    ["Accuracy","Compare the absolute error with the stated bound."],
    ["Minimum","Check the preceding integer and justify the direction of change."]
  ]
});
