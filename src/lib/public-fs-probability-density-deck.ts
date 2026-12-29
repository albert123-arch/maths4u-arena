import {advancedLessons} from "./public-advanced-lessons";
import type {FSDensityModel} from "./public-fs-probability-density-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<FSDensityModel>();
const flat="fsNarrowUniform",scale="fsTriangleScale",valid="fsPositiveDensity",tail="fsFirstIntegral",given="fsGivenArea";
const start=(...v:number[])=>[...v,0];

section("Measure area under a density",undefined,10,[1,2,4],
  "A continuous random variable X can take values throughout an interval. A probability density function, or PDF, is a height function f. The area between a and b gives ~\\mathrm P(a<X<b)=\\int_a^b f(x)\\,dx~. At a single exact value the width is zero, so ~\\mathrm P(X=a)=0~. A density can exceed 1. A probability is always between 0 and 1.",
  ["Use a narrow support","A scanner waits uniformly between 0 and 0.2 seconds. The density is 5 per second over this interval because ~5(0.2)=1~. The probability of a wait between 0.04 and 0.10 seconds is ~5(0.10-0.04)=0.30~. The probability of exactly 0.10 seconds is zero."]);
ask("Slide halfway across a rectangle","X has density ~f(x)=2~ for ~0\\le x\\le1/2~ and zero elsewhere. Find ~\\mathrm P(X\\le1/4)~.",
  flat,start(4,0),"1/2","The shaded width is one quarter, and the height is 2.",
  "The interval from 0 to ~1/4~ is entirely inside the support.",
  "Its area is ~2(1/4)=1/2~, the required probability.");
ask("Zoom in to one value","A continuous variable has density ~f(x)=2~ on ~0\\le x\\le1/2~ and zero elsewhere. Find ~\\mathrm P(X=0.25)~.",
  flat,start(4,0),0,"Compare a vertical segment with a rectangle of positive width.",
  "The height at 0.25 is 2. A single value occupies an interval of zero width.",
  "The area at that single value is zero. Thus ~\\mathrm P(X=0.25)=0~.");
ask("Read a density height","A continuous delay is uniform from 0 to 0.25 seconds. What is its constant probability density in reciprocal seconds?",
  flat,start(8,0),4,"The total rectangle must have area one.",
  "Write h for its height. The rectangle has area ~0.25h~.",
  "Solving ~0.25h=1~ gives ~h=4~ per second. This height is allowed.");
ask("Include the endpoints","For a continuous random variable X with a density, which event always has the same probability as ~2<X<5~?",
  flat,start(6,1),"2 ≤ X ≤ 5","Check what is added by changing each inequality.",
  "The included endpoints contribute ~\\mathrm P(X=2)+\\mathrm P(X=5)=0~.",
  "The open and closed intervals therefore have the same probability.",
  ["X = 2 or X = 5","2 ≤ X ≤ 5","X ≤ 2 or X ≥ 5","X < 2"]);
ask("Clip a request to the support","A sensor returns a uniform number between 0 and 0.5. Find the probability that the number lies between −0.1 and 0.3.",
  flat,start(5,0),"3/5","The density vanishes outside its support.",
  "The overlap with the support is the interval from 0 to 0.3. The density is ~1/0.5=2~.",
  "The desired area is ~0.3(2)=0.6=3/5~.");

section("Find the normalising constant",undefined,10,[6,7,9,10],
  "A valid PDF is non-negative and has total area one. The support is the set of values where the model can put probability. When a shape is given up to a positive scale c, integrate the unscaled shape over its support. Set c times that integral to 1 and check the sign.",
  ["Normalise a sloping line","Take ~f(x)=c(1+x)~ for ~0\\le x\\le2~ and zero elsewhere. The integral of ~1+x~ is ~[x+x^2/2]_0^2=4~. Thus ~c=1/4~. The function is non-negative throughout this interval."]);
ask("Raise the peak","A candidate density is ~f(x)=cx~ on ~0\\le x\\le1~ and zero elsewhere. Find c.",
  scale,start(2,0),2,"Use the integral or the area of a triangle of base 1 and height c.",
  "The total area is ~\\int_0^1 cx\\,dx=c/2~.",
  "Set ~c/2=1~, giving ~c=2~. The resulting density is non-negative.");
ask("Reverse the slope","For ~f(x)=c(2-x)~ on ~0\\le x\\le2~ and zero elsewhere, find c so that f is a PDF.",
  scale,start(4,1),"1/2","The graph falls linearly from height 2c to zero.",
  "The area is ~\\tfrac12(2)(2c)=2c~.",
  "Therefore ~c=1/2~. Since ~2-x\\ge0~ on the support the sign is valid.");
