import {advancedLessons} from "./public-advanced-lessons";
import type {P3NaturalLogsModel} from "./public-p3-natural-logs-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<P3NaturalLogsModel>();
const inverse="p3InverseLogs",rate="p3ExpRate",natural="p3LogBoundary",exponential="p3ExpBoundary",clock="p3ExpClock";
const start=(...v:number[])=>[...v,0];


section("Reflect the exponential graph",undefined,10,[1,2,3,5],
  "The number ~e\\approx2.71828~ is the base of the natural logarithm. The functions ~e^x~ and ~\\ln x~ undo each other. Thus ~\\ln(e^x)=x~ for every real x, whereas ~e^{\\ln x}=x~ requires ~x>0~. Their graphs are reflections across ~y=x~.",
  ["Swap a point and an asymptote","The exponential contains ~(0,1)~ and approaches the line ~y=0~ as x decreases without bound. Reflection sends the point to ~(1,0)~ and the asymptote to ~x=0~. The logarithm has positive inputs and all real outputs."]);
ask("Undo a negative exponent","Evaluate ~\\ln(e^{-3/4})~ exactly.",
  inverse,start(-3,0),"-3/4","The exponential output is positive even for a negative exponent.",
  "The inner value ~e^{-3/4}~ is positive, so the logarithm exists.",
  "Applying the inverse returns the original exponent ~-3/4~.");
ask("Undo a natural logarithm","Evaluate ~e^{\\ln(5/2)}~.",
  inverse,start(4,1),"5/2","Check the argument before using the inverse relationship.",
  "The logarithm of ~5/2~ is the exponent on e needed to produce ~5/2~.",
  "Since ~5/2>0~, exponentiating gives ~5/2~ exactly.");
ask("The inverse point","The point ~(1,e)~ lies on the graph of ~y=e^x~. Which point is its reflection across ~y=x~?",
  inverse,start(4,0),"(e, 1)","Interchange the two coordinates.",
  "A reflection across ~y=x~ sends ~(a,b)~ to ~(b,a)~.",
  "The reflected point is ~(e,1)~. It lies on ~y=\\ln x~ because ~\\ln e=1~.",
  ["(−1, e)","(1, −e)","(e, 1)","(1/e, 1)"]);
ask("Check both inverse compositions","Select all x for which both ~\\ln(e^x)~ and ~e^{\\ln x}~ exist over the reals.",
  inverse,start(1,1),"1/2|4","One composition starts with a logarithm.",
  "The first exists for every real x. The second requires ~x>0~.",
  "Only ~1/2~ and 4 are positive among the listed values. Zero is excluded.",
  ["−2","0","1/2","4"]);
ask("Domain and range","Choose the domain and range of the function ~f(x)=\\ln x~.",
  inverse,start(0,1),"Domain x > 0, range all real","Swap the domain and range of the exponential function.",
  "The exponential takes all real inputs and produces exactly the positive real values.",
  "Its inverse therefore has domain ~x>0~ and range all real numbers.",
  ["Both all real","Domain all real, range y > 0","Both positive","Domain x > 0, range all real"]);

section("Vary the coefficient of x",undefined,10,[6,7,9],
  "Every curve ~y=e^{kx}~ passes through ~(0,1)~. It increases for ~k>0~ and decreases for ~k<0~. For ~k=0~ the graph is the horizontal line ~y=1~. Replacing k by its negative reflects the graph in the y-axis.",
  ["Two heights at the same input","For ~x=2~, the graphs ~y=e^{x/2}~ and ~y=e^{-x/2}~ have heights e and ~1/e~ respectively. Their product is 1. Indeed ~e^{kx}e^{-kx}=e^0=1~ for every real x."]);
ask("The common point","Give the coordinates of the point where ~y=e^{1.5x}~ and ~y=e^{-1.5x}~ meet.",
  rate,start(0,3),[0,1],"Equal powers of e have equal exponents.",
  "Set ~1.5x=-1.5x~ to obtain ~3x=0~, so ~x=0~.",
  "The common height is ~e^0=1~. The point is ~(0,1)~.","ordered");
ask("Choose a decay graph","Which values of k make ~y=e^{kx}~ strictly decreasing? Select all that apply.",
  rate,start(3,-2),"−1.5|−0.5","Compare the values at zero and a positive input.",
  "For negative k the exponent decreases as x increases. The exponential preserves that order.",
  "Both ~-1.5~ and ~-0.5~ work. Zero gives a constant and 1 gives growth.",
  ["−1.5","−0.5","0","1"]);
