import {advancedLessons} from "./public-advanced-lessons";
import type {P1GpConditionsModel} from "./public-p1-gp-conditions-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<P1GpConditionsModel>();
const test="p1GpRecurrence",param="p1GpParameter",angles="p1GpAngles",domain="p1GpDomain",limits="p1GpLimits";
const start=(...v:number[])=>[...v,0];


section("Test both multiplications",undefined,8,[1,3,5],
  "Three consecutive terms a, b, c of a geometric progression (GP) satisfy ~ar=b~ and ~br=c~ for the same real multiplier r. It follows that ~b^2=ac~. If ~a\\ne0~, set ~r=b/a~ and verify the last step. If ~a=0~, multiplication must leave both following terms at zero. Use this direct check whenever division could lose a case.",
  ["The square test can pass too soon","For ~0,0,-2~ we get ~b^2=0=ac~. Yet the second multiplication would require ~0r=-2~, which is impossible. In contrast ~-2,0,0~ works with ~r=0~. The order matters."]);
ask("Find one multiplier for both arrows","The terms ~4,-6,9~ form a GP. Find its common ratio.",
  test,start(1,1,0),"-3/2","Use the sign from the first pair. Apply that same multiplier to the middle term.",
  "The first step requires ~r=-6/4=-3/2~.",
  "The next step gives ~(-6)(-3/2)=9~. Both equations hold with ~r=-3/2~.");
ask("A zero second term","For the GP ~7,0,0,\\ldots~, find the common ratio.",
  test,start(2,2,0),0,"Use the non-zero first term to determine the ratio.",
  "We need ~7r=0~, so ~r=0~. The next multiplication gives ~0(0)=0~.",
  "Both steps work. The undefined quotient ~0/0~ is unnecessary because the first step has already fixed the ratio.");
ask("A misleading product","Which statement describes the ordered triple ~0,0,5~?",
  test,start(0,3,1),"The square test holds but no real multiplier works.","Compare the two products with the given targets. Can a zero term be followed by 5?",
  "The test ~b^2=ac~ gives ~0^2=0(5)~, which is true.",
  "The second equation would be ~0r=5~. This has no real solution, so the three numbers cannot follow a fixed multiplier.",
  ["The only ratio is zero.","Every ratio works.","The square test holds but no real multiplier works.","The square test fails."]);
ask("A completely zero list","Which real numbers r satisfy both multiplication steps in the triple ~0,0,0~?",
  test,start(3,4,0),"Every real number","Ask whether either multiplication restricts r.",
  "Both equations reduce to ~0r=0~. This is true for each real r.",
  "Every real number is possible. The entries do not determine a unique multiplier.",
  ["Only zero","Only one","Every non-zero real number","Every real number"]);
ask("Locate the failed step","The list ~8,4,-2~ is claimed to be a GP. Keeping the first two entries fixed, what must replace the last entry?",
  test,start(1,6,0),2,"The first jump is positive scaling. Preserve it in the second jump.",
  "The required ratio is ~4/8=1/2~. Multiplying 4 by that value gives 2.",
  "The replacement is 2. Check ~4^2=8(2)~. The original negative final entry failed this test.");

section("Solve for a parameter and check the triple",undefined,10,[6,7,8,10],
  "Use ~b^2=ac~ to find algebraic candidates. Keep both signs when a square is known. Put each result back in the ordered list and verify one common multiplier. If there is an additional restriction on r, apply it only after checking the GP itself.",
  ["A positive ratio can have negative terms","For ~-2,x,-18~ the square condition gives ~x^2=36~, hence ~x=\\pm6~. A positive ratio requires ~x=-6~, giving ~r=3~. With ~x=6~ the ratio is ~-3~. Both unfiltered triples are geometric."]);
ask("Both middle values","Find all real x such that ~2,x,8~ are consecutive terms of a GP.",
  param,start(2,1,0),[-4,4],"The product of the outer terms determines a square. Test both signs.",
  "The equation ~x^2=2(8)=16~ gives ~x=-4~ or ~x=4~.",
  "The corresponding multipliers are ~-2~ and 2. Each takes its own middle value to 8. Both are valid.");
