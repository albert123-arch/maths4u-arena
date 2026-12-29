import {advancedLessons} from "./public-advanced-lessons";
import type {FSCumulativeModel} from "./public-fs-cumulative-distribution-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<FSCumulativeModel>();
const area="fsAreaOrdinate",carry="fsCarryJoin",slope="fsCdfTangent",gap="fsCdfGap",join="fsCdfJoinTest";
const start=(...v:number[])=>[...v,0];

section("From an area to a cumulative height",undefined,10,[1,2,4],
  "The cumulative distribution function (CDF) is ~F(x)=\\mathrm P(X\\le x)~. For a density f, integrate ~f(t)~ from the far left up to x. The letter t varies inside the integral while x fixes the cut. On a bounded support ~[L,R]~, give the whole rule, including ~F(x)=0~ below L and ~F(x)=1~ above R. Use ~F(b)-F(a)~ for ~\\mathrm P(a<X\\le b)~.",
  ["Translate the lower limit","Let ~f(x)=2(x-1)~ for ~1\\le x\\le2~ and zero elsewhere. For ~1\\le x\\le2~, ~F(x)=\\int_1^x2(t-1)\\,dt=(x-1)^2~. Below 1 it is 0. Above 2 it is 1. The probability from 1.2 to 1.8 is ~0.8^2-0.2^2=0.60~."]);
ask("Read a cumulative value","X has density ~f(x)=x/2~ on ~[0,2]~ and zero elsewhere. Find ~F(1)~.",
  area,start(4,0),"1/4","Keep the cut at 1 while you switch from density to cumulative height.",
  "The accumulated area is ~\\int_0^1(t/2)\\,dt=[t^2/4]_0^1~.",
  "The answer is ~1/4~. The density height at 1 is ~1/2~.");
ask("Select a complete rule","The density is ~x/2~ on ~[0,2]~ and zero elsewhere. In order, which rules describe F below 0, on ~[0,2]~ and above 2?",
  area,start(5,1),"0, x²/4, 1","Check that the middle branch joins the outer constants.",
  "The middle rule is ~[t^2/4]_0^x=x^2/4~. It gives 0 at the lower endpoint and 1 at the upper endpoint.",
  "There is no mass before the support, and all mass has accumulated after the support.",
  ["0, x/2, 0","0, x²/4, 1","0, x²/4, 0","0, x²/2, 1"]);
ask("Compare two levels","For a continuous variable on ~[0,2]~, ~F(x)=x^2/4~ on that interval. Find ~\\mathrm P(0.5<X\\le1.5)~.",
  area,start(5,1),"1/2","The requested band is the difference of two left areas.",
  "The cumulative values are ~F(1.5)=9/16~ and ~F(0.5)=1/16~.",
  "Subtract the smaller level to obtain ~8/16=1/2~.");
ask("Stop outside the active branch","A continuous X is supported on ~[0,2]~ with ~F(x)=x^2/4~ there. Find ~\\mathrm P(1.5<X\\le2.5)~.",
  area,start(7,1),"7/16","Use the upper constant branch at 2.5.",
  "Since all observations are at most 2, ~F(2.5)=1~. The lower level is ~F(1.5)=9/16~.",
  "The difference is ~1-9/16=7/16~. Extending the quadratic to 2.5 would give an impossible cumulative value.");
ask("Respect a shifted lower bound","X has density ~x/4~ on ~[1,3]~ and zero elsewhere. Find ~F(2)~.",
  area,start(4,0),"3/8","The integrand is active only from 1 onward.",
  "Calculate ~F(2)=\\int_1^2(t/4)\\,dt=[t^2/8]_1^2~.",
  "The lower term is ~1/8~, so ~F(2)=4/8-1/8=3/8~.");