ask("Order at a negative input","Which function has the greatest value at ~x=-2~?",
  rate,start(-4,-3),"exp(−1.5x)","The notation exp(u) means e raised to u.",
  "For ~k=-1.5,-0.5,0.5,1.5~ the exponents at ~-2~ are ~3,1,-1,-3~.",
  "The largest exponent gives the largest height. Hence ~e^{-1.5x}~ is greatest.",
  ["exp(0.5x)","exp(−1.5x)","exp(1.5x)","exp(−0.5x)"]);
ask("Find the rate from one point","The curve ~y=e^{kx}~ contains ~(4,e^{-2})~. Find k.",
  rate,start(4,-1),"-1/2","Use the point to equate exponents.",
  "The point gives ~e^{4k}=e^{-2}~. Thus ~4k=-2~.",
  "Dividing by 4 gives ~k=-1/2~. The graph decreases as expected.");
ask("Check the asymptote","For ~y=e^{-0.5x}~, what value does y approach as x tends to positive infinity?",
  rate,start(4,-1),0,"Write the expression as a reciprocal.",
  "Write ~y=1/e^{0.5x}~. As x increases without bound, the denominator grows without bound.",
  "The positive reciprocal approaches zero. It does not reach zero at any finite input.");

section("Solve on the positive log domain",undefined,11,[11,12,13,15],
  "For ~\\ln U=h~, solve ~U=e^h~ and check ~U>0~. The function ~\\ln x~ increases on the positive real axis. Thus ~\\ln U<h~ means ~0<U<e^h~. Keep the lower restriction even when h is negative.",
  ["Bound both sides","Solve ~\\ln(3x+2)<0~. The argument must satisfy ~0<3x+2<1~. Subtract 2 and divide by 3 to obtain ~-2/3<x<-1/3~. Neither endpoint is included."]);
ask("Locate the intercept","Solve ~\\ln(x+1)=0~.",
  natural,start(-2,0,0),0,"The natural logarithm of one is zero.",
  "Require ~x>-1~. Exponentiating gives ~x+1=e^0=1~.",
  "Hence ~x=0~, which gives a positive argument.");
ask("Evaluate a shifted input","Solve ~\\ln(2x-1)=1~. Give x to 3 decimal places.",
  natural,start(3,1,0),"1.859","Undo the logarithm before the linear transformation.",
  "The domain requires ~x>1/2~. The equation becomes ~2x-1=e~.",
  "Hence ~x=(e+1)/2\\approx1.859~ to 3 decimal places. This lies in the domain.","precision");
ask("A decreasing argument","Solve ~\\ln(2-x)\\le0~.",
  natural,start(3,2,2),"1 ≤ x < 2","The argument must be positive and at most 1.",
  "We require ~0<2-x\\le1~. The positivity condition gives ~x<2~.",
  "The upper bound gives ~x\\ge1~. Intersect to get ~1\\le x<2~.",
  ["x ≥ 1","1 < x ≤ 2","x < 2","1 ≤ x < 2"]);
ask("A negative target","Find the upper endpoint of the interval satisfying ~\\ln(x-1)<-1~. Give it to 3 decimal places.",
  natural,start(3,3,1),"1.368","Exponentiate the negative target.",
  "The condition is ~0<x-1<e^{-1}~. Hence ~1<x<1+e^{-1}~.",
  "The upper endpoint is ~1+1/e\\approx1.368~. Use its exact value for the strict bound.","precision");
ask("Reverse a linear comparison","Solve ~\\ln(2-2x)>1~. Give the boundary value to 3 decimal places.",
  natural,start(-1,4,3),"-0.359","The argument must exceed e.",
  "The inequality gives ~2-2x>e~. This also ensures a positive argument.",
  "Dividing by ~-2~ reverses the sign, so ~x<1-e/2~. The boundary rounds to ~-0.359~.","precision");

section("Solve exponential equations and inequalities",undefined,10,[16,17,19],
  "For a positive target c, ~e^u=c~ is equivalent to ~u=\\ln c~. Both the exponential and natural logarithm are increasing, so applying either preserves order. Dividing by a negative coefficient still reverses the comparison.",
  ["Compare with a positive constant","Solve ~e^{2-3x}\\ge5~. Taking natural logarithms gives ~2-3x\\ge\\ln 5~. Hence ~x\\le(2-\\ln 5)/3~. The boundary is about 0.130. Check ~x=0~ gives ~e^2>5~."]);
