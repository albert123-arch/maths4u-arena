import {advancedLessons} from "./public-advanced-lessons";
import type {S2CountCorrectionModel} from "./public-s2-poisson-to-normal-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<S2CountCorrectionModel>();
const a="s2CountCorrectionShape",b="s2CountCorrectionUpper",c="s2CountCorrectionLower",d="s2CountCorrectionBand",e="s2CountCorrectionTrigger";
const start=(...v:number[])=>[...v,0];

section("Match the mean and variance",undefined,10,[1,2,4],
  "For ~X\\sim\\mathrm{Po}(\\lambda)~, a large mean makes the distribution more symmetric. Use ~Y\\sim\\mathrm N(\\lambda,\\lambda)~, with variance in the second position. A working guideline is ~\\lambda>15~, approximately. Match the mean for the entire observation window. Compare a small and a large mean in the model.",
  ["From a rate to a normal model","Independent single arrivals occur at a steady mean rate of 9 per hour in a Poisson process. In four hours the mean is ~4(9)=36~. Approximate the count with ~Y\\sim\\mathrm N(36,36)~. To standardise divide by ~\\sqrt{36}=6~. The one-hour count has mean 9, so use the Poisson distribution directly for that shorter window."]);
ask("Choose a matching curve","Which normal distribution, written as ~\\mathrm N(\\mu,\\sigma^2)~, matches the first two moments of ~\\mathrm{Po}(49)~?",
  a,start(0,0,0),"~\\mathrm N(49,49)~","Name the variance before taking any square root.",
  "A Poisson count with mean 49 also has variance 49.",
  "The matching normal has parameters 49 and 49. Its standard deviation is 7.",["~\\mathrm N(49,7)~","~\\mathrm N(7,49)~","~\\mathrm N(49,49)~"]);
ask("Whole shift","A Poisson counter records an average of 8 events per hour. For eight hours at the same rate, give the normal mean followed by its standard deviation.",
  a,start(8,1,1),[64,8],"Multiply the rate by the observation time.",
  "The eight-hour mean and variance are both ~8(8)=64~.",
  "The standard deviation is ~\\sqrt{64}=8~.","ordered");
ask("Choose a time window","The rate is 3.5 per hour. Using the working guideline ~\\lambda>15~, find the shortest whole number of hours that meets it.",
  a,start(5,0,0),5,"Solve an inequality in time.",
  "Require ~3.5t>15~, hence ~t>30/7~.",
  "Four hours gives 14 and five gives 17.5. The shortest qualifying duration is 5 hours.");
ask("Spot a poor fit","Which Poisson mean gives the weakest case for using a normal approximation?",
  a,start(16,0,1),"4","Look for the greatest skew and the largest proportion of impossible negative values under the normal curve.",
  "A mean of 4 is well below the large-mean guideline.",
  "The distribution is still markedly skewed, so use Poisson probabilities directly.",["64","4","36","81"]);
ask("Recover a rate","A normal approximation to the count in a three-hour Poisson process has standard deviation 9. Find the mean rate per hour.",
  a,start(14,1,0),27,"The square of the standard deviation gives the window mean.",
  "The count has variance ~9^2=81~ and therefore mean 81.",
  "Divide by 3 to obtain 27 events per hour.");

section("Correct the right tail",undefined,10,[6,7,9,10],
  "Draw a unit-width bar centred on each integer. For a right tail, find the first included integer and move half a unit to its left. Standardise with ~Z=(Y-\\lambda)/\\sqrt{\\lambda}~. Write ~\\Phi(z)=P(Z\\le z)~ for the standard normal lower area. Use full precision until the end.",
  ["A van with 30 spaces","A Poisson count has mean 25. More than 30 parcels means at least 31. Use ~Y>30.5~ and ~z=(30.5-25)/5=1.1~. The normal estimate is ~1-\\Phi(1.1)=0.135666\\ldots~. Starting at 29.5 would also include 30 parcels."]);
ask("First included bar","A Poisson count has mean 36. For ~P(X\\ge42)~, give the lower boundary on the continuous scale.",
  b,start(0,0,0),41.5,"The count 42 must be included in full.",
  "The bar centred on 42 starts at ~42-0.5~.",
  "Use the area to the right of 41.5.");
ask("Strictly above","For ~X\\sim\\mathrm{Po}(64)~, what z-value should be used as the lower cut for ~P(X>73)~? Give an exact fraction.",
  b,start(13,1,1),"19/16","The first included count is 74.",
  "Use the boundary 73.5 and standard deviation 8.",
  "Standardising gives ~(73.5-64)/8=19/16~.");
