import {advancedLessons} from "./public-advanced-lessons";
import type {FSIncreasingModel} from "./public-fs-increasing-transformations-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<FSIncreasingModel>();
const map="fsIncreasingMap",line="fsStretchCdf",cube="fsCubicImage",root="fsRootImage",log="fsLogImage";
const start=(...v:number[])=>[...v,0];

section("Map the support and invert the event",undefined,10,[1,2,4],
  "Let F be the cumulative distribution function (CDF) of X. Define ~Y=h(X)~ and let G be the CDF of Y. If h is strictly increasing on the support, it preserves order. Map the endpoints first. Inside the output interval, solve ~h(X)\\le y~ for X. Applying the input CDF to that cutoff gives ~G(y)=\\mathrm P(Y\\le y)=F(h^{-1}(y))~. Here ~h^{-1}~ means the inverse rule.",
  ["Calibrate a signal","For ~1\\le X\\le4~ a display uses ~Y=3X-2~. Its range is from 1 to 10. For an output cut of 7, ~3X-2\\le7~ means ~X\\le3~. Therefore ~G(7)=F(3)~. The numerical probability depends on the input distribution."]);
ask("Map both endpoints","X has support ~[0,2]~. For ~Y=2X+1~, give the lower then upper endpoint of the support of Y.",
  map,start(2,0),[1,5],"Move the input to both ends of the graph.",
  "The rule is increasing because its slope is 2. The lower endpoint maps to ~2(0)+1=1~.",
  "The upper endpoint maps to ~2(2)+1=5~. All intermediate outputs occur.","ordered");
ask("Undo an output cut","For ~0\\le X\\le2~ and ~Y=2X+1~, find c such that ~Y\\le4~ is equivalent to ~X\\le c~.",
  map,start(6,0),"3/2","Subtract the shift first.",
  "The event ~2X+1\\le4~ gives ~2X\\le3~.",
  "Dividing by a positive number preserves the inequality. The input cut is ~c=3/2~.");
ask("Check the relevant domain","Which support makes ~h(x)=x^2+1~ strictly increasing throughout?",
  map,start(3,1),"[0, 2]","A square treats positive and negative inputs differently.",
  "On non-negative inputs increasing x increases its square. On negative inputs moving towards zero decreases the square.",
  "Among the choices, only the interval from 0 to 2 lies entirely on the increasing side.",
  ["[−2, 0]","[−1, 1]","[0, 2]","[−2, 1]"]);
ask("Undo a curved rule","For ~0\\le X\\le2~ put ~Y=X^2+1~. Determine the input cut c in ~\\{Y\\le13/4\\}=\\{X\\le c\\}~.",
  map,start(6,1),"3/2","After removing the shift, use the non-negative root.",
  "The inequality becomes ~X^2\\le9/4~.",
  "Because the support is non-negative the event is ~0\\le X\\le3/2~. The required cut is ~3/2~.");
ask("Remove a false restriction","X is supported on ~[0,2]~ and ~Y=X^2+1~. Find ~G(6)~.",
  map,start(8,1),1,"Check the output range before solving a quadratic.",
  "The smallest output is 1 and the largest is 5.",
  "All possible values are at most 6, so ~G(6)=1~. The interior CDF formula is unnecessary here.");

section("Transport an entire CDF",undefined,10,[6,7,9,10],
  "For ~Y=aX+b~ with ~a>0~, the new CDF on the mapped interval is ~G(y)=F((y-b)/a)~. Below the interval use zero and above it use one. To find the probability density function (PDF) g, differentiate G on the interior. The chain rule supplies a factor ~1/a~. The new density vanishes off its support.",
  ["Shift and stretch a uniform input","Let X be uniform on ~[1,3]~ and ~Y=4X-1~. Then Y lies in ~[3,11]~. On that interval ~G(y)=((y+1)/4-1)/2=(y-3)/8~. Extend by zero below 3 and one above 11. Its density is ~1/8~ between 3 and 11 and zero elsewhere, with total area 1."]);
