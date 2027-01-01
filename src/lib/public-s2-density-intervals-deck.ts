import {advancedLessons} from "./public-advanced-lessons";
import type {S2DensityIntervalModel} from "./public-s2-density-intervals-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<S2DensityIntervalModel>();
const a="s2DensityIntervalSupport",b="s2DensityIntervalBand",c="s2DensityIntervalComplement",d="s2DensityIntervalCondition",e="s2DensityIntervalRepetition";
const start=(...v:number[])=>[...v,0];

section("Intersect before integrating",undefined,10,[1,2,4],
  "A continuous density is zero outside its support. For a probability between two limits, integrate only over the part inside the support. Including an endpoint makes no difference because a single point has zero area. In every example here the density is zero outside the stated interval.",
  ["A band partly outside","Let ~f(x)=1-x/2~ for ~0\\le x\\le2~. To find ~P(-1<X<1)~, start at 0. The area is ~[x-x^2/4]_0^1=3/4~. Extending the straight line to negative inputs would add area that the model does not have."]);
ask("Touching the support","A continuous variable has density on ~0\\le x\\le2~ only. Find ~P(-1\\le X\\le0)~.",
  a,start(0,0,0),0,"Identify the overlap of the intervals.",
  "Their only common value is 0.",
  "A single point has probability zero, so the answer is 0.");
ask("Clip a rectangle","X is uniform on ~0\\le x\\le2~. Find ~P(-1/4<X<3/4)~.",
  a,start(3,0,1),"3/8","The effective width starts at zero.",
  "The overlap has length ~3/4~ and the height is ~1/2~.",
  "Its area is ~3/8~.");
ask("Beyond the upper edge","With ~f(x)=1-x/2~ on ~0\\le x\\le2~, find ~P(1.5<X<2.5)~.",
  a,start(10,1,1),"1/16","The right edge of the support is 2.",
  "The required region is a triangle from 1.5 to 2, of height ~1-1.5/2=1/4~ at the left.",
  "Its area is ~\\tfrac12(1/2)(1/4)=1/16~.");
ask("A change of brackets","For a continuous X, by how much does ~P(0.5\\le X\\le1)~ exceed ~P(0.5<X<1)~?",
  a,start(6,1,0),0,"Compare the included values only at the boundaries.",
  "The difference is ~P(X=0.5)+P(X=1)~.",
  "Both probabilities are zero, so there is no change.");
ask("Effective limits","A density is supported on ~-2\\le x\\le3~. For ~P(-5<X<1.5)~, give the lower and upper integration limits in order.",
  a,start(13,0,0),[-2,"3/2"],"Intersect the requested interval with the support.",
  "The larger lower endpoint is −2. The smaller upper endpoint is 1.5.",
  "Integrate from −2 to ~3/2~.","ordered");

section("Compare areas of equal width",undefined,10,[6,7,9,10],
  "If f is a density on an interval containing a and b, with ~a<b~, then ~P(a<X<b)=\\int_a^b f(x)\\,dx~. A constant width can enclose different areas as the band moves. Use an antiderivative at both ends. On a straight line you can also check by a trapezium area.",
  ["Move half a unit","For ~f(x)=x/2~ on ~[0,2]~, the area from 0 to 0.5 is ~[x^2/4]_0^{0.5}=1/16~. From 1.5 to 2 it is ~1-9/16=7/16~. Equal widths have produced probabilities in the ratio 1 to 7."]);
ask("A rising line","For ~f(x)=x/2~ on ~[0,2]~, calculate ~P(0.5<X<1.5)~.",
  b,start(0,0,0),"1/2","Use an antiderivative for the line.",
  "The area is ~[x^2/4]_{1/2}^{3/2}~.",
  "Subtract to obtain ~(9-1)/16=1/2~.");
ask("Upper half of a quadratic","Let ~f(x)=3x^2/8~ on ~[0,2]~. Find ~P(X>1)~.",
  b,start(16,1,1),"7/8","The upper endpoint is 2.",
  "Integrating gives ~[x^3/8]_1^2~.",
  "The difference is ~1-1/8=7/8~.");