section("Carry probability across a join",undefined,10,[6,7,9,10],
  "A jump in density changes the slope of F. It cannot produce a jump in F for a variable with a density. When a new density rule begins at c, start with the earlier probability ~F(c)~ and add ~\\int_c^x f(t)\\,dt~. Test that the last branch reaches one.",
  ["Include an earlier triangular area","Let f equal x on ~[0,1]~, then ~1/2~ on ~(1,2]~, and zero elsewhere. Thus F equals 0 below 0, ~x^2/2~ from 0 to 1, then ~1/2+(x-1)/2=x/2~ up to 2, and 1 thereafter. Both formulas give the same limit at 1."]);
ask("Calculate the carried value","A density is ~1/2~ on ~[0,1]~, ~1/4~ on ~(1,3]~ and zero elsewhere. What value must the second CDF branch approach as x tends to 1 from above?",
  carry,start(2,0),"1/2","What area has accumulated before the new density starts?",
  "The integral from 0 to 1 is ~1(1/2)=1/2~.",
  "The shrinking part beyond 1 contributes an area tending to zero, so the required limit is ~1/2~.");
ask("Write the second branch","For density ~1/2~ on ~[0,1]~ and ~1/4~ on ~(1,3]~, zero elsewhere, which expression gives ~F(x)~ for ~1<x\\le3~?",
  carry,start(4,0),"1/2 + (x − 1)/4","Begin at the old cumulative height and measure only the new width.",
  "The accumulated area at 1 is ~1/2~. On the next interval add ~\\int_1^x(1/4)\\,dt=(x-1)/4~.",
  "This gives ~1/2+(x-1)/4~, with endpoint value ~F(3)=1~.",
  ["(x − 1)/4","1/2 + x/4","1/2 + (x − 1)/4","1/4 + (x − 1)/2"]);
ask("Change the first area","A density equals ~1/4~ on ~[0,1]~, then ~3/8~ on ~(1,3]~, and zero elsewhere. Find ~F(2.5)~.",
  carry,start(5,1),"13/16","The distance into the second branch is 1.5.",
  "The area from 0 to 1 is ~1/4~. The portion after 1 has area ~(3/2)(3/8)=9/16~.",
  "Hence ~F(2.5)=4/16+9/16=13/16~.");
ask("Cross two constant slopes","A CDF is ~x/4~ on ~[0,1]~ and ~1/4+3(x-1)/8~ on ~(1,3]~. Find ~\\mathrm P(0.5<X\\le2)~.",
  carry,start(4,1),"1/2","Evaluate each boundary with its own formula.",
  "At the upper boundary ~F(2)=1/4+3/8=5/8~. At the lower boundary ~F(0.5)=1/8~.",
  "The probability between them is ~5/8-1/8=1/2~.");
ask("Choose the integration constant","A density equals ~x~ on ~[0,1]~, ~2-x~ on ~(1,2]~ and zero elsewhere. For ~1<x<2~, write the CDF as ~2x-x^2/2+c~. Find c.",
  carry,start(2,0),-1,"Match the primitive to the left area at 1.",
  "The first interval supplies ~[t^2/2]_0^1=1/2~. So ~2-1/2+c=1/2~.",
  "This gives ~c=-1~. Substitution at 2 gives 1, as required.");

section("Differentiate to recover a density",undefined,11,[11,12,14,15],
  "Inside each smooth branch the density is ~f(x)=F'(x)~. A cumulative height describes all earlier mass. The tangent slope indicates the rate of accumulation at that point. At an isolated corner the two slopes may differ. Use the open intervals for differentiation, since a single assigned density height has no effect on an integral.",
  ["Find a rate on a translated interval","Let ~F(x)=(x+1)^2/9~ on ~[-1,2]~, with 0 before and 1 after. Then ~f(x)=2(x+1)/9~ for ~-1<x<2~ and zero outside the support. Its integral is ~[(x+1)^2/9]_{-1}^2=1~. At 0 the slope is ~2/9~, while the height is ~1/9~."]);
ask("Read a tangent slope","For a variable supported on ~[0,1]~, ~F(x)=x^3~ on the support. Find ~f(1/2)~.",
  slope,start(4,0),"3/4","Differentiate before substituting the value.",
  "The derivative on ~0<x<1~ is ~f(x)=3x^2~.",
  "Substitution gives ~3(1/2)^2=3/4~. The cumulative value ~1/8~ measures something different.");