ask("Discard a false zero","Find the real value of x for which ~x,x,4~ form a GP.",
  param,start(0,2,0),4,"Keep zero when factoring, then check the last multiplication.",
  "We have ~x^2=4x~, giving ~x(x-4)=0~. The candidates are 0 and 4.",
  "The triple ~0,0,4~ fails because no multiple of zero is 4. The triple ~4,4,4~ works with ~r=1~, so ~x=4~.");
ask("A convergent branch","A GP starts with ~x+2,x,1~ and has a sum to infinity. Find x and then the sum to infinity.",
  param,start(-1,3,0),[2,8],"Solve the middle-square condition, then compare the magnitudes of the two ratios.",
  "From ~x^2=x+2~ we obtain ~(x-2)(x+1)=0~. The triple ~1,-1,1~ has ratio ~-1~ and its sums alternate.",
  "For ~x=2~ the triple ~4,2,1~ has ratio ~1/2~. The sum is ~4/(1-1/2)=8~. Enter 2, 8.","ordered");
ask("An alternating restriction","The GP ~x+3,2x,x+3,\\ldots~ has a negative common ratio. Find x.",
  param,start(3,4,0),-1,"Factor a difference of two squares and inspect the signs afterwards.",
  "The equation ~4x^2=(x+3)^2~ gives ~(x-3)(3x+3)=0~. Thus ~x=3~ or ~x=-1~.",
  "At 3 all terms equal 6. At ~-1~ the terms ~2,-2,2~ have ratio ~-1~. Only ~x=-1~ qualifies.");
ask("The sign belongs to the multiplier","For the ordered GP ~x,2,x~, the common ratio is positive. Find x.",
  param,start(-2,5,1),2,"A positive middle term alone does not fix the ratio sign.",
  "The condition is ~4=x^2~, so the first term may be ~2~ or ~-2~ before applying the restriction.",
  "For ~x=-2~ the multiplier is ~-1~. For ~x=2~ it is 1. The required value is 2.");

section("Use exact angles and restore signs",undefined,11,[11,13,14,15],
  "A trigonometric triple can give several angles for each possible ratio. Solve the original condition on the whole interval. Use ~\\sin^2\\theta+\\cos^2\\theta=1~ where appropriate. Check zero first terms, then decide whether an extra sign condition eliminates a branch.",
  ["Squares hide the sign of the middle","For ~1,2\\cos\\theta,1~ the test gives ~4\\cos^2\\theta=1~. On ~0^\\circ\\le\\theta<360^\\circ~ the four candidates are 60°, 120°, 240° and 300°. The first and last give ratio 1. The other two give ratio −1."]);
ask("Four directions with two multipliers","Find every angle in degrees on ~0^\\circ\\le\\theta<360^\\circ~ for which ~1,2\\sin\\theta,1~ form a GP.",
  angles,start(0,1,0),[30,150,210,330],"Take both square roots. Each sign occurs twice in the interval.",
  "The condition ~4\\sin^2\\theta=1~ gives ~\\sin\\theta=\\pm1/2~.",
  "Positive sine gives 30° and 150° with ratio 1. Negative sine gives 210° and 330° with ratio ~-1~. Both ratios work.");
ask("A negative ratio in radians","The GP ~\\cos\\theta,1/2,\\cos\\theta~ has negative ratio. For ~0\\le\\theta<2\\pi~, give all coefficients k in ~\\theta=k\\pi~.",
  angles,start(4,2,1),["2/3","4/3"],"Use the middle square. The positive middle term fixes the required sign of cosine.",
  "We need ~\\cos^2\\theta=1/4~. The ratio ~(1/2)/\\cos\\theta~ is negative only when ~\\cos\\theta=-1/2~.",
  "The two angles are ~2\\pi/3~ and ~4\\pi/3~. Their coefficients are ~2/3,4/3~ and both give ~r=-1~.");
ask("A middle sine and an outer square","The terms ~1,\\sin\\theta,\\cos^2\\theta~ form a GP on ~0^\\circ\\le\\theta<360^\\circ~. Give all angles in degrees.",
  angles,start(2,3,0),[45,135,225,315],"The middle square and the final square add to one.",
  "The condition is ~\\sin^2\\theta=\\cos^2\\theta~. Each square therefore equals ~1/2~.",
  "The four angles are 45°, 135°, 225° and 315°. The multiplier is ~\\sin\\theta~, whose square is indeed ~1/2~.");
