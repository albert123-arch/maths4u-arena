import {advancedLessons} from "./public-advanced-lessons";
import type {FSQuantilesModel} from "./public-fs-percentiles-and-mode-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<FSQuantilesModel>();
const cut="fsReadQuantile",branch="fsQuantileBranch",tail="fsTailCut",round="fsRoundCut",centre="fsModeMedian";
const start=(...v:number[])=>[...v,0];

section("Find a cut from a cumulative level",undefined,10,[1,2,4],
  "For a continuous distribution the percentile at ~100p\\%~ with cut q is found by solving ~F(q)=p~. Read p on the vertical axis and q on the horizontal axis. Use ~p=1/4,1/2,3/4~ for the lower quartile, median and upper quartile. The interquartile range (IQR) is ~Q_3-Q_1~. Keep exact values until the final subtraction.",
  ["Recover a time from its percentile","A delay has ~F(x)=x^2/16~ on ~[0,4]~. Its 36th percentile solves ~q^2=16(0.36)=5.76~. Only ~q=2.4~ lies in the support. A delay of 2.4 units is exceeded with probability ~1-0.36=0.64~."]);
ask("Locate the lower quartile","For X supported on ~[0,1]~, ~F(x)=x^2~ there. Find the lower quartile.",
  cut,start(2,0),"1/2","The target level is 0.25. Find the corresponding horizontal coordinate.",
  "Solve ~q^2=1/4~, giving the two algebraic roots ~\\pm1/2~.",
  "Only ~1/2~ lies on the support, so ~Q_1=1/2~.");
ask("Report a median","The CDF is ~x^2~ on ~[0,1]~. Give the median to three decimal places.",
  cut,start(4,0),"0.707","The median halves probability, even when it does not halve the interval.",
  "The equation ~m^2=1/2~ gives ~m=1/\\sqrt2~ in the support.",
  "As ~m=0.707106\\ldots~, the requested value is 0.707.","precision");
ask("Invert a cubic","X is supported on ~[0,1]~ with ~F(x)=x^3~ there. Which value has exactly 12.5% of observations below it?",
  cut,start(1,1),"1/2","Write 12.5% as a fraction before taking the cube root.",
  "We need ~q^3=0.125=1/8~.",
  "The unique cut is ~q=1/2~. Substitution gives ~1/8~ as required.");
ask("Keep exact quartiles until subtraction","For a distribution with ~F(x)=x^2~ on ~[0,1]~, find the interquartile range to three decimal places.",
  cut,start(6,0),"0.366","Take the square root of each level separately.",
  "The quartiles are ~Q_1=1/2~ and ~Q_3=\\sqrt3/2~.",
  "Their difference is ~(\\sqrt3-1)/2=0.366025\\ldots~, giving 0.366.","precision");
ask("Choose among equal cumulative values","A continuous CDF first reaches 0.5 at 2, stays there to 5 and increases afterwards. Using the convention that the lower quantile is the first value reaching the target, give the 0.5 quantile.",
  cut,start(4,1),2,"Several cuts solve the level equation. The convention selects the smallest.",
  "Every value in ~[2,5]~ has cumulative level ~1/2~.",
  "The leftmost such value is 2. A midpoint is not required under this convention.");

section("Choose the branch before solving",undefined,10,[6,7,9,10],
  "Compute the cumulative probability at each join. Compare the target with these levels to select a formula. If the target is exactly the level at a single crossing, use the join itself. After solving, test that the proposed cut belongs to its branch.",
  ["Cross a change of slope","A CDF joins ~(0,0)~, ~(2,0.7)~ and ~(5,1)~ by straight segments of slopes 0.35 and 0.1. The median is on the first segment, at ~0.5/(0.7/2)=10/7~. The 90th percentile is on the second, at ~2+(0.9-0.7)/0.1=4~."]);