ask("Busy period","In a period with Poisson mean 49, estimate the probability of more than 56 arrivals using the corrected normal model. Give 4 decimal places.",
  b,start(15,0,1),"0.1420","Include 57 and all larger counts.",
  "The boundary is 56.5 and the standardised cut is ~(56.5-49)/7=15/14~.",
  "The upper area is ~1-\\Phi(15/14)=0.141988\\ldots~.","precision");
ask("Demand exceeds stock","Demand has a Poisson distribution with mean 100 and there are 115 items. Use a corrected normal approximation for the probability of a shortage to 4 decimal places.",
  b,start(16,1,0),"0.0606","Demand equal to stock does not create a shortage.",
  "Demand starts to exceed stock at 116. Use the cut 115.5.",
  "The standardised cut is 1.55, giving ~1-\\Phi(1.55)=0.060570\\ldots~.","precision");
ask("Translate back","A student used ~Y>52.5~ for a corrected approximation to ~P(X\\ge k)~. Find the integer k.",
  b,start(9,0,0),53,"Identify the first bar to the right of the cut.",
  "The relation is ~k-0.5=52.5~.",
  "Hence the first included count is 53.");

section("Correct the left tail",undefined,11,[11,12,14,15],
  "Find the last included integer. Add half a unit to reach the right edge of its bar. For ~X<k~ the last included count is ~k-1~, so the boundary is ~k-0.5~. Use the lower normal area directly.",
  ["Up to 32 enquiries","Suppose ~X\\sim\\mathrm{Po}(36)~. For at most 32, use ~Y<32.5~. With standard deviation 6, ~z=(32.5-36)/6=-7/12~. The normal estimate is ~\\Phi(-7/12)=0.279834\\ldots~. The same boundary describes fewer than 33."]);
ask("Fewer than twenty","A daily count has Poisson mean 25. Give the upper continuous boundary for fewer than 20 events.",
  c,start(0,0,0),19.5,"Which is the last included count?",
  "The largest count below 20 is 19.",
  "The right edge is ~19+0.5=19.5~.");
ask("Low count z-value","With a Poisson mean of 64, find the exact standardised upper cut for the event of at most 60.",
  c,start(4,1,0),"-7/16","Use the upper edge of bar 60.",
  "The continuous boundary is 60.5 and the standard deviation is 8.",
  "Thus ~z=(60.5-64)/8=-7/16~.");
ask("A quiet desk","Messages arrive as a Poisson process with mean 100 per day. Use the corrected normal model for fewer than 90 messages in a day. Give the probability to 4 decimal places.",
  c,start(5,0,1),"0.1469","The final included count is 89.",
  "Use ~Y<89.5~ with standard deviation 10.",
  "The probability is approximately ~\\Phi(-1.05)=0.146859\\ldots~.","precision");
ask("Just below the mean","For ~X\\sim\\mathrm{Po}(25)~, estimate ~P(X\\le24)~ using a continuity correction and a normal distribution. Give 4 decimal places.",
  c,start(7,0,0),"0.4602","Compare the upper cut with the mean.",
  "The upper boundary 24.5 is 0.5 below the mean.",
  "The standardised boundary is ~-0.1~, so the area is ~\\Phi(-0.1)=0.460172\\ldots~.","precision");
ask("Same region","A lower normal area uses the upper boundary 68.5. Which integer event does it approximate?",
  c,start(12,1,0),"~X<69~","Put the last bar just to the left of the boundary.",
  "The last whole bar included is centred on 68.",
  "The event ~X\\le68~ is the same as ~X<69~.",["~X<68~","~X<69~","~X\\le69~"]);

section("Keep the widths of the bars",undefined,10,[16,17,19],
  "For a band, identify both extreme included integers. Use the left edge of the first and the right edge of the last. Subtract the smaller cumulative normal area from the larger. An exact count needs a strip of width one. A point under a continuous distribution has probability zero.",
  ["Between 59 and 69 inclusive","For a Poisson count of mean 64 the corrected interval is ~58.5<Y<69.5~. The z-limits are ~-11/16~ and ~11/16~. The estimate is ~2\\Phi(11/16)-1=0.508232\\ldots~. The width is 11 because there are eleven integers in the event."]);
ask("Mixed endpoints","With mean 25, approximate ~P(19<X\\le24)~. Give the lower and upper continuous boundaries, in order.",
  d,start(0,0,0),[19.5,24.5],"List the extreme integers first.",
  "The counts run from 20 through 24.",
  "The outer edges of these bars are 19.5 and 24.5.","ordered");
