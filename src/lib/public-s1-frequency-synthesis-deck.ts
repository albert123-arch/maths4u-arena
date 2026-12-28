import {advancedLessons} from "./public-advanced-lessons";
import type {S1FrequencySynthesisModel} from "./public-s1-frequency-synthesis-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<S1FrequencySynthesisModel>();
const weights="s1WeightSquares",area="s1AreaWeights",tail="s1TailRank",inside="s1HiddenClass",rows="s1MissingRows";
const start=(...v:number[])=>[...v,0];


section("Count the squares",undefined,10,[1,3,4],
  "For exact values x with counts f, keep ~n=\\sum f~, ~S=\\sum fx~ and ~T=\\sum fx^2~. Weight a square once because f copies of x have f separate squares. The population mean is ~S/n~ and the population variance is ~T/n-(S/n)^2~. A repeated central reading can raise T while reducing the variance.",
  ["A short shift log","The numbers of repairs on four shifts are 1, 4, 4, 7. The two shifts with 4 repairs add 8 to S and 32 to T. The full totals are 16 and 82. The mean is 4 and the variance is ~82/4-16=4.5~."]);
ask("Three rows of readings","Values 2, 5 and 8 occur 2, 4 and 2 times respectively. Give the sum and the sum of the individual squares, in that order.",
  weights,start(4,1,0),[40,236],"Each copy of 5 contributes 25 to the second total.",
  "The three rows contribute 4, 20 and 16 to the sum, giving 40.",
  "The square contributions are ~2(4)+4(25)+2(64)=236~. Squaring the row sum of 20 would count too much.","ordered");
ask("Spread from repeated values","Values 2, 5 and 8 have counts 2, 4 and 2. Find the population variance.",
  weights,start(4,1,0),"9/2","Use the symmetry to find the mean first.",
  "There are eight values centred at 5. Each of the two outer groups contains two readings at distance 3.",
  "The total squared deviation is ~4(3^2)=36~ and the variance is ~36/8=9/2~.");
ask("Lower the variance to 3","A counter shows 2 twice, 8 twice and 5 an unknown number of times. The population variance is 3. How many times did 5 occur?",
  weights,start(2,1,0),8,"The four outer observations keep the same total squared deviation.",
  "Whatever the count m of fives, symmetry gives mean 5 and the total squared deviation is ~4(9)=36~.",
  "Now ~36/(4+m)=3~, so there must be 12 readings altogether. Eight of them are fives.");
ask("Break the symmetry","A sensor gives 2 twice, 5 three times and 8 three times. Give its mean and variance as exact fractions, in order.",
  weights,start(3,1,1),["43/8","351/64"],"Recalculate the centre as the two outside counts now differ.",
  "The count is 8. The totals are ~4+15+24=43~ and ~8+75+192=275~. This gives mean ~43/8~.",
  "Use the new centre to get ~275/8-(43/8)^2=(2200-1849)/64=351/64~.","ordered");
ask("Test a shortcut","The value 6 occurs five times in a longer list. Select every correct statement about the contribution of this row.",
  weights,start(5,3,1),"The sum increases by 30.|The square-sum increases by 180.","Expand just the five copies.",
  "Their total is ~5(6)=30~. Their squares give ~5(36)=180~.",
  "The number 900 is the square of the row total. It includes cross terms between different observations.",
  ["The sum increases by 30.","The square-sum increases by 900.","The square-sum increases by 180.","The count increases by 6."]);

section("Read bar areas first",undefined,11,[6,7,8,10],
  "In a frequency density histogram, width times height gives the frequency. For a class with boundaries L and U give every member its midpoint ~(L+U)/2~. Apply the same two totals to these representative values. The resulting mean, variance and SD are estimates for the original list.",
  ["Two equal areas","Durations in 0–2 and 2–8 minutes have density 3 and 1 per minute. Each interval contains six observations. Its midpoint represents all six, so the estimated mean is ~(1+5)/2=3~ minutes. Every midpoint is 2 from the mean. The estimated variance is 4 square minutes."]);
