import {advancedLessons} from "./public-advanced-lessons";
import type {FP2RectangleBoundsModel} from "./public-fp2-rectangle-estimates-and-bounds-for-sums-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<FP2RectangleBoundsModel>();
const a="fp2RectangleBoundsRamp",b="fp2RectangleBoundsReciprocal",c="fp2RectangleBoundsSquares",d="fp2RectangleBoundsHarmonic",e="fp2RectangleBoundsDecay";
const start=(...v:number[])=>[...v,0];

section("Place the rectangles",undefined,10,[1,2,4],
  "Divide ~[a,b]~ into n equal strips of width ~h=(b-a)/n~. The boundaries are ~x_k=a+kh~. On an increasing curve the height at the left end is the smallest in each strip. The left sum ~h\\sum_{k=0}^{n-1}f(x_k)~ lies below the integral and the right sum ~h\\sum_{k=1}^n f(x_k)~ lies above it. For strictly increasing continuous f the bounds are strict.",
  ["A rising ramp","For ~f(x)=1+x/2~ on ~[0,4]~, take four strips. The width is one. The left heights sum to ~1+1.5+2+2.5=7~. Switching to the right gives ~1.5+2+2.5+3=9~. Integrating gives ~[x+x^2/4]_0^4=8~. The line cuts each gap into two equal triangles."]);
ask("Mark a boundary","Use six equal strips on ~[2,11]~. Enter the width and the right endpoint of the third strip.",
  a,start(4,0),["3/2","13/2"],"Count from the left boundary at 2.",
  "The width is ~(11-2)/6=3/2~.",
  "Three steps from 2 give ~2+3(3/2)=13/2~.","ordered");
ask("Weight the heights","Use left endpoints and three equal strips to estimate ~\\int_0^6 (2+x)\\,dx~.",
  a,start(3,0),24,"Each height stands on a strip two units wide.",
  "The sample positions are ~0,2,4~, so the heights are ~2,4,6~.",
  "Multiplying their sum by 2 gives ~2(2+4+6)=24~.");
ask("Include the last boundary","For ~f(x)=1+2x~ on ~[0,3]~, use six equal strips. Find the sum of the right rectangle areas.",
  a,start(3,1),"27/2","The last strip reaches 3.",
  "The right heights are ~2,3,4,5,6,7~. Their sum is 27.",
  "Each strip has width ~1/2~, so the area estimate is ~27/2~.");
ask("Bound an unknown integral","A strictly increasing continuous function has values ~1,3,4,8~ at ~x=0,2,4,6~ respectively. Give lower and upper rectangle bounds for its integral from 0 to 6 using these strips.",
  a,start(5,0),[16,30],"Pair each interval with its two endpoint heights.",
  "Lower rectangles use the first three heights. Their area is ~2(1+3+4)=16~.",
  "Upper rectangles use the last three heights, giving ~2(3+4+8)=30~.","ordered");
ask("Identify the missing scale","A learner adds the twelve right endpoint heights on ~[1,4]~ and gets 32. What is the actual right rectangle estimate?",
  a,start(6,1),8,"The total width is three.",
  "Divide 3 by 12 to obtain ~h=1/4~.",
  "The area estimate is ~32/4=8~.");

section("Reverse the inequality",undefined,10,[6,7,9,10],
  "For decreasing f the smallest height is on the right. If L and U denote the lower and upper sums, then ~L\\le\\int_a^b f(x)\\,dx\\le U~. Subtract the sums for a monotone curve on equal strips. All common terms cancel, so ~U-L=h\\lvert f(b)-f(a)\\rvert~. Check monotonicity before using this rule.",
  ["Bracket a logarithm","For ~1/x~ on ~[1,2]~, take two equal strips. The lower sum is ~\\frac12(\\frac23+\\frac12)=7/12~. The upper sum is ~\\frac12(1+\\frac23)=5/6~. Thus ~7/12<\\ln2<5/6~. The gap is ~1/4~, matching the endpoint formula."]);
ask("Follow a falling graph","For a positive strictly decreasing continuous curve on an interval of positive width, which equal-strip estimate is an upper bound for the integral?",
  b,start(3,0),"Left endpoint sum","Locate the tallest point on a single strip.",
  "Since f decreases, each left height is greater than the heights inside its strip.",
  "Summing the areas of these taller rectangles gives an upper bound.",["Left endpoint sum","Right endpoint sum","Both sums"]);
ask("Bracket a second logarithm","Use three unit strips to bound ~\\int_1^4 dx/x~. Enter the lower and upper rectangle sums.",
  b,start(3,1),["13/12","11/6"],"Decide which sum contains the height one.",
  "Right heights give ~1/2+1/3+1/4=13/12~.",
  "Left heights give ~1+1/2+1/3=11/6~.","ordered");