ask("Put a quartile at the join","A CDF joins ~(0,0)~, ~(1,1/4)~ and ~(3,1)~ by straight segments. Find the lower quartile.",
  branch,start(2,0),1,"The middle vertex has the target cumulative height.",
  "The first branch rises strictly to ~F(1)=1/4~.",
  "The next branch increases further. Thus the unique lower quartile is 1.");
ask("Invert the later segment","A CDF joins ~(0,0)~, ~(1,1/4)~ and ~(3,1)~ by straight segments. Find the median.",
  branch,start(4,0),"5/3","An extra probability of one quarter is required beyond the join.",
  "On ~1<x\\le3~ the slope is ~(1-1/4)/2=3/8~. Set ~1/4+3(m-1)/8=1/2~.",
  "Then ~m-1=2/3~, so ~m=5/3~. This is inside the selected segment.");
ask("Compare upper and lower cuts","A CDF has straight branches through ~(0,0)~, ~(1,1/4)~ and ~(3,1)~. Find its IQR.",
  branch,start(6,0),"4/3","Use the join as the lower quartile.",
  "The upper quartile requires another ~1/2~ of probability at a slope of ~3/8~. Thus ~Q_3=1+(1/2)/(3/8)=7/3~.",
  "The lower quartile is 1, so the IQR is ~7/3-1=4/3~.");
ask("Raise the join","A continuous CDF is ~3x/4~ for ~0\\le x\\le1~ and ~3/4+(x-1)/8~ for ~1<x\\le3~. Find the median.",
  branch,start(4,1),"2/3","Compare the level 0.5 with the amount accumulated at 1.",
  "Since ~F(1)=3/4>1/2~, use the first branch. Solve ~3m/4=1/2~.",
  "The solution ~m=2/3~ belongs to ~[0,1]~, as required.");
ask("Use a curved starting branch","A CDF equals ~x^2/4~ on ~[0,1]~ and ~1/4+3(x-1)/8~ on ~(1,3]~. Give the 16th then the 62.5th percentile.",
  branch,start(5,0),"4/5,2","The target levels are on opposite sides of one quarter.",
  "For the lower cut solve ~x^2/4=0.16~. The positive root is ~x=4/5~, within the first interval.",
  "For the other solve ~1/4+3(x-1)/8=5/8~. This gives ~x=2~, within the second.","ordered");

section("Translate an upper-tail request",undefined,11,[11,12,14,15],
  "If proportion r exceeds the cutoff q, the CDF level is ~1-r~. For ~F(x)=1-e^{-\\lambda x}~ with ~x\\ge0~ and ~\\lambda>0~, solve ~e^{-\\lambda q}=r~ to obtain ~q=-\\ln(r)/\\lambda~. Here ln is the natural logarithm. Its argument is the remaining upper probability.",
  ["Give an exact delay threshold","A delay has ~F(x)=1-e^{-4x}~ for non-negative x. Its 80th percentile leaves 20% above the cut. Thus ~e^{-4q}=1/5~ and ~q=\\ln(5)/4~. Check by substituting ~e^{-\\ln5}=1/5~."]);
ask("Convert a risk limit","A delivery target is exceeded on 30% of days. With a continuous delivery time, what cumulative probability should be used to find that target?",
  tail,start(2,0),"7/10","Place the stated proportion to the right of the cut.",
  "The events of meeting the target and exceeding it are complementary.",
  "The cumulative level is ~1-0.30=0.70=7/10~.");
ask("Choose a logarithm","For ~F(x)=1-e^{-2x}~ on ~x\\ge0~, which is the exact 90th percentile?",
  tail,start(0,1),"ln(10)/2","Use a probability of one tenth in the survival term.",
  "Write ~e^{-2q}=1-0.9=0.1~ and take natural logarithms.",
  "Then ~-2q=-\\ln10~, so ~q=\\ln(10)/2~. This is positive.",
  ["ln(10)/2","ln(0.9)/2","2 ln(10)","−ln(0.1)"]);
