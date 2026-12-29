import {advancedLessons} from "./public-advanced-lessons";
import type {FSPiecewiseDensityModel} from "./public-fs-piecewise-density-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<FSPiecewiseDensityModel>();
const jump="fsJumpValue",scale="fsSplitScale",tent="fsTentShape",gap="fsGapArea",event="fsSplitEvent";
const start=(...v:number[])=>[...v,0];

section("Read a jump and split an interval",undefined,10,[1,2,4],
  "A piecewise probability density function (PDF) uses different rules on different intervals. At a join, the inequality tells you which rule gives the height. A jump is allowed. Changing a single height leaves every interval probability unchanged. For an event crossing a join, split the integral and add the areas.",
  ["Cut a stepped graph","The density is 0.2 for ~0\\le x<2~, 0.6 for ~2\\le x\\le3~ and zero elsewhere. It has area ~2(0.2)+1(0.6)=1~. For ~1.5<X<2.25~, include width 0.5 at height 0.2 and width 0.25 at height 0.6. The result is ~0.1+0.15=0.25~."]);
ask("Read the included branch","A density is ~1/4~ for ~0\\le x<1~, ~3/4~ for ~1\\le x\\le2~ and zero elsewhere. What is ~f(1)~?",
  jump,start(4,0),"3/4","Look at the closed circle. The question asks for a height.",
  "The first condition excludes 1. The second includes 1.",
  "Thus ~f(1)=3/4~ even though ~\\mathrm P(X=1)=0~.");
ask("Reassign a join","A density equals ~1/4~ from 0 to 1 and ~3/4~ from 1 to 2, and vanishes elsewhere. At the join only, its value is changed from ~3/4~ to ~1/4~. Which statement is true?",
  jump,start(4,1),"Every interval probability stays the same","Only one height has changed. What is the width affected?",
  "The alteration is confined to a point. Its contribution to any definite integral is zero.",
  "The two rules give identical probabilities for every interval, including one containing the join.",
  ["The total area falls by 1/2","A jump is no longer allowed","Every interval probability stays the same","X now equals 1 with probability 1/4"]);
ask("Stop beyond the jump","The density is ~1/4~ for ~0\\le x<1~ and ~3/4~ for ~1\\le x\\le2~, zero elsewhere. Find ~\\mathrm P(X\\le1.5)~.",
  jump,start(6,0),"5/8","Include all of the first rectangle and half of the second.",
  "The area up to 1 is ~1/4~. From 1 to 1.5 it is ~\\tfrac12\\times\\tfrac34=3/8~.",
  "Add the disjoint contributions to obtain ~1/4+3/8=5/8~.");
ask("Cross a jump asymmetrically","A density is ~1/4~ on ~[0,1)~ and ~3/4~ on ~[1,2]~, zero elsewhere. Find ~\\mathrm P(1/4<X<3/2)~.",
  jump,start(6,1),"9/16","Mark both ends of the event and the change at 1.",
  "The left contribution is ~(1-1/4)/4=3/16~. The right contribution is ~(3/2-1)\\times3/4=3/8~.",
  "Adding gives ~3/16+6/16=9/16~.");
ask("Recover the upper endpoint","A density is ~1/4~ on ~[0,1)~ and ~3/4~ on ~[1,2]~, zero elsewhere. Find h if ~\\mathrm P(X\\le h)=7/10~.",
  jump,start(7,0),"8/5","The whole left rectangle contributes only one quarter.",
  "The required cut lies beyond 1. Solve ~1/4+3(h-1)/4=7/10~.",
  "The extra width is ~(7/10-1/4)\\times4/3=3/5~. Thus ~h=1+3/5=8/5~, within the second interval.");

section("Determine missing constants",undefined,10,[6,7,9,10],
  "Check that each branch is non-negative. Integrate each rule only over its own interval. The sum of the results must equal one. A second unknown needs another condition such as a stated area or a requirement that the pieces meet at the same height.",
  ["Recover a scale from unequal widths","Suppose the density is ~kx~ on ~[0,2)~, ~3k~ on ~[2,4]~ and zero elsewhere. The triangle contributes ~2k~ and the rectangle ~6k~. Therefore ~8k=1~ and ~k=1/8~. The jump from ~2k~ to ~3k~ is allowed."]);