ask("Write the right sum","Use n equal strips for ~1/x~ on ~[1,2]~. What is the area of right rectangle k, where ~1\\le k\\le n~?",
  b,start(4,1),"~1/(n+k)~","Distinguish the height from the area.",
  "At ~x_k=1+k/n~ the height is ~n/(n+k)~.",
  "The width is ~1/n~, so the product is ~1/(n+k)~.",["~1/k~","~n/(n+k)~","~1/(n+k)~"]);
ask("Cancel the interior terms","Find the gap between the rectangle bounds for ~f(x)=2/x~ on ~[1,5]~ with eight equal strips.",
  b,start(6,0),"4/5","The interior heights appear once in each sum.",
  "The width is ~1/2~ and the endpoint difference is ~2-2/5=8/5~.",
  "The gap is ~\\frac12(8/5)=4/5~.");
ask("Challenge the endpoint rule","For ~f(x)=(x-1)^2~ take just one strip on ~[0,2]~. Both endpoint sums equal 2. What fails if these are used as matching lower and upper bounds?",
  b,start(2,0),"The minimum is inside the strip","Sketch the turning point.",
  "The curve falls to zero at ~x=1~ and rises again. Both endpoints give the maximum height.",
  "The one-strip lower height is zero. Splitting at ~x=1~ allows the monotone rule on each part.",["The width should be zero","The minimum is inside the strip","The integral must equal two"]);

section("Shift a unit interval",undefined,11,[11,12,14,15],
  "For strictly increasing continuous f and integer k, compare the rectangle of height ~f(k)~ with the curve on either side of k. On ~[k-1,k]~ it lies above the curve. On ~[k,k+1]~ it lies below. Summing from 1 to n gives ~\\int_0^n f(x)\\,dx<\\sum_{k=1}^n f(k)<\\int_1^{n+1}f(x)\\,dx~ when f is defined on all these intervals.",
  ["Trap a sum of squares","For ~f(x)=x^2~ and ~n=4~, the lower integral is ~64/3~. The upper integral is ~(125-1)/3=124/3~. The sum is ~1+4+9+16=30~, inside the bounds. The model shows the first comparison when you choose right endpoints."]);
ask("Identify a unit sum","With four left rectangles of width one on ~[0,4]~ for ~f(x)=x^2~, what is the sum of their areas?",
  c,start(4,0),14,"The first rectangle has height zero.",
  "The samples occur at ~0,1,2,3~.",
  "Add ~0+1+4+9=14~.");
ask("Use the lower integral","For ~\\sum_{k=1}^5 k^2~, find the lower bound from integrating ~x^2~ over the five unit intervals ending at the sample points.",
  c,start(5,1),"125/3","The first interval ends at 1.",
  "On ~[k-1,k]~, ~x^2\\le k^2~, giving an integral below the sum.",
  "Evaluate ~\\int_0^5 x^2\\,dx=[x^3/3]_0^5=125/3~.");
ask("Shift to the other side","Find the upper integral bound for ~\\sum_{k=1}^5 k^2~ by placing each sample at the left of its own unit strip.",
  c,start(5,1),"215/3","The last interval starts at 5.",
  "The curve lies above the rectangles on the interval from 1 to 6.",
  "The upper integral is ~(6^3-1^3)/3=215/3~.");
ask("Start partway along a sum","For ~\\sum_{k=3}^7 k^2~ give the lower and upper bounds obtained from the two adjacent sets of unit strips.",
  c,start(6,0),["335/3","485/3"],"The endpoint 3 serves as a right sample for the lower integral.",
  "For the lower bound integrate from 2 to 7, giving ~(343-8)/3=335/3~.",
  "Shift both limits one unit right to obtain ~(512-27)/3=485/3~.","ordered");
ask("Apply the comparison to roots","Bound ~\\sum_{k=1}^8\\sqrt{k}~ above using the integral whose strips begin at the sample points.",
  c,start(4,1),"52/3","The square root is increasing.",
  "Integrate from 1 to 9 because each unit rectangle lies below the curve to its right.",
  "Use ~[2x^{3/2}/3]_1^9=2(27-1)/3=52/3~.");

section("Handle a missing first strip",undefined,10,[16,17,19],
  "For decreasing positive f, ~\\int_k^{k+1}f(x)\\,dx<f(k)~ if f decreases strictly. The matching upper integral uses ~[k-1,k]~. If f is undefined at zero, keep the first term of the sum and apply the upper comparison only from ~k=2~.",
  ["The harmonic sum","Write ~H_n=\\sum_{k=1}^n1/k~ for ~n\\ge2~. On ~[k,k+1]~ the curve ~1/x~ lies below height ~1/k~ in the interior. Summing gives ~\\ln(n+1)<H_n~. For ~k=2,\\ldots,n~ use ~[k-1,k]~ to get ~H_n-1<\\int_1^n dx/x=\\ln n~. Hence ~H_n<1+\\ln n~."]);