ask("Find a time from a tail","For ~F(x)=1-e^{-x}~ on ~x\\ge0~, find the positive threshold exceeded with probability 0.3. Give three decimal places.",
  tail,start(2,0),"1.204","Equate the exponential term to 0.3.",
  "The equation ~e^{-q}=0.3~ gives ~q=-\\ln(0.3)~.",
  "This is ~1.203972\\ldots~, which rounds upwards to 1.204.","precision");
ask("Avoid rounding both time limits","For ~F(x)=1-e^{-2x}~ on ~x\\ge0~, find the IQR to three decimal places.",
  tail,start(4,1),"0.549","The quartiles leave upper probabilities of 0.75 and 0.25.",
  "The quartiles are ~-\\ln(0.75)/2~ and ~-\\ln(0.25)/2~.",
  "Subtracting gives ~\\ln(0.75/0.25)/2=\\ln(3)/2=0.549306\\ldots~. Report 0.549.","precision");
ask("Scale the rate","A distribution has ~F(x)=1-e^{-\\lambda x}~ for ~x\\ge0~. The rate is doubled. Find the ratio of the new 70th percentile to the original 70th percentile.",
  tail,start(2,1),"1/2","Keep the upper probability unchanged while changing the denominator.",
  "The original cut is ~-\\ln(0.3)/\\lambda~. The new cut is ~-\\ln(0.3)/(2\\lambda)~.",
  "The shared natural logarithm term cancels in the ratio, leaving ~1/2~.");

section("Prove the stated accuracy",undefined,10,[16,17,19],
  "For an increasing continuous CDF, locate the desired crossing between the two rounding boundaries. For a positive answer r to three decimal places use ~r-0.0005~ and ~r+0.0005~. If the CDF is below the target at the first boundary and above at the second, the rounded value is certified. For significant figures first identify the final retained place.",
  ["Certify a three-significant-figure value","For ~F(x)=1-e^{-x}~ on ~x\\ge0~, the upper quartile satisfies ~F(q)=0.75~. A candidate is 1.39 to three significant figures. Here ~F(1.385)\\approx0.749676~ and ~F(1.395)\\approx0.752167~. The function is increasing, so the crossing lies strictly between the boundaries and rounds to 1.39."]);
ask("Set the rounding boundaries","A proposed positive median is 0.794 to three decimal places. Give the lower then upper rounding boundary as decimals with four decimal places.",
  round,start(4,0),"0.7935,0.7945","Each boundary is half of a thousandth from the proposed answer.",
  "The lower boundary is ~0.794-0.0005=0.7935~.",
  "The upper boundary is ~0.794+0.0005=0.7945~. Test levels at both.","precision");
ask("Certify a cubic median","A CDF is ~x^3~ on ~[0,1]~. Which comparison establishes the median as 0.794 to three decimal places?",
  round,start(4,0),"0.7935³ < 0.5 < 0.7945³","Use the exact target level and both rounding boundaries.",
  "At the two boundaries the cubic has values approximately 0.499621 and 0.501512. These enclose 0.5.",
  "The CDF is strictly increasing, so the median lies between 0.7935 and 0.7945. A wider bracket need not prove the rounding.",
  ["0.793³ < 0.5 < 0.795³","0.794³ < 0.5 < 0.795³","0.7935³ < 0.5 < 0.7945³","0.7935 < 0.5 < 0.7945"]);
ask("Shift the target slightly","For ~F(x)=x^3~ on ~[0,1]~, give the 49.9th percentile to three decimal places.",
  round,start(4,1),"0.793","The target is 0.499. Test the neighbouring candidate if the bracket misses.",
  "The cube root of 0.499 is about 0.793171. Test ~0.7925^3\\approx0.497735~ and ~0.7935^3\\approx0.499621~.",
  "These lie on opposite sides of 0.499. By monotonicity the percentile rounds to 0.793.","precision");
