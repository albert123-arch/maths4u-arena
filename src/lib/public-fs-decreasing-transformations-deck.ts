import {advancedLessons} from "./public-advanced-lessons";
import type {FSDecreasingModel} from "./public-fs-decreasing-transformations-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<FSDecreasingModel>();
const right="fsLowerFromUpper",line="fsFallingLine",recip="fsReciprocalCut",swap="fsReverseQuartiles",score="fsDecayImage";
const start=(...v:number[])=>[...v,0];

section("Turn a low output into a high input",undefined,10,[1,2,4],
  "Let X have a probability density and cumulative distribution function F. For ~Y=h(X)~ write G for the new cumulative distribution function. A strictly decreasing h sends larger inputs to smaller outputs. If ~a\\le X\\le b~, the output runs from ~h(b)~ to ~h(a)~. On that interval, ~G(y)=\\mathrm P(X\\ge h^{-1}(y))=1-F(h^{-1}(y))~. The endpoint itself has probability zero.",
  ["Reverse a calibration scale","For ~1\\le X\\le5~ put ~Y=12-2X~. The output runs from ~12-2(5)=2~ up to ~12-2(1)=10~. The event ~Y\\le6~ requires ~-2X\\le-6~, so ~X\\ge3~. For a uniform input, its probability is ~(5-3)/4=1/2~."]);
ask("Reverse the support endpoints","X has support ~[0,2]~. For ~Y=5-2X~, give the lower then upper endpoint of the output support.",
  right,start(4,0),[1,5],"Which input gives the smallest output?",
  "The coefficient is negative. The input 2 gives the minimum ~5-4=1~, while input 0 gives the maximum 5.",
  "In increasing order the endpoints are 1 and 5.","ordered");
ask("Match an output event","For ~Y=5-2X~, which event is equivalent to ~Y\\le2~?",
  right,start(6,0),"X ≥ 3/2","Subtract 5, then divide by a negative number.",
  "The condition becomes ~-2X\\le-3~.",
  "Division by ~-2~ reverses the inequality, giving ~X\\ge3/2~.",
  ["X ≤ 3/2","X ≥ 3/2","X ≥ 2","X ≤ −3/2"]);
ask("Measure the upper input interval","X is uniform on ~[0,2]~ and ~Y=5-2X~. Find ~\\mathrm P(Y\\le2)~.",
  right,start(6,1),"1/4","Measure the length to the right of the matching input cutoff.",
  "The event is ~X\\ge3/2~. The retained length is ~2-3/2=1/2~.",
  "Divide by the full length 2 to obtain ~1/4~.");
ask("Change the input law","The density of X is ~x/2~ on ~[0,2]~ and zero elsewhere. For ~Y=5-2X~, find ~\\mathrm P(Y\\le2)~.",
  right,start(6,0),"7/16","Keep the same input event while changing the density.",
  "The condition is still ~X\\ge3/2~. The probability is ~\\int_{3/2}^{2}x/2\\,dx~.",
  "This yields ~[x^2/4]_{3/2}^{2}=1-9/16=7/16~.");
ask("Recognise the other tail","A continuous X satisfies ~\\mathrm P(X\\le3)=0.82~. For ~Y=10-2X~, find ~\\mathrm P(Y>4)~.",
  right,start(2,0),"41/50","This is an upper event for the output.",
  "Rearrange ~10-2X>4~ to give ~X<3~.",
  "Continuity gives ~\\mathrm P(X<3)=0.82=41/50~. No complement is needed for this direction.");

section("Build and differentiate the new CDF",undefined,10,[6,7,9,10],
  "For a decreasing rule, write ~u(y)=h^{-1}(y)~. On the active branch take ~G(y)=1-F(u(y))~. Thus the new density is ~g(y)=-f(u(y))u'(y)~ at smooth points. The inverse has negative derivative in the examples here, so the two negative signs give a non-negative density. Include the zero and one branches of G.",
  ["Check the signs through a reflection","Suppose ~F(x)=x^2~ on ~[0,1]~ and ~Y=3-X~. On ~[2,3]~ the new CDF is ~1-(3-y)^2~. Below 2 it is zero and above 3 it is one. The density is ~2(3-y)~ for ~2<y<3~ and zero elsewhere. Its triangular area is ~1(2)/2=1~."]);