ask("Build the lower comparison","Which integral gives a lower bound for ~1+1/2+\\cdots+1/6~ by using each sample as a left endpoint?",
  d,start(5,0),"~\\int_1^7 dx/x~","The six unit intervals begin at the integers 1 to 6.",
  "The left heights of the decreasing curve are above the curve. The integral is therefore smaller than the sum.",
  "The strips cover ~[1,7]~, giving ~\\ln7~ as a lower bound.",["~\\int_0^6 dx/x~","~\\int_1^7 dx/x~","~\\int_2^8 x\\,dx~"]);
ask("Isolate the first term","For ~n\\ge2~, the standard upper bound for ~H_n~ obtained from ~1/x~ has the form ~A+\\ln n~. What is A?",
  d,start(4,0),1,"Start the integral at one.",
  "For ~k\\ge2~, ~1/k<\\int_{k-1}^k dx/x~. The integral from 1 to n controls the terms starting with ~1/2~.",
  "Adding back the first term gives ~A=1~.");
ask("Bound a block of reciprocals","Put ~T=\\sum_{k=4}^8 1/k~. Use adjacent unit intervals to obtain ~\\ln A<T<\\ln B~. Enter A and B.",
  d,start(5,1),["9/4","8/3"],"For decreasing f the lower integral is shifted to the right.",
  "Integrating over ~[4,9]~ gives the lower bound ~\\ln(9/4)~.",
  "The upper integral runs from 3 to 8 and equals ~\\ln(8/3)~.","ordered");
ask("Compare inverse squares","Use the adjacent integral bounds for ~\\sum_{k=3}^6 1/k^2~. Enter the lower and upper bounds.",
  d,start(6,0),["4/21","1/3"],"An antiderivative of ~x^{-2}~ is ~-1/x~.",
  "The curve decreases, so the lower integral runs from 3 to 7 and gives ~1/3-1/7=4/21~.",
  "The upper one runs from 2 to 6 and gives ~1/2-1/6=1/3~.","ordered");
ask("Quantify a shifted error","For ~T=\\sum_{k=5}^{10}1/k^2~, subtract the lower integral bound from the upper one. Give the gap.",
  d,start(4,1),"9/220","Cancel the shared integral over ~[5,10]~.",
  "The difference is ~\\int_4^5 x^{-2}\\,dx-\\int_{10}^{11}x^{-2}\\,dx~.",
  "This gives ~1/4-1/5-1/10+1/11=9/220~.");

section("Choose enough rectangles",undefined,12,[21,22,24,26],
  "A monotone curve on a fixed interval has gap ~G=(b-a)\\lvert f(b)-f(a)\\rvert/n~. Each endpoint estimate is within G of the integral. The average of the two estimates is within ~G/2~. A request for a gap strictly below a tolerance uses a strict inequality. Check the last rejected integer as well as the first accepted one.",
  ["A strict tolerance","For ~f(x)=e^{-x}~ on ~[0,2]~, ~G=2(1-e^{-2})/n~. To get ~G<0.2~, require ~n>10(1-e^{-2})\\approx8.647~. Thus 9 strips work. At 8 strips the gap is about 0.216, too large. Test both counts in the model."]);
ask("Predict a refinement","For a monotone curve on a fixed interval the endpoint sums differ by ~3/10~ at four strips. What is their gap at twelve equal strips?",
  e,start(8,0),"1/10","Only the width changes in the gap formula.",
  "Increasing the number from 4 to 12 divides the width by 3.",
  "The new gap is ~(3/10)/3=1/10~.");
ask("Respect a strict target","For ~f(x)=1/x~ on ~[1,4]~, find the least number of equal strips giving a gap strictly below ~1/20~.",
  e,start(9,1),46,"Test what happens at equality.",
  "The gap is ~3(1-1/4)/n=9/(4n)~. The strict inequality gives ~n>45~.",
  "At 45 strips the gap equals the target. The first acceptable count is 46.");
ask("Allow equality","For ~f(x)=\\sqrt x~ on ~[1,9]~, what is the smallest n with gap at most ~2/5~?",
  e,start(7,0),40,"The endpoint difference is 2.",
  "The gap is ~8(3-1)/n=16/n~.",
  "Solving ~16/n\\le2/5~ gives ~n\\ge40~, with equality permitted.");