ask("A short quadratic band","Let ~f(x)=3x^2/8~ on ~[0,2]~. Find ~P(1/2<X<1)~.",
  b,start(4,1,0),"7/64","Cube each endpoint separately.",
  "The probability is ~[x^3/8]_{1/2}^1=1/8-1/64~.",
  "Hence it equals ~7/64~.");
ask("Recover a band position","For density ~x/2~ on ~[0,2]~, the probability of the interval from a to ~a+1~ is ~5/8~. Find a if the whole band is in the support.",
  b,start(9,0,1),"3/4","Subtract the two squared limits.",
  "Integrating gives ~[(a+1)^2-a^2]/4=(2a+1)/4~.",
  "Equate to ~5/8~ and solve to obtain ~a=3/4~. Its upper end is ~7/4<2~.");
ask("A curved density","On ~0\\le x\\le\\pi/2~ a variable has density ~\\cos x~. Find ~P(0<X<\\pi/6)~.",
  b,start(13,1,1),"1/2","Use radians and integrate cosine.",
  "The antiderivative is ~\\sin x~.",
  "The area equals ~\\sin(\\pi/6)-\\sin0=1/2~.");

section("Use a complement or two disjoint pieces",undefined,11,[11,12,14,15],
  "An event such as ~\\lvert X-c\\rvert>d~ consists of two tails. Integrate the two disjoint pieces and add them, or subtract the central area from one. If you use symmetry, first verify that the density is symmetric about c.",
  ["A central arch","With density ~3x(2-x)/4~ on ~[0,2]~, the central interval from 0.5 to 1.5 has area ~[(3x^2-x^3)/4]_{1/2}^{3/2}=11/16~. The two tails therefore have combined probability ~5/16~. The substitution of ~2-x~ for x leaves the density unchanged, so each tail has area ~5/32~."]);
ask("Absolute distance","X is uniform on ~[0,2]~. Find ~P(\\lvert X-1\\rvert<0.3)~.",
  c,start(0,0,0),"3/10","Convert distance to two boundaries.",
  "The event is ~0.7<X<1.3~, an interval of width 0.6.",
  "The height is 0.5, giving area 0.3.");
ask("A single tail of the arch","For ~f(x)=3x(2-x)/4~ on ~[0,2]~, calculate ~P(X>1.5)~.",
  c,start(8,1,1),"5/32","Reflect the interval around 1.",
  "The area equals the area from 0 to ~1/2~ by symmetry.",
  "Integrating gives ~[(3x^2-x^3)/4]_0^{1/2}=5/32~.");
ask("Outside a band","X is uniform on ~[0,2]~. Find ~P(\\lvert X-1\\rvert>3/4)~.",
  c,start(12,0,1),"1/4","Remove the central band from the full distribution.",
  "The central width is ~3/2~, so the central probability is ~3/4~.",
  "The complement has probability ~1/4~.");
ask("Unequal tails","For ~f(x)=x/2~ on ~[0,2]~, find ~P(X<0.5\\text{ or }X>1.5)~.",
  c,start(7,1,0),"1/2","The two tails have equal widths but different areas.",
  "The lower area is ~1/16~. The upper area is ~1-9/16=7/16~.",
  "The events are disjoint, so their combined probability is ~8/16=1/2~.");
ask("A square in the event","A variable has density ~3x^2/2~ on ~[-1,1]~. Find ~P(X^2>1/4)~.",
  c,start(14,1,1),"7/8","Include negative and positive values of X.",
  "The complement runs from ~-1/2~ to ~1/2~. Its area is ~[x^3/2]_{-1/2}^{1/2}=1/8~.",
  "Subtracting from one gives ~7/8~.");