ask("A single count","For ~X\\sim\\mathrm{Po}(25)~, use a normal strip to estimate ~P(X=25)~ to 4 decimal places.",
  d,start(8,0,1),"0.0797","Use both edges of the bar centred at 25.",
  "Standardise 24.5 and 25.5 to obtain ~-0.1~ and ~0.1~.",
  "The estimated probability is ~2\\Phi(0.1)-1=0.079655\\ldots~.","precision");
ask("Two strict ends","A Poisson count has mean 100. Use the corrected normal model for ~90<X<110~ and give the estimated probability to 4 decimal places.",
  d,start(2,1,0),"0.6579","The extreme included values are 91 and 109.",
  "The corrected boundaries are 90.5 and 109.5. Divide each displacement by 10.",
  "The area is ~2\\Phi(0.95)-1=0.657887\\ldots~.","precision");
ask("Unequal distances","A Poisson count with mean 36 is required to be at least 34 but below 41. Find the corrected normal estimate to 4 decimal places.",
  d,start(6,0,0),"0.4349","The mean is not the centre of this band.",
  "Use ~33.5<Y<40.5~, giving standardised limits ~-5/12~ and ~3/4~.",
  "The difference ~\\Phi(3/4)-\\Phi(-5/12)=0.434911\\ldots~ gives the estimate.","precision");
ask("Diagnose zero area","A student obtains zero by using ~P(Y=67)~ to estimate ~P(X=67)~ for ~X\\sim\\mathrm{Po}(64)~. What width on the original count scale should replace the single point?",
  d,start(11,1,1),1,"Each integer represents one whole bar.",
  "The correct strip is ~66.5<Y<67.5~.",
  "It has width ~67.5-66.5=1~. The z-width would instead be ~1/8~.");

section("Set an integer threshold",undefined,12,[21,22,24,26],
  "If an alert begins at k, the normal boundary is ~k-0.5~. Solve the area condition for that boundary, then return to an integer. Check the adjacent integer to justify a minimum or maximum. A corrected approximation can still lead to a different decision from the exact count model.",
  ["Alert on a large count","For mean 25, find the smallest k for which the normal estimate of ~P(X\\ge k)~ is at most 0.05. Require ~k-0.5\\ge25+5(1.64485\\ldots)~. Thus ~k\\ge33.724\\ldots~. The estimates from 33 and 34 are 0.06681 and 0.04457 to five decimal places, so the trigger is 34."]);
ask("Compare a candidate","For Poisson mean 25, estimate the chance that an alert beginning at 33 fires. Use the corrected normal model and give 4 decimal places.",
  e,start(0,0,0),"0.0668","Start the normal area at 32.5.",
  "The cut gives ~z=(32.5-25)/5=1.5~.",
  "Therefore the approximate chance is ~1-\\Phi(1.5)=0.066807\\ldots~.","precision");
ask("Smallest high trigger","The mean count is 64. Find the smallest integer k with corrected normal estimate ~P(X\\ge k)\\le0.10~. Use ~\\Phi^{-1}(0.90)\\approx1.28155~.",
  e,start(10,1,1),75,"Solve for the left edge of bar k.",
  "Require ~k\\ge64+8(1.28155)+0.5=74.7524~ approximately.",
  "At 74 the estimate is about 0.1175, and at 75 it is about 0.0947. Choose 75.");
ask("Largest low trigger","For a Poisson mean of 36, a low alert fires if ~X\\le k~. Use the corrected normal model to find the largest k giving an alert probability at most 0.10. Use ~\\Phi^{-1}(0.10)\\approx-1.28155~.",
  e,start(3,0,1),27,"A low alert ends at the right edge of bar k.",
  "Require ~k+0.5\\le36-6(1.28155)~ approximately. Thus ~k\\le27.8107~.",
  "The estimates for 27 and 28 are about 0.0783 and 0.1056. Choose 27.");
ask("Decision near a limit","For mean 25 and trigger ~X\\ge34~, the exact Poisson tail is 0.04978 to five decimal places. The corrected normal estimate is 0.04457. Which result is at most 0.047?",
  e,start(8,0,0),"Only the normal estimate","Put the limit between the two probabilities.",
  "The values satisfy ~0.04457<0.047<0.04978~.",
  "Only the estimate meets the numerical limit. Use the exact tail if the decision requires a guarantee.",["Only the normal estimate","Only the exact probability","Both results","Neither result"]);
