import {advancedLessons} from "./public-advanced-lessons";
import type {S2AreaQuantilesModel} from "./public-s2-percentiles-by-area-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<S2AreaQuantilesModel>();
const a="s2AreaQuantilesMedian",b="s2AreaQuantilesLower",c="s2AreaQuantilesUpper",d="s2AreaQuantilesCentral",e="s2AreaQuantilesBracket";
const start=(...v:number[])=>[...v,0];

section("Divide probability in half",undefined,10,[1,2,4],
  "A median m divides the total probability into two equal parts. For a density on ~[a,b]~, solve ~\\int_a^m f(x)\\,dx=1/2~ with ~a\\le m\\le b~. Use the left area to decide whether a trial cut should move right or left. Every density here is zero outside its stated interval.",
  ["A rising line","Suppose ~f(x)=2x~ on ~[0,1]~. The midpoint 0.5 has only ~[x^2]_0^{0.5}=1/4~ of the area on its left. Move right. The equation ~m^2=1/2~ gives ~m=1/\\sqrt2~. The negative root lies outside the support."]);
ask("A half-area equation","A density is ~3x^2~ on ~[0,1]~. Which equation determines its median m?",
  a,start(0,0,0),"~m^3=1/2~","Integrate from the lower endpoint to m.",
  "The integral of ~3x^2~ is ~x^3~.",
  "Evaluating from 0 to m gives ~m^3~. Set this area equal to one half.",["~3m^2=1/2~","~m^3=1/2~","~m^2=1/2~"]);
ask("A test cut","For density ~2x~ on ~[0,1]~, find the area below the trial cut ~x=3/4~.",
  a,start(8,0,0),"9/16","Evaluate the integral rather than the density.",
  "The area is ~[x^2]_0^{3/4}~.",
  "This gives ~9/16~. It exceeds one half, so the median lies to the left.");
ask("A symmetric arch","For ~f(x)=6x(1-x)~ on ~[0,1]~, find the median.",
  a,start(5,1,1),"1/2","Compare the density at x and at ~1-x~.",
  "Replacing x by ~1-x~ leaves the density unchanged.",
  "The two areas on either side of ~1/2~ are equal, so this is the median.");
ask("Reject a second root","The density is ~x/2~ on ~[0,2]~. Find the median to 3 decimal places.",
  a,start(11,0,1),"1.414","Write a quadratic equation for m.",
  "The equation ~[x^2/4]_0^m=1/2~ gives ~m^2=2~.",
  "The positive root is ~\\sqrt2=1.414213\\ldots~. Only this root lies in the interval.","precision");
ask("Shift the interval","X is uniform from 7 to 15. Find the median.",
  a,start(14,0,0),11,"Equal areas correspond to equal widths for this density.",
  "The interval has width 8 and each half has width 4.",
  "Add 4 to the lower endpoint to obtain 11.");

section("Convert a percentile to an area",undefined,10,[6,7,9,10],
  "The pth percentile has probability ~p/100~ below it. Integrate the density from its lower endpoint to the unknown cut. Solve within the support, then check the result by substituting it into the area calculation. The percentile rank and the measurement have different units.",
  ["A translated square law","Let ~f(x)=2(x-2)~ on ~[2,3]~. For the 36th percentile c set ~[(x-2)^2]_2^c=0.36~. Since ~c\\ge2~, the displacement is ~c-2=0.6~. Thus the cut is 2.6, giving the requested area when squared about 2."]);
ask("Read the rank","What probability lies below the 72nd percentile of a continuous distribution?",
  b,start(0,0,0),"18/25","Convert the rank to a proportion.",
  "The area is ~72/100~.",
  "In lowest terms it is ~18/25~.");
ask("First quartile","For density ~2x~ on ~[0,1]~, find the lower quartile.",
  b,start(3,0,0),"1/2","The lower quartile is the 25th percentile.",
  "The area to the left of q is ~q^2~.",
  "Solving ~q^2=1/4~ with ~q\\ge0~ gives ~q=1/2~.");