ask("Normalise a curve","The density is ~f(x)=cx^2~ on ~0\\le x\\le2~ and zero elsewhere. Find c.",
  scale,start(3,0),"3/8","The triangle formula does not apply to a curved boundary.",
  "The total area is ~c[x^3/3]_0^2=8c/3~.",
  "Equating to 1 gives ~c=3/8~. The positive constant times a square gives a non-negative density.");
ask("Fix a missing intercept","A function has value ~x+c~ for ~0\\le x\\le1~ and is zero elsewhere. Find c if it is a PDF.",
  scale,start(5,0),"1/2","Separate the area due to x from the area due to c.",
  "The integral is ~[x^2/2+cx]_0^1=1/2+c~.",
  "Setting this equal to 1 gives ~c=1/2~. The smallest height is then ~1/2~.");
ask("Find the support length","The function ~f(x)=x/8~ for ~0\\le x\\le b~ and zero elsewhere is a probability density. Given ~b>0~, find b.",
  scale,start(6,0),4,"The upper limit is the unknown.",
  "The total area is ~[x^2/16]_0^b=b^2/16~.",
  "The condition ~b^2=16~ gives ~b=4~ because the upper limit is positive.");

section("Test both density conditions",undefined,11,[11,12,14,15],
  "A total integral of 1 can hide negative areas. Check the least height over the support as well as the integral. For a straight line on a closed interval, the minimum occurs at an endpoint. A curved candidate may have an interior minimum.",
  ["Reject a plausible graph","Let ~g(x)=5-8x~ on ~0\\le x\\le1~ and zero elsewhere. The integral is ~[5x-4x^2]_0^1=1~. Yet ~g(x)<0~ for ~5/8<x\\le1~. It would assign a negative value to an interval probability, so the model fails."]);
ask("Evaluate a candidate minimum","For ~g(x)=1+2(2x-1)~ on ~0\\le x\\le1~, find the minimum value of g.",
  valid,start(8,0),-1,"The function is increasing, so inspect the left endpoint.",
  "Simplify to ~g(x)=4x-1~. Its slope is positive.",
  "The smallest value is ~g(0)=-1~. A negative region rules out a probability density.");
ask("Locate a negative region","For ~g(x)=1+\\tfrac32(2x-1)~ on ~0\\le x\\le1~, the graph is negative between 0 and its first zero. Find that zero.",
  valid,start(7,0),"1/6","Solve for the x-intercept before testing an interval.",
  "Expanding gives ~g(x)=3x-1/2~.",
  "The zero satisfies ~3x=1/2~, so ~x=1/6~. The graph is below the axis to its left.");
ask("Identify a second failure","A proposed PDF is ~3x~ for ~0\\le x\\le1~ and zero elsewhere. Which test fails?",
  scale,start(6,0),"Its integral is greater than one","A large height alone does not invalidate a density.",
  "The graph is non-negative, so the sign test passes.",
  "Its area is ~[3x^2/2]_0^1=3/2~. This exceeds one, so the model fails the total area test.",
  ["It has negative values","A height exceeds one","Its integral is greater than one","Its integral is zero"]);
ask("Find the whole admissible range","Let ~f(x)=1+a(2x-1)~ on ~0\\le x\\le1~ and zero elsewhere. The integral is one for every real a. Give the smallest then largest valid a.",
  valid,start(4,0),[-1,1],"Test both endpoints. A zero height is allowed.",
  "At ~x=0~ require ~1-a\\ge0~. At ~x=1~ require ~1+a\\ge0~.",
  "Together these give ~-1\\le a\\le1~. Linearity guarantees non-negativity throughout the interval.","ordered");
ask("Check the interior of a curve","A candidate is ~g(x)=24(x-1/2)^2-1~ on ~0\\le x\\le1~ and zero elsewhere. It integrates to 1. Which fact rules it out?",
  valid,start(0,1),"It is negative around x = 1/2","Evaluate the point where the square vanishes.",
  "Both endpoints have value 5, but at the centre the value is ~-1~.",
  "The curve is continuous there, so part of the interval has negative density. The endpoint test alone is insufficient.",
  ["Its endpoint heights agree","Its graph is symmetric","It is negative around x = 1/2","It has two zeros"]);

section("Measure intervals and tails",undefined,10,[16,17,19],
  "Mark the support first and intersect it with the requested event. On each surviving interval, evaluate the antiderivative at the upper limit and subtract its value at the lower limit. For a right tail it can be easier to subtract a left area from 1.",
  ["Draw a band on a curved density","The density is ~3x^2~ on ~0\\le x\\le1~ and zero elsewhere. For ~0.2<X<0.6~ the area is ~[x^3]_{0.2}^{0.6}=0.216-0.008=0.208~. Subtracting the heights would give an entirely different quantity."]);