ask("Balance a triangle and a rectangle","A density is ~cx~ for ~0\\le x<1~, ~c~ for ~1\\le x\\le2~ and zero elsewhere. Find c.",
  scale,start(2,0),"2/3","One contribution has half the area of the other.",
  "The integral is ~[cx^2/2]_0^1+c(2-1)=c/2+c~.",
  "The equation ~3c/2=1~ gives ~c=2/3~. Both pieces are non-negative.");
ask("Raise the second branch","A density is ~cx~ on ~[0,1)~ and ~3c/2~ on ~[1,2]~, zero elsewhere. Find c.",
  scale,start(4,1),"1/2","The second branch has width 1 and a new height.",
  "The two areas are ~c/2~ and ~3c/2~.",
  "Their sum is ~2c=1~, so ~c=1/2~. The sign is valid and the graph jumps.");
ask("Set an unknown plateau","A density is ~x/3~ for ~0\\le x<1~, ~b~ for ~1\\le x\\le3~ and zero elsewhere. Find b.",
  scale,start(2,1),"5/12","The plateau must account for all the area missing after the first piece.",
  "The first area is ~[x^2/6]_0^1=1/6~. That leaves ~5/6~.",
  "Divide by the width 2 to obtain ~b=5/12~. Both heights are non-negative.");
ask("Choose two heights","A density equals a on ~[0,2)~ and b on ~[2,6]~, zero elsewhere. Given ~\\mathrm P(X<2)=0.4~, give a then b.",
  jump,start(4,0),"1/5,3/20","Divide each block probability by its own width.",
  "The first area satisfies ~2a=0.4~, so ~a=0.2~.",
  "The remaining area satisfies ~4b=0.6~, so ~b=0.15=3/20~. The wider block has greater area despite its lower height.","ordered");
ask("Use continuity at a join","The density is ~ax~ on ~[0,2)~, ~b(3-x)~ on ~[2,3]~ and zero elsewhere. The graph is continuous at 2. Give a then b.",
  tent,start(2,0),"1/3,2/3","Match the heights before adding the areas. The slopes can differ.",
  "Continuity gives ~2a=b~. The areas sum to ~2a+b/2=1~.",
  "Substitute ~b=2a~. Then ~3a=1~, so ~a=1/3~ and ~b=2/3~, both positive.","ordered");

section("Turn a sketch into a formula",undefined,11,[11,12,14,15],
  "For a triangular density with support from L to R and peak at m, the height H satisfies ~(R-L)H/2=1~. On the rising segment use ~H(x-L)/(m-L)~. On the falling segment use ~H(R-x)/(R-m)~. Read each base length from its own endpoints.",
  ["Use a shifted origin","A triangular density has endpoints ~(-1,0)~ and ~(5,0)~ and peak at ~x=1~. Its height is ~2/6=1/3~. The rising rule is ~(x+1)/6~ on ~[-1,1]~ and the falling rule is ~(5-x)/12~ on ~(1,5]~. Both give height ~1/3~ at the join by extension. Elsewhere the density is zero."]);
ask("Determine an unknown peak","A triangular PDF has vertices ~(0,0)~, ~(1,H)~ and ~(4,0)~ and is zero elsewhere. Find H.",
  tent,start(2,0),"1/2","Use the full base from 0 to 4.",
  "The total area is ~4H/2=2H~.",
  "Setting this area equal to one gives ~H=1/2~. The location of the peak does not affect this height.");
ask("Find a falling gradient","A triangular density joins ~(0,0)~, ~(1,1/2)~ and ~(4,0)~. What is the slope of the descending segment?",
  tent,start(5,0),"-1/6","Use the horizontal distance from 1 to 4.",
  "The change in height is ~0-1/2=-1/2~ over a run of ~4-1=3~.",
  "The signed slope is ~(-1/2)/3=-1/6~.");
