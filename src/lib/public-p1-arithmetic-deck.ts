import {advancedLessons} from "./public-advanced-lessons";
import type {P1ArithmeticModel} from "./public-p1-arithmetic-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<P1ArithmeticModel>();
const steps="p1GapSteps",pins="p1PinTerms",fold="p1FoldSum",block="p1PrefixDifference",gate="p1IndexGate";
const start=(...v:number[])=>[...v,0];


section("Index the jumps",undefined,8,[1,3,5],
  "A sequence is an arithmetic progression (AP) when the difference between consecutive terms is constant. Write its first term as a and that difference as d. The term at positive integer position n is ~u_n=a+(n-1)d~. Equal gaps in position give equal changes in value. In particular ~2u_n=u_{n-h}+u_{n+h}~ when all three positions exist.",
  ["A term can be negative","A sequence begins ~11,7,3,\\ldots~ and continues with the same change. There are seven changes before the eighth term. Thus ~u_8=11+7(-4)=-17~. Substitution at ~n=1~ in the rule ~u_n=15-4n~ returns 11."]);
ask("Count gaps from the first point","An arithmetic progression begins ~-11,-7,-3,\\ldots~. Find its fourteenth term.",
  steps,start(4,1,0),41,"Move from the first dot to the fourteenth. Count intervals between dots.",
  "Each step adds ~-7-(-11)=4~. Reaching position 14 from position 1 requires 13 steps.",
  "Therefore ~u_{14}=-11+13(4)=41~. Using fourteen changes would give the next term.");
ask("Run a fractional step backwards","In an AP, ~u_9=4~ and ~d=-5/2~. Find the first term.",
  steps,start(9,2,0),24,"There are eight changes to undo. Decide whether going backwards raises or lowers the value.",
  "Write ~4=a+8(-5/2)=a-20~. The terms decrease as n increases.",
  "Add 20 to recover ~a=24~. Starting there and taking eight downward steps returns 4.");
ask("Read a rule at the right index","An AP is defined by ~u_n=18-3n~ for ~n=1,2,3,\\ldots~. Give a and then d.",
  steps,start(2,3,0),[15,-3],"Find the first two terms. The intercept corresponds to a different index.",
  "At positions 1 and 2 the rule gives ~u_1=15~ and ~u_2=12~.",
  "Their difference is ~12-15=-3~. The requested pair is ~15,-3~. The value 18 would belong to position zero.","ordered");
ask("Which triples work?","Select every list that can be three consecutive terms of an AP in the order given.",
  steps,start(3,4,0),"~(-1,2,5)~|~(13,13,13)~|~(3/4,1/4,-1/4)~","Compare the two successive differences. A difference of zero is allowed.",
  "The first list has differences 3 and 3. The second has differences 0 and 0. The third has differences 3 and 6.",
  "The last list has differences ~-1/2~ and ~-1/2~. All except the third are arithmetic.",
  ["~(-1,2,5)~","~(13,13,13)~","~(3,6,12)~","~(3/4,1/4,-1/4)~"]);
ask("A hidden midpoint","In an AP, ~u_2+u_{14}=82~. What is ~u_8~?",
  steps,start(8,7,0),41,"Compare the numbers of jumps to the left and right of position 8.",
  "Both given positions are six steps from position 8. Hence ~u_2=u_8-6d~ and ~u_{14}=u_8+6d~.",
  "Adding cancels the changes and gives ~2u_8=82~. Thus ~u_8=41~ for every possible common difference.");

section("Rebuild a sequence from observations",undefined,10,[6,7,9,10],
  "Subtract two term equations to eliminate a. For ~j>i~, the total change is ~u_j-u_i=(j-i)d~. Divide by the number of jumps, then work back to the first term. A value belongs to the AP only if the resulting index is a positive integer. When ~d=0~, compare directly with the constant term.",
  ["A candidate in a gap","Suppose ~u_2=9~ and ~u_7=24~. Then ~d=(24-9)/5=3~ and ~a=6~. A proposed term of 20 requires ~6+3(n-1)=20~, giving ~n=17/3~. The nearby terms 18 and 21 confirm that 20 is missing."]);