ask("Separate height from left area","X has density ~2x~ on ~0\\le x\\le1~ and zero elsewhere. Find ~\\mathrm P(X<3/4)~.",
  tail,start(6,0),"9/16","The area to the left of the cut is a triangle.",
  "Integrate over the overlap to get ~\\int_0^{3/4}2x\\,dx=[x^2]_0^{3/4}~.",
  "This is ~9/16~. The height ~3/2~ is the density at the cut.");
ask("Shade the other side","A reading X has density ~2x~ for ~0\\le x\\le1~, zero elsewhere. Find ~\\mathrm P(X\\ge3/4)~.",
  tail,start(6,1),"7/16","The two shaded sides exhaust the distribution.",
  "The left area is ~[x^2]_0^{3/4}=9/16~.",
  "The remaining area is ~1-9/16=7/16~. The cut itself has probability zero.");
ask("Subtract two left areas","For density ~2x~ on ~[0,1]~ and zero elsewhere, find ~\\mathrm P(1/4<X\\le5/8)~.",
  tail,start(5,0),"21/64","Evaluate the same primitive at both limits.",
  "Here ~\\int 2x\\,dx=x^2+C~.",
  "The interval probability is ~25/64-1/16=21/64~.");
ask("Include a region of zero density","The density is ~3x^2~ for ~0\\le x\\le1~ and zero elsewhere. Find ~\\mathrm P(1/4<X<1.4)~.",
  given,start(2,0),"63/64","Split the integral where the formula stops applying.",
  "There is no area from 1 to 1.4. Only the region from ~1/4~ to 1 contributes.",
  "The integral ~[x^3]_{1/4}^1=1-1/64=63/64~.");
ask("Recover an upper cut","For density ~2x~ on ~[0,1]~ and zero elsewhere, a cut h satisfies ~\\mathrm P(0.3<X<h)=0.40~. Find h.",
  tail,start(5,0),"7/10","Solve for the right boundary of the chosen area.",
  "The cut is inside the support, so ~h^2-0.3^2=0.40~.",
  "Hence ~h^2=0.49~. Only ~h=0.7~ is above 0.3 and within the support.");

section("Select a reference area",undefined,12,[21,22,24,26],
  "For ~\\mathrm P(A\\mid B)~, draw B first. Divide the area of the overlap ~A\\cap B~ by the area of B, provided ~\\mathrm P(B)>0~. In contrast, for two independent observations use the product of their individual event probabilities. Check whether a question refers to one reading or to two.",
  ["Work within a retained interval","A reading X has density ~2x~ on ~[0,1]~ and zero elsewhere. Given ~X>0.6~, the retained area is ~1-0.36=0.64~. Requiring ~X<0.8~ too leaves ~0.64-0.36=0.28~. The conditional probability is ~0.28/0.64=7/16~."]);
ask("Identify the denominator","A variable X has density ~3x^2~ on ~[0,1]~, zero elsewhere. Only readings above ~1/2~ pass a filter. Find the probability of passing.",
  given,start(4,1),"7/8","The filter retains the whole right tail.",
  "The rejected area is ~[x^3]_0^{1/2}=1/8~.",
  "The retained area is ~1-1/8=7/8~. This is the reference area for later questions about the accepted population.");
ask("Use the retained region","X has density ~3x^2~ on ~[0,1]~, zero elsewhere. Find ~\\mathrm P(X\\le3/4\\mid X>1/2)~.",
  given,start(6,1),"19/56","Draw both restrictions on one axis.",
  "The overlap has area ~[x^3]_{1/2}^{3/4}=27/64-8/64=19/64~.",
  "The reference area is ~1-1/8=7/8~. The ratio is ~\\tfrac{19}{64}\\div\\tfrac78=19/56~.");
ask("Reverse what is known","For density ~3x^2~ on ~[0,1]~ and zero elsewhere, find ~\\mathrm P(X>1/2\\mid X\\le3/4)~.",
  given,start(6,0),"19/27","The condition is now on the left area.",
  "The overlap still runs from ~1/2~ to ~3/4~, with area ~19/64~.",
  "The given interval now has area ~[x^3]_0^{3/4}=27/64~. Divide to get ~19/27~.");
ask("Test incompatible requests","A continuous X has density ~3x^2~ on ~[0,1]~ and zero elsewhere. Calculate ~\\mathrm P(X<3/8\\mid X>1/2)~.",
  given,start(3,1),0,"Can one observation enter both marked regions?",
  "The reference area above ~1/2~ is ~7/8>0~.",
  "No point above ~1/2~ lies below ~3/8~. The overlap has area zero, so the conditional probability is zero.");