ask("Identify the falling formula","A triangular density joins ~(0,0)~, ~(1,1/2)~ and ~(4,0)~. Which formula applies on ~1<x\\le4~?",
  tent,start(6,0),"(4 − x)/6","Try the two endpoints of the segment.",
  "The formula must reach 0 at 4. Write it as ~k(4-x)~.",
  "The height at the join is ~3k=1/2~, giving ~k=1/6~. The required branch is ~(4-x)/6~.",
  ["x/2","(x − 1)/6","(4 − x)/2","(4 − x)/6"]);
ask("Move the peak and measure a tail","A triangular density joins ~(0,0)~, ~(3,1/2)~ and ~(4,0)~ and is zero elsewhere. Find ~\\mathrm P(X>2)~.",
  tent,start(4,1),"2/3","The event crosses the peak. The complement is one triangle.",
  "The rising branch is ~x/6~. The probability to the left of 2 is ~[x^2/12]_0^2=1/3~.",
  "The requested upper region therefore has probability ~1-1/3=2/3~.");
ask("Recover the peak position","A triangular PDF is zero outside ~[0,4]~ and peaks at m. The probability to the left of m is 0.35. Find m.",
  tent,start(3,0),"7/5","The peak height is fixed by the full base of 4.",
  "Normalising gives height ~1/2~. The smaller triangle on the left has area ~m/4~.",
  "Thus ~m/4=0.35~ and ~m=1.4=7/5~. This lies between 0 and 4.");

section("Handle a gap in the support",undefined,10,[16,17,19],
  "A density may vanish throughout an interval. Draw each active interval and mark the overlap with the event. Reaching further into a gap adds no area. Inside a gap the cumulative probability stays fixed, even if there is more probability to come.",
  ["Compare two cut points","A density is 0.3 on ~[-2,0]~, 0.2 on ~[3,5]~ and zero elsewhere. The total is ~2(0.3)+2(0.2)=1~. Both ~\\mathrm P(X<1)~ and ~\\mathrm P(X<2.5)~ equal 0.6. There is no probability between 0 and 3."]);
ask("Stop in an empty interval","X has density ~1/3~ on ~[0,1]~ and ~2/3~ on ~[2,3]~, zero elsewhere. Find ~\\mathrm P(X<1.5)~.",
  gap,start(4,0),"1/3","Only the first block is to the left of the cut.",
  "From 0 to 1 the area is ~1\\times1/3=1/3~.",
  "The extra width between 1 and 1.5 adds zero area, giving ~1/3~ in total.");
ask("Take part of each block","The density is ~1/3~ on ~[0,1]~ and ~2/3~ on ~[2,3]~, zero elsewhere. Find ~\\mathrm P(0.25<X<2.5)~.",
  gap,start(6,0),"7/12","Discard the part of the interval between 1 and 2.",
  "The included widths are ~3/4~ and ~1/2~. They have different heights.",
  "The sum is ~(3/4)(1/3)+(1/2)(2/3)=1/4+1/3=7/12~.");
ask("Identify an entire range of cuts","X has density ~1/3~ on ~[0,1]~ and ~2/3~ on ~[2,3]~, zero elsewhere. Give the smallest and largest h for which ~\\mathrm P(X<h)=1/3~.",
  gap,start(5,0),[1,2],"Slide across the gap. Check both endpoints too.",
  "The full first area is reached at 1. No additional area is accumulated until the cut moves beyond 2.",
  "All cuts in ~[1,2]~ work, including 2 because an endpoint carries zero probability. Give 1 then 2.","ordered");
ask("Condition after swapping heights","The density is ~2/3~ on ~[0,1]~ and ~1/3~ on ~[2,3]~, zero elsewhere. Find ~\\mathrm P(X<1\\mid X<2.5)~.",
  gap,start(6,1),"4/5","Include half of the second block in the denominator.",
  "The reference area is ~2/3+(1/2)(1/3)=5/6~. The overlap is the whole first block.",
  "Divide ~2/3~ by ~5/6~ to get ~4/5~.");