ask("Pivot through two points","In an AP, ~u_3=16~ and ~u_{11}=-8~. Find a and then d.",
  pins,start(3,1,-1),[22,-3],"Pivot the line through the first observed term until it reaches the second ring.",
  "Between the given positions there are eight equal jumps. Hence ~8d=-8-16=-24~ and ~d=-3~.",
  "The equation ~a+2(-3)=16~ gives ~a=22~. Check ~22+10(-3)=-8~.","ordered");
ask("Keep the half step","An AP has ~u_4=2~ and ~u_{10}=17~. Find ~u_{15}~ as an exact value.",
  pins,start(10,2,1),"59/2","Divide the rise by six jumps, then start at the nearer observation.",
  "The difference is ~d=(17-2)/(10-4)=5/2~. Position 15 is five jumps beyond position 10.",
  "Consequently ~u_{15}=17+5(5/2)=59/2~. No rounding of the step is needed.");
ask("Equal values at different positions","The fifth and twelfth terms of an AP both equal ~-8~. How many of its first 100 terms have value ~-8~?",
  pins,start(5,3,-1),100,"Subtract the two observations before trying to find an index.",
  "The change over seven jumps is zero. Thus ~7d=0~ and ~d=0~.",
  "Every term is the same as the fifth term, so all 100 have value ~-8~. Division by d would be invalid.");
ask("Test actual membership","An AP has ~u_4=13~ and ~u_{12}=37~. Select every value that occurs as a term with positive integer index.",
  pins,start(10,4,0),"31|34","Recover a and d. Test the proposed values in the formula for n.",
  "Here ~d=(37-13)/8=3~ and ~a=13-3(3)=4~. Solving ~3n+1=x~ gives ~n=(x-1)/3~.",
  "The proposed values 1, 30, 31 and 34 require indices 0, ~29/3~, 10 and 11. Only 31 and 34 qualify.",["1","30","31","34"]);
ask("Separate a sum from a difference","For one AP, ~u_3+u_{10}=58~ and ~u_9-u_4=20~. Calculate ~u_{16}~.",
  pins,start(9,5,-2),67,"The difference fixes d. Then use the sum to determine a.",
  "The difference is ~5d=20~, so ~d=4~. The sum is ~2a+11d=58~, giving ~2a=14~ and ~a=7~.",
  "Therefore ~u_{16}=7+15(4)=67~. The two terms in the stated sum are 15 and 43.");

section("Make a rectangle from two sums",undefined,10,[11,13,15],
  "Write ~S_n=u_1+\\cdots+u_n~. Add a second copy in reverse order. Every column now sums to ~a+u_n~, giving ~2S_n=n(a+u_n)~. Equivalently ~S_n=\\dfrac n2[2a+(n-1)d]~. With an odd number of terms the middle term is paired with itself, so the same argument works.",
  ["An odd number of columns","For the first nine terms of the AP ~4,10,16,\\ldots~, the last term is ~4+8(6)=52~. All nine pairs total 56 each, so ~S_9=9(56)/2=252~. This also equals nine times the middle term, 28."]);
ask("Double a row of bars","Find the sum of the first 12 terms of the AP with ~a=7~ and ~d=4~.",
  fold,start(12,1,0),348,"Add the reversed copy. Identify the height shared by all columns.",
  "The last term is ~7+11(4)=51~. Each forward and reverse pair totals ~7+51=58~.",
  "There are twelve such pairs in the doubled sum. Divide ~12(58)=696~ by 2 to obtain ~S_{12}=348~.");