ask("A cubic area","Suppose ~f(x)=3(x-2)^2~ on ~[2,3]~. Find the 12.5th percentile.",
  b,start(8,1,1),"5/2","Work with the distance above 2.",
  "Integrating gives ~(c-2)^3=0.125=1/8~.",
  "Taking a cube root gives ~c-2=1/2~, so ~c=5/2~.");
ask("Which percentile?","For density ~2(x-2)~ on ~[2,3]~, a marker is placed at 2.8. Give its percentile rank as a number from 0 to 100.",
  b,start(14,0,1),64,"Determine the lower probability first.",
  "The area is ~[(x-2)^2]_2^{2.8}=0.64~.",
  "Multiplying by 100 gives rank 64.");
ask("Locate a cut in time","A duration has density ~3x^2/8~ on ~[0,2]~ hours. Find its 80th percentile in hours to 3 decimal places.",
  b,start(7,1,0),"1.857","The integral to c is ~c^3/8~.",
  "Solve ~c^3/8=0.8~ to get ~c^3=6.4~.",
  "Therefore ~c=\\sqrt[3]{6.4}=1.856635\\ldots~ hours.","precision");

section("Work from the upper tail",undefined,11,[11,12,14,15],
  "A value exceeded by a proportion p leaves area ~1-p~ below it. You can instead integrate directly from the cut to the right endpoint. Draw the tail before writing an equation. In a falling triangular density, the area of the right-hand triangle depends on the square of its width.",
  ["Top nine per cent","The density ~2(1-x)~ on ~[0,1]~ forms a descending triangle. Above c the width is ~1-c~ and the height is ~2(1-c)~. Its area is ~(1-c)^2~. Equating this to 0.09 gives ~1-c=0.3~, so ~c=0.7~. This is the 91st percentile."]);
ask("Exceedance to rank","A continuous measurement exceeds a threshold on 8% of occasions. Give the percentile rank of the threshold.",
  c,start(0,0,0),92,"Subtract the upper share from one.",
  "Below the threshold the probability is ~1-0.08=0.92~.",
  "The rank is 92.");
ask("A falling triangle","For ~f(x)=2(1-x)~ on ~[0,1]~, find the value exceeded with probability 0.25.",
  c,start(3,0,1),"1/2","The tail is a triangle.",
  "The area equation is ~(1-c)^2=1/4~.",
  "Since ~0\\le c\\le1~, take ~1-c=1/2~ to get ~c=1/2~.");
ask("A falling quadratic","A variable has density ~3(1-x)^2~ on ~[0,1]~. Find c if ~P(X>c)=1/64~.",
  c,start(11,1,0),"3/4","Integrate directly to 1.",
  "The upper area is ~[-(1-x)^3]_c^1=(1-c)^3~.",
  "Set ~1-c=1/4~ to get ~c=3/4~.");
ask("Reverse a lower area","Find the 87.5th percentile of a density ~3(1-x)^2~ on ~[0,1]~.",
  c,start(6,1,1),"1/2","Use the remaining 12.5%.",
  "The upper area ~1-0.875=1/8~ equals ~(1-c)^3~.",
  "Therefore ~1-c=1/2~ and ~c=1/2~.");
ask("A high mark","Scores have density ~2x/10000~ on ~[0,100]~. Find the boundary of the highest 19% of scores.",
  c,start(13,0,1),90,"Determine the percentage below the boundary.",
  "The lower area is 0.81, giving ~c^2/10000=0.81~.",
  "The admissible solution is ~c=90~.");

section("Set two cuts",undefined,10,[16,17,19],
  "For a central interval with equal tail probabilities, divide the omitted probability equally between the tails. The central 50% lies between the lower and upper quartiles. The interquartile range is their difference. Equal tail probabilities need not occupy equal lengths.",
  ["Middle half on a rising line","For ~f(x)=2x~ on ~[0,1]~, solve ~q_1^2=1/4~ and ~q_3^2=3/4~. Thus ~q_1=1/2~ and ~q_3=\\sqrt3/2~. The interquartile range is ~(\\sqrt3-1)/2=0.366025\\ldots~. The left tail is wider than the right even though each carries a quarter of the area."]);