ask("Match a height of e","Solve ~e^{2x-1}=e~.",
  exponential,start(1,2,0),1,"Use the natural logarithm of e.",
  "Applying the natural logarithm gives ~2x-1=1~.",
  "So ~x=1~. Substitution gives ~e^1=e~.");
ask("A strict inequality","Solve ~e^{1-x}>1~.",
  exponential,start(2,1,3),"x < 1","The height 1 corresponds to exponent zero.",
  "Since the exponential increases, the condition is ~1-x>0~.",
  "This gives ~x<1~. At 1 the height is exactly 1, so the endpoint is excluded.",
  ["x > 1","x ≤ 1","x < 1","x ≥ 1"]);
ask("A non-integer solution","Solve ~e^{2x}=5~. Give x to 3 decimal places.",
  exponential,start(2,0,0),"0.805","Take the natural logarithm of both sides.",
  "This gives ~2x=\\ln 5~.",
  "Hence ~x=\\frac12\\ln 5\\approx0.804719~, which rounds to ~0.805~.","precision");
ask("A negative coefficient","Solve ~e^{-2x}\\le e~.",
  exponential,start(-1,3,2),"x ≥ −1/2","Apply the natural logarithm before dividing by −2.",
  "The inequality becomes ~-2x\\le1~.",
  "Divide by ~-2~ and reverse the sign. Thus ~x\\ge-1/2~.",
  ["x ≤ −1/2","x ≥ −1/2","x ≥ 1/2","x > −1/2"]);
ask("An impossible height","How many real solutions are there to ~e^{x+1}=-2~?",
  exponential,start(-2,4,0),0,"Use the range of the exponential.",
  "For all real x the exponential ~e^{x+1}~ is strictly positive.",
  "The target is negative. The equation has zero real solutions.");

section("Model growth and decay in continuous time",undefined,12,[21,22,24,26],
  "For ~Q=Q_0 e^{kt}~ with ~Q_0>0~, k is a continuous rate per unit time. The multiplier in one unit is ~e^k~. A doubling requires ~e^{kt}=2~, while halving requires ~e^{kt}=1/2~. The initial amount cancels when the target is a fixed fraction of it.",
  ["Recover a rate","A quantity grows from 40 to 60 in 5 hours. Then ~60=40e^{5k}~, so ~k=\\ln(1.5)/5\\approx0.08109~ per hour. Its multiplier per hour is ~e^k~. As a check ~40(e^k)^5=60~."]);
ask("A doubling time","The amount is ~Q=80e^{0.1t}~. Find the time at which it reaches 160. Give the time to 3 decimal places.",
  clock,start(6,0,80),"6.931","Divide the target by the starting amount.",
  "From ~160=80e^{0.1t}~ obtain ~0.1t=\\ln 2~.",
  "Thus ~t=10\\ln 2\\approx6.931~.","precision");
ask("A halving time","A sample follows ~Q=100e^{-0.15t}~. Find the time when Q is 50, to 3 decimal places.",
  clock,start(5,4,100),"4.621","Both the logarithm of one half and the rate are negative.",
  "Divide by 100 to get ~e^{-0.15t}=1/2~. Then ~-0.15t=-\\ln 2~.",
  "The time is ~t=\\ln 2/0.15\\approx4.621~.","precision");
ask("A measured fraction","A sample starts at 100 units and follows ~Q=100e^{-0.1t}~. How many units remain at ~t=8~? Give 2 decimal places.",
  clock,start(8,3,100),"44.93","Substitute the time directly.",
  "Use ~Q=100e^{-0.1(8)}=100e^{-0.8}~.",
  "This is approximately ~44.932896~, so 44.93 units remain.","precision");
ask("Continuous and percentage rates","For ~Q=60e^{0.12t}~, find the percentage increase over one time unit. Give 2 decimal places without a percent sign.",
  clock,start(1,1,60),"12.75","Use the multiplier over one complete unit.",
  "The initial amount is 60 and the new amount is ~60e^{0.12}~.",
  "The percentage increase is ~100(e^{0.12}-1)\\approx12.749685~. This rounds to ~12.75\\%~.","precision");
