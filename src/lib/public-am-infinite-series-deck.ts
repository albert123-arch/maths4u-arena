import {additionalLessons} from "./public-additional-lessons";
import type {AmInfiniteSeriesModel} from "./public-am-infinite-series-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<AmInfiniteSeriesModel>();
const plot="amLimitPlot",testRatio="amLimitTest",disc="amSectorSum",tail="amSumTail",clues="amLimitClues";
const start=(...values:number[])=>[...values,0];

section("Follow the partial sums",undefined,8,[1,4,5],
  "Adding the first n terms gives a partial sum ~S_n~. A series converges if these totals approach a single finite number as n increases without end. That number is its sum to infinity, ~S_{\\infty}~. Compare totals of arithmetic progressions (APs) and geometric progressions (GPs). Look at the next contribution as well as the total so far.",
  ["Totals can approach from above","The terms ~-4,-2,-1,-1/2,\\ldots~ have totals ~-4,-6,-7,-7.5,\\ldots~. The gaps above ~-8~ are 4, 2, 1 and 0.5. They keep halving, so the totals approach ~-8~."]);
ask("Two successive totals","An AP begins ~2,4,6,8,\\ldots~. Give ~S_4~ and ~S_5~ in order.",plot,start(1,4),[20,30],
  "Each dot represents a total from the beginning.","The first four terms have total ~2+4+6+8=20~. The fifth term is 10.",
  "So ~S_5=20+10=30~. The positive contributions keep growing, which rules out a finite limit.","ordered");
ask("Move below zero","An AP begins ~-1,-3,-5,\\ldots~. Find ~S_3~ and ~S_4~.",plot,start(2,4),[-9,-16],
  "Include the negative sign of every term.","The third total is ~-1-3-5=-9~. The next term is ~-7~.",
  "Thus ~S_4=-9-7=-16~. The totals decrease without bound.","ordered");
ask("Explain why doubling fails","For ~2+4+8+16+\\cdots~, choose the two true statements.",plot,start(3,4),"The fourth partial sum is 30.|The additions grow and the totals have no finite limit.",
  "Check what each new term adds to the previous total.","Adding four terms gives 30. The next contribution is 32, so the total jumps to 62.",
  "The positive additions double each time. They cannot tend to zero, which is necessary for the totals to converge.",
  ["The fourth partial sum is 30.","The fourth partial sum is 16.","The additions grow and the totals have no finite limit.","The sums approach 32."]);
ask("Close the gap","For ~2+1+1/2+1/4+\\cdots~, give ~S_4~ and the gap ~4-S_4~.",plot,start(4,4),[3.75,.25],
  "Take the sum of four terms only.","The total is ~2+1+1/2+1/4=15/4~.",
  "The remaining gap is ~4-15/4=1/4~. Each new contribution halves the gap to 4.","ordered");
ask("Cross a limit","The GP starts ~9,-4.5,2.25,\\ldots~. Give the second and third partial sums. Compare each with 6.",plot,start(5,3),[4.5,6.75],
  "Calculate the two totals, keeping the signs.","We get ~S_2=9-4.5=4.5~, below 6. Then ~S_3=4.5+2.25=6.75~, above 6.",
  "The distances from 6 are 1.5 and 0.75. Alternating around a value is consistent with convergence if the distances tend to zero.","ordered");

section("Test the common ratio",undefined,10,[6,8,10,11],
  "For a GP with non-zero first term a, the sum to infinity exists exactly when ~-1<r<1~, equivalently ~\\lvert r\\rvert<1~. For ~r\\ne1~, split the finite formula into ~S_n=\\frac{a}{1-r}-\\frac{ar^n}{1-r}~. In the open interval, ~r^n~ tends to zero, so ~S_{\\infty}=a/(1-r)~. Outside it, the terms fail to approach zero.",
  ["A negative ratio can work","Start at 6 and multiply by ~-1/2~. The powers change sign, but their magnitudes halve. The limiting sum is ~6/(1+1/2)=4~. The totals ~6,3,4.5,3.75,\\ldots~ approach 4 from alternating sides."]);