ask("Tail budget","An interval contains the central 86% of a continuous distribution with equal tails. Find the probability in each tail.",
  d,start(0,0,0),"7/100","Divide the excluded area equally.",
  "The total outside area is ~1-0.86=0.14~.",
  "Each tail therefore has probability 0.07.");
ask("Uniform quartiles","X is uniform on ~[0,2]~. Give the lower and upper quartiles in that order.",
  d,start(8,1,1),["1/2","3/2"],"Each quarter of the area occupies one quarter of the width.",
  "The 25th percentile is ~2(0.25)=0.5~.",
  "The 75th percentile is ~2(0.75)=1.5~.","ordered");
ask("Range between quartiles","Find the interquartile range for density ~x/2~ on ~[0,2]~ to 3 decimal places.",
  d,start(8,0,1),"0.732","Set the integral to 0.25 and to 0.75 separately.",
  "From ~q^2/4=p~ the two cuts are 1 and ~\\sqrt3~.",
  "Their difference is ~\\sqrt3-1=0.732050\\ldots~.","precision");
ask("Central eighty per cent","For ~f(x)=2x~ on ~[0,1]~, give the upper endpoint of the central 80% interval with equal tails to 3 decimal places.",
  d,start(14,0,0),"0.949","The right tail contains 10%.",
  "The area to the left is 0.9 and the cut satisfies ~c^2=0.9~.",
  "The value is ~\\sqrt{0.9}=0.948683\\ldots~.","precision");
ask("A percentile band","A continuous density is positive throughout its support. Find the probability of lying between its 18th and 83rd percentiles.",
  d,start(11,1,0),"13/20","Subtract the areas to the left of the cuts.",
  "The two lower areas are 0.18 and 0.83.",
  "The difference is ~0.83-0.18=0.65=13/20~.");

section("Refine a numerical answer",undefined,12,[21,22,24,26],
  "Some area equations have no convenient factorisation. Start with an interval known to contain the required cut. At each midpoint integrate from the left end of the support. If the area is below target, keep the right half of the bracket. If above, keep the left half. Continue until the bounds justify the requested precision.",
  ["A median by bracketing","For ~f(x)=(1+3x^2)/2~ on ~[0,1]~, the median satisfies ~(m+m^3)/2=0.5~. The left areas at 0.682 and 0.683 are 0.499607284 and 0.5008059935. The cut lies between them. Testing 0.6825 gives an area greater than 0.5, so the median rounds to 0.682 to three decimal places."]);
ask("First decision","For ~f(x)=6x(1-x)~ on ~[0,1]~, begin locating the lower quartile with a cut at 0.5. Which interval should be kept?",
  e,start(0,0,0),"From 0 to 0.5","Compare the trial area with one quarter.",
  "The area to 0.5 is 0.5 by symmetry.",
  "It exceeds 0.25, so reduce the cut and keep the left half.",["From 0 to 0.5","From 0.5 to 1","Only the point 0.5"]);
ask("A second trial","With ~f(x)=6x(1-x)~ on ~[0,1]~, find the exact area to the left of ~x=1/4~.",
  e,start(1,0,0),"5/32","Integrate both terms of the arch.",
  "The area is ~[3x^2-2x^3]_0^{1/4}~.",
  "This is ~3/16-2/64=5/32~, below the lower quartile target.");
ask("Next midpoint","The lower quartile of a positive density has been placed between 0.25 and 0.5. Find the next trial cut using interval halving.",
  e,start(2,0,0),"3/8","Use the mean of the two current endpoints.",
  "The midpoint is ~(0.25+0.5)/2~.",
  "Thus the next trial is ~0.375=3/8~.");
ask("Locate the lower quartile","For density ~6x(1-x)~ on ~[0,1]~, find the lower quartile to 3 decimal places.",
  e,start(10,0,0),"0.326","Solve the area equation numerically within the support.",
  "Equate ~3q^2-2q^3~ to ~1/4~. At 0.326 the area is 0.249536048, below target.",
  "At 0.3265 the area exceeds 0.25. Hence the cut lies between these trials and rounds to 0.326.","precision");