ask("When an angle gives a false triple","Find the only angle in degrees on ~0^\\circ\\le\\theta<360^\\circ~ for which ~\\sin\\theta,\\sin\\theta,1~ form a GP.",
  angles,start(0,4,0),90,"Check whether a zero first term could reach the non-zero third term.",
  "The equation ~\\sin^2\\theta=\\sin\\theta~ gives ~\\sin\\theta=0~ or 1. The first case gives ~0,0,1~, which fails the multiplier test.",
  "The other case gives ~1,1,1~ with ratio 1. The only required angle is 90°.");
ask("A zero ratio is allowed","Find the angles in degrees for which ~1,\\cos\\theta,0~ form a GP on ~0^\\circ\\le\\theta<360^\\circ~.",
  angles,start(4,5,0),[90,270],"The outer product is zero. Test the resulting middle term by multiplication.",
  "The condition is ~\\cos^2\\theta=0~, so cosine must be zero.",
  "At 90° and 270° the triple is ~1,0,0~. Ratio zero takes 1 to 0 and 0 to 0. Both angles are accepted.");

section("Keep the original domain",undefined,10,[16,18,20],
  "Record every forbidden denominator before simplifying. An identity can give a shorter formula on the original domain. It cannot define an angle that the original triple excludes. If a sum to infinity is required, check ~|r|<1~ for a non-zero start after the domain and multiplication tests.",
  ["A missing point after cancellation","For the triple ~1,(1-\\sin^2\\theta)/\\cos\\theta,\\cos^2\\theta~, require ~\\cos\\theta\\ne0~ first. The middle expression then reduces to cosine. Every permitted angle gives a GP. The angles 90° and 270° in one turn are still excluded."]);
ask("A tangent as multiplier","For ~0^\\circ\\le\\theta<360^\\circ~, find the angles in degrees giving a GP ~1,\\sin\\theta/\\cos\\theta,1~.",
  domain,start(6,1,0),[45,135,225,315],"Keep the cosine restriction, then find both tangent levels.",
  "Require ~\\cos\\theta\\ne0~. The condition becomes ~\\tan^2\\theta=1~, so tangent equals 1 or ~-1~.",
  "The four solutions are 45°, 135°, 225° and 315°. All have non-zero cosine and give ratio 1 or ~-1~.");
ask("A quotient that makes the condition automatic","On ~0^\\circ\\le\\theta<360^\\circ~, consider ~\\cos\\theta,\\sin\\theta,\\sin^2\\theta/\\cos\\theta~. Give all angles in degrees excluded from forming a GP.",
  domain,start(4,2,0),[90,270],"Check the original denominator. Construct a multiplier for every remaining angle.",
  "When ~\\cos\\theta\\ne0~, the multiplier ~r=\\sin\\theta/\\cos\\theta~ takes the first term to the second and the second to the third.",
  "The only exclusions have ~\\cos\\theta=0~, namely 90° and 270°. A zero sine gives a valid zero ratio.");
ask("Does every permitted angle give a limit?","Consider ~\\cos\\theta,\\sin\\theta,\\sin^2\\theta/\\cos\\theta~ for ~0^\\circ\\le\\theta<90^\\circ~. Which angles yield a convergent geometric series?",
  domain,start(3,2,1),"~0^\\circ\\le\\theta<45^\\circ~","The first-quadrant multiplier increases from zero. Compare it with one.",
  "Within the given interval cosine is positive. The ratio is ~\\tan\\theta~, so convergence requires ~0\\le\\tan\\theta<1~.",
  "Tangent reaches 1 at 45°. The solution is ~0^\\circ\\le\\theta<45^\\circ~. At 0° the GP starts ~1,0,0~ and converges.",
  ["~0^\\circ<\\theta<45^\\circ~","~0^\\circ\\le\\theta<45^\\circ~","~0^\\circ\\le\\theta\\le45^\\circ~","~45^\\circ<\\theta<90^\\circ~"]);