ask("A falling row","Thirteen consecutive terms of an AP start at 41 and end at 17. Find their sum.",
  fold,start(13,2,0),377,"The endpoints already give the mean of the thirteen terms.",
  "In forward and reverse order the paired terms add to ~41+17=58~.",
  "Thus the mean term is 29 and the sum is ~13(29)=377~. The decreasing order does not change the pairing.");
ask("One term determines a total","In an AP only ~u_6=20~ is known. Calculate ~S_{11}~.",
  fold,start(11,3,0),220,"Pair terms at equal distances from the sixth position.",
  "The middle term of the first eleven is the sixth. Each of the five pairs surrounding it has sum ~2(20)=40~.",
  "Include the middle term once. The total is ~5(40)+20=220~. There is no need to recover d.");
ask("Infer the step from the sum","An AP starts at 9 and has ~S_{15}=450~. Find its common difference.",
  fold,start(15,4,0),3,"Find the mean and then the final term.",
  "The mean is ~450/15=30~, so the first and last terms add to 60. The last term is ~60-9=51~.",
  "The change 42 takes fourteen jumps. Hence ~d=42/14=3~.");
ask("Two equal blocks","For an AP with ~d=3~, calculate ~S_{10}-2S_5~ without knowing a.",
  fold,start(10,4,1),75,"Compare the second block of five terms with the first, term by term.",
  "Write the expression as ~(S_{10}-S_5)-S_5~. For each k from 1 to 5, ~u_{k+5}-u_k=5d=15~.",
  "Adding the five differences gives ~5(15)=75~. Every occurrence of a cancels.");

section("Recover terms from totals",undefined,11,[16,18,19,20],
  "Define ~S_0=0~. Subtracting two partial sums leaves only the intervening terms. In particular ~u_n=S_n-S_{n-1}~ and ~u_p+\\cdots+u_q=S_q-S_{p-1}~. Check the first term separately if the given rule for ~S_n~ only holds for positive n. Two observations may contain exactly the same information.",
  ["Which end do we subtract?","If ~S_n=n^2+6n~, the sum from the fourth to the eighth term is ~S_8-S_3=112-27=85~. Subtracting ~S_4~ would remove the fourth term as well. For a single term, ~u_8=S_8-S_7=112-91=21~."]);
ask("Isolate one jump in a total","The sum of the first n terms of an AP is ~S_n=3n^2-5n~. Find ~u_7~.",
  block,start(7,1,1),34,"Move the earlier boundary back by one term only.",
  "The seventh sum is ~S_7=147-35=112~. The preceding total is ~S_6=108-30=78~.",
  "Subtract to obtain ~u_7=112-78=34~. The value 112 includes all six previous terms.");
ask("Read a quadratic sum rule","A sequence satisfies ~S_n=2n^2+7n~ for all positive integers n. Find the first term and then the common difference.",
  block,start(2,2,1),[9,4],"Evaluate the first total, then simplify the difference of two consecutive totals.",
  "The first term is ~S_1=9~. For ~n\\ge2~, ~S_{n-1}=2n^2+3n-5~, so ~u_n=4n+5~.",
  "This rule also gives 9 at position one. The change from one term to the next is 4. The pair is 9, 4.","ordered");
ask("A block that crosses zero","Given ~S_n=n(16-n)~, find the sum from the sixth to the tenth term inclusive.",
  block,start(10,3,5),5,"Decide which five terms should disappear from the earlier total.",
  "The required block is ~S_{10}-S_5=10(6)-5(11)=60-55~.",
  "The result is 5. The terms are ~5,3,1,-1,-3~, so the negative contributions are included.");
ask("Recover two unknowns from two totals","In an AP, ~S_6=114~ and ~S_{10}=270~. Find a and then d.",
  block,start(10,2,4),[9,4],"Divide each total by its length before subtracting.",
  "The two means give ~a+5d/2=19~ and ~a+9d/2=27~. Subtracting gives ~2d=8~, so ~d=4~.",
  "Now ~a=19-5(4)/2=9~. The first and tenth terms are 9 and 45, giving the required mean 27.","ordered");