section("Restrict the available area",undefined,10,[16,17,19],
  "For events A and B with ~P(B)>0~, the conditional probability ~P(A\\mid B)~ is the area satisfying both events divided by the area satisfying B. Redraw the available interval first. A density height cancels in a ratio of lengths only when it is constant across the relevant region.",
  ["Above one, but below 1.5","For ~f(x)=x/2~ on ~[0,2]~, suppose ~X>1~. The available area is ~1-1/4=3/4~. The area satisfying ~1<X<1.5~ is ~9/16-1/4=5/16~. The required share is ~(5/16)/(3/4)=5/12~."]);
ask("Available area","For density ~x/2~ on ~[0,2]~, find the denominator needed to condition on ~X>0.5~.",
  d,start(0,0,0),"15/16","Subtract the excluded lower tail.",
  "The area below 0.5 is ~[x^2/4]_0^{1/2}=1/16~.",
  "The conditioning probability is ~15/16~.");
ask("A conditional upper tail","Given ~X>1~ for density ~x/2~ on ~[0,2]~, find ~P(X>1.5\\mid X>1)~.",
  d,start(8,1,1),"7/12","The smaller event already satisfies the condition.",
  "The upper area is ~1-9/16=7/16~ and the available area is ~3/4~.",
  "Divide to obtain ~7/12~.");
ask("Intersection first","For ~f(x)=x/2~ on ~[0,2]~, find ~P(X<1\\mid X>1/2)~.",
  d,start(11,0,0),"1/5","The favourable region begins at one half.",
  "Its area is ~1/4-1/16=3/16~. The denominator is ~15/16~.",
  "The ratio reduces to ~1/5~.");
ask("A different condition","For ~f(x)=3x^2/8~ on ~[0,2]~, find ~P(X>1/2\\mid X<1)~.",
  d,start(14,1,0),"7/8","Both events must hold in the numerator.",
  "The numerator is ~[x^3/8]_{1/2}^1=7/64~ and the denominator is ~1/8~.",
  "Dividing gives ~7/8~.");
ask("A zero denominator","For a continuous variable, which condition prevents use of the elementary ratio ~P(A\\cap B)/P(B)~?",
  d,start(6,0,1),"B is a single exact value","Inspect the denominator alone.",
  "A single point of a continuous variable has probability zero.",
  "The ratio would divide by zero. A disjoint event with a positive denominator simply gives probability zero.",["B is the full support","A is disjoint from B and B has positive probability","B is a single exact value"]);

section("Repeat a measurement",undefined,12,[21,22,24,26],
  "First integrate to find the probability p of the event on one draw. For m independent draws under the same density, the number satisfying the event has distribution ~\\mathrm B(m,p)~. To find an extreme value probability, translate it to a statement about every draw or at least one draw.",
  ["All below the cut","For ~f(x)=x/2~ on ~[0,2]~, one observation falls below 1 with probability ~1/4~. For three independent observations the chance all are below 1 is ~1/64~. Exactly one below 1 has probability ~3(1/4)(3/4)^2=27/64~. The plot shows the area for one observation."]);
ask("A maximum","Two independent observations have density ~x/2~ on ~[0,2]~. Find the probability their maximum is less than 1.",
  e,start(0,0,0),"1/16","A maximum below 1 requires both readings below 1.",
  "Each has lower area ~[x^2/4]_0^1=1/4~.",
  "Independence gives ~(1/4)^2=1/16~.");
ask("One on each side","Two independent draws have density ~x/2~ on ~[0,2]~. Find the chance of exactly one value below 1.",
  e,start(8,1,0),"3/8","The lower observation can be first or second.",
  "The single-draw areas below and above 1 are ~1/4~ and ~3/4~.",
  "Add the two orders to obtain ~2(1/4)(3/4)=3/8~.");
ask("A minimum","Three independent values have density ~x/2~ on ~[0,2]~. Find the probability the smallest exceeds 1.",
  e,start(8,0,1),"27/64","All three values must exceed 1.",
  "The upper area is ~1-[x^2/4]_0^1=3/4~.",
  "Multiplication gives ~(3/4)^3=27/64~.");