ask("Match a probability on two scales","X is supported on ~[0,2]~ with ~F(x)=x^2/4~ there. For ~Y=2X+1~, find ~G(3)~.",
  line,start(4,0),"1/4","Switch the horizontal scale without changing the cumulative height.",
  "The event ~2X+1\\le3~ is ~X\\le1~.",
  "Thus ~G(3)=F(1)=1/4~. Only the horizontal coordinate changes.");
ask("Choose the active CDF branch","The input has ~F(x)=x^2/4~ for ~0\\le x\\le2~. If ~Y=2X+1~, which rule gives ~G(y)~ for ~1\\le y\\le5~?",
  line,start(5,1),"(y − 1)²/16","Substitute the entire inverse into the input CDF.",
  "The inverse cutoff is ~(y-1)/2~. Squaring it gives ~(y-1)^2/4~.",
  "The input CDF divides by 4 once more. This yields ~(y-1)^2/16~, with endpoint levels zero and one.",
  ["(2y + 1)²/4","(y − 1)²/4","(y − 1)/8","(y − 1)²/16"]);
ask("Differentiate after stretching","A transformed CDF is ~G(y)=(y-1)^2/16~ on ~[1,5]~. Find the output density at ~y=4~.",
  line,start(6,1),"3/8","Differentiate with respect to the new variable y.",
  "The derivative is ~g(y)=2(y-1)/16=(y-1)/8~.",
  "Substituting 4 gives ~g(4)=3/8~. The cumulative height at this point is ~9/16~.");
ask("Move a whole interval back","X has ~F(x)=x^2/4~ on ~[0,2]~. With ~Y=2X+1~, find ~\\mathrm P(2<Y\\le4)~.",
  line,start(6,0),"1/2","Apply the inverse to both boundaries.",
  "The requested event is ~1/2<X\\le3/2~.",
  "Subtract the cumulative heights ~9/16-1/16=1/2~.");
ask("Restore the chain factor","The density of X is ~x/2~ on ~[0,2]~ and zero elsewhere. For ~Y=2X+1~, the output density on ~1<y<5~ is written ~k(y-1)~. Find k by normalisation.",
  line,start(4,1),"1/8","The integral of the output rule must be one.",
  "On the mapped interval the total area is ~[k(y-1)^2/2]_1^5=8k~.",
  "Hence ~k=1/8~. Substituting the inverse into the input PDF alone would miss a factor of one half.");

section("Use an increasing power",undefined,11,[11,12,14,15],
  "For a positive integer n and non-negative X, the event ~X^n\\le y~ becomes ~X\\le y^{1/n}~ on the mapped support. Substitute this cutoff into F before differentiating. If a density becomes unbounded at one endpoint, check its integral using a limit. The CDF still has to be continuous.",
  ["Produce a uniform output","X has density ~4x^3~ on ~[0,1]~ and zero elsewhere. Then ~F(x)=x^4~ on the support. For ~Y=X^4~, ~G(y)=F(y^{1/4})=y~ on ~[0,1]~, with outer values zero and one. The new PDF is 1 on the unit interval and zero elsewhere."]);
ask("Read a cube-root cutoff","For ~0\\le X\\le1~ and ~Y=X^3~, find c if ~Y\\le1/8~ is equivalent to ~X\\le c~.",
  cube,start(1,0),"1/2","Undo the transformation before applying a distribution.",
  "Cubing is strictly increasing. The cut is ~c=\\sqrt[3]{1/8}~.",
  "Since ~(1/2)^3=1/8~, the input cut is ~1/2~.");
ask("Transform a matching power","X has CDF ~F(x)=x^3~ on ~[0,1]~. If ~Y=X^3~, find ~\\mathrm P(Y\\le3/8)~.",
  cube,start(3,0),"3/8","First obtain the whole interior rule for G.",
  "For ~0\\le y\\le1~, ~G(y)=F(y^{1/3})=(y^{1/3})^3=y~.",
  "The output is uniform. The requested probability is ~3/8~.");