ask("When two clues say the same thing","An AP with real terms has ~S_5=65~ and ~u_3=13~. How many different APs meet both conditions?",
  block,start(5,4,5),"Infinitely many","Compare the mean of the first five terms with their middle term.",
  "For any AP, ~S_5=5u_3~. Thus both clues reduce to ~a+2d=13~.",
  "Every real d gives a matching first term ~a=13-2d~. For example ~a=5,d=4~ and ~a=13,d=0~ both work. There are infinitely many.",
  ["None","Exactly one","Exactly two","Infinitely many"]);

section("Test the boundary at whole indices",undefined,15,[21,23,24,27],
  "A quadratic in n can have two positive roots, one, or none. For an equality keep every positive integer solution and check each in the sum. For an inequality mark the real solution intervals first, then test the neighbouring integers. The change from ~S_{n-1}~ to ~S_n~ is ~u_n~, so a total can fall after initially rising.",
  ["A strict threshold","With ~a=4,d=2~, the sum is ~S_n=n(n+3)~. To exceed 40 solve ~(n-5)(n+8)>0~. A positive index must satisfy ~n>5~. Since ~S_5=40~ and ~S_6=54~, the first qualifying index is 6."]);
ask("Equal is not enough","For an AP with ~a=6,d=2~, find the smallest positive integer n for which ~S_n>150~.",
  gate,start(10,1,1),11,"Check the total on the boundary itself. Try changing the comparison.",
  "Here ~S_n=n(n+5)~. The inequality factors as ~(n-10)(n+15)>0~. Since ~n>0~, we need ~n>10~.",
  "At 10 the sum is exactly 150. At 11 it is 176. Hence the first valid index is 11.");
ask("A threshold between two totals","An AP starts ~6,9,12,\\ldots~. What is the least number of terms whose sum is at least 100?",
  gate,start(6,2,0),7,"Prove the running total is increasing, then bracket the target.",
  "The terms are positive and ~S_n=3n(n+3)/2~, so each additional term increases the sum.",
  "The totals ~S_6=81~ and ~S_7=105~ lie on opposite sides of 100. The least number of terms is 7.");
ask("The same sum twice","The first term is 17 and the difference is ~-2~. Find all positive integers n satisfying ~S_n=65~.",
  gate,start(5,3,2),[5,13],"Look on both sides of the highest total. Negative terms can take you back to the target.",
  "Use ~S_n=n(18-n)~. The equation becomes ~n^2-18n+65=(n-5)(n-13)=0~.",
  "Both roots are positive integers. At 5 the total is ~5(13)=65~ and at 13 it is ~13(5)=65~. Both count.");
ask("A maximum shared by neighbours","The AP ~18,16,14,\\ldots~ continues into negative values. Find all positive indices n where ~S_n~ is greatest.",
  gate,start(9,4,2),[9,10],"Ask what happens to a partial sum when the next term is zero.",
  "Here ~u_n=20-2n~. The first nine terms are positive, the tenth is zero and all later terms are negative.",
  "The sum rises to ~S_9=90~, stays at ~S_{10}=90~ and then falls. The maximum occurs at both 9 and 10.");
ask("A fall after a pause","For ~u_n=20-2n~, what is the first positive integer n for which ~S_n<S_{n-1}~? Take ~S_0=0~.",
  gate,start(10,4,0),11,"A fall needs a negative change. Find the first negative term.",
  "The difference ~S_n-S_{n-1}=u_n~ is negative when ~20-2n<0~, or ~n>10~.",
  "At position 10 the total stays equal to the previous value. At position 11 it drops from 90 to 88. The first fall is at 11.");
ask("A target that is skipped","For the AP ~6,8,10,\\ldots~, how many positive integer values of n give ~S_n=70~?",
  gate,start(6,5,2),0,"A real root between two indices cannot give a whole number of terms.",
  "The formula ~S_n=n(n+5)~ gives ~S_6=66~ and ~S_7=84~. All terms are positive, so the total is strictly increasing.",
  "No index lies between 6 and 7. All earlier totals are smaller and all later totals are larger. The count is zero.");
