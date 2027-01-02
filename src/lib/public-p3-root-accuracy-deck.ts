import {advancedLessons} from "./public-advanced-lessons";
import type {P3RootAccuracyModel} from "./public-p3-root-accuracy-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<P3RootAccuracyModel>();
const half="p3HalfPlace",cubic="p3CubicDigits",small="p3SmallFigures",ten="p3DecadeStep",neg="p3NegativeBand";
const start=(...v:number[])=>[...v,0];

section("Find both halfway points",undefined,10,[1,3,5],
  "To justify a root to d decimal places, work out the place value ~10^{-d}~ and take half of it. Subtract this half-step from the proposed answer and add it to obtain the two rounding boundaries. A root strictly between them rounds to the proposal. We avoid ties at a boundary unless a rounding convention is specified.",
  ["Test a square root","To check ~\\sqrt3=1.73~ to two decimal places, use ~f(x)=x^2-3~ at ~1.725~ and ~1.735~. The values are ~-0.024375~ and ~0.010225~. The positive branch is continuous and increasing. Its unique zero lies strictly inside."]);
ask("A half-step","How far from a proposed answer is each rounding boundary for two decimal places?",
  half,start(4,0,0),"0.005","Find half the difference between 2.24 and 2.25.",
  "One unit in the second decimal place is ~0.01~.",
  "Half of this is ~0.005~. The full interval is twice as wide.");
ask("A trailing zero matters","For a proposed answer of ~3.40~ to two decimal places, give the lower and upper rounding boundaries in order.",
  half,start(5,0,1),["3.395","3.405"],"The final zero still marks a hundredth.",
  "Subtract ~0.005~ to obtain ~3.395~.",
  "Add ~0.005~ to obtain ~3.405~. Using a half-step of 0.05 would test one decimal place.","ordered");
ask("Show both signs","To verify ~\\sqrt5~ to two decimal places, let ~f(x)=x^2-5~. Find ~f(2.235)~ then ~f(2.245)~ exactly.",
  half,start(4,0,0),["-0.004775","0.040025"],"Square each boundary before subtracting the target.",
  "The squares are ~4.995225~ and ~5.040025~.",
  "Subtracting 5 gives ~-0.004775~ and ~0.040025~. The increasing positive branch crosses inside the interval.","ordered");
ask("State the certified decimal","For the positive root of ~x^2=5~, the boundary values at 2.235 and 2.245 have opposite signs. Give the root to two decimal places.",
  half,start(4,0,0),"2.24","Which two-place value is halfway between these inputs?",
  "The positive root lies strictly between 2.235 and 2.245 by continuity and strict increase.",
  "Both boundaries are 0.005 from 2.24. The answer is ~2.24~ to two decimal places.","precision");
ask("A narrow margin","Give the positive root of ~x^2=6~ to three decimal places. Check the sign at 2.4495 before rounding.",
  half,start(5,1,1),"2.449","Try the interval bounded by 2.4485 and 2.4495.",
  "For ~f(x)=x^2-6~, the two results are ~-0.00484775~ and ~0.00005025~.",
  "The positive root lies just below the upper boundary. It rounds to ~2.449~ despite the small positive residual.","precision");

section("Make a numerical proof",undefined,10,[6,7,9,10],
  "A residual is the function value at a proposed solution. A small residual can suggest an answer. For a proof, evaluate the continuous function at both rounding boundaries. Check that the desired branch has only one zero there. Keep full calculator precision until the final statement.",
  ["Test an increasing cubic","For ~f(x)=x^3+x-4~, ~f(1.375)\\approx-0.02539~ and ~f(1.385)\\approx0.04174~. The derivative ~3x^2+1~ is positive everywhere. The unique real root therefore rounds to ~1.38~ to two decimal places."]);
ask("One more decimal place","Give the two boundaries for checking a proposed cubic root of ~1.379~ to three decimal places. Enter lower then upper.",
  cubic,start(4,1,0),["1.3785","1.3795"],"Use half of a thousandth.",
  "One step is ~0.001~, giving a half-step of ~0.0005~.",
  "The bounds are ~1.379-0.0005=1.3785~ and ~1.379+0.0005=1.3795~.","ordered");