ask("A wide final bar","A histogram of waiting times has boundaries 0, 4, 10 and 20 minutes and densities 2, 2 and 2 per minute. Give the three counts in increasing class order.",
  area,start(6,2,5),[8,12,20],"Read consecutive differences of the boundaries.",
  "The widths are 4, 6 and 10 minutes. A unit of width contributes two observations.",
  "Multiplying by the common height gives 8, 12 and 20. The widest bar contains half the 40 readings.","ordered");
ask("Estimate the first moment","Durations in minutes have boundaries 0, 4, 10, 20 and frequencies 8, 12, 20. Use midpoints to estimate the mean in minutes.",
  area,start(6,2,5),10,"Assign the last twenty durations to 15 minutes.",
  "The representatives are 2, 7 and 15. Their weighted total is ~8(2)+12(7)+20(15)=400~.",
  "The frequencies sum to 40, giving an estimated mean of ~400/40=10~ minutes.");
ask("Estimate the variance","A grouped table has boundaries 0, 4, 10, 20 and counts 8, 12, 20. Give the midpoint square-sum and estimated population variance, in order.",
  area,start(6,2,5),[5120,28],"Keep the full count even though there are just three midpoint values.",
  "The weighted mean is ~400/40=10~. The square-sum is ~8(2^2)+12(7^2)+20(15^2)=5120~.",
  "Dividing by 40 gives 128. Subtract the squared mean 100 to get an estimated variance of 28.","ordered");
ask("Round only the SD","The estimated variance of journey times in minutes is 28. Give the estimated SD in minutes to three significant figures.",
  area,start(6,2,5),5.29,"Return to the original units by taking the non-negative square root.",
  "The variance is in square minutes. Its square root is ~\\sqrt{28}=5.29150\\ldots~ minutes.",
  "The next digit after 5.29 is 1, so the answer to three significant figures is 5.29 minutes.","precision");
ask("Change just the final density","Boundaries are 0, 4, 10, 20 and densities are 2, 2, 0.4. Give the estimated mean and variance as exact fractions, in order.",
  area,start(6,2,1),["20/3","170/9"],"Rebuild the frequencies and the denominator.",
  "The frequencies are 8, 12 and 4, so ~n=24~. Midpoints 2, 7, 15 give ~S=16+84+60=160~ and ~T=32+588+900=1520~.",
  "The mean is ~160/24=20/3~ and the variance is ~1520/24-400/9=170/9~. Both are estimates.","ordered");

section("Find a cutoff from either end",undefined,10,[11,12,13,15],
  "Join cumulative counts at class boundaries with straight segments. For a lower-tail proportion p, locate ~r=pn~. If the class starts at L with cumulative count C, frequency f and width w, use ~L+w(r-C)/f~. The fraction measures progress through that class under a uniform model. A count k above the cutoff gives ~r=n-k~.",
  ["Eight higher scores","There are 32 results. Cumulative counts are 12 at 6 and 32 at 10. Eight higher scores leave a lower count of 24. This is 12 of the 20 places along the segment, giving ~6+4(12/20)=8.4~."]);
ask("The lower quarter","Times in minutes have boundaries 0, 4, 10, 20 and counts 8, 12, 20. Estimate the lower quartile in minutes by linear interpolation.",
  tail,start(10,1,0),5,"Ten of the 40 readings lie in the lower quarter of the model.",
  "Cumulative counts are 8 at 4 and 20 at 10. Count 10 lies two places into this class.",
  "The estimate is ~4+6(10-8)/12=5~ minutes.");
ask("Two separate readings","A cumulative frequency graph joins (0, 0), (4, 8), (10, 20) and (20, 40) by straight lines. Give the estimated upper quartile and IQR, in order.",
  tail,start(30,1,0),[15,10],"Use counts 30 and 10. Subtract values on the horizontal axis.",
  "The upper quartile is ~10+10(30-20)/20=15~. The lower one is ~4+6(10-8)/12=5~.",
  "Their difference is ~15-5=10~. The difference of the two cumulative counts would give a count instead.","ordered");