ask("Use the chain rule","A cumulative distribution has ~F(x)=1-(1-x)^3~ on ~[0,1]~. Find the density at ~x=1/4~.",
  slope,start(2,1),"27/16","Track both minus signs.",
  "The derivative is ~-3(1-x)^2(-1)=3(1-x)^2~.",
  "Thus ~f(1/4)=3(3/4)^2=27/16~. The value can exceed one because it is a slope.");
ask("Resolve a corner","A continuous CDF has left derivative 0.6 and right derivative 0.2 at ~x=2~. Which conclusion is justified?",
  carry,start(2,0),"The derivative at 2 does not exist","Compare the two one-sided rates of increase.",
  "A derivative requires the left and right slopes to agree. These slopes differ.",
  "A corner is permitted. The lack of a derivative at this point does not create a jump or a positive point probability.",
  ["There is a probability of 0.4 at 2","The derivative at 2 is 0.4","The CDF must be discontinuous","The derivative at 2 does not exist"]);
ask("Compare height and rate together","A distribution on ~[0,1]~ has ~F(x)=1-(1-x)^3~. Give ~F(1/2)~ then ~f(1/2)~.",
  slope,start(4,1),"7/8,3/4","One result uses the function, the other its derivative.",
  "The cumulative value is ~1-(1/2)^3=7/8~.",
  "The derivative is ~3(1-x)^2~, giving ~3/4~ at the specified point.","ordered");
ask("Measure an average rate","A CDF has rule ~F(x)=x^3~ on ~[0,1]~. Compute the exact average rate of increase of F between ~1/4~ and ~3/4~.",
  slope,start(6,0),"13/16","Find the gradient of a secant, using the probability as the rise.",
  "The rise is ~(3/4)^3-(1/4)^3=26/64=13/32~.",
  "Divide by the width ~1/2~. The average density over the interval is ~13/16~.");

section("Interpret a flat interval",undefined,10,[16,17,19],
  "A CDF cannot decrease, but it may stay level. On a horizontal section the probability already accumulated remains available in F. The probability of an observation inside that section is zero. Use differences of levels even if the event straddles a gap.",
  ["Read levels across a gap","A CDF rises linearly from ~(-2,0)~ to ~(0,0.6)~, stays level up to ~x=2~, then rises linearly to ~(3,1)~. Its density is 0.3 on the first interval, 0 in the gap and 0.4 on the final interval. From ~-1~ to 2.5 the probability is ~0.8-0.3=0.5~."]);
ask("Identify a plateau probability","A CDF is equal to ~1/4~ throughout ~[1,2]~. Find ~\\mathrm P(1<X\\le2)~.",
  gap,start(3,0),0,"Subtract the level at 1 from the level at 2.",
  "Here ~F(1)=F(2)=1/4~.",
  "There is no increase, so ~F(2)-F(1)=0~. The level itself records earlier probability.");
ask("Recover the final density","The CDF of X is linear from ~(2,1/4)~ to ~(4,1)~. Find ~f(3)~.",
  gap,start(6,0),"3/8","On a linear interval the gradient is constant.",
  "The rise is ~1-1/4=3/4~ and the run is ~4-2=2~.",
  "Their ratio is ~3/8~, the density throughout this open interval.");
ask("Read across a gap","A CDF joins ~(0,0)~, ~(1,1/4)~, ~(2,1/4)~ and ~(4,1)~ by straight segments. Find ~\\mathrm P(0.5<X\\le3)~.",
  gap,start(6,0),"1/2","Use a cumulative value on each sloping segment.",
  "The midpoint of the first rise has level ~1/8~. The midpoint of the final rise has level ~(1/4+1)/2=5/8~.",
  "Subtract to get ~5/8-1/8=1/2~. The middle segment contributes no additional probability.");