ask("Cubic evidence","Use the signs of ~x^3+x-4~ at 1.3785 and 1.3795 to state the root to three decimal places.",
  cubic,start(5,1,0),"1.379","Read the sign of each residual before shortening the displayed numbers.",
  "The values are approximately ~-0.00198849~ and ~0.00471643~. The polynomial is continuous and its derivative is always positive.",
  "The unique root lies between these boundaries. Its three-place value is ~1.379~.","precision");
ask("An unhelpful bracket","It is known only that ~1.376<r<1.382~. What is the greatest number of decimal places fixed by these bounds?",
  cubic,start(4,0,0),2,"Try the full rounding interval for 1.38, then try a thousandth.",
  "The whole bracket lies between 1.375 and 1.385. Every allowed r rounds to 1.38 at two places.",
  "Both 1.377 and 1.381 are possible and have different third decimal digits. The greatest guaranteed precision is two decimal places.");
ask("Change the equation","Verify the real root of ~x^3+x-6=0~ to three decimal places.",
  cubic,start(4,1,1),"1.634","Try the boundaries on either side of 1.634.",
  "At 1.6335 and 1.6345 the residuals are about ~-0.007796~ and ~0.001214~.",
  "This continuous cubic has positive derivative everywhere. Its root lies in the interval and rounds to ~1.634~.","precision");
ask("Do matching displays prove it?","Two calculator estimates give the same three-place display. Which additional evidence proves the digits for a continuous, strictly increasing function?",
  cubic,start(3,1,0),"Opposite signs at the rounding boundaries","Which check puts the exact root in the required interval?",
  "The two displays may hide small changes while both estimates remain on the same side of the root.",
  "Opposite signs at the boundaries give a crossing by continuity. Strict increase identifies the unique root.",["A small change between estimates","A residual displayed as zero","Opposite signs at the rounding boundaries"]);

section("Count significant figures",undefined,10,[11,12,14,15],
  "For significant figures, start at the first non-zero digit. Zeros between significant digits count. A required final zero also counts. Away from a power of ten, use half the place value of the last required digit to construct the interval.",
  ["Read a small value","For ~0.0472~ to three significant figures the last digit has place value ~0.0001~. The half-step is ~0.00005~, so test ~0.04715~ and ~0.04725~."]);
ask("Place of the final eight","For ~0.0608~ to three significant figures, what is the place value of the last digit?",
  small,start(4,0,0),"0.0001","Count the zero between 6 and 8.",
  "The significant digits are 6, 0 and 8. The first is in the hundredths place.",
  "The 8 is in the fourth decimal place, with value per unit of ~10^{-4}=0.0001~.");
ask("Bound a small answer","Give the lower then upper boundaries for ~0.0608~ to three significant figures.",
  small,start(4,0,0),["0.06075","0.06085"],"The half-step here is half a ten-thousandth.",
  "Half of ~0.0001~ is ~0.00005~.",
  "Subtract and add it to ~0.0608~ to get ~0.06075~ then ~0.06085~.","ordered");
ask("A tiny sign change","The equation ~x^2=0.0037~ has a positive root. Find it to three significant figures.",
  small,start(3,0,0),"0.0608","Test the residual at 0.06075 and 0.06085.",
  "Subtracting the target from each square gives ~-0.0000094375~ and ~0.0000027225~.",
  "The positive branch is increasing and continuous. The root is strictly inside these bounds, giving ~0.0608~.","precision");
ask("Trust the stored digits","Verify the positive root of ~x^2=0.0043~ to four significant figures.",
  small,start(4,1,1),"0.06557","Test the inputs 0.065565 and 0.065575. Avoid rounding the squares.",
  "The residuals are ~-0.000001230775~ and ~0.000000080625~. Rounding both to five decimal places would hide the signs.",
  "The increasing square function crosses the target between the inputs. The four-figure value is ~0.06557~.","precision");
ask("Write the accuracy","Give the exact positive solution of ~x^2=0.0081~ written to three significant figures.",
  small,start(7,1,0),"0.0900","How many significant figures does 0.09 show by itself?",
  "Since ~9^2=81~, the exact positive solution is ~0.09~.",
  "The 9 is the first significant digit. Append two zeros to record three significant figures, giving ~0.0900~.","precision");