ask("Inside the interval","A GP has first term 6. Which two ratios give a convergent series?",testRatio,start(-.75,6),"~-3/4~|~0~",
  "Compare each ratio with both endpoints of the open interval.","The numbers ~-3/4~ and 0 both lie strictly between ~-1~ and 1. At zero only the first term contributes.",
  "At ~-1~ the totals alternate without settling. At ~5/4~ the terms grow in magnitude.",
  ["~-1~","~-3/4~","~0~","~5/4~"]);
ask("The positive endpoint","A GP has ~a=6~ and ~r=1~. Which explanation is valid?",testRatio,start(1,5),"The partial sum is ~6n~, so there is no finite limit.",
  "What is added at every step?","All terms are 6. Therefore the sum of the first n terms is ~6n~.",
  "The totals increase without bound. The expression ~6/(1-r)~ cannot be used when ~r=1~.",
  ["The limit is 6 because every term is 6.","The partial sum is ~6n~, so there is no finite limit.","The limit is zero because the difference is zero."]);
ask("The negative endpoint","A student substitutes ~r=-1~ into ~6/(1-r)~ and claims the sum is 3. Give ~S_9~ and ~S_{10}~ for the actual progression.",testRatio,start(-1,9),[6,0],
  "Pair each 6 with the next term.","The terms are ~6,-6,6,-6,\\ldots~. Every pair cancels, so ~S_9=6~ and ~S_{10}=0~.",
  "The same two totals recur for every odd and even count. There is no single limiting sum, even though the expression gives 3.","ordered");
ask("Growing magnitudes","Why does the series with first term 6 and ratio ~-5/4~ fail to converge?",testRatio,start(-1.25,5),"The terms grow in magnitude and do not approach zero.",
  "Test the size of a term after one more multiplication.","Each magnitude is multiplied by ~5/4>1~. Changing the sign does not reduce the size.",
  "For a convergent series, consecutive totals would get closer together. Their difference is a term, and here the terms grow in magnitude.",
  ["Every negative ratio prevents convergence.","The terms grow in magnitude and do not approach zero.","The series converges because the ratio is less than 1."]);
ask("A variable ratio","The first term is 6 and the common ratio is ~(x-2)/4~. Give the lower and upper endpoints of the open interval of x for convergence.",testRatio,start(.5,6),[-2,6],
  "Put the expression for r between the two strict bounds.","From ~-1<(x-2)/4<1~, multiply by positive 4 to get ~-4<x-2<4~.",
  "Add 2 throughout. The interval is ~-2<x<6~. Both endpoints are excluded because they give ratios of magnitude 1.","ordered");
ask("Remove the shrinking part","A GP has ~S_n=4-4(-1/2)^n~. Choose the two true statements.",testRatio,start(-.5,6),"The limiting sum is 4.|The odd partial sums lie above 4.",
  "Consider the sign and size of the subtracted expression.","The power ~(-1/2)^n~ tends to zero, so the limiting sum is 4.",
  "An odd exponent makes the power negative. Subtracting that negative quantity puts the total above 4. Even partial sums lie below 4.",
  ["The limiting sum is 4.","The limiting sum is zero.","The odd partial sums lie above 4.","Every partial sum is below 4."]);

section("Fill a disc in stages",undefined,10,[12,14,16],
  "Imagine a disc divided into sectors whose areas form a GP. Each new sector takes a fixed fraction of the space left. For ~0<r<1~, the total area is ~S_{\\infty}=a/(1-r)~. After n sectors the unfilled fraction of the whole is ~r^n~. The picture uses a fixed screen radius, so read the area values as well as the shapes.",
  ["See the missing fraction","A first sector of area 3 square units is followed by sectors half as large each time. The disc has area ~3/(1-1/2)=6~. The first two sectors fill ~3+1.5=4.5~. The gap is 1.5, a quarter of the whole."]);
ask("Half the remaining area","The first sector has area 6 square units. Each later sector is half as large as the preceding one. Give the area of the whole disc and the area filled after three sectors.",disc,start(6,.5,3),[12,10.5],
  "Test the ratio and then add the first three areas separately.","Since ~0<1/2<1~, the whole area is ~6/(1-1/2)=12~.",
  "The first three sectors cover ~6+3+1.5=10.5~ square units, leaving 1.5 square units.","ordered");