ask("Diagnose a zero denominator","A density is positive on ~[0,1]~ and ~[2,3]~ and zero elsewhere. What happens if the elementary probability ratio is used to condition on ~1<X<2~?",
  gap,start(4,0),"Division by zero","Determine the probability of the conditioning interval first.",
  "The conditioning interval is in the gap, so its probability is zero.",
  "The area ratio would divide by zero. Even a conditioning interval of positive length can have zero probability.",
  ["The ratio is one","Use the midpoint","Division by zero","The ratio is one half"]);

section("Use split areas in compound events",undefined,12,[21,22,24,26],
  "For conditions on one observation, restrict the graph before computing the numerator and denominator. For independent observations, calculate the necessary single probabilities first. Multiply for the required order, then add any disjoint orders.",
  ["Select observations from two regions","A density is ~1/2~ on ~[0,1]~, ~1/4~ on ~[2,4]~ and zero elsewhere. The region below 3 has area ~1/2+1/4=3/4~. Given a reading below 3, the chance that it is below 1 is ~(1/2)/(3/4)=2/3~. For two independent unfiltered readings the chance both are below 3 is ~(3/4)^2=9/16~."]);
ask("Measure a band across a peak","The density is ~x~ on ~[0,1]~, ~2-x~ on ~(1,2]~ and zero elsewhere. Find ~\\mathrm P(0.5<X<1.5)~.",
  event,start(6,0),"3/4","Each side of the peak contributes an equal area here.",
  "On the left the area is ~[x^2/2]_{0.5}^1=3/8~. Reflection about ~x=1~ gives the same area on the right.",
  "Hence the total is ~3/8+3/8=3/4~.");
ask("Restrict a triangular density","X has density ~x~ on ~[0,1]~, ~2-x~ on ~(1,2]~ and zero elsewhere. Find ~\\mathrm P(X<1.5\\mid X>0.5)~.",
  event,start(6,1),"6/7","Start with the two small triangles of base 0.5.",
  "Each small tail has area ~0.5^2/2=1/8~. The overlap covers ~1-2/8=3/4~.",
  "Conditioning removes just the left tail. The ratio is ~(3/4)/(7/8)=6/7~.");
ask("Move the cut before the peak","X has density ~x~ on ~[0,1]~, ~2-x~ on ~(1,2]~ and zero elsewhere. Find ~\\mathrm P(X>0.75\\mid X<1.5)~.",
  event,start(3,0),"19/28","The overlap is a band from 0.75 to 1.5.",
  "The probability below 1.5 is ~7/8~. The area below 0.75 is ~0.75^2/2=9/32~.",
  "The ratio of the difference to the reference area is ~(28/32-9/32)/(28/32)=19/28~.");
ask("Separate a pair of sensors","Each of two independent readings has density ~1/3~ on ~[0,1]~, ~2/3~ on ~[2,3]~ and zero elsewhere. Find the probability that the readings lie in different blocks.",
  gap,start(4,0),"4/9","The first reading can be in either block.",
  "The block probabilities are ~1/3~ and ~2/3~. One specified order has probability ~(1/3)(2/3)=2/9~.",
  "The other order gives a disjoint event with the same probability. The sum is ~4/9~.");
ask("Compare independent readings with a cut","Two independent readings each have density ~x~ on ~[0,1]~ and ~2-x~ on ~(1,2]~, zero elsewhere. Find the probability that both readings fall below 1.5.",
  event,start(6,0),"49/64","Find one left area, then use independence.",
  "One reading falls below 1.5 with probability ~1-(0.5)^2/2=7/8~.",
  "Both fall below the cut with probability ~(7/8)^2=49/64~.");
ask("Count crossings in three runs","Three independent readings have the same density, ~1/4~ on ~[0,1)~, ~3/4~ on ~[1,2]~ and zero elsewhere. Find the probability that exactly two readings exceed 1.5.",
  jump,start(6,0),"135/512","Compute one upper-tail probability and choose the position of the single failure.",
  "A single success has probability ~(2-1.5)(3/4)=3/8~. Failure has probability ~5/8~.",
  "Independence gives ~3(3/8)^2(5/8)=135/512~ after including all three orders.");