ask("How many indices survive?","The partial sums of an AP satisfy ~S_n=n(18-n)~. How many positive integer indices give ~S_n>72~?",
  gate,start(6,6,1),5,"Find both boundary points before deciding which integers to count.",
  "Rearrange to ~n^2-18n+72<0~, so ~(n-6)(n-12)<0~. The product is negative for ~6<n<12~.",
  "The valid indices are 7, 8, 9, 10 and 11. Neither endpoint qualifies. The count is five.");

section("Exit check",undefined,6,[28,29,30],
  "Choose a term rule, a difference of partial sums or an inequality in n. Identify the required quantity before substituting. Justify inclusion or exclusion at each end.",
  ["An endpoint check","For ~S_n=n(12-n)~, the inequality ~S_n\\ge35~ is equivalent to ~(n-5)(n-7)\\le0~. The only integer indices are 5, 6 and 7. Their totals are 35, 36 and 35, confirming both endpoints."]);
ask("A last observation","An AP has ~u_4-u_1=-9~ and ~u_{10}=-5~. Calculate ~u_{13}~.",
  pins,start(10,1,0),-14,"The two changes involve the same number of jumps.",
  "Since ~u_4-u_1=3d=-9~, the common difference is ~-3~.",
  "From position 10 to 13 there are three more jumps, so ~u_{13}=-5+3(-3)=-14~.");
ask("Keep the whole block","For ~S_n=3n^2-5n~, calculate ~u_8+u_9+u_{10}+u_{11}~.",
  block,start(11,1,4),196,"Remove all terms before position 8.",
  "The right total is ~S_{11}=363-55=308~. The unwanted part is ~S_7=147-35=112~.",
  "Subtract to get ~308-112=196~. This keeps four terms, including both endpoints.");
ask("A short window of high totals","For the AP ~17,15,13,\\ldots~, find every positive integer n for which ~S_n\\ge80~.",
  gate,start(8,7,0),[8,9,10],"Solve the quadratic inequality and check whether equality is accepted.",
  "The total ~n(18-n)~ must be at least 80. Thus ~n^2-18n+80=(n-8)(n-10)\\le0~.",
  "This gives ~8\\le n\\le10~. The totals are 80, 81 and 80, so the full set of indices is 8, 9 and 10.");

export const p1ArithmeticDeck=assemble(advancedLessons.find(l=>l.id==="p1Arithmetic")!,groups,cards,{model:gate,seed:start(5,3,2)},{
  hook:"A total reaches 65 after five terms. Can adding eight more terms bring it back to exactly 65? Drag the index across the dots.",
  objective:"Recover an arithmetic progression, connect its terms and partial sums and justify complete sets of integer indices.",
  success:"I can explain why two partial sums may agree and check whether every boundary index belongs.",
  codes:"9709 P1 · 1.6 Series · Arithmetic progressions",
  homework:"An AP has ~u_5=18~ and ~u_{13}=2~. Find a, d and ~S_{20}~. Given ~S_n=n(2n+1)~, sum terms 5 to 9 inclusive. For the AP ~21,19,17,\\ldots~, find every positive integer n with ~S_n\\ge117~.",
  examples,notes:[
    ["Index","The term at position n is ~a+(n-1)d~. Between two observations the change is ~(j-i)d~."],
    ["Pair","~2S_n=n(a+u_n)~. For odd n the mean equals the middle term."],
    ["Subtract","~u_n=S_n-S_{n-1}~ and ~u_p+\\cdots+u_q=S_q-S_{p-1}~."],
    ["Decide","Use ~u_n~ to check whether the total rises, stays still or falls."],
    ["Verify","Keep only positive integer positions. Test both sides of each boundary and include equality only when allowed."]
  ]
});