ask("At least one small value","Two independent measurements have density ~x/2~ on ~[0,2]~. Find the probability that at least one is below 0.5.",
  e,start(4,1,1),"31/256","Complement the event that neither is below the cut.",
  "The chance of being below 0.5 is ~1/16~ on one draw.",
  "The required probability is ~1-(15/16)^2=31/256~.");
ask("Expected number","A machine gives 32 readings with common density ~x/2~ on ~[0,2]~. How many readings are expected below 1.5?",
  e,start(12,0,1),18,"Find the area for one reading.",
  "The probability is ~[x^2/4]_0^{3/2}=9/16~.",
  "The expected count is ~32(9/16)=18~.");
ask("Exactly two","Three independent measurements have density ~x/2~ on ~[0,2]~. Find the probability exactly two exceed 1.",
  e,start(8,1,1),"27/64","One must be below 1.",
  "The probabilities above and below are ~3/4~ and ~1/4~.",
  "Choose the lower reading in three ways, giving ~3(3/4)^2(1/4)=27/64~.");
ask("Locate a cut","Two independent observations have density ~x/2~ on ~[0,2]~. Their maximum lies below c with probability ~1/16~. Find c.",
  e,start(10,0,0),1,"Take a square root to recover the single-draw probability.",
  "The probability for one draw is ~1/4~, so ~[x^2/4]_0^c=c^2/4=1/4~.",
  "Only ~c=1~ lies in the support.");

section("Exit check",undefined,7,[28,29,30],
  "Choose the support, translate the event and shade it. Integrate for one measurement before using a complement, conditional probability or repeated trial rule.",
  ["A second chance","A lifetime has density ~1-x/2~ on ~[0,2]~. A lifetime above 1 has area ~1/4~. For two independent lifetimes the probability at least one exceeds 1 is ~1-(3/4)^2=7/16~."]);
ask("Exit · a partial interval","For density ~1-x/2~ on ~[0,2]~, find ~P(1<X<3)~.",
  a,start(8,1,1),"1/4","Restrict the upper endpoint.",
  "The integral is ~[x-x^2/4]_1^2~.",
  "Its value is ~1-3/4=1/4~.");
ask("Exit · conditional area","For density ~x/2~ on ~[0,2]~, find ~P(X<1/2\\mid X<1)~.",
  d,start(13,1,0),"1/4","The numerator is contained in the conditioning event.",
  "The two lower areas are ~1/16~ and ~1/4~.",
  "Divide the first by the second to obtain ~1/4~.");
ask("Exit · both small","Two independent draws have density ~x/2~ on ~[0,2]~. Find the probability both are below 1.5.",
  e,start(12,0,0),"81/256","Work with a single observation first.",
  "Integrating to 1.5 gives ~9/16~.",
  "The required probability is ~(9/16)^2=81/256~.");

export const s2DensityIntervalDeck=assemble(advancedLessons.find(l=>l.id==="s2DensityInterval")!,groups,cards,{model:a,seed:start(0,0,0)},{
  hook:"Can sliding an interval without changing its length change its probability?",
  objective:"Use density areas to solve interval, conditional and repeated observation problems.",
  success:"I can identify the relevant part of the support and explain the denominator of a conditional probability.",
  codes:"9709 Probability & Statistics 2 · 6.3 · Continuous random variables",
  homework:"X has density ~3x^2/8~ on ~[0,2]~ and zero elsewhere. Find the probability between 1 and 1.5. Given that X exceeds 1, find the chance it is below 1.5. For two independent observations, find the probability that exactly one lies between 1 and 1.5.",
  examples,notes:[
    ["Limits","Intersect the event with the support before integrating."],
    ["Endpoints","The inclusion of a single endpoint does not change a continuous probability."],
    ["Complement","Subtract the excluded area from one."],
    ["Condition","Divide the intersection area by the available area."],
    ["Repeat","Obtain the single-draw probability before counting independent successes."]
  ]
});
