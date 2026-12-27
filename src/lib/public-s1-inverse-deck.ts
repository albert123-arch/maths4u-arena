import {advancedLessons} from "./public-advanced-lessons";
import type {S1InverseModel} from "./public-s1-inverse-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<S1InverseModel>();
const tail="s1Percentile",central="s1MiddleBand",raw="s1RawCut",mean="s1RecoverMean",spread="s1RecoverSpread",pair="s1TwoQuantiles";
const start=(...v:number[])=>[...v,0];


section("Choose the area for the inverse",undefined,10,[1,2,4,5],
  "Start with a sketch and mark the unknown boundary. The inverse ~\\Phi^{-1}(p)~ returns the score with left area p. It does not mean the reciprocal of a probability. For a right tail of size q use ~p=1-q~. Check the sign against the location of the cut.",
  ["The top 15%","Let ~P(Z>c)=0.15~. The area to the left is ~1-0.15=0.85~. Given ~\\Phi(1.036)\\approx0.85~, the boundary is about 1.036. Its positive sign agrees with the small right tail."]);
ask("Prepare an inverse lookup","A standard normal score exceeds k with probability 0.20. What left area must be entered to find k?",
  tail,start(4,1),.8,"Place k on the high side of zero.",
  "Write ~P(Z>k)=0.20~. Everything at or below k makes up the rest.",
  "Use ~\\Phi(k)=1-0.20=0.80~. The inverse of this left area gives a positive score.");
ask("Use symmetry in reverse","Find c if ~P(Z<c)=0.10~. Use ~\\Phi(1.282)\\approx0.90~ and give the score to three decimal places.",
  tail,start(2,1),"-1.282","A left area of 0.10 lies below the median.",
  "The right area beyond +1.282 is about ~1-0.90=0.10~.",
  "Reflect this region to the left. The cut is ~c\\approx-1.282~.","precision");
ask("Most scores are above the cut","Given ~\\Phi(0.674)\\approx0.75~, find k to three decimal places if ~P(Z>k)=0.75~.",
  tail,start(15,1),"-0.674","Three quarters of the curve must lie to the right.",
  "We require ~\\Phi(k)=1-0.75=0.25~. This is a negative score.",
  "By symmetry ~\\Phi(-0.674)\\approx0.25~, so ~k\\approx-0.674~.","precision");
ask("Read an inverse expression","Select all expressions giving the score exceeded by 5% of standard normal values.",
  tail,start(1,1),"~\\Phi^{-1}(0.95)~|~-\\Phi^{-1}(0.05)~","The required cut has 95% on its left.",
  "A right area of 0.05 leaves ~\\Phi(k)=0.95~. Apply the inverse to 0.95.",
  "Reflection gives the same score as ~-\\Phi^{-1}(0.05)~. The inverse at 0.05 alone has the wrong sign.",
  ["~\\Phi^{-1}(0.05)~","~\\Phi^{-1}(0.95)~","~1/0.95~","~-\\Phi^{-1}(0.05)~"]);
ask("Which entry at the upper edge?","The central 80% of a standard normal curve is shaded symmetrically. What cumulative probability identifies the upper boundary?",
  central,start(16),.9,"First divide the missing probability between two tails.",
  "The unshaded mass is ~1-0.80=0.20~. Each tail therefore has area 0.10.",
  "The upper boundary has all but the right tail on its left. Use ~1-0.10=0.90~.");

section("Recover a measurement",undefined,11,[6,7,9,10],
  "Write ~Z=(X-\\mu)/\\sigma~. At the required cut, solve ~z=(x-\\mu)/\\sigma~ to obtain ~x=\\mu+\\sigma z~. Use the scores supplied for the questions, including their signs. The lab uses the unrounded inverse, so the last digit can differ.",
  ["A lower fifth","A reading R has model ~N(72,25)~. For the lowest fifth use ~z=-0.842~. Since ~Z=(R-72)/5~, the boundary satisfies ~(r-72)/5=-0.842~. Hence ~r\\approx72-4.21=67.79~."]);
ask("Upper tenth of a score","Scores S follow ~N(60,64)~. Find the score exceeded by 10%, using 1.282 for the 90th percentile of Z.",
  raw,start(2,1,1),70.256,"The second parameter is 64. Convert it to score units.",
  "A 10% upper tail has left area 0.90. Here ~Z=(S-60)/8~, so ~(s-60)/8=1.282~ using the stated approximation.",
  "Thus ~s\\approx60+8(1.282)=70.256~. The cut is above the mean.");