ask("Eight readings above","A graph joins (0, 0), (4, 4), (10, 28), (20, 40) with straight segments. Estimate the cutoff exceeded by eight readings. Give an exact fraction.",
  tail,start(8,2,1),"40/3","Use cumulative count 32.",
  "The final segment begins at count 28. Count 32 is ~4/12~ of the way from 10 to 20.",
  "This gives ~10+10(4/12)=40/3~. Count 8 would describe the lower tail.");
ask("At a class boundary","Forty readings have boundaries 0, 4, 10, 20 and class counts 4, 24, 12. Under linear interpolation, what percentile is the value 10? Enter its percentile number.",
  tail,start(28,2,0),70,"At the end of class two, use both completed classes.",
  "The cumulative count at 10 is ~4+24=28~.",
  "The cumulative percentage is ~100(28/40)=70~. This boundary is the 70th percentile.");
ask("Work in the other direction","Forty distances have boundaries 0, 4, 10, 20 and counts 16, 6, 18. Assuming uniform spread within each class, estimate the fraction between 1 and 15.",
  tail,start(31,3,0),"27/40","Find cumulative counts at both ends.",
  "At 1 the count is ~16/4=4~. At 15 it is ~16+6+18(5/10)=31~.",
  "Subtract and divide by the total. The required fraction is ~(31-4)/40=27/40~.");

section("What the classes conceal",undefined,10,[16,17,19],
  "A grouped table preserves counts and hides positions inside each class. Start with four readings at 4 and four at 12, the midpoints of the classes from 0 to 8 and 8 to 16. Predict which moments change when dots move but the table stays fixed. A midpoint estimate can be above or below the actual spread.",
  ["A missing detail","The two classes from 0 to 6 and 6 to 12 each contain two readings. Midpoints 3 and 9 give a variance of 9. The possible list 5, 5, 7, 7 has mean 6 and variance 1. The list 1, 1, 11, 11 has the same mean and variance 25."]);
ask("Fix the grouped table","Classes from 0 to 8 and 8 to 16 have four observations each. Using the midpoints, give the estimated mean and variance, in order.",
  inside,start(0,2,0),[8,16],"All eight representatives are equally far from their mean.",
  "The midpoint list contains four 4s and four 12s. The equal counts give a mean of 8.",
  "Every representative has squared deviation ~4^2=16~. Their average is 16.","ordered");
ask("Split each pair","The readings are two copies each of 2, 6, 10 and 14. The class boundaries are 0, 8, 16. Give the actual population variance and the midpoint estimate, in order.",
  inside,start(2,2,0),[20,16],"Compare the four distinct deviations with the two midpoint deviations.",
  "The mean is 8. With equal counts the actual variance is ~(36+4+4+36)/4=20~.",
  "Grouping replaces the values by 4 and 12 with equal weights, giving variance 16. Splitting the pairs has added 4 to the spread measured by variance.","ordered");
ask("Move both groups inward","A list contains four 7s and four 9s. An analyst uses the midpoints of the classes with boundaries 0, 8 and 16. By how much does the estimated SD exceed the actual SD?",
  inside,start(3,2,1),3,"Compare distances to 8 in the two lists.",
  "The actual SD is 1 because the readings all lie one unit from 8.",
  "The midpoints 4 and 12 give SD 4. The excess is ~4-1=3~.");
ask("Reverse the direction","Keep four readings in each class with boundaries 0, 8, 16. Move the lower four from 4 to 1 and the upper four from 12 to 15. Select every true statement.",
  inside,start(3,2,2),"The class counts stay fixed.|The mean remains 8.|The actual SD rises to 7.","Compare the new distances to the common centre.",
  "Each observation stays in its original class. Equal and opposite movements preserve the mean 8.",
  "The actual SD changes from 4 to 7, while the midpoint SD remains 4.",
  ["The class counts stay fixed.","The mean remains 8.","The actual SD rises to 7.","The midpoint SD rises to 7."]);
ask("Unequal class counts","Two readings equal 2 and six equal 14. Estimate the variance using class boundaries 0, 8, 16. Then calculate the actual variance. Give these in that order.",
  inside,start(2,1,2),[12,27],"The actual centre and midpoint centre are different.",
  "The midpoint mean is ~(2(4)+6(12))/8=10~. The corresponding variance is ~(2(36)+6(4))/8=12~.",
  "The actual mean is 11. The variance is ~(2(81)+6(9))/8=27~.","ordered");