ask("Change only the input distribution","X has CDF ~F(x)=x^6~ on ~[0,1]~. For ~Y=X^3~, find ~G(3/4)~.",
  cube,start(6,1),"9/16","The inverse is unchanged. Apply the sixth power after the cube root.",
  "On the output support, ~G(y)=(y^{1/3})^6=y^2~.",
  "Thus ~G(3/4)=(3/4)^2=9/16~.");
ask("Take the new derivative","The CDF of X is ~x^6~ on ~[0,1]~. With ~Y=X^3~, find ~g(3/4)~ where g is the PDF of Y.",
  cube,start(6,1),"3/2","Differentiate the transformed cumulative function.",
  "The event gives ~G(y)=F(y^{1/3})=y^2~ on the support.",
  "Hence ~g(y)=2y~ for ~0<y<1~. At ~3/4~ the density is ~3/2~, a valid height.");
ask("Check a steep density near zero","X is uniform on ~[0,1]~ and ~Y=X^3~. Which rule gives the PDF of Y on ~0<y<1~?",
  cube,start(2,0),"1/(3∛(y²))","With a uniform input, its CDF returns the input cutoff itself.",
  "The new CDF is ~G(y)=y^{1/3}~. Its derivative is ~1/(3y^{2/3})~.",
  "Although this is large near zero, the integral from a positive a to 1 is ~1-a^{1/3}~, tending to 1 as a tends to zero.",
  ["3y²","1/(3∛(y²))","∛y","3/y²"]);

section("Square the cutoff for a root",undefined,10,[16,17,19],
  "When ~Y=\\sqrt X~, first check that X is non-negative. On the new support y is non-negative too, so ~\\sqrt X\\le y~ means ~X\\le y^2~. Use ~G(y)=F(y^2)~ and differentiate to get ~g(y)=2y f(y^2)~ on the interior. Never extend this rule to negative y just because the square exists.",
  ["Start above zero","If X is uniform on ~[4,9]~, then ~Y=\\sqrt X~ takes values from 2 to 3. For ~2\\le y\\le3~, ~G(y)=(y^2-4)/5~. It is zero below 2 and one above 3. The density is ~2y/5~ for ~2<y<3~ and zero elsewhere. Its area is ~[y^2/5]_2^3=1~."]);
ask("Map a square-root scale","If X has support ~[0,4]~, give the support endpoints of ~Y=\\sqrt X~ in increasing order.",
  root,start(4,0),[0,2],"Use the principal square root at each end.",
  "The square-root rule is increasing for non-negative inputs.",
  "The input endpoints 0 and 4 map to 0 and 2, respectively.","ordered");
ask("Measure an output area","X is uniform on ~[0,4]~ and ~Y=\\sqrt X~. Calculate ~G(1.5)~.",
  root,start(6,0),"9/16","Square 1.5 to get the original cutoff.",
  "The event becomes ~X\\le9/4~. On this support ~F(x)=x/4~.",
  "The probability is ~(9/4)/4=9/16~. The shaded output density has exactly this area.");
ask("Locate a density height","A uniform X on ~[0,4]~ is transformed to ~Y=\\sqrt X~. Find ~g(1.5)~ where g is the output PDF.",
  root,start(6,1),"3/4","Use the derivative of the output cumulative function.",
  "On ~0\\le y\\le2~, ~G(y)=y^2/4~. Thus ~g(y)=y/2~ in the interior.",
  "The density at 1.5 is ~1.5/2=3/4~.");
ask("Exclude an impossible negative reading","X is uniform on ~[0,4]~ and ~Y=\\sqrt X~. Find ~\\mathrm P(-1<Y<1)~.",
  root,start(4,1),"1/4","The lower endpoint is outside the output support.",
  "The lower bound adds no restriction since ~Y\\ge0~. The upper bound means ~X<1~.",
  "Therefore the probability is ~1/4~. Squaring both endpoints would erase the original sign condition.");