ask("Use both estimates","A lower sum is ~27/8~ and an upper sum is ~29/8~. Enter their average and its guaranteed maximum absolute error from these bounds.",
  e,start(6,1),["7/2","1/8"],"The midpoint of the interval of possible answers is equally far from either end.",
  "Half the sum is ~56/16=7/2~.",
  "Half the gap is ~(29-27)/16=1/8~.","ordered");
ask("Plan a guaranteed average","On ~[0,3]~, a decreasing function has ~f(0)=7~ and ~f(3)=2~. Find the least n for which the half-gap bound is at most ~1/16~.",
  e,start(11,0),120,"Multiply the interval length by the drop in height.",
  "The full gap is ~15/n~, giving half-gap ~15/(2n)~.",
  "Solve ~15/(2n)\\le1/16~ to obtain ~n\\ge120~.");
ask("Interpret a bound","Two rectangle bounds differ by 0.04. What follows about the absolute error of the lower sum?",
  e,start(4,1),"It is at most 0.04","The integral can lie anywhere between the bounds.",
  "The lower sum cannot exceed the integral and the upper sum cannot fall below it.",
  "The full gap is a safe upper limit on this error. Its precise value depends on the curve.",["It is exactly 0.04","It is exactly 0.02","It is at most 0.04"]);
ask("Separate width from range","When a slider increases n, the interval changes from ~[0,n]~ to ~[0,2n]~ and the strip count doubles too. By what factor does the strip width change?",
  e,start(9,0),1,"Work out both widths directly.",
  "The original width is ~n/n=1~. The new width is ~2n/(2n)=1~.",
  "The factor is 1. More rectangles do not guarantee a smaller width on a growing interval.");

section("Read the indices first",undefined,7,[28,29,30],
  "Identify the strip width, the first and last sample and the direction of change. Write a single-strip inequality before adding it. Check that the integration limits join without gaps. For a tolerance, distinguish the gap from the actual error.",
  ["One sum, two placements","Let ~S=\\sum_{k=2}^5 2k~. Integrating ~2x~ from 1 to 5 gives 24, below S. Integrating from 2 to 6 gives 32, above S. Direct addition gives ~S=28~. The midpoint works exactly here because the graph is a line."]);
ask("Exit · Non-unit strips","Use four equal strips on ~[1,3]~ for ~f(x)=x^2~. Give the lower and upper sums.",
  a,start(4,0),["27/4","43/4"],"The width is half a unit.",
  "The left sum is ~\\frac12(1+9/4+4+25/4)=27/4~.",
  "Replace the first height by 9 and retain the width. The upper sum is ~27/4+4=43/4~.","ordered");
ask("Exit · Bound a tail","Use adjacent unit intervals to find a lower and an upper integral bound for ~\\sum_{k=6}^{10}k^{-2}~.",
  d,start(6,1),["5/66","1/10"],"Move right for the smaller integral.",
  "The lower bound is ~[-1/x]_6^{11}=1/6-1/11=5/66~.",
  "The upper bound is ~[-1/x]_5^{10}=1/5-1/10=1/10~.","ordered");
ask("Exit · Set a precision","Choose the least n for which the gap for ~f(x)=3/(x+1)~ on ~[0,2]~ is strictly below 0.025.",
  e,start(10,0),161,"Use the full gap and check the inequality sign.",
  "The endpoint heights are 3 and 1. The gap is ~4/n~.",
  "Since ~4/n<1/40~ means ~n>160~, choose 161.");

export const fp2RectangleBoundsDeck=assemble(advancedLessons.find(l=>l.id==="fp2RectangleBounds")!,groups,cards,{model:a,seed:start(4,0)},{
  hook:"Can you certify how close a rectangle estimate is without evaluating the integral?",
  objective:"Construct upper and lower sums, place unit strips to bound finite sums and choose a count for a given tolerance.",
  success:"I can justify which side gives each bound and explain what the gap guarantees.",
  codes:"9231 Further Pure Mathematics 2 · Integration · 2.4",
  homework:"Use three equal strips to bound the integral of ~x^2~ over ~[0,6]~. Find adjacent integral bounds for ~\\sum_{k=2}^5 k^{-2}~. Find the least strip count for a gap below ~1/50~ for ~2/x~ on ~[1,3]~.",
  examples,notes:[
    ["Width","Multiply each height by ~h=(b-a)/n~."],
    ["Direction","Increasing gives a left lower sum. Decreasing gives a right lower sum."],
    ["Cancellation","The equal-strip gap for monotone f is ~h\\lvert f(b)-f(a)\\rvert~."],
    ["Indices","A sample at k is the right end of ~[k-1,k]~ and the left end of ~[k,k+1]~."],
    ["Accuracy","The average is within half the gap of the integral."]
  ]
});