ask("Shorter waiting times","Waiting time W in minutes has distribution ~N(42,25)~. Find its lower quartile using ~\\Phi(0.674)\\approx0.75~.",
  raw,start(5,2,0),38.63,"The lower quartile has left area 0.25.",
  "The lower quartile has ~z\\approx-0.674~ by symmetry. Use ~Z=(W-42)/5~ and set ~(w-42)/5=-0.674~.",
  "Then ~w\\approx42-5(0.674)=38.63~ minutes.");
ask("The halfway point","A force F in newtons has distribution ~N(90,144)~. Which value is exceeded with probability one half?",
  raw,start(10,3,1),90,"Use the score for cumulative area 0.5.",
  "The score at the centre is 0. Here ~Z=(F-90)/12~, so ~(f-90)/12=0~.",
  "Therefore ~f=90~ newtons. A symmetric normal distribution has equal mean and median.");
ask("A central tolerance","A diameter D in mm follows ~N(36,4)~. Use ~\\Phi(1.96)\\approx0.975~. Find both limits of the central 95% interval.",
  central,start(19),[32.08,39.92],"Use equal tails of 2.5%, then transform both endpoints.",
  "The lower and upper left areas are 0.025 and 0.975. With ~Z=(D-36)/2~, set ~(d-36)/2=\\pm1.96~ for the two limits.",
  "Use ~d\\approx36\\pm2(1.96)~. The interval runs from 32.08 to 39.92 mm.");
ask("Width between quartiles","A measurement M has distribution ~N(105,16)~. Take the quartiles of Z as −0.674 and 0.674. Find the interquartile range of M.",
  raw,start(15,5,0),5.392,"Subtract the two cutoffs. Their mean terms cancel.",
  "Write ~Z=(M-105)/4~. The quartile equations are ~(m-105)/4=\\pm0.674~.",
  "The quartiles are approximately ~105\\pm2.696~. Their difference is ~2(2.696)=5.392~.");

section("Find the hidden centre",undefined,10,[11,13,15],
  "When the spread is known and the mean is missing, use the signed distance from the mean. From ~z=(x-\\mu)/\\sigma~ obtain ~\\mu=x-\\sigma z~. Sketch the cut before solving so you know whether the mean should be above or below the given value.",
  ["A cut below the mean","A normal reading X has standard deviation 6. The area below 31 is 0.1587, with score about −1. Write ~Z=(X-\\mu)/6~. From ~(31-\\mu)/6=-1~ obtain ~\\mu\\approx31+6=37~."]);
ask("A high mark fixes the mean","A normal score X has standard deviation 8 and ~P(X<62)=0.9332~. Use the score 1.5 for this area. Find the estimated mean.",
  mean,start(46,1),50,"The mark 62 is above the missing mean.",
  "Use ~Z=(X-\\mu)/8~. The percentile gives ~(62-\\mu)/8=1.5~, so ~62-\\mu=12~.",
  "The estimated mean is ~62-12=50~. Check that 62 is 1.5 standard deviations above 50.");
ask("Reverse a large right area","A normal mass M in grams has variance 16. A fraction 0.9332 exceeds 49 g. Use ~\\Phi(1.5)\\approx0.9332~ to estimate the mean.",
  mean,start(49,2),55,"First turn the right probability into a left one.",
  "The left area is ~1-0.9332=0.0668~, giving ~z\\approx-1.5~. Use ~Z=(M-\\mu)/4~.",
  "From ~(49-\\mu)/4=-1.5~ obtain ~49-\\mu=-6~. The estimated mean is 55 g.");
ask("Choose the equation before solving","A normal variable T has standard deviation 6 and ~P(T>53)=0.3085~. Use ~\\Phi(0.5)\\approx0.6915~. Select every valid equation for the mean m using the given score.",
  mean,start(53,3),"~(53-m)/6=0.5~|~m=53-6(0.5)~","A small upper tail requires a positive score.",
  "The left probability is ~1-0.3085=0.6915~. Standardising gives ~Z=(T-m)/6~ and ~(53-m)/6=0.5~.",
  "Rearrange to ~m=53-6(0.5)=50~. A denominator of 36 uses the variance instead of the standard deviation.",
  ["~(53-m)/6=0.5~","~(m-53)/6=0.5~","~(53-m)/36=0.5~","~m=53-6(0.5)~"]);