ask("Allow for rounding","A Poisson count of mean 100 triggers an alarm at k or higher. For a corrected normal upper area of at most 0.025, find the smallest integer k. Use ~\\Phi^{-1}(0.975)\\approx1.95996~.",
  e,start(12,0,0),121,"Add half a unit after converting the z-value to the count scale.",
  "Require ~k\\ge100+10(1.95996)+0.5=120.0996~ approximately.",
  "The estimate at 120 is 0.02559 and at 121 it is 0.02018 to five decimal places. Choose 121.");
ask("A capacity decision","Daily bookings are Poisson with mean 64. The corrected normal probability of exceeding capacity must be at most 0.10. Find the minimum capacity. Use ~\\Phi^{-1}(0.90)\\approx1.28155~.",
  e,start(5,1,0),74,"An excess starts one booking beyond capacity.",
  "For capacity c, require ~c+0.5\\ge64+8(1.28155)~. This gives ~c\\ge73.7524~ approximately.",
  "A capacity of 73 gives an estimated excess probability 0.1175. Capacity 74 reduces it to 0.0947, to four decimal places.");
ask("Why the extra half?","In finding the smallest k with a specified upper-tail limit for ~X\\ge k~, a learner solves ~k\\ge\\lambda+z\\sqrt{\\lambda}~ and rounds up. What number must be added to the right side before rounding up?",
  e,start(7,0,1),"1/2","Write the inequality for the corrected boundary.",
  "The continuous cut should satisfy ~k-0.5\\ge\\lambda+z\\sqrt{\\lambda}~.",
  "Adding 0.5 to each side shows the required extra amount is ~1/2~.");

section("Exit check",undefined,7,[28,29,30],
  "Explain the approximation by naming the Poisson mean, the normal variance and the outer edges of the included bars. Always return a threshold as a whole count.",
  ["Check a symmetric band","For mean 49, the event ~45\\le X\\le53~ uses boundaries 44.5 and 53.5. Divide each displacement by 7. The normal estimate is ~2\\Phi(9/14)-1=0.479683\\ldots~."]);
ask("Exit · spread","A sensor counts events at a Poisson rate of 12 per hour. Find the standard deviation of the matching normal variable for three hours.",
  a,start(9,0,0),6,"Use the mean of the whole window.",
  "The count has mean ~3(12)=36~ and variance 36.",
  "Its matching standard deviation is ~\\sqrt{36}=6~.");
ask("Exit · strict tail","For a Poisson mean of 81, estimate the probability of more than 89 events using the corrected normal model. Give 4 decimal places.",
  b,start(14,1,1),"0.1725","The lowest included count is 90.",
  "The lower cut is 89.5, so ~z=(89.5-81)/9=17/18~.",
  "The upper area is ~1-\\Phi(17/18)=0.172471\\ldots~.","precision");
ask("Exit · include both ends","For a Poisson mean of 64, estimate the probability of 60 to 68 events inclusive using a corrected normal distribution. Give 4 decimal places.",
  d,start(4,1,0),"0.4262","Include nine full bars.",
  "Use limits 59.5 and 68.5 and standard deviation 8.",
  "The area is ~2\\Phi(9/16)-1=0.426224\\ldots~.","precision");

export const s2CountCorrectionDeck=assemble(advancedLessons.find(l=>l.id==="s2CountCorrection")!,groups,cards,{model:a,seed:start(0,0,0)},{
  hook:"Why does a continuous model need a whole strip to represent exactly one count?",
  objective:"Use a matched normal curve to estimate Poisson probabilities with continuity correction and find integer thresholds.",
  success:"I can identify the included bars, check the scale and test the neighbouring integer before recommending a threshold.",
  codes:"9709 Probability & Statistics 2 · 6.1 · The Poisson distribution",
  homework:"A workshop receives jobs according to a Poisson process at 12 per hour. Specify the matching normal distribution for a three-hour count. Use it to estimate the chance of 31 to 41 jobs inclusive. Find the smallest capacity for which the corrected normal chance of excess is at most 0.10.",
  examples,notes:[
    ["Model","For large ~\\lambda~, approximately above 15, use ~\\mathrm N(\\lambda,\\lambda)~."],
    ["Scale","Divide the displacement from the mean by ~\\sqrt{\\lambda}~."],
    ["Right tail","For ~X\\ge k~, start the normal area at ~k-0.5~."],
    ["Left tail","For ~X\\le k~, end the normal area at ~k+0.5~."],
    ["Threshold","Correct the boundary before rounding and verify the next integer."]
  ]
});