ask("Reconstruct a filter threshold","X has density ~x~ on ~[0,1]~, ~2-x~ on ~(1,2]~ and zero elsewhere. Given ~X>0.5~, the probability of ~X<h~ is ~3/7~. Find h.",
  event,start(4,1),1,"Convert the conditional probability back to an ordinary area.",
  "The required area above 0.5 is ~(3/7)(7/8)=3/8~. Adding the discarded area ~1/8~ gives a left area of ~1/2~.",
  "The peak divides the area in half by symmetry, so ~h=1~. The density is positive inside the support, making this cut unique.");

section("Combine a curve and a step",undefined,7,[28,29,30],
  "The same method works when a segment is curved. Use a definite integral for the curved part, a geometric area where appropriate, and the intersection of events in a conditional probability.",
  ["Recover a step following a parabola","A density equals ~x^2~ on ~[0,1)~, then b on ~[1,3]~ and zero elsewhere. The curve contributes ~1/3~. Thus ~2b=2/3~ and ~b=1/3~. The probability from 0.5 to 2 is ~[x^3/3]_{0.5}^1+1/3=7/24+1/3=5/8~."]);
ask("Scale a curved branch","A density is ~kx^2~ for ~0\\le x<1~, ~2k~ for ~1\\le x\\le2~ and zero elsewhere. Find k.",
  scale,start(3,1),"3/7","The first branch has a curved boundary.",
  "The areas are ~[kx^3/3]_0^1=k/3~ and ~2k~.",
  "The equation ~7k/3=1~ gives ~k=3/7~. Both pieces are non-negative.");
ask("Span a curved join","A density is ~3x^2/7~ on ~[0,1)~, ~6/7~ on ~[1,2]~ and zero elsewhere. Find ~\\mathrm P(1/2<X<3/2)~.",
  scale,start(4,1),"31/56","Separate the integral from the plateau area.",
  "The curved contribution is ~[x^3/7]_{1/2}^1=1/8~. The plateau contributes ~(1/2)(6/7)=3/7~.",
  "The total is ~7/56+24/56=31/56~.");
ask("Limit an accepted record","X has density ~3x^2/7~ on ~[0,1)~, ~6/7~ on ~[1,2]~ and zero elsewhere. Find ~\\mathrm P(X<1\\mid X<3/2)~.",
  event,start(6,1),"1/4","The overlap uses only the curved branch.",
  "Up to 1 the probability is ~[x^3/7]_0^1=1/7~. Up to 1.5 the probability is ~1/7+3/7=4/7~.",
  "The conditional probability is ~(1/7)/(4/7)=1/4~.");

export const fsPiecewiseDensityDeck=assemble(advancedLessons.find(l=>l.id==="fsPiecewiseDensity")!,groups,cards,{model:jump,seed:start(4,0)},{
  hook:"A model gives two different heights at a join. Can changing the rule for that one point affect the chance of passing a filter?",
  objective:"Construct a piecewise density, find its constants and split probability calculations at every join or gap.",
  success:"I can read a graph, justify each integral and recognise when to condition on one observation or multiply for independent observations.",
  codes:"9231 Further Probability & Statistics · 4.1 Continuous random variables · Piecewise densities",
  homework:"The density of X is kx for 0 ≤ x < 2, k for 2 ≤ x ≤ 5 and zero elsewhere. Find k. Find the probability that X is between 1 and 3. Given that X exceeds 1, find the probability that it is below 3.",
  examples,notes:[
    ["Join","A single included point changes a height but no area."],
    ["Constants","Use total area one and any extra condition stated."],
    ["Sketch","Find each linear rule from the endpoints of its own segment."],
    ["Gap","A zero branch adds no probability."],
    ["Condition","Draw the overlap before dividing by the reference area."]
  ]
});