ask("Condition using a plateau","The continuous CDF stays at ~3/4~ for ~1\\le x\\le2~, then rises linearly to 1 at 4. Find ~\\mathrm P(X>3\\mid X>1.5)~.",
  gap,start(6,1),"1/2","The known event discards three quarters of the probability.",
  "The denominator is ~1-F(1.5)=1/4~. At 3 the level is ~7/8~.",
  "The overlap is just ~X>3~, with probability ~1/8~. Divide to get ~(1/8)/(1/4)=1/2~.");
ask("Distinguish equal levels from equal events","A variable X has a density. If ~F(2)=F(5)=0.68~, what must be true?",
  gap,start(3,1),"There is no probability between 2 and 5","Use the fact that a CDF cannot decrease.",
  "An increase anywhere in this interval would make the ending level larger than the starting level.",
  "The CDF stays flat and ~\\mathrm P(2<X\\le5)=0~. The remaining upper probability is ~1-0.68=0.32~.",
  ["The density is 0.68 throughout","There is no probability between 2 and 5","All observations are below 5","F is zero throughout the interval"]);

section("Determine constants and test validity",undefined,12,[21,22,24,26],
  "A variable with a density has a continuous, non-decreasing CDF. Its limits on the far left and far right are zero and one. Match branch values at each boundary, use the endpoints and then check the signs of the derivatives. A positive jump can occur for a different kind of distribution with mass at a point.",
  ["Determine a quadratic branch","Let F equal 0 below 1, ~ax^2+b~ on ~[1,3]~ and 1 above 3. Continuity gives ~a+b=0~ and ~9a+b=1~. Thus ~a=1/8~ and ~b=-1/8~. The derivative ~x/4~ is non-negative on the interval, so the rule works."]);
ask("Join at a single point","For a continuous variable, ~F(x)=x^2/2~ from 0 up to but excluding 1, then ~b+(1-b)(x-1)~ on ~[1,2]~. Find b.",
  join,start(6,0),"1/2","Compare the limit on the left with the value at 1.",
  "As x rises towards 1 the first formula tends to ~1/2~. The second gives ~F(1)=b~.",
  "Continuity requires ~b=1/2~. The second slope is then positive and the final level is 1.");
ask("Detect a forbidden point mass","A proposed CDF approaches ~1/2~ from the left at 1 but has ~F(1)=3/4~. If this were a distribution with a point mass at 1, what would that mass be?",
  join,start(6,0),"1/4","A point probability would be the size of the upward jump.",
  "The mass strictly below 1 would be ~1/2~, while the mass up to and including 1 would be ~3/4~.",
  "The difference is ~3/4-1/2=1/4~. This rules out a model given entirely by a density.");
ask("Reject a falling step","A proposed CDF has left limit ~1/2~ at 1 but ~F(1)=3/8~. Why is this impossible for any distribution?",
  join,start(3,0),"Accumulated probability would decrease","Compare the event below 1 with the event up to and including 1.",
  "The second event contains the first, so it must have at least as much probability.",
  "A drop of ~1/2-3/8=1/8~ violates this ordering.",
  ["Its values exceed 1","Both branches must be straight","Accumulated probability would decrease","The density has to be constant"]);
ask("Replace a line by a quadratic","For a continuous CDF, ~F(1)=1/2~ and ~F(x)=1/2+c(x-1)^2~ for ~1<x\\le2~. The support ends at 2. Find c.",
  join,start(4,1),"1/2","At the right endpoint all observations have accumulated.",
  "Set ~F(2)=1/2+c=1~.",
  "The solution is ~c=1/2~. Its derivative ~2c(x-1)~ is non-negative on the branch.");
ask("Match a translated line","A continuous CDF is zero below 2, ~ax+b~ for ~2\\le x\\le6~ and one above 6. Find a then b.",
  carry,start(3,0),"1/4,-1/2","Use the two endpoint heights 0 and 1.",
  "The equations are ~2a+b=0~ and ~6a+b=1~. Subtraction yields ~4a=1~.",
  "Hence ~a=1/4~ and ~b=-1/2~. The slope is positive as required.","ordered");