ask("Choose the correct cumulative rule","X has CDF ~F(x)=x^2/4~ on ~[0,2]~. For ~Y=5-2X~, which expression gives ~G(y)~ on ~[1,5]~?",
  line,start(4,0),"1 − (5 − y)²/16","At the smallest output the CDF should be zero.",
  "The required input tail begins at ~(5-y)/2~. Thus ~G(y)=1-F((5-y)/2)~.",
  "Substitution yields ~1-(5-y)^2/16~. It increases from 0 to 1.",
  ["(5 − y)²/16","1 − (5 − y)²/4","1 − (5 − y)²/16","(y − 1)²/16"]);
ask("Find a reflected density","For ~1<y<5~ the output CDF is ~G(y)=1-(5-y)^2/16~. Find ~g(3)~.",
  line,start(4,1),"1/4","Differentiate the full expression, including the complement.",
  "The derivative is ~-2(5-y)(-1)/16=(5-y)/8~.",
  "At 3 it equals ~2/8=1/4~. A negative result would signal a missing sign.");
ask("Use two reflected levels","A variable Y has CDF ~1-(5-y)^2/16~ on ~[1,5]~. Find ~\\mathrm P(2<Y<4)~.",
  line,start(6,0),"1/2","Subtract the smaller cumulative height from the larger.",
  "Evaluate ~G(4)=15/16~ and ~G(2)=7/16~.",
  "Their difference is ~8/16=1/2~. No further reversal is needed once G has been obtained.");
ask("Normalise a falling line","A transformed PDF is ~k(5-y)~ on ~1<y<5~ and zero elsewhere. Find k.",
  line,start(2,1),"1/8","Treat the full graph as a triangle.",
  "The base is 4 and the limiting height at the left end is ~4k~.",
  "The area is ~4(4k)/2=8k~. Thus ~k=1/8~.");
ask("Use the lower outer branch","X has support ~[0,2]~ and ~Y=5-2X~. What is ~G(0.5)~?",
  line,start(0,0),0,"The interior formula only applies to possible outputs.",
  "The least possible value is ~5-2(2)=1~.",
  "There is no probability below 0.5, so ~G(0.5)=0~.");

section("Invert a reciprocal safely",undefined,11,[11,12,14,15],
  "For ~Y=c/X~ with ~c>0~ and positive X, the output is positive and the rule decreases. For a positive cut y, multiply the inequality by X and divide by y to obtain ~X\\ge c/y~. Find the surviving input probability. Check the support before any division, especially at zero.",
  ["Map a speed to a travel time","A speed X is uniform from 2 to 6 units per hour. The time ~Y=12/X~ lies between 2 and 6 hours. On this interval ~G(y)=(6-12/y)/4~. Extend by 0 below 2 and 1 above 6. Then ~g(y)=3/y^2~ inside and zero elsewhere. Integration gives ~[-3/y]_2^6=1~."]);
ask("Order reciprocal endpoints","The support of X is ~[1,4]~. For ~Y=4/X~, give the smallest and largest values of Y in that order.",
  recip,start(4,0),[1,4],"Evaluate the reciprocal at the larger input first.",
  "At ~X=4~ the output is ~4/4=1~. At ~X=1~ the output is ~4/1=4~.",
  "The rule decreases on positive inputs, so the ordered endpoints are 1 and 4.","ordered");
ask("Use a uniform input length","X is uniform on ~[1,4]~ and ~Y=4/X~. Find ~G(2)~.",
  recip,start(3,0),"2/3","All inputs are positive. Solve for the length that remains.",
  "The output is at most 2 when ~X\\ge2~.",
  "The retained input length is 2 out of a total of 3, giving ~2/3~.");