section("Cross a power of ten",undefined,10,[16,18,20],
  "At a power of ten, successive answers to a fixed number of significant figures may have different spacing on the two sides. Write down the previous and next possible rounded answers first. Find the midpoint to each neighbour separately.",
  ["A change at one","For ~1.00~ to three significant figures, the neighbouring answers are ~0.999~ and ~1.01~. The boundaries are ~0.9995~ and ~1.005~. Their distances from 1 differ by a factor of ten."]);
ask("Neighbours of ten","Which rounded numbers come immediately before and after ~10.0~ to three significant figures? Give the smaller then the larger.",
  ten,start(4,0,0),["9.99","10.1"],"Below ten the last digit is a hundredth. Above ten it is a tenth.",
  "The largest three-figure number below 10 is 9.99.",
  "The next one above 10.0 is 10.1. The steps have sizes 0.01 and 0.1.","ordered");
ask("Unequal half-steps","Give the lower and upper rounding boundaries of ~10.0~ to three significant figures.",
  ten,start(4,0,1),["9.995","10.05"],"Use the neighbours 9.99 and 10.1.",
  "The lower midpoint is ~\\tfrac12(9.99+10)=9.995~.",
  "The upper midpoint is ~\\tfrac12(10+10.1)=10.05~.","ordered");
ask("Just below a power of ten","Find the positive square root of 99.98 to three significant figures.",
  ten,start(3,0,0),"10.0","Test the boundaries for the rounded value 10.0.",
  "For ~f(x)=x^2-99.98~, the inputs 9.995 and 10.05 give ~-0.079975~ and ~1.0225~.",
  "The continuous increasing positive branch has its root between these values. Write ~10.0~ to show three significant figures.","precision");
ask("Recover a fourth digit","Now give the positive square root of 99.98 to four significant figures.",
  ten,start(4,1,0),"9.999","Use the four-figure candidate immediately below 10.00.",
  "At 9.9985 and 9.9995 the residuals ~x^2-99.98~ are ~-0.00999775~ and ~0.01000025~.",
  "The unique positive root lies inside this narrower interval. The answer is ~9.999~.","precision");
ask("Just above ten","Give the positive root of ~x^2=100.04~ to four significant figures.",
  ten,start(4,1,1),"10.00","The neighbours of 10.00 are 9.999 and 10.01.",
  "At the midpoints 9.9995 and 10.005 the values of ~x^2-100.04~ are ~-0.04999975~ and ~0.060025~.",
  "The positive root is bracketed by the two midpoints. Include both final zeros in ~10.00~.","precision");

section("Choose the intended root",undefined,12,[21,22,25,27],
  "Always identify the branch requested. For a negative root, subtract the half-step to reach the more negative input and add it to reach the less negative one. A decreasing continuous function has a positive lower residual and a negative upper residual when the root lies inside.",
  ["A negative square root","Test ~x^2-11~ at ~-3.325~ and ~-3.315~. The results are ~0.055625~ and ~-0.010775~. The square decreases on the negative branch. The required negative root is ~-3.32~ to two decimal places."]);
ask("Order negative numbers","For ~-2.65~ to two decimal places, give the lower then upper boundary.",
  neg,start(4,0,0),["-2.655","-2.645"],"The lower boundary is further to the left on the number line.",
  "Compute ~-2.65-0.005=-2.655~ first.",
  "The other input is ~-2.65+0.005=-2.645~. It is closer to zero.","ordered");
ask("Residuals in reverse order","For ~f(x)=x^2-7~, compute ~f(-2.655)~ followed by ~f(-2.645)~ exactly.",
  neg,start(4,0,0),["0.049025","-0.003975"],"Square the entire negative input in brackets.",
  "The squares are ~7.049025~ and ~6.996025~.",
  "Subtracting 7 gives ~0.049025~ then ~-0.003975~. The function falls through zero.","ordered");
ask("Name the branch","Find the negative root of ~x^2=7~ to two decimal places.",
  neg,start(3,0,0),"-2.65","Select the negative interval in which the square decreases through 7.",
  "At ~-2.655~ the square exceeds 7. At ~-2.645~ the square is less than 7.",
  "The square is continuous and strictly decreasing there, giving ~-2.65~ to two places.","precision");
ask("Retain the minus sign","Find the negative root of ~x^2=8~ to three decimal places.",
  neg,start(4,1,1),"-2.828","Try the interval from −2.8285 to −2.8275.",
  "The residuals ~x^2-8~ are ~0.00041225~ and ~-0.00524375~ at these inputs.",
  "The decreasing branch crosses zero once. The required result is ~-2.828~.","precision");