ask("Determine two connected branches","A continuous CDF is ~ax^2~ on ~[0,1)~, then ~b+x/4~ on ~[1,3]~. Its support is ~[0,3]~. Find a then b.",
  join,start(4,0),"1/2,1/4","Use the right endpoint first, then use continuity at 1.",
  "The equation ~F(3)=b+3/4=1~ gives ~b=1/4~.",
  "The two values at the join require ~a=b+1/4=1/2~. Both pieces increase.","ordered");
ask("Test more than endpoints","A candidate equals ~3x^2-2x~ on ~[0,1]~, zero before and one after. Find its minimum on ~[0,1]~ to show why it fails.",
  slope,start(3,0),"-1/3","Locate the turning point of the quadratic.",
  "The derivative ~6x-2~ vanishes at ~x=1/3~ and changes from negative to positive.",
  "The minimum is ~3/9-2/3=-1/3~. This negative value is impossible for a cumulative probability.");

section("Connect the two descriptions",undefined,7,[28,29,30],
  "When given a CDF, differentiate the active pieces to recover the PDF. For an event use the CDF directly and take differences. When constructing a CDF from a PDF, integrate from the left and include every previous branch.",
  ["Use two checks on a model","On ~[0,2]~, let ~F(x)=x-x^2/4~, extended by zero on the left and one on the right. Then ~f(x)=1-x/2~ inside. The upper tail beyond 1 is ~1-F(1)=1/4~. The density gives the same result as a triangle of base 1 and height ~1/2~."]);
ask("Complete the right branch","A continuous CDF equals ~x^2/4~ for ~0\\le x\\le1~ and ~1/4+k(x-1)~ for ~1<x\\le4~. The support ends at 4. Find k.",
  carry,start(6,1),"1/4","A remaining rise of three quarters is spread over three units.",
  "The first branch ends at ~1/4~. At 4 we require ~1/4+3k=1~.",
  "Therefore ~k=1/4~, a positive slope.");
ask("Differentiate on the earlier interval","A CDF is ~x^2/4~ on ~[0,1]~ and ~x/4~ on ~(1,4]~. Find ~f(3/4)~.",
  area,start(3,1),"3/8","Identify the branch containing the input before taking a derivative.",
  "The input ~3/4~ lies inside the first interval, where ~F'(x)=x/2~.",
  "Hence ~f(3/4)=3/8~.");
ask("Select a conditional band","A continuous CDF is ~x^2/4~ on ~[0,1]~ and ~x/4~ on ~(1,4]~. Find ~\\mathrm P(X\\le2\\mid X>1/2)~.",
  carry,start(4,1),"7/15","Subtract the excluded lower area in both numerator and denominator.",
  "The levels are ~F(1/2)=1/16~ and ~F(2)=1/2~. The overlap has area ~1/2-1/16=7/16~.",
  "The given event has probability ~15/16~, giving the ratio ~7/15~.");

export const fsCumulativeDeck=assemble(advancedLessons.find(l=>l.id==="fsCumulative")!,groups,cards,{model:area,seed:start(4,0)},{
  hook:"A density suddenly drops at the edge of a sampling zone. What happens at that point to the probability already collected?",
  objective:"Build a complete cumulative distribution function, use it for probabilities and recover a density from its smooth branches.",
  success:"I can account for earlier probability, distinguish a slope from a level and justify the constants and limits in a proposed CDF.",
  codes:"9231 Further Probability & Statistics · 4.1 Continuous random variables · Cumulative distribution functions",
  homework:"The density of X equals x/2 for 0 ≤ x ≤ 1, then 3/8 for 1 < x ≤ 3 and zero elsewhere. Write the full CDF. Find the probability between 0.5 and 2. Differentiate your branches to check that the original density is recovered.",
  examples,notes:[
    ["Accumulation","Use a different integration variable from the moving limit."],
    ["Joins","Start each new integral at the height already reached."],
    ["Derivative","Differentiate inside each smooth branch to recover the density."],
    ["Plateau","Equal cumulative levels imply zero probability between them."],
    ["Checks","Match the limits, check continuity and verify non-negative slopes."]
  ]
});