ask("Reflect the quartile","For density ~6x(1-x)~ on ~[0,1]~, find the upper quartile to 3 decimal places.",
  e,start(13,0,1),"0.674","Reflect the unrounded lower quartile about 0.5.",
  "Solving ~3q^2-2q^3=1/4~ on the interval gives ~q=0.3263518\\ldots~.",
  "Symmetry gives ~1-q=0.6736481\\ldots~, so the upper quartile is 0.674.","precision");
ask("Guaranteed bracket width","A numerical calculation starts with the bracket ~[0,1]~. Find the least number of halvings needed to make its width strictly less than 0.001.",
  e,start(3,1,1),10,"Compare successive powers of two.",
  "After nine halvings the width is ~1/512>0.001~.",
  "After ten it is ~1/1024<0.001~, so ten suffice.");
ask("A rising cubic equation","Find the 25th percentile for density ~(1+3x^2)/2~ on ~[0,1]~ to 3 decimal places.",
  e,start(15,1,0),"0.424","Evaluate the area on either side of a possible rounded answer.",
  "Require ~c+c^3=0.5~. The left side increases throughout the interval.",
  "At 0.4235 it is below 0.5 and at 0.424 it is above. The root rounds to 0.424.","precision");

section("Exit check",undefined,7,[28,29,30],
  "Label the shaded probability before working out any integral. Distinguish the percentile rank from the value at that rank. Reject extraneous roots and keep sufficient digits when comparing two cuts.",
  ["A threshold for the highest quarter","For density ~2(1-x)~ on ~[0,1]~, a right tail of one quarter gives ~(1-c)^2=1/4~. Therefore the threshold is 0.5, even though the percentile rank is 75."]);
ask("Exit · rank","For density ~2x~ on ~[0,1]~, find the percentile rank of 0.9 as a number between 0 and 100.",
  b,start(11,0,0),81,"Start with the lower area.",
  "The integral is ~[x^2]_0^{0.9}=0.81~.",
  "The rank is 81.");
ask("Exit · high values","A duration has density ~2(1-x)~ on ~[0,1]~ hours. Find the time exceeded by 16% of durations, in hours.",
  c,start(6,0,1),"3/5","The upper area is ~0.16~.",
  "Solve ~(1-c)^2=0.16~ with ~c\\le1~.",
  "The tail width is 0.4, hence ~c=0.6~ hour.");
ask("Exit · central width","X is uniform from 2 to 10. Find the interquartile range.",
  d,start(8,1,1),4,"Subtract the 25th percentile from the 75th.",
  "The quartiles are ~2+0.25(8)=4~ and ~2+0.75(8)=8~.",
  "Their difference is 4.");

export const s2AreaQuantilesDeck=assemble(advancedLessons.find(l=>l.id==="s2AreaQuantiles")!,groups,cards,{model:a,seed:start(0,0,0)},{
  hook:"Does cutting a density graph halfway along its base always divide the probability equally?",
  objective:"Find medians, percentiles and equal-tail intervals by integrating a density over the appropriate area.",
  success:"I can decide which tail to use and justify the precision of a numerical cut.",
  codes:"9709 Probability & Statistics 2 · 6.3 · Continuous random variables",
  homework:"The density is ~3x^2/8~ on ~[0,2]~ and zero elsewhere. Find the median. Find the value exceeded by 20% of observations. Calculate the interquartile range, rounding the final results to three decimal places.",
  examples,notes:[
    ["Median","Set the area below the cut equal to one half."],
    ["Rank","The pth percentile has lower area ~p/100~."],
    ["Tail","An upper share of p leaves lower area ~1-p~."],
    ["Spread","The interquartile range is the upper quartile minus the lower quartile."],
    ["Bracket","Test a midpoint by integrating to it. Retain the half containing the required cut."]
  ]
});