section("Restore missing rows",undefined,12,[21,22,24,25],
  "A population of size n with mean m and variance v has ~S=nm~ and ~T=n(v+m^2)~. Remove every known contribution. If the missing values a and b occur r times each, divide both remainders by r. For ~s=a+b~ and ~t=a^2+b^2~, use ~(b-a)^2=2t-s^2~. A negative result rules out real values.",
  ["Pairs in a damaged register","The eight values 3, 3, 7, 7, a, a, b, b have mean 5 and variance 6.5. Their totals are 40 and 252. Remove 20 and 116 and divide by two, giving ~a+b=10~ and ~a^2+b^2=68~. The difference is ~\\sqrt{136-100}=6~. The values 2 and 8 give the required totals."]);
ask("Undo the summary","Eight readings have mean 4.5 and population variance 4.75. Give their sum and square-sum, in order.",
  rows,start(3,2,1),[36,200],"Undo the subtraction of the squared mean.",
  "The sum is ~8(4.5)=36~. The average of the squares is ~4.75+4.5^2=25~.",
  "Multiplying 25 by 8 gives the square-sum 200.","ordered");
ask("Subtract the known entries","Three copies each of 2 and 6 plus two missing readings have total 36 and square-sum 200. Give the sum and square-sum of the two missing readings, in order.",
  rows,start(5,2,1),[12,80],"Use all six known readings for both subtractions.",
  "The known readings contribute ~3(2+6)=24~ and ~3(4+36)=120~.",
  "The missing pair contributes ~36-24=12~ and ~200-120=80~.","ordered");
ask("From two totals to a gap","Two real readings have sum 12 and square-sum 80. Find the absolute difference between them.",
  rows,start(4,2,1),4,"Double the square-sum and subtract the square of the sum.",
  "For readings a and b, ~2(a^2+b^2)-(a+b)^2=(a-b)^2~.",
  "The squared difference is ~160-144=16~. The absolute difference is 4.");
ask("Restore both readings","A list contains three 2s, three 6s and two lost readings. The mean was 4.5 and the population variance was 4.75. Give the lost readings in increasing order.",
  rows,start(2,2,1),[4,8],"Use the two totals to find the centre and gap of the missing pair.",
  "The totals are 36 and 200. Subtract 24 and 120 to give sum 12 and square-sum 80. The gap is ~\\sqrt{2(80)-12^2}=4~.",
  "The pair is ~6-2=4~ and ~6+2=8~. They add 12 and their squares add 80, restoring both totals.","ordered");
ask("Two copies of each unknown","A log contains three 2s, three 6s, two copies of a and two of b. Its mean is 4.8 and variance is 6.96. Find a and b in order, given that a is smaller.",
  rows,start(5,3,2),[3,9],"Divide both residual totals by two.",
  "The ten readings give ~S=48~ and ~T=10(6.96+4.8^2)=300~. Removing the known contributions leaves 24 and 180, so ~a+b=12~ and ~a^2+b^2=90~.",
  "Their gap is ~\\sqrt{180-144}=6~. Thus ~a=3~ and ~b=9~. Two copies of each contribute ~2(9+81)=180~ to T.","ordered");
ask("Check a questionable summary","Three 2s, three 6s and two other real readings allegedly have total 36 and square-sum 190. Which conclusion is justified?",
  rows,start(6,1,1),"No real pair is possible.","Test the smallest square-sum possible at the required sum.",
  "The unknowns must have sum ~36-24=12~ and square-sum ~190-120=70~.",
  "The squared difference would be ~140-144=-4~. This is impossible for real readings. Even two 6s give a square-sum of 72.",
  ["The missing readings both equal 6.","No real pair is possible.","There are two distinct positive readings.","The sum alone forces a unique pair."]);