ask("A reciprocal multiplier","For angles satisfying ~\\sin\\theta\\ne0~, the terms ~\\sin\\theta,1,1/\\sin\\theta~ start a geometric series. How many angles on ~0\\le\\theta<2\\pi~ give a finite sum to infinity?",
  domain,start(6,3,1),0,"Bound the magnitude of the reciprocal, including the equality case.",
  "The ratio is ~1/\\sin\\theta~. Since ~0<|\\sin\\theta|\\le1~, its magnitude is at least 1.",
  "Even equality gives ratio 1 or ~-1~, neither of which gives a finite sum here. No permitted angle qualifies.");
ask("Cancel but keep the exclusions","Consider ~1,(1-\\cos^2\\theta)/\\sin\\theta,\\sin^2\\theta~ on ~0^\\circ\\le\\theta<360^\\circ~. For which angles in degrees is the original triple undefined?",
  domain,start(0,4,0),[0,180],"Write the denominator restriction before replacing the numerator.",
  "The denominator requires ~\\sin\\theta\\ne0~. On this domain the middle term is ~\\sin^2\\theta/\\sin\\theta=\\sin\\theta~.",
  "The cancelled expression would have a value at 0° and 180°, but the original expression has zero denominator there. Those two angles remain excluded.");

section("Choose the branch using the total",undefined,15,[21,22,24,27],
  "If the non-zero first term a and the third term c are known, solve ~r^2=c/a~. Each real branch gives a possible middle term ~ar~. A finite triple can exist even when the infinite series has no sum. Test each branch separately before using ~S_\\infty=a/(1-r)~.",
  ["A branch below the first term","If ~a=16~ and ~c=1~, then ~r=\\pm1/4~. Both magnitudes are below one. The sums are ~16/(3/4)=64/3~ and ~16/(5/4)=64/5~. A sum below 16 selects the negative ratio."]);
ask("Two sums from one pair of endpoints","An infinite geometric series has first term 8 and third term 2. Give both possible sums to infinity.",
  limits,start(4,1,0),["16/3",16],"Find both ratios and test convergence before calculating each sum.",
  "The equation ~8r^2=2~ gives ~r=\\pm1/2~. Both have magnitude below 1.",
  "The sums are ~8/(1+1/2)=16/3~ and ~8/(1-1/2)=16~. Both reproduce the given third term.");
ask("A valid triple without a limit","A GP has first term 4 and third term 16. How many real choices of its middle term give a convergent series?",
  limits,start(5,2,0),0,"Changing the sign may alter a partial sum without changing the magnitude of the ratio.",
  "The condition ~4r^2=16~ gives ~r=2~ or ~r=-2~. The two possible middle terms are 8 and ~-8~.",
  "Both ratios have magnitude 2. Neither series converges, so the count is zero.");
ask("Recover the missing middle term","The first and third terms of a convergent GP are 12 and 3. Its sum to infinity is 8. Find the second term.",
  limits,start(5,3,0),-6,"Use the given sum to choose between the signs of r.",
  "The equation ~8=12/(1-r)~ gives ~1-r=3/2~, so ~r=-1/2~.",
  "The second term is ~12(-1/2)=-6~. The third is ~(-6)(-1/2)=3~, confirming the choice.");
ask("The smaller possible total","A GP has first term 9 and third term 4. Find the smaller possible sum to infinity.",
  limits,start(4,4,0),"27/5","Use the larger denominator in the sum formula for a positive first term.",
  "We have ~r^2=4/9~, so ~r=\\pm2/3~. Both ratios allow convergence.",
  "The two sums are ~9/(1-2/3)=27~ and ~9/(1+2/3)=27/5~. The smaller is ~27/5~.");
ask("A total above the first term","The first and third terms are 18 and 2. The sum to infinity exceeds 18. Give the common ratio and then the sum.",
  limits,start(3,5,1),["1/3",27],"Test the sign of the ratio using the direction of the change from the first term to the full sum.",
  "From ~18r^2=2~ we get ~r=\\pm1/3~. The negative branch gives ~18/(4/3)=27/2~, below 18.",
  "The positive branch gives ~18/(2/3)=27~. Enter ~1/3~ and 27 in that order.","ordered");