ask("Pass a percentile through the rule","X is uniform on ~[0,4]~ and ~Y=\\sqrt X~. Find the 64th percentile of Y.",
  root,start(6,0),"8/5","For an increasing continuous rule, map the input percentile.",
  "The input percentile is ~4(0.64)=2.56~. Its square root is 1.6.",
  "Equivalently ~q^2/4=0.64~ gives ~q=8/5~ on the output interval.");

section("Change to a logarithmic scale",undefined,12,[21,22,24,26],
  "If X is positive and ~Y=\\ln X~, the inverse event is ~X\\le e^y~. Use the input CDF at that point. The derivative of ~e^y~ is ~e^y~, so ~g(y)=e^y f(e^y)~ where the branch is smooth. If ~Y=e^X~ instead, use the inverse cutoff ~\\ln y~ and the derivative ~1/y~.",
  ["Exponentiate a uniform variable","For X uniform on ~[0,\\ln 5]~ and ~Y=e^X~, the support of Y is ~[1,5]~. Its CDF is zero below 1, ~\\ln y/\\ln 5~ on the interval, and one above 5. Thus ~g(y)=1/(y\\ln5)~ for ~1<y<5~ and zero elsewhere. The density integral is ~[\\ln y/\\ln5]_1^5=1~."]);
ask("Map a positive interval","X is uniform on ~[1,e^2]~ and ~Y=\\ln X~. Give the lower then upper endpoint for Y.",
  log,start(4,0),[0,2],"Map 1 and the power of e with the natural logarithm.",
  "The logarithm is increasing on positive inputs and ~\\ln 1=0~.",
  "The upper image is ~\\ln(e^2)=2~. The transformed support is ~[0,2]~.","ordered");
ask("Undo the log in a cumulative event","X is uniform on ~[1,e^2]~ and ~Y=\\ln X~. Which formula is the CDF of Y for ~0\\le y\\le2~?",
  log,start(4,0),"(exp(y) − 1)/(e² − 1)","Use the uniform interval length and its lower endpoint. Here exp(y) means e raised to y.",
  "The event ~\\ln X\\le y~ becomes ~X\\le e^y~.",
  "The included length is ~e^y-1~ out of ~e^2-1~. The ratio starts at 0 and ends at 1.",
  ["exp(y)/e²","(ln(y) − 1)/(e² − 1)","(exp(y) − 1)/(e² − 1)","y/2"]);
ask("Read a natural-log cut","For X uniform on ~[1,e^2]~ and ~Y=\\ln X~, find ~\\mathrm P(Y\\le1)~ to three decimal places.",
  log,start(4,0),"0.269","The input cutoff is e.",
  "The probability is ~(e-1)/(e^2-1)=1/(e+1)~ after cancelling ~e-1~.",
  "The value is ~0.268941\\ldots~, giving 0.269.","precision");
ask("Calculate a logarithmic output density","For X uniform on ~[1,e^2]~ and ~Y=\\ln X~, find ~g(1)~ to three decimal places.",
  log,start(4,1),"0.425","The derivative of the inverse is needed in the density.",
  "Differentiating ~G(y)=(e^y-1)/(e^2-1)~ gives ~g(y)=e^y/(e^2-1)~.",
  "At 1 this is ~e/(e^2-1)=0.425459\\ldots~, which gives 0.425.","precision");
ask("Choose an exact logarithmic median","X is uniform on ~[1,9]~. Which expression is the median of ~Y=\\ln X~?",
  log,start(6,0),"ln(5)","Use the fact that an increasing transformation preserves order.",
  "The input median is ~(1+9)/2=5~. The event ~Y\\le\\ln 5~ contains exactly the inputs at most 5.",
  "Its probability is ~1/2~, so the transformed median is ~\\ln5~.",
  ["ln(3)","ln(5)","5","ln(9)/2 + 1"]);