ask("Make the reciprocal density explicit","If X is uniform on ~[1,4]~ and ~Y=4/X~, which formula is the PDF for ~1<y<4~?",
  recip,start(5,1),"4/(3y²)","Differentiate the cumulative probability of the interval from ~4/y~ to 4.",
  "On this interval ~G(y)=(4-4/y)/3~.",
  "Differentiation gives ~g(y)=4/(3y^2)~. Its sign is positive and its integral is one.",
  ["−4/(3y²)","1/3","4/(3y²)","(4 − 4/y)/3"]);
ask("Map an interval back in the correct order","X is uniform on ~[1,4]~ and ~Y=4/X~. Find ~\\mathrm P(4/3<Y<8/3)~.",
  recip,start(4,0),"1/2","The larger output endpoint gives the smaller input endpoint.",
  "The input condition is ~4/(8/3)<X<4/(4/3)~, or ~3/2<X<3~.",
  "The interval length is ~3/2~ out of 3. The probability is ~1/2~.");
ask("Use a non-uniform positive input","X has CDF ~F(x)=(x^2-1)/15~ on ~[1,4]~. With ~Y=4/X~, find ~\\mathrm P(Y\\le2)~.",
  recip,start(3,0),"4/5","The reciprocal still requires the input to be at least 2. This input is not uniform.",
  "Use ~1-F(2)=1-(4-1)/15~.",
  "The required probability is ~1-1/5=4/5~. A ratio of interval lengths would be inappropriate.");

section("Exchange upper and lower quartiles",undefined,10,[16,17,19],
  "If the relevant quantiles are unique, the output percentile at cumulative level p is the decreasing image of the input percentile at level ~1-p~. Thus ~Q_1(Y)=h(Q_3(X))~ and ~Q_3(Y)=h(Q_1(X))~. The median maps to the median. For an interquartile range, subtract the two mapped values in increasing order.",
  ["Reverse a set of quartiles","A positive X has lower quartile 2, median 3 and upper quartile 6. For ~Y=18/X~, the lower quartile is ~18/6=3~, the median is ~18/3=6~ and the upper quartile is ~18/2=9~. Thus the new interquartile range is ~9-3=6~. Taking the reciprocal of the old range would fail."]);
ask("Choose the input level","An output Y is a strictly decreasing continuous function of a continuous X with a strictly increasing CDF on its support. What input cumulative probability gives the 20th percentile of Y?",
  swap,start(2,0),"4/5","A lower output event corresponds to an upper input event.",
  "An upper input area of 0.2 leaves a lower area of ~1-0.2~.",
  "The input percentile has level ~0.8=4/5~. Apply the decreasing function to its location.");
ask("Map the input lower quartile","X has CDF ~x^2/16~ on ~[0,4]~ and ~Y=8-2X~. Find the upper quartile of Y.",
  swap,start(6,1),4,"For the upper output quartile use the lower input quartile.",
  "Solve ~x^2/16=1/4~. The input cut is 2.",
  "Its image is ~8-2(2)=4~. Indeed the input upper area is ~3/4~.");
ask("Map the input upper quartile","For ~F(x)=x^2/16~ on ~[0,4]~ and ~Y=8-2X~, give the lower quartile of Y to three decimal places.",
  swap,start(2,0),"1.072","Use the input level ~3/4~.",
  "The positive solution of ~x^2/16=3/4~ is ~2\\sqrt3~.",
  "The lower output quartile is ~8-4\\sqrt3=1.071796\\ldots~, giving 1.072.","precision");
ask("Find an output IQR","The input quartiles are 2 and ~2\\sqrt3~. If ~Y=8-2X~, calculate the interquartile range of Y to three decimal places.",
  swap,start(6,0),"2.928","Subtract the smaller output quartile from the larger one. Keep exact values first.",
  "The output quartiles are ~8-4\\sqrt3~ and 4 in increasing order.",
  "The range is ~4-(8-4\\sqrt3)=4\\sqrt3-4=2.928203\\ldots~, giving 2.928.","precision");