ask("Find the first fraction","A disc is filled by a sequence of sectors starting at 3 square units with area ratio ~3/4~. Give the whole area, then the fraction occupied by the first sector.",disc,start(3,.75,4),[12,.25],
  "The ratio of successive areas differs from the first fraction of the disc.","The whole area is ~3/(1-3/4)=12~ square units.",
  "The first sector occupies ~3/12=1/4~ of the disc, so ~3/4~ is left after the first step.","ordered");
ask("A small gap","Sector areas begin ~9,9/4,9/16,\\ldots~ square units. Give the unfilled area after the first three sectors.",disc,start(9,.25,3),.1875,
  "Use the whole area multiplied by the fraction still missing.","The ratio is ~1/4~ and the whole area is ~9/(1-1/4)=12~.",
  "After three sectors the unfilled area is ~12(1/4)^3=12/64=3/16~ square units.");
ask("Does a small gap vanish?","A first sector of area 6 is followed by sectors with common ratio ~3/4~. Which two statements hold?",disc,start(6,.75,5),"The whole area is 24.|There is a positive gap after every finite count.",
  "Check whether a positive power of ~3/4~ can be exactly zero.","The total is ~6/(1-3/4)=24~ and the area left after n sectors is ~24(3/4)^n~.",
  "This quantity is positive for each finite n. It tends to zero as n increases without bound.",
  ["The whole area is 24.","There is a positive gap after every finite count.","Four sectors fill the disc.","The gap always stays above 1."]);
ask("A ball that keeps bouncing","A ball drops 12 m and each rebound reaches three quarters of the preceding height. Find the sum of all rebound heights and then the total vertical distance travelled, in metres. Use the sector model to represent the heights.",disc,start(9,.75,5),[36,84],
  "The first rebound height is 9 m. Count its upward and downward paths.","The heights have ~a=9~ and ~r=3/4~, so they sum to ~9/(1-3/4)=36~ m.",
  "The initial drop occurs once. All rebound heights count twice, giving ~12+2(36)=84~ m.","ordered");

section("Measure a signed remainder",undefined,11,[17,18,19,21],
  "The signed remainder is ~R_n=S_{\\infty}-S_n~. It is the sum of all the terms after position n. The first omitted term is ~ar^n~, so ~R_n=ar^n/(1-r)=S_{\\infty}r^n~. A negative remainder means the partial sum is above the limit. Use ~\\lvert R_n\\rvert~ for the distance.",
  ["Check the sign","Take ~a=14~ and ~r=-3/4~. The limit is ~14/(1+3/4)=8~. After one term the total is 14, so ~R_1=8-14=-6~. After two terms the total is ~14-10.5=3.5~ and ~R_2=4.5~."]);
ask("An overshoot","For ~18-9+4.5-\\cdots~, give the limiting sum, ~S_3~ and the signed remainder ~R_3~.",tail,start(1,3),[12,13.5,-1.5],
  "Compare the actual third total with the limit.","The ratio is ~-1/2~. The limit is ~18/(1+1/2)=12~, while ~S_3=18-9+4.5=13.5~.",
  "Hence ~R_3=12-13.5=-1.5~. The distance to the limit is positive 1.5.","ordered");
ask("A negative limiting sum","The first term is ~-9~ and the ratio is ~1/4~. Give ~S_{\\infty}~ and ~R_2~.",tail,start(2,2),[-12,-.75],
  "The sign of the first term matters even when the ratio is positive.","We have ~S_{\\infty}=-9/(1-1/4)=-12~.",
  "Thus ~R_2=-12(1/4)^2=-3/4~. Check that ~S_2=-11.25~ lies above the limit.","ordered");
ask("Strictly closer than a quarter","A GP begins ~8,4,2,\\ldots~. Give the smallest n for which the distance from ~S_n~ to the limit is strictly less than ~1/4~, then give this distance.",tail,start(3,6),[7,.125],
  "Test the count where the gap equals a quarter as well as the next count.","The limit is 16 and the distance is ~16(1/2)^n~. At ~n=6~ the distance is exactly ~16/64=1/4~.",
  "This fails the strict inequality. The gaps halve, so the first valid count is 7 with distance ~16/128=1/8~.","ordered");