ask("The lower boundary of a route","A travel time T in minutes is normal with standard deviation 10. A proportion 0.2119 of journeys take under 36 minutes. Use ~\\Phi(0.8)\\approx0.7881~ to estimate the mean.",
  mean,start(52,4),44,"The lower tail corresponds to a negative score.",
  "By symmetry the score at 36 is about −0.8. Standardise with ~Z=(T-\\mu)/10~.",
  "Set ~(36-\\mu)/10=-0.8~. The mean is about ~36+8=44~ minutes.");
ask("The spread drops out","A normal variable Y with unknown positive standard deviation satisfies ~P(Y<56)=0.5~. What is the mean?",
  mean,start(50,5),56,"The median is the point with left area one half.",
  "Write ~Z=(Y-\\mu)/\\sigma~. The score at 56 is 0 because the area is 0.5.",
  "Then ~(56-\\mu)/\\sigma=0~ forces ~\\mu=56~ for any positive spread.");

section("Recover a positive spread",undefined,10,[16,17,19],
  "If the mean and a non-central cut are known, use ~\\sigma=(x-\\mu)/z~. Both numerator and denominator must have the same sign. If they disagree, check the side of the curve. A central cut alone gives no information about the spread.",
  ["Distance per standard deviation","The mean length is 40 mm. A cut at 49 mm has score 1.2. From ~Z=(L-40)/\\sigma~ obtain ~(49-40)/\\sigma=1.2~. Hence ~\\sigma=9/1.2=7.5~ mm. The variance would be 56.25 square millimetres."]);
ask("Negative over negative","A normal variable X has mean 46. The area below 34 is 0.0668. Use −1.5 as its score. Estimate the standard deviation.",
  spread,start(6,1),8,"Divide the signed difference by the signed score.",
  "Use ~Z=(X-46)/\\sigma~. At 34 the equation is ~(34-46)/\\sigma=-1.5~.",
  "Both signs are negative, so ~\\sigma\\approx(-12)/(-1.5)=8~. A negative spread cannot describe this model.");
ask("Return the variance","A normal variable Y has mean 54 and ~P(Y>59)=0.3085~. Use ~\\Phi(0.5)\\approx0.6915~. Estimate the variance.",
  spread,start(5,2),100,"Solve for the standard deviation before squaring.",
  "The left area is 0.6915, so use 0.5. Write ~Z=(Y-54)/\\sigma~ and ~(59-54)/\\sigma=0.5~.",
  "The standard deviation is about ~5/0.5=10~. The variance is therefore about ~10^2=100~.");
ask("A fractional boundary","The mean mass of a normal model is 33 g. Its 89.44th percentile is 35.5 g. Using a score of 1.25, find the estimated standard deviation in grams.",
  spread,start(4,3),2,"The distance to the right is 2.5 g.",
  "Write ~Z=(M-33)/\\sigma~. The percentile gives ~(35.5-33)/\\sigma=1.25~.",
  "So ~\\sigma\\approx2.5/1.25=2~ g. Check that a move of 1.25 standard deviations adds 2.5 g.");
ask("Is a sign error possible?","A normal distribution has mean 66 and ~P(X>54)=0.8849~. Given ~\\Phi(1.2)\\approx0.8849~, select all correct conclusions using this score.",
  spread,start(7,4),"The score at 54 is −1.2|The estimated spread is 10","The cut is below 66, even though the stated area is large.",
  "The left area equals ~1-0.8849=0.1151~. Hence ~Z=(X-66)/\\sigma~ gives ~(54-66)/\\sigma=-1.2~.",
  "Solving gives ~\\sigma\\approx(-12)/(-1.2)=10~. The variance is about 100, and the score at 54 is negative.",
  ["The score at 54 is 1.2","The score at 54 is −1.2","The estimated spread is 10","The estimated variance is 10"]);
ask("Why one equation can fail","The mean of a normal distribution is 52 and ~P(X<52)=0.5~. Which positive standard deviations among the choices are consistent with both facts? Select all that work.",
  spread,start(3,6),"3|6|12","Standardise the value equal to the mean.",
  "For any ~\\sigma>0~, the score at 52 is ~(52-52)/\\sigma=0~. A left probability of 0.5 is automatic.",
  "All three positive choices work. Zero would give a degenerate variable and cannot be used to standardise.",
  ["0","3","6","12"]);