ask("Inspect a point condition","X has density ~2x~ on ~[0,1]~ and zero elsewhere. Why can the elementary area ratio for ~\\mathrm P(X<0.7\\mid X=0.5)~ not be evaluated?",
  tail,start(4,0),"The reference probability is zero","Find the area associated with the condition.",
  "A single exact value contributes no area. Both the intersection and the conditioning event have probability zero.",
  "The elementary ratio would require division by zero. A density of 1 at 0.5 does not supply a positive probability.",
  ["The height at 0.5 is zero","The reference probability is zero","The event is impossible on the support","The total area is unknown"]);
ask("Count independent readings","Independent readings X and Y each have density ~2x~ on ~[0,1]~ and zero elsewhere. Find the probability that exactly one is below ~1/2~.",
  tail,start(4,0),"3/8","There are two possible orders for success and failure.",
  "For one reading the area below ~1/2~ is ~1/4~, and the remaining area is ~3/4~.",
  "Independence gives ~2(1/4)(3/4)=3/8~. The two orders are disjoint.");
ask("Use the complement across three trials","Three independent readings each have density ~3x^2~ on ~[0,1]~ and zero elsewhere. Find the probability that at least one lies below ~1/2~.",
  given,start(4,0),"169/512","First find the probability that every reading is at least one half.",
  "For one reading, the upper probability is ~1-(1/2)^3=7/8~. All three are in that region with probability ~(7/8)^3=343/512~.",
  "The requested probability is the complement ~1-343/512=169/512~.");

section("Verify a complete model",undefined,7,[28,29,30],
  "State the support and both density checks. Sketch the event, integrate the relevant part and decide if you need a second area for the denominator. Check the magnitude of the final answer against your sketch.",
  ["Test a waiting-time law","Let ~f(x)=c(3-x)~ on ~[0,3]~ and zero elsewhere. The unscaled triangle has area ~9/2~, so ~c=2/9~. This is non-negative on the support. Beyond 2 the small triangle has base 1 and height ~2/9~, giving a probability of ~1/9~."]);
ask("Normalise a shifted triangle","X has density ~k(x-1)~ for ~1\\le x\\le5~ and zero elsewhere. Find k.",
  scale,start(4,0),"1/8","The triangle has base 4. Its peak is at the upper endpoint.",
  "Integrate to obtain ~[k(x-1)^2/2]_1^5=8k~.",
  "Therefore ~k=1/8~. The resulting density is non-negative throughout its support.");
ask("Measure a central band","A coating thickness X has density ~(x-1)/8~ for ~1\\le x\\le5~ and zero elsewhere. Find ~\\mathrm P(2<X<4)~.",
  tail,start(6,0),"1/2","Use a primitive involving the shift by one.",
  "The required area is ~[(x-1)^2/16]_2^4~.",
  "The upper value is ~9/16~ and the lower value ~1/16~, giving ~8/16=1/2~.");
ask("Report on the accepted coatings","A thickness X has density ~(x-1)/8~ for ~1\\le x\\le5~ and zero elsewhere. Given that the coating is thicker than 2, find the probability that it is thicker than 4.",
  given,start(6,1),"7/15","The smaller right tail is contained in the larger one.",
  "The reference area is ~1-(2-1)^2/16=15/16~. The overlap is the area beyond 4, equal to ~1-(4-1)^2/16=7/16~.",
  "Divide the overlap by the reference area to obtain ~7/15~.");

export const fsDensityDeck=assemble(advancedLessons.find(l=>l.id==="fsDensity")!,groups,cards,{model:flat,seed:start(4,0)},{
  hook:"A scanner reports a density of 5 at a delay of 0.1 seconds. How can that height be legal when the probability at the exact delay is zero?",
  objective:"Read probability as area, verify the sign and integral of a proposed density and find its scale before evaluating events.",
  success:"I can justify a probability density, use the limits of its support and choose the correct reference area for a conditional probability.",
  codes:"9231 Further Probability & Statistics · 4.1 Continuous random variables · Density and area",
  homework:"A delay X has density k(4 − x) for 0 ≤ x ≤ 4 and zero elsewhere. Find k and verify the sign. Find the probability of a delay below 1. Given that the delay exceeds 1, find the probability that it exceeds 3.",
  examples,notes:[
    ["Height","An exact point has zero probability even where the density is high."],
    ["Scale","Set the integral over the entire support equal to one."],
    ["Sign","An integral of one does not guarantee non-negative values."],
    ["Event","Integrate only where the event meets the support."],
    ["Condition","Divide the overlap area by the area satisfying the condition."]
  ]
});