ask("Recover the input median","X is positive with a unique median, and ~Y=15/X~ has median 6. Find the median of X.",
  swap,start(4,1),"5/2","Reversing the 50th percentile leaves its cumulative level unchanged.",
  "Let m be the input median. The decreasing image satisfies ~15/m=6~.",
  "Therefore ~m=15/6=5/2~. It meets the positivity condition.");

section("Transform an unbounded delay",undefined,12,[21,22,24,26],
  "For a non-negative time X, the score ~Y=e^{-X}~ decreases from 1 towards 0. For ~0<y\\le1~, the event ~e^{-X}\\le y~ requires ~X\\ge-\\ln y~. Use this input tail, then set ~G(y)=0~ for ~y\\le0~ and ~G(y)=1~ for ~y\\ge1~. Check boundary events without taking the logarithm of zero.",
  ["Simplify an exponential score","A non-negative time has tail ~\\mathrm P(X>x)=e^{-3x}~ for ~x\\ge0~. Put ~Y=e^{-X}~. On ~0<y<1~, the cumulative probability is ~e^{-3(-\\ln y)}=y^3~. The density is ~3y^2~ inside and zero elsewhere. Its integral is 1, and ~\\mathrm P(Y\\le1/2)=1/8~."]);
ask("Identify attainable values","X can take any finite non-negative value. Which interval gives the attainable values of ~Y=e^{-X}~?",
  score,start(0,0),"0 < Y ≤ 1","Separate a limiting value from an attained value.",
  "At ~X=0~ the score is 1. At every finite X the exponential is positive.",
  "It approaches zero as X increases but cannot reach zero at a finite input. Thus ~0<Y\\le1~.",
  ["0 ≤ Y < 1","0 < Y ≤ 1","1 ≤ Y","Y ≤ 0"]);
ask("Transform an event in logarithms","A non-negative X gives the score ~Y=e^{-X}~. Which event is equivalent to ~Y\\le1/4~?",
  score,start(2,0),"X ≥ ln(4)","Take the natural logarithm before removing the minus sign.",
  "The condition becomes ~-X\\le\\ln(1/4)=-\\ln4~.",
  "Negating both sides gives ~X\\ge\\ln4~.",
  ["X ≤ ln(4)","X ≥ −ln(4)","X ≤ 1/4","X ≥ ln(4)"]);
ask("Find a score distribution","For ~x\\ge0~, ~\\mathrm P(X>x)=e^{-x}~. Let ~Y=e^{-X}~. Find ~\\mathrm P(Y\\le3/8)~.",
  score,start(3,0),"3/8","The survival function of X is already given.",
  "For a positive cut y below 1 the input tail begins at ~-\\ln y~.",
  "Therefore ~G(y)=e^{\\ln y}=y~. The requested probability is ~3/8~.");
ask("Double the time rate","A non-negative delay has tail ~e^{-2x}~ for ~x\\ge0~. If ~Y=e^{-X}~, find ~G(3/4)~.",
  score,start(6,1),"9/16","Use the same inverse rule but the new tail probability.",
  "For ~0<y<1~, ~G(y)=e^{-2(-\\ln y)}=y^2~.",
  "At ~y=3/4~ this is ~9/16~.");
ask("Differentiate a score distribution","A delay X has tail ~e^{-2x}~ for ~x\\ge0~ and ~Y=e^{-X}~. Find the output density at ~y=3/4~.",
  score,start(6,1),"3/2","A probability density is a derivative of the cumulative probability.",
  "The upper input event gives ~G(y)=y^2~ inside the score interval.",
  "Differentiating yields ~g(y)=2y~. At ~3/4~ its value is ~3/2~.");