ask("Track the remainder itself","A series starts at 14 and has ratio ~-3/4~. Give the signed remainders after two and three terms.",tail,start(4,3),[4.5,-3.375],
  "Each remainder is the previous remainder multiplied by the common ratio.","The limiting sum is 8. Hence ~R_2=8(-3/4)^2=9/2~.",
  "The next remainder is ~R_3=(9/2)(-3/4)=-27/8~.","ordered");
ask("When can the total equal the last term?","For a convergent geometric series with non-zero first term, when can ~S_n=u_n~?",tail,start(6,4),"Only at position 1.",
  "For ~n>1~, the difference between the total and the last term is ~S_{n-1}~.","At position one the sum is the first term. For ~n>1~, equality would require ~S_{n-1}=a(1-r^{n-1})/(1-r)=0~.",
  "Since ~a\\ne0~ and ~\\lvert r\\rvert<1~, the power ~r^{n-1}~ cannot equal 1. No later position works.",
  ["Only at position 1.","At every odd position.","At every position if the ratio is zero.","At no position."]);

section("Recover a progression from its limit",undefined,14,[22,23,25,27],
  "Write ~L=S_{\\infty}~ and use ~a=L(1-r)~. A known second term gives ~u_2=Lr(1-r)~. A known two-term sum gives ~S_2=L(1-r^2)~. Solve the relevant equation and test each candidate against the strict interval ~-1<r<1~. In the experiment, the shaded band represents that interval.",
  ["Reject an outside root","If ~L=24~ and ~u_2=-18~, then ~24r(1-r)=-18~. Rearranging gives ~(2r+1)(2r-3)=0~. Reject ~r=3/2~ because the series must converge. For ~r=-1/2~, we get ~a=24(1+1/2)=36~ and ~ar=-18~."]);
ask("Recover the multiplier","The sum to infinity is 16 and the first term is 12. Find the common ratio and the second term.",clues,start(1,0),[.25,3],
  "Rearrange the sum formula for r.","Since ~12=16(1-r)~, we obtain ~1-r=3/4~ and ~r=1/4~.",
  "The ratio is inside the required interval. The second term is ~12(1/4)=3~.","ordered");
ask("Two ratios from the same clue","A geometric series has sum to infinity 16 and second term 3. Give the smaller ratio and its first term, then the larger ratio and its first term.",clues,start(2,.5),[.25,12,.75,4],
  "Substitute ~a=16(1-r)~ into ~ar=3~.","We need ~16r^2-16r+3=0~, so ~(4r-1)(4r-3)=0~. Both ~1/4~ and ~3/4~ are allowed.",
  "The corresponding first terms are ~16(3/4)=12~ and ~16(1/4)=4~. Both give a second term of 3.","ordered");
ask("One point of contact","The sum to infinity is 12 and the second term is 3. Give the ratio and first term.",clues,start(3,0),[.5,6],
  "The quadratic for the ratio is a perfect square.","The equation ~12r(1-r)=3~ reduces to ~4r^2-4r+1=0~, so ~(2r-1)^2=0~.",
  "The repeated root ~r=1/2~ is valid and ~a=12(1-1/2)=6~.","ordered");
ask("Keep the convergent solution","A geometric series has ~S_{\\infty}=16~ and ~u_2=-5~. Give the valid ratio and first term.",clues,start(4,1.25),[-.25,20],
  "Check the magnitude of every candidate ratio.","The equation ~16r(1-r)=-5~ gives ~16r^2-16r-5=0~ and ~(4r+1)(4r-5)=0~.",
  "Only ~r=-1/4~ is inside the interval. Then ~a=16(1+1/4)=20~. The root ~5/4~ cannot give a finite limiting sum.","ordered");