ask("Reverse the choice of function","If X is uniform on ~[0,\\ln 16]~ and ~Y=e^X~, calculate ~\\mathrm P(Y\\le8)~.",
  log,start(6,0),"3/4","Apply a logarithm to both sides of the event.",
  "The input condition is ~X\\le\\ln 8~. Its probability is ~\\ln8/\\ln16~.",
  "Using powers of 2 gives ~3\\ln2/(4\\ln2)=3/4~.");
ask("Transform an unbounded input","A delay has CDF ~F(x)=1-e^{-2x}~ for ~x\\ge0~ and zero below zero. If ~Y=e^X~, find ~\\mathrm P(Y>3)~.",
  log,start(5,0),"1/9","Use the input upper tail above ~\\ln3~.",
  "Y has support from 1 upwards. The event ~Y>3~ is equivalent to ~X>\\ln3~.",
  "Its probability is ~e^{-2\\ln3}=3^{-2}=1/9~.");

section("Check the entire transformation",undefined,7,[28,29,30],
  "Map the support, solve the event, extend the CDF and differentiate the interior rule. Check the endpoint levels and the density integral. A probability calculated on the output scale must agree with the corresponding input event.",
  ["Combine a power and a shift","X has CDF ~x^2~ on ~[0,1]~ and ~Y=2+X^2~. For ~2\\le y\\le3~, the input event is ~X\\le\\sqrt{y-2}~, so ~G(y)=y-2~. Outside this interval the cumulative levels are 0 and 1. The PDF is 1 between 2 and 3 and zero elsewhere."]);
ask("Locate a rescaled output","If X has support ~[0,2]~ and ~Y=1+2X^3~, give the support endpoints for Y in increasing order.",
  map,start(8,1),[1,17],"Map each endpoint through the specified cubic rule.",
  "The rule increases throughout this interval. The lower image is ~1+2(0)^3=1~.",
  "The upper image is ~1+2(2)^3=17~.","ordered");
ask("Use a matching cubic distribution","The CDF of X is ~x^3/8~ on ~[0,2]~. With ~Y=1+2X^3~, find ~G(7)~.",
  cube,start(3,0),"3/8","Work in terms of the cube of X.",
  "The event ~1+2X^3\\le7~ becomes ~X\\le\\sqrt[3]3~.",
  "Substitution gives ~F(\\sqrt[3]3)=3/8~.");
ask("Verify the transformed density","For ~F(x)=x^3/8~ on ~[0,2]~ and ~Y=1+2X^3~, find the constant value of the output density on its open support.",
  cube,start(6,0),"1/16","Find G for general y before differentiating.",
  "On ~[1,17]~, ~G(y)=F(((y-1)/2)^{1/3})=(y-1)/16~. Use zero below 1 and one above 17.",
  "Its derivative on the interior is ~1/16~. Multiplying by the support width 16 confirms total area one.");

export const fsIncreasingDeck=assemble(advancedLessons.find(l=>l.id==="fsIncreasing")!,groups,cards,{model:map,seed:start(2,0)},{
  hook:"A device changes its display scale. Which two cutoffs describe exactly the same group of readings?",
  objective:"Map an increasing transformation, use the inverse event to obtain a complete CDF and differentiate to recover its density.",
  success:"I can justify an output support, preserve the correct inequality and verify a transformed probability on both scales.",
  codes:"9231 Further Probability & Statistics · 4.1 Continuous random variables · Increasing transformations",
  homework:"X has CDF x²/9 on [0, 3]. A sensor uses Y = 2 + X³. State the output support. Find the complete output CDF and density. Verify the probability of Y ≤ 10 using both scales.",
  examples,notes:[
    ["Support","Map both endpoints using the forward rule."],
    ["Event","Undo an increasing rule without reversing the inequality."],
    ["CDF","Apply the input CDF at the inverse cut and include both outer levels."],
    ["PDF","Differentiate the complete inner expression with the chain rule."],
    ["Check","Integrate the density and compare corresponding events."]
  ]
});