ask("Retain only low scores","For ~x\\ge0~, ~\\mathrm P(X>x)=e^{-2x}~ and ~Y=e^{-X}~. Find ~\\mathrm P(Y\\le1/4\\mid Y\\le3/4)~.",
  score,start(2,1),"1/9","The smaller score event is a subset of the larger one.",
  "The transformed CDF is ~y^2~ on the unit interval. The overlap and reference probabilities are ~1/16~ and ~9/16~.",
  "Their ratio is ~1/9~. Reversing twice would condition on the wrong side.");
ask("Change the score rule","A delay has tail ~\\mathrm P(X>x)=e^{-2x}~ for ~x\\ge0~. A new score is ~Z=e^{-2X}~. Find ~\\mathrm P(Z\\le0.6)~.",
  score,start(5,0),"3/5","Divide the negative logarithm of the score cutoff by two.",
  "For a cut z between zero and one the input condition is ~X\\ge-\\ln(z)/2~.",
  "The tail is ~e^{-2(-\\ln(z)/2)}=z~. At 0.6 this gives ~3/5~.");

section("Check which tail is being measured",undefined,7,[28,29,30],
  "Check the new interval and identify the smaller output first. Write the input inequality and use the appropriate tail before differentiating. Verify the cumulative function is increasing even though the transformation is decreasing.",
  ["Reflect a positive power","For ~F(x)=x^3~ on ~[0,1]~, put ~Y=1-X~. Then ~G(y)=1-(1-y)^3~ for ~0\\le y\\le1~, extended by zero on the left and one on the right. The density is ~3(1-y)^2~ inside and zero elsewhere. Its integral over the unit interval is 1."]);
ask("Map a shifted reciprocal","X is supported on ~[2,6]~. A device reports ~Y=1+12/X~. Give the output endpoints in increasing order.",
  recip,start(4,0),[3,7],"The larger input now maps to the smaller output.",
  "The low output is ~1+12/6=3~.",
  "The high output is ~1+12/2=7~. All values between are attained.","ordered");
ask("Calculate a low-output probability","X is uniform on ~[2,6]~ and ~Y=1+12/X~. Find ~\\mathrm P(Y\\le4)~.",
  recip,start(5,0),"1/2","Remove the added 1 before multiplying by the positive input.",
  "The event ~12/X\\le3~ becomes ~X\\ge4~.",
  "The probability is ~(6-4)/(6-2)=1/2~.");
ask("Check the shifted reciprocal density","For X uniform on ~[2,6]~ and ~Y=1+12/X~, find the output PDF at ~y=4~.",
  recip,start(5,1),"1/3","Write the CDF for general y on the mapped interval.",
  "For ~3\\le y\\le7~, ~G(y)=(6-12/(y-1))/4~. It rises from zero to one.",
  "Differentiate to get ~g(y)=3/(y-1)^2~ in the interior. Hence ~g(4)=3/9=1/3~.");

export const fsDecreasingDeck=assemble(advancedLessons.find(l=>l.id==="fsDecreasing")!,groups,cards,{model:right,seed:start(4,0)},{
  hook:"A shorter journey means a higher speed. Which part of the speed distribution gives the shortest quarter of journey times?",
  objective:"Reverse an inequality on the correct support, use the original upper tail for a new CDF and connect reversed percentiles.",
  success:"I can justify a complementary CDF, differentiate it with both signs and verify corresponding events under a decreasing rule.",
  codes:"9231 Further Probability & Statistics · 4.1 Continuous random variables · Decreasing transformations",
  homework:"A speed X is uniform from 3 to 9 units per hour. Travel time is Y = 18/X. Determine its range and complete CDF. Find its density and verify total area one. Calculate the lower quartile of the time using the corresponding speed percentile.",
  examples,notes:[
    ["Support","Order the two images from smallest to largest."],
    ["Event","A lower output event requires an upper input event."],
    ["Density","The complement and a decreasing inverse each introduce a minus sign."],
    ["Quartiles","Match a lower output quartile to an upper input quartile."],
    ["Limits","A limiting value may be approached without being attained."]
  ]
});