ask("First complete interval","At integer times an amount is recorded using ~Q=40e^{0.2t}~. Find the first non-negative integer time when it exceeds 80.",
  clock,start(3,2,40),4,"Compare the neighbouring integers on either side of the doubling time.",
  "The threshold is ~t>\\ln 2/0.2\\approx3.466~.",
  "At 3 the amount is about 72.88. At 4 it is about 89.02. The first recorded time above 80 is 4.");
ask("Doubling and halving together","One quantity doubles according to ~20e^{0.2t}~. Another halves according to ~100e^{-0.2t}~. Find their common doubling or halving time to 3 decimal places.",
  clock,start(4,5,100),"3.466","Compare the two ratios to their starting values.",
  "For the first, ~0.2t=\\ln 2~. For the second, ~-0.2t=\\ln(1/2)=-\\ln 2~.",
  "Both give ~t=\\ln 2/0.2\\approx3.466~. The different starting values do not affect these times.","precision");
ask("A factor of one and a half","Find the time when ~40e^{0.12t}~ reaches 60. Give 3 decimal places.",
  clock,start(3,1,40),"3.379","The required multiplier is 1.5.",
  "Divide through by 40 to obtain ~e^{0.12t}=1.5~.",
  "Taking logs gives ~t=\\ln(1.5)/0.12\\approx3.379~.","precision");

section("Check the inverse and the domain",undefined,7,[28,29,30],
  "Look for the quantity inside the logarithm or in the exponent. Restore the original variable after applying an inverse. Verify the sign of a rate and the direction of an inequality before rounding.",
  ["A logarithm of a reciprocal","For positive x solve ~\\ln(1/x)=2~. Then ~1/x=e^2~, so ~x=e^{-2}~. The input is positive. Substituting gives ~\\ln(e^2)=2~."]);
ask("Exit · composition","Solve ~\\ln(e^{3x-2})=-5~.",
  inverse,start(-4,0),-1,"The inner exponential is positive for every real x.",
  "Applying the inverse leaves ~3x-2=-5~.",
  "Thus ~3x=-3~ and ~x=-1~. The original argument is ~e^{-5}>0~.");
ask("Exit · strict domain","Solve ~\\ln(x+1)<0~. Enter the lower and upper limits of the open interval.",
  natural,start(-1,0,1),[-1,0],"The argument lies strictly between zero and one.",
  "The complete requirement is ~0<x+1<1~.",
  "Subtracting 1 gives ~-1<x<0~. The lower endpoint has no logarithm and the upper gives equality.","ordered");
ask("Exit · first recorded time","A quantity is modelled by ~80e^{-0.1t}~ and measured at integer times. Find the first non-negative integer time when it is below 40.",
  clock,start(7,3,80),7,"Use the strict inequality and test the next integer.",
  "The condition is ~e^{-0.1t}<1/2~, so ~-0.1t<-\\ln 2~. Hence ~t>10\\ln 2\\approx6.931~.",
  "At 6 the amount is about 43.90. At 7 it is about 39.73. The required time is 7.");

export const p3NaturalLogsDeck=assemble(advancedLessons.find(l=>l.id==="p3NaturalLogs")!,groups,cards,{model:inverse,seed:start(3,0)},{
  hook:"A positive output becomes an input when we reflect a graph. Which values can the inverse accept?",
  objective:"Identify inverse domains and ranges, compare exponential growth and decay, and solve equations or inequalities using natural logarithms.",
  success:"I can reflect the graphs, interpret a signed rate, solve with a domain restriction and check a time threshold.",
  codes:"9709 P3 · 3.2 Logarithmic and exponential functions · Natural logarithms and exponentials",
  homework:"Sketch ~y=e^{-x}~ and its inverse, marking the intercepts and asymptotes. Solve ~\\ln(4-2x)\\ge0~. Find the first integer hour when ~120e^{-0.08t}~ falls below 60 and check the previous reading.",
  examples,notes:[
    ["Inverses","The natural logarithm accepts only positive inputs."],
    ["Graphs","A negative rate gives decay. Every exponential with initial value one passes through (0, 1)."],
    ["Inequalities","Keep the original domain and check the sign before dividing."],
    ["Multipliers","The one-unit multiplier is the exponential of the continuous rate."],
    ["Time","Compare with the required fraction of the initial amount and verify neighbouring readings."]
  ]
});