ask("Decide when to stop","The twelve readings 2, 2, 2, 6, 6, 6 and three copies each of a and b have mean 5 and variance 3.5. Find the larger missing reading.",
  rows,start(3,1,3),7,"Remove the known totals and allow for three copies.",
  "The totals are ~60~ and ~12(3.5+25)=342~. The pair has sum ~(60-24)/3=12~ and square-sum ~(342-120)/3=74~.",
  "The gap is ~\\sqrt{148-144}=2~. The readings are 5 and 7. The larger is 7 and ~3(25+49)=222~ checks the residual square-sum.");

section("Choose a model and check it",undefined,7,[28,29,30],
  "Decide what is known before calculating. Individual frequencies support exact moments. Grouped moments use representative values. A percentile needs cumulative counts and a rule inside the class. To recover missing observations, check both original totals as well as any order condition.",
  ["Two different estimates","Twelve measurements lie in two classes with boundaries 0, 4 and 8 and counts 3 and 9. Midpoints give a mean of ~(3(2)+9(6))/12=5~. The median uses cumulative count 6, giving ~4+4(3/9)=16/3~. These answer different questions."]);
ask("Two models for one histogram","A density histogram has boundaries 0, 4, 10, 20 and heights 2, 2, 2. Estimate the population variance from midpoints and the 80th percentile by linear interpolation. Give these in order.",
  tail,start(32,1,0),[28,16],"Convert areas to counts once, then use two different models.",
  "The counts are 8, 12 and 20. Midpoints 2, 7 and 15 give mean 10 and variance ~5120/40-100=28~.",
  "Cumulative count ~0.8(40)=32~ is in the final class. The estimate is ~10+10(32-20)/20=16~.","ordered");
ask("Recover the pair from an SD","A list has three 2s and three 6s. Its other two readings are lost. The overall mean is 4.5 and the SD is 2. Give the smaller and larger missing readings, in that order.",
  rows,start(2,1,1),[5,7],"Square the SD before reconstructing the square-sum.",
  "The totals are ~36~ and ~8(4+4.5^2)=194~. The missing sum is 12 and the missing square-sum is 74.",
  "The gap is ~\\sqrt{148-144}=2~, so the readings are 5 and 7. Their squares give ~25+49=74~.","ordered");
ask("A final limit on certainty","Only the counts 4 and 4 are known in two classes with boundaries 0, 8 and 16. Select every claim guaranteed by this information.",
  inside,start(1,2,1),"The midpoint mean is 8.|The midpoint SD is 4.","Try placing all the readings near the middle boundary, then near the two outer ends.",
  "The midpoint list has four 4s and four 12s, so its mean is 8 and SD is 4.",
  "Four 1s and four 15s give actual SD 7. Four 7s and four 9s give SD 1. Four 1s and four 9s give mean 5, so even the actual mean can change.",
  ["The actual mean is 8.","The midpoint mean is 8.","The midpoint SD is 4.","The actual SD is at most 4."]);

export const s1FrequencySynthesisDeck=assemble(advancedLessons.find(l=>l.id==="s1FrequencySynthesis")!,groups,cards,{model:inside,seed:start(2,2,0)},{
  hook:"Two groups hand in identical histograms. Could one have seven times the standard deviation of the other?",
  objective:"Choose a model for frequency data, estimate cutoffs and use both moment totals to reconstruct missing entries.",
  success:"I can tell which results are estimates, explain an upper-tail count and verify a missing pair in the original table.",
  codes:"9709 S1 · 5.1 Representation of data · Frequency and spread",
  homework:"For values 1, 3, 7 with frequencies 3, 2, 1 find the exact mean and variance. For a grouped sample with boundaries 0, 6, 10 and frequencies 6 and 14 estimate the 65th percentile by interpolation. Finally, four readings have mean 6 and variance 10. Two are 2 and 10. Recover the other two and check both totals.",
  examples,notes:[
    ["Exact values","Count each repetition once in both ~\\sum fx~ and ~\\sum fx^2~."],
    ["Grouped spread","Use areas as counts and midpoints as representatives."],
    ["Percentiles","For k readings above a cutoff start at cumulative count ~n-k~."],
    ["Hidden variation","A grouped estimate of SD can err in either direction."],
    ["Missing rows","Remove known contributions, allow for multiplicities and test the squared gap."]
  ]
});