ask("An alternating pair of totals","A GP has first and third terms both equal to 6, and its second term is negative. Find ~S_9~ and then ~S_{10}~.",
  limits,start(9,6,1),[6,0],"The third term fixes the magnitude. Negative second term fixes the sign.",
  "We obtain ~r^2=1~ and ~r=-1~. Consecutive pairs ~6,-6~ each sum to zero.",
  "The first eight terms sum to zero. The ninth term adds 6 and the tenth removes 6. Thus ~S_9=6~ and ~S_{10}=0~.","ordered");
ask("A negative starting value","The first and third terms of a GP are ~-18~ and ~-2~. The second term is positive. Find the sum to infinity.",
  limits,start(3,8,0),"-27/2","The change from a negative first term to a positive second term determines the ratio sign.",
  "Dividing the third term by the first gives ~r^2=1/9~. The sign change requires ~r=-1/3~.",
  "Since ~|r|<1~, the sum is ~-18/(1+1/3)=-27/2~. The second term is 6, confirming its sign.");

section("Exit check",undefined,6,[28,29,30],
  "Respect the original domain. Test both multiplications, keep both signs until the conditions decide between them, and justify the use of a limiting sum.",
  ["When the two roots coincide","For a GP with first term 15 and third term 0, ~15r^2=0~ forces ~r=0~. There is just one branch. The terms are ~15,0,0,\\ldots~ with sum 15."]);
ask("A last zero check","Which lists admit a fixed real multiplier at both steps? Select every valid list.",
  test,start(0,2,1),"~7,0,0~|~0,0,0~|~-12,-6,-3~","Use a direct multiplication test when the first or second entry is zero.",
  "Ratio 0 works for ~7,0,0~. No multiplier works for ~0,0,5~. Every multiplier works for ~0,0,0~.",
  "The final list works with ~r=1/2~. Therefore the first, third and fourth lists qualify.",
  ["~7,0,0~","~0,0,5~","~0,0,0~","~-12,-6,-3~"]);
ask("An angle test with a denominator","Find every angle in degrees on ~0^\\circ\\le\\theta<360^\\circ~ for which ~1,(1-\\cos^2\\theta)/\\sin\\theta,1/4~ is a GP.",
  domain,start(0,5,0),[30,150,210,330],"First exclude zero sine. Simplify the middle term and apply the square test.",
  "For ~\\sin\\theta\\ne0~ the middle term is ~\\sin\\theta~. Thus we require ~\\sin^2\\theta=1/4~.",
  "Both signs of ~1/2~ are possible. The angles are 30°, 150°, 210° and 330°. Each satisfies the original restriction.");
ask("A final alternating series","The first and third terms of a GP are 18 and 8. Its terms alternate in sign. Find the exact sum to infinity.",
  limits,start(5,9,0),"54/5","The sign of the second term distinguishes the two roots.",
  "We have ~r^2=8/18=4/9~, hence ~r=-2/3~ because the signs alternate.",
  "The magnitude is below one. The sum is ~18/(1+2/3)=54/5~.");

export const p1GpConditionsDeck=assemble(advancedLessons.find(l=>l.id==="p1GpConditions")!,groups,cards,{model:test,seed:start(0,3,1)},{
  hook:"The middle square equals the product of the two outer terms. Why can the second arrow still fail? Move the multiplier and watch both targets.",
  objective:"Solve geometric conditions without losing a sign, admitting a false zero triple or restoring an excluded angle.",
  success:"I can verify the actual multiplier, respect the original domain and decide which branches have a finite sum.",
  codes:"9709 P1 · 1.6 Series · Geometric conditions",
  homework:"Find both possible middle entries of a GP with outside terms 3 and 27. Find all angles on ~0\\le\\theta<2\\pi~ for a GP ~1,\\sin\\theta,1/4~. A convergent GP has first term 20 and third term 5. Find both possible sums to infinity.",
  examples,notes:[
    ["Multiply","One r must satisfy both ~ar=b~ and ~br=c~."],
    ["Test","Use ~b^2=ac~ to find candidates. With ~a=0~, check both following terms directly."],
    ["Check the domain","Record denominator restrictions before simplifying."],
    ["Branch","Check both signs of a square root. Test each ratio in the given terms."],
    ["Converge","For a non-zero first term require ~|r|<1~ before using ~a/(1-r)~."]
  ]
});