ask("Why does a small residual mislead?","For ~f(x)=0.0001(x-5)~, the value at 4 is only ~-0.0001~. Find the absolute error in using 4 as the root.",
  neg,start(5,1,0),1,"Solve the linear equation exactly before judging the size of the residual.",
  "The multiplier is non-zero, so the root is 5.",
  "The input error is ~|4-5|=1~. A small multiplier can make a large input error produce a small residual.");
ask("A bracket straddles a boundary","If ~-2.647<r<-2.643~, how many different results are possible when rounding r to two decimal places?",
  neg,start(5,0,0),2,"The boundary −2.645 lies inside this bracket.",
  "One allowed number, ~-2.646~, rounds to ~-2.65~. Another, ~-2.644~, rounds to ~-2.64~.",
  "There are no other hundredth-place boundaries inside the bracket, so exactly two results are possible.");
ask("Check an exponential","State the solution of ~e^x=3~ to two decimal places, retaining any necessary final zero.",
  half,start(3,0,1),"1.10","The solution is near 1.1. Test 1.095 and 1.105.",
  "The residuals ~e^x-3~ are approximately ~-0.01082~ and ~0.01922~. The exponential is continuous and strictly increasing.",
  "The unique root is between the bounds and rounds to ~1.10~ to two places.","precision");

section("Exit check",undefined,8,[28,29,30],
  "State the requested accuracy, choose the correct branch and calculate the neighbouring halfway points. Use unrounded values to verify the signs. Write the answer with the exact number of digits required.",
  ["A cube root","For ~f(x)=x^3-7~, the residuals at 1.9125 and 1.9135 are approximately ~-0.00473~ and ~0.00625~. The increasing cubic has its only zero between them, so ~\\sqrt[3]7~ rounds to ~1.913~ to three places."]);
ask("Exit · a cubic","Give the root of ~x^3+x-5=0~ to three decimal places.",
  cubic,start(5,1,1),"1.516","Check 1.5155 and 1.5165.",
  "The residuals at these inputs are about ~-0.003790~ and ~0.004105~.",
  "The polynomial is continuous and its derivative is positive everywhere. The root rounds to ~1.516~.","precision");
ask("Exit · a scale change","Give the lower then upper boundaries for ~0.100~ to three significant figures.",
  ten,start(4,0,1),["0.09995","0.1005"],"Write the three-figure neighbours on opposite sides of 0.100.",
  "The neighbours are 0.0999 and 0.101. The lower midpoint is ~\\tfrac12(0.0999+0.100)=0.09995~.",
  "The upper midpoint is ~\\tfrac12(0.100+0.101)=0.1005~.","ordered");
ask("Exit · a decreasing branch","Give the negative root of ~x^2=13~ to three decimal places.",
  neg,start(4,1,0),"-3.606","Test the boundaries around −3.606.",
  "At ~-3.6065~ and ~-3.6055~, the residuals ~x^2-13~ are ~0.00684225~ and ~-0.00036975~.",
  "The decreasing negative branch crosses once inside the interval. Write ~-3.606~.","precision");

export const p3RootAccuracyDeck=assemble(advancedLessons.find(l=>l.id==="p3RootAccuracy")!,groups,cards,{model:ten,seed:start(4,0,0)},{
  hook:"The answer 10.0 has three significant figures. Which number is closer to it, the previous three-figure answer or the next one? Use the two gaps to test a root near ten.",
  objective:"Prove the final digits of a root by testing rounding boundaries for decimal places and significant figures.",
  success:"I can construct the correct interval, explain both signs and state the result on the requested branch with the right precision.",
  codes:"9709 P3 · 3.6 Numerical solution of equations · Prescribed accuracy",
  homework:"Prove the value of ~\\sqrt{14}~ to three decimal places. Justify the negative root of ~x^2=0.007~ to three significant figures. Find the previous and next rounded numbers and both boundaries for ~100.0~ to four significant figures.",
  examples,notes:[
    ["Decimal places","Use half a unit in the last decimal place."],
    ["Significant figures","Count from the first non-zero digit."],
    ["A power of ten","Find each midpoint separately."],
    ["Signs","Either sign order can certify a continuous crossing."],
    ["Reporting","Keep the zeros needed to show the requested accuracy."]
  ]
});