ask("Keep a final zero","For ~F(x)=x^3~ on ~[0,1]~, find the lower quartile to three significant figures.",
  round,start(2,0),"0.630","The third significant digit is in the thousandths place.",
  "The target is 0.25. The boundary values are ~0.6295^3\\approx0.249452~ and ~0.6305^3\\approx0.250643~.",
  "Since the cubic increases and the target lies between these values, the answer is 0.630, including its final zero.","precision");
ask("Test a near miss","For ~F(x)=x^3~ on ~[0,1]~, a student reports the 60th percentile as 0.844 to three decimal places. Give the correct value to three decimal places.",
  round,start(5,0),"0.843","Compare the level at the shared boundary 0.8435 with the target.",
  "We have ~0.8435^3\\approx0.600144>0.60~, so the cut is too small to round to 0.844.",
  "Also ~0.8425^3\\approx0.598012<0.60~. The cut is therefore between 0.8425 and 0.8435 and rounds to 0.843.","precision");

section("Distinguish the mode, median and mean",undefined,12,[21,22,24,26],
  "For a specified density curve, the mode is the x-coordinate where its height is greatest. Compare all interior turning points, corners and included endpoints. The median splits probability equally, and the mean is the balance point. A triangular density with vertices at horizontal coordinates L, a and R balances at ~(L+a+R)/3~.",
  ["Identify a peak and a half-area cut","A triangular density joins ~(0,0)~, ~(2,1/2)~ and ~(4,0)~. Its mode is 2, the horizontal coordinate of its peak. The left triangle has area ~2(1/2)/2=1/2~, so the median is 2 as well. Its mean is ~(0+2+4)/3=2~. Symmetry accounts for the agreement."]);
ask("Locate a corner maximum","A triangular density joins ~(0,0)~, ~(2,1/3)~ and ~(6,0)~. What is the mode?",
  centre,start(2,0),2,"The answer is a value on the horizontal axis.",
  "The density increases up to the join and decreases thereafter.",
  "The largest height is ~1/3~ and it occurs at ~x=2~. The mode is 2.");
ask("Measure the area before the peak","A triangular density joins ~(0,0)~, ~(2,1/3)~ and ~(6,0)~. What is the probability of a value below the mode?",
  centre,start(2,0),"1/3","Use the base and height of the left triangle.",
  "The mode is at 2, and the density there is ~1/3~.",
  "The left area is ~\\tfrac12(2)(1/3)=1/3~. Since this is below one half, the median lies to the right.");
ask("Calculate the half-area cut","A triangular PDF joins ~(0,0)~, ~(2,1/3)~ and ~(6,0)~. Find its median to three decimal places.",
  centre,start(2,0),"2.536","The half-area cut lies on the falling segment, which has equation ~(6-x)/12~.",
  "The upper triangle beyond m must have area ~1/2~. Thus ~(6-m)^2/24=1/2~.",
  "The support requires ~m=6-\\sqrt{12}=2.535898\\ldots~. Report 2.536.","precision");
ask("Find the balance point","A triangular density has horizontal vertex coordinates 0, 2 and 6. Using the triangle centroid, find its mean.",
  centre,start(2,1),"8/3","The horizontal coordinate of the centroid is the average of the three vertex coordinates.",
  "The sum of the three coordinates is ~0+2+6=8~.",
  "Divide by 3 to get ~8/3~. The longer right side pulls the mean beyond the peak.");
ask("Compare three locations","A triangular density has horizontal vertex coordinates 0, 4 and 6. Which lists its three centres in increasing order?",
  centre,start(6,1),"Mean, median, mode","Find the midpoint of the area on the rising branch and compare it with the centroid.",
  "The mean is ~10/3~ and the mode is 4. Below 4 the density is ~x/12~, so ~m^2/24=1/2~ gives ~m=\\sqrt{12}~.",
  "Their values are approximately 3.333, 3.464 and 4. The order is mean, median, mode.",
  ["Mode, mean, median","Median, mean, mode","Mean, median, mode","Mode, median, mean"]);