ask("An impossible second term","A claim gives a limiting sum of 12 and a second term of 4. Which explanation correctly tests the claim?",clues,start(5,.5),"The largest possible second term is 3.",
  "Write ~r(1-r)~ by completing the square.","The second term would be ~12r(1-r)=3-12(r-1/2)^2~.",
  "This is at most 3, reached at the valid ratio ~1/2~. Hence no such progression has second term 4.",
  ["The largest possible second term is 3.","A ratio of one gives the required sum.","Every second term below 12 is possible."]);
ask("Use a partial sum as the clue","A GP has ~S_{\\infty}=20~ and ~S_2=15~. Give the negative ratio and its first term, then the positive ratio and its first term.",clues,start(6,0),[-.5,30,.5,10],
  "The remaining total is ~20-15~. Relate that to ~20r^2~.","We have ~20r^2=5~, so ~r^2=1/4~. Both signs satisfy the convergence condition.",
  "When ~r=-1/2~, the first term is 30. When ~r=1/2~, it is 10. In each case the first two terms add to 15.","ordered");

section("Exit check",undefined,7,[28,29,30],
  "State why the limiting sum exists before evaluating it. Use a signed difference for the remainder and test every ratio obtained from an equation.",
  ["A useful boundary check","A claimed sum to infinity of 10 and first term of 20 give ~20=10(1-r)~, so ~r=-1~. The totals alternate between 20 and 0. The equation alone cannot establish convergence."]);
ask("Exit · test the formula first","A series starts with 6 and has ratio ~3/2~. Select the two correct statements.",testRatio,start(1.5,4),"The terms grow in magnitude.|The series has no sum to infinity.",
  "Compare the magnitude of the ratio with 1.","The ratio exceeds 1. The terms start ~6,9,13.5,\\ldots~ and keep increasing.",
  "The positive sums grow without bound. Substituting into ~a/(1-r)~ would give a misleading negative value.",
  ["The limit is ~-12~.","The terms grow in magnitude.","The series has no sum to infinity.","The terms approach zero."]);
ask("Exit · find the remaining sum","For ~12-6+3-\\cdots~, give ~S_{\\infty}~, ~S_4~ and ~R_4~.",tail,start(5,4),[8,7.5,.5],
  "The common ratio is negative and has magnitude below one.","The sum to infinity is ~12/(1+1/2)=8~. The first four terms give ~12-6+3-1.5=7.5~.",
  "The remaining sum is ~8-7.5=1/2~.","ordered");
ask("Exit · recover both progressions","A GP has sum to infinity 32 and second term 6. Give the smaller ratio and its first term, then the larger ratio and its first term.",clues,start(7,0),[.25,24,.75,8],
  "Write the second term as the first term multiplied by r.","We get ~32r(1-r)=6~, which factorises as ~(4r-1)(4r-3)=0~ after rearranging and dividing by 2.",
  "Both ratios are valid. From ~a=32(1-r)~, the pairs are ~1/4,24~ and ~3/4,8~. Each gives ~ar=6~.","ordered");

export const amInfiniteSeriesDeck=assemble(additionalLessons[49],groups,cards,{model:plot,seed:start(7,4)},{
  hook:"Can a running total cross its final value at every step and still settle at that value?",
  objective:"Explain convergence, calculate a geometric sum to infinity and recover a progression using a term or a partial sum.",
  success:"I can test the ratio before dividing, interpret a signed remainder and justify which candidate ratios are valid.",
  codes:"0606 · 12.5 · Convergence",
  homework:"Explain why ~7-7+7-7+\\cdots~ has no finite sum. Find the limiting sum of ~15+3.75+\\cdots~ with ratio ~1/4~ and the first count for which the unfilled part is less than ~1/10~. For a GP with ~S_{\\infty}=40~ and ~S_2=30~, find all possible ratios and first terms.",
  examples,notes:[
    ["Partial sums","A series converges when its partial sums approach one finite number."],
    ["Ratio test for a GP","For ~a\\ne0~, require ~-1<r<1~. Neither endpoint is included."],
    ["Limit","Once the test passes, ~S_{\\infty}=a/(1-r)~."],
    ["Remainder","~R_n=S_{\\infty}-S_n=S_{\\infty}r^n~. Use its magnitude for distance."],
    ["Inverse problem","Set ~a=S_{\\infty}(1-r)~, use the other clue and check every root."]
  ]
});