section("Use two quantiles together",undefined,12,[21,23,25,27],
  "Mark two distinct cuts with their scores in increasing order. Write ~x_1=\\mu+\\sigma z_1~ and ~x_2=\\mu+\\sigma z_2~. Subtract to eliminate the mean. In the lab the first measurement stays fixed while you vary the standard deviation. Fit the second one and read the centre.",
  ["One cut on each side","For ~Z=(X-\\mu)/\\sigma~, scores −1 and 1.5 occur at 23 and 38. Then ~23=\\mu-\\sigma~ and ~38=\\mu+1.5\\sigma~. Subtract to get ~15=2.5\\sigma~, so ~\\sigma=6~ and ~\\mu=29~. Check that ~29+1.5(6)=38~."]);
ask("Use the gap first","Measurements 36 and 52 on a normal scale have scores −0.5 and 1.5 respectively. Find the standard deviation.",
  pair,start(5,1),8,"The two marks span two standard deviations.",
  "From ~Z=(X-\\mu)/\\sigma~, write ~36=\\mu-0.5\\sigma~ and ~52=\\mu+1.5\\sigma~.",
  "Subtract the lower equation from the upper. Then ~16=2\\sigma~, giving ~\\sigma=8~.");
ask("Check both observations","On a normal scale the cuts 36 and 52 correspond to scores −0.5 and 1.5. A fit has standard deviation 8. Which proposed mean reproduces both observations?",
  pair,start(8,1),40,"Use the lower mark and check the higher one.",
  "Write ~Z=(X-\\mu)/8~. From ~(36-\\mu)/8=-0.5~ obtain ~\\mu=36+4=40~.",
  "Check the other cut explicitly. The score ~(52-40)/8=1.5~ agrees, so the mean is 40.");
ask("Two probabilities, different sides","For a normal X, ~P(X<40)=0.0668~ and ~P(X>55)=0.1587~. Use scores −1.5 and 1 respectively. Estimate the mean and standard deviation in that order.",
  pair,start(4,2),[49,6],"Convert the second area to a left area of 0.8413.",
  "Standardise with ~Z=(X-\\mu)/\\sigma~. Use ~(40-\\mu)/\\sigma=-1.5~ and ~(55-\\mu)/\\sigma=1~.",
  "Subtract to get ~15=2.5\\sigma~, giving ~\\sigma\\approx6~. Then ~\\mu\\approx55-6=49~. Enter 49 followed by 6.","ordered");
ask("Both above average","Two measurements, 54 and 64, have normal scores 0.5 and 1.75. Find the mean and variance in that order.",
  pair,start(4,3),[50,64],"Use the difference of two positive scores. The centre lies below both marks.",
  "Using ~Z=(X-\\mu)/\\sigma~ gives ~54=\\mu+0.5\\sigma~ and ~64=\\mu+1.75\\sigma~.",
  "Subtract to obtain ~10=1.25\\sigma~, so ~\\sigma=8~. The mean is ~54-4=50~ and the variance is ~8^2=64~.","ordered");
ask("The midpoint trap","The cuts 60 and 72 correspond to scores −1.25 and 1.75. A student takes their midpoint as the mean. Find the actual mean.",
  pair,start(6,4),65,"The scores are not opposites.",
  "Write ~Z=(X-\\mu)/\\sigma~. Then ~60=\\mu-1.25\\sigma~ and ~72=\\mu+1.75\\sigma~.",
  "Subtracting gives ~12=3\\sigma~. Hence ~\\sigma=4~ and ~\\mu=60+1.25(4)=65~. The midpoint 66 has score 0.25.");
ask("One observation is the median","A normal measurement has median 43.5. The score at 27 is −1.5. Find its standard deviation.",
  pair,start(8,5),11,"Use score zero at the median.",
  "The equations from ~Z=(X-\\mu)/\\sigma~ are ~43.5=\\mu~ and ~27=\\mu-1.5\\sigma~.",
  "Their difference gives ~16.5=1.5\\sigma~. Thus ~\\sigma=11~.");