ask("Use differentiation on a curved density","On ~[0,2]~ a density is ~3x(2-x)/4~, and it is zero elsewhere. Find the mode.",
  centre,start(4,0),1,"Find the turning point and check the endpoints.",
  "The derivative is ~3(2-2x)/4~, positive before 1 and negative after 1.",
  "Both endpoint heights are zero. The unique maximum occurs at ~x=1~, the mode.");
ask("Compare the boundary with a stationary point","The density on ~[0,1]~ is ~3x^2~ and it is zero elsewhere. Give the mode.",
  cut,start(6,1),1,"A stationary point can be a minimum.",
  "The derivative ~6x~ is positive inside the interval. The function increases from 0 to 3.",
  "The maximum density is 3 at the included endpoint ~x=1~. Its location, 1, is the mode.");

section("Choose the statistic for the decision",undefined,7,[28,29,30],
  "Use a cumulative level for a percentile and a maximum of the density for a mode. For a range subtract the original cuts before rounding. Always identify the support and any branch limits.",
  ["Find a safe operating interval","A device runs for a time with ~F(x)=x/8~ on ~[0,8]~. The central 80% leaves 10% in each tail. The limits are ~8(0.1)=0.8~ and ~8(0.9)=7.2~. Their width is 6.4 time units."]);
ask("Invert a high target","A time X has ~F(x)=x^2/25~ on ~[0,5]~. Find its 81st percentile.",
  cut,start(6,0),"9/2","Take the positive root on the time interval.",
  "Solve ~q^2/25=0.81~, so ~q^2=20.25~.",
  "The required time is ~q=4.5=9/2~. The negative root is outside the support.");
ask("Locate the most likely region","A time has the specified density ~2x/25~ for ~0\\le x\\le5~ and zero elsewhere. Find the mode.",
  centre,start(8,0),5,"Compare the heights along the rising segment.",
  "The density has positive slope ~2/25~ on the support, so its greatest value is reached at 5.",
  "The maximum height is ~2/5~ and its position is 5. The mode is 5.");
ask("Design a central band","For ~F(x)=x^2/25~ on ~[0,5]~, find the width of the interval that excludes 4% from each tail. Give three decimal places.",
  cut,start(7,0),"3.899","Use cumulative levels 0.04 and 0.96.",
  "The cuts are ~5\\sqrt{0.04}=1~ and ~5\\sqrt{0.96}=2\\sqrt6~.",
  "Their difference is ~2\\sqrt6-1=3.898979\\ldots~, which rounds to 3.899.","precision");

export const fsQuantilesDeck=assemble(advancedLessons.find(l=>l.id==="fsQuantiles")!,groups,cards,{model:cut,seed:start(2,0)},{
  hook:"A response time is most likely near the peak of its density. Would a deadline at that peak split the deliveries equally?",
  objective:"Invert cumulative levels, select the correct branch, justify the precision of a percentile and distinguish three measures of centre.",
  success:"I can locate a percentile, prove a stated rounding and explain why a mode and a median can occupy different positions.",
  codes:"9231 Further Probability & Statistics · 4.1 Continuous random variables · Percentiles and mode",
  homework:"A triangular density joins (0, 0), (1, 1/3) and (6, 0). Give its mode and centroid mean. Find the median using the upper triangular area. Prove that your median rounds correctly to three decimal places by testing both boundaries.",
  examples,notes:[
    ["Target","A percentile is a horizontal value, found from a cumulative probability."],
    ["Branch","Compare the target with each cumulative height at a join."],
    ["Tail","A top fraction r starts at cumulative level 1 − r."],
    ["Accuracy","Check both rounding boundaries using an increasing function."],
    ["Mode","Compare the density at turning points, corners and included endpoints."]
  ]
});