ask("Decide whether a fit exists","A report assigns score 0.3 to measurement 54 and score −1.2 to measurement 70.5 in the same normal model. Select every valid criticism. The lab shows the scores in increasing order for comparison.",
  pair,start(11,6),"The larger value has the smaller score|The equations force a negative spread","A positive standard deviation must preserve order.",
  "Using ~Z=(X-\\mu)/\\sigma~, the equations would be ~54=\\mu+0.3\\sigma~ and ~70.5=\\mu-1.2\\sigma~.",
  "Subtracting gives ~16.5=-1.5\\sigma~, hence an impossible spread of −11. The scores have been assigned in decreasing order.",
  ["Two positive measurements cannot have scores of different signs","The larger value has the smaller score","The equations force a negative spread","A spread of 11 fits the report"]);

section("Exit check",undefined,7,[28,29,30],
  "Before using the inverse, state which area lies to the left. When two parameters are unknown, check that there are two distinct pieces of information. Finish by substituting both cuts back into the standardisation.",
  ["Check before accepting a fit","With ~\\mu=30~ and ~\\sigma=4~, cuts 24 and 33 have scores ~(24-30)/4=-1.5~ and ~(33-30)/4=0.75~. This model fits only if the reported scores agree in that order."]);
ask("Exit · threshold for a small tail","An output X has distribution ~N(90,144)~. Find the value exceeded by 5% of outputs using ~\\Phi(1.645)\\approx0.95~.",
  raw,start(1,3,1),109.74,"An upper 5% tail has 95% on its left.",
  "Write ~Z=(X-90)/12~. For left area 0.95, solve ~(x-90)/12=1.645~ using the given score.",
  "The threshold is approximately ~90+12(1.645)=109.74~.");
ask("Exit · convert a spread to variance","A normal length L has mean 52 cm. The upper tail above 58 cm has area 0.0228. Use ~\\Phi(2)\\approx0.9772~ to estimate the variance in square centimetres.",
  spread,start(6,5),9,"Convert the upper tail to its complement and square the resulting spread.",
  "The left area is ~1-0.0228=0.9772~. From ~Z=(L-52)/\\sigma~, use ~(58-52)/\\sigma=2~.",
  "This gives ~\\sigma\\approx3~ cm. The variance is about ~3^2=9~ square centimetres.");
ask("Exit · recover a complete model","A normal measurement has left areas 0.1151 at 54 and 0.6179 at 70.5. Use scores −1.2 and 0.3 respectively. Find the mean and standard deviation in that order.",
  pair,start(8,6),[67.2,11],"Write two equations and subtract to remove the mean.",
  "Using ~Z=(X-\\mu)/\\sigma~, obtain ~(54-\\mu)/\\sigma=-1.2~ and ~(70.5-\\mu)/\\sigma=0.3~.",
  "Subtract to give ~16.5=1.5\\sigma~. Then ~\\sigma\\approx11~ and ~\\mu\\approx70.5-0.3(11)=67.2~. Check ~67.2-1.2(11)=54~.","ordered");

export const s1InverseDeck=assemble(advancedLessons.find(l=>l.id==="s1Inverse")!,groups,cards,{model:tail,seed:start(3,1)},{
  hook:"Two marks on a measuring scale have known percentiles. Can these two clues recover the entire normal model?",
  objective:"Use a normal probability to find a score, a measurement or an unknown parameter, then combine two percentile constraints.",
  success:"I can justify the sign, write both standardisations, find a positive spread and test the model against the original information.",
  codes:"9709 S1 · 5.5 The normal distribution · Inverse normal",
  homework:"For a normal model with mean 18 and variance 25 find the upper quartile using ~z=0.674~. For a second model the score at 88 is −1.25 and the standard deviation is 8. Find its mean. For a third model the marks 12 and 33 have scores −0.75 and 1 respectively. Find the mean and variance and verify both marks.",
  examples,notes:[
    ["Left area first","Convert a right tail of size q to the left area 1 − q. For a symmetric middle area c the upper boundary has left area (1 + c)/2."],
    ["Return to units","Use ~x=\\mu+\\sigma z~. Keep the inverse unrounded unless a score is supplied."],
    ["Known spread","The mean is ~x-\\sigma z~. For a negative z the mean exceeds x."],
    ["Known centre","For non-zero z use ~\\sigma=(x-\\mu)/z~. Report its square only if the variance is required."],
    ["Two marks","Divide the gap in x by the gap in z, using the same order. Recover the mean and check the other mark."]
  ]
});
