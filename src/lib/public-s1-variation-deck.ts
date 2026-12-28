import {advancedLessons} from "./public-advanced-lessons";
import type {S1VariationModel} from "./public-s1-variation-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<S1VariationModel>();
const same="s1SameCentre",ends="s1RangeEnds",halves="s1OrderedHalves",squared="s1SquaredDistances",best="s1BestReference";
const start=(...v:number[])=>[...v,0];


section("Compare groups fairly",undefined,8,[1,3,5],
  "A centre describes location. Spread describes variation around it. Two groups can have the same mean yet differ in consistency. For individual values, the range is the largest minus the smallest. Compare observations in the same units and give a numerical reason for a claim about spread.",
  ["A consistent pour","Four drinks contain 198, 198, 202, 202 ml. Four others contain 194, 194, 206, 206 ml. Each group averages 200 ml. The ranges are 4 and 12 ml. The first group varies less by this measure."]);
ask("Two sets of timings","Machine A takes 6, 6, 8, 8 seconds. Machine B takes 3, 3, 11, 11 seconds. Give the common mean and the ranges of A and B, in that order, in seconds.",
  same,start(4,1,1),[7,2,8],"Find each sum and compare each pair of extremes.",
  "Both sums are 28, so each mean is ~28/4=7~ seconds.",
  "The ranges are ~8-6=2~ and ~11-3=8~ seconds. A is more consistent by range.","ordered");
ask("Change both ends","Two copies of 5 and two copies of 11 are replaced by two copies of 3 and two copies of 13. Give the change in mean and the increase in range, in that order.",
  same,start(5,2,3),[0,4],"The pairs balance about the same midpoint.",
  "Both sets average 8. The mean changes by zero.",
  "The range rises from ~11-5=6~ to ~13-3=10~, an increase of 4.","ordered");
ask("Collapse the variation","All four observations in a sample are 9. Give the range and population standard deviation, in order.",
  same,start(0,3,2),[0,0],"Each observation is at the mean.",
  "The extremes coincide, so the range is ~9-9=0~.",
  "All deviations are zero. The mean square of those deviations is zero and so is its square root.","ordered");
ask("Can the mean decide?","Two non-empty lists have the same mean. Which statements must follow? Select all that apply.",
  same,start(5,1,1),"Their centres agree when measured by the mean.|Each list has deviations from its own mean summing to zero.","Use two balanced lists with different distances.",
  "The means agree by assumption. In any list, ~\\sum(x-\\bar x)=\\sum x-n\\bar x=0~.",
  "The lists ~(6,8)~ and ~(2,12)~ each average 7, but their ranges are 2 and 10 and their SDs are 1 and 5.",
  ["Their ranges agree.","Their centres agree when measured by the mean.","Their SDs agree.","Each list has deviations from its own mean summing to zero."]);
ask("A symmetric target","Four masses are arranged in two equal pairs at distances d below and above 8 g. The range is 10 g. Find the lower and upper masses in grams, in that order.",
  same,start(5,2,2),[3,13],"The full span is twice the distance from the centre.",
  "The extremes are ~8-d~ and ~8+d~. Subtracting gives ~2d=10~, hence ~d=5~.",
  "The two masses are ~8-5=3~ g and ~8+5=13~ g. Their average is 8 g.","ordered");

section("Read the two spans",undefined,10,[6,7,8,10],
  "Order the observations, keeping repetitions. The interquartile range is ~Q_3-Q_1~, the span of the middle half. Here we take the median of each half, leaving out the single middle position for an odd count. The range depends only on the extremes. An extreme can move without changing the quartiles.",
  ["A long wait","Times of 1, 2, 2, 4, 6, 7, 7, 9 minutes have range 8 minutes. The middle two values of the first half are both 2. Those of the second half are both 7. The IQR is 5 minutes. Replacing 9 by 20 widens the range to 19 without changing the IQR."]);
ask("Compare two spans","The ordered sample is 1, 2, 3, 4, 5, 6, 7, 8. Give the range and interquartile range in order.",
  ends,start(8,1,1),[7,4],"Look at positions 2 and 3, then 6 and 7.",
  "The range is ~8-1=7~. The lower quartile is ~(2+3)/2=2.5~.",
  "The upper quartile is ~(6+7)/2=6.5~. Hence the IQR is ~6.5-2.5=4~.","ordered");
ask("A late delivery","For 1, 2, 3, 4, 5, 6, 7, 8 hours the last time is revised to 16 hours. Give the increases in range and IQR, in that order.",
  ends,start(16,1,1),[8,0],"Which positions does the changed reading occupy?",
  "The range increases from 7 to 15 hours, a change of 8 hours.",
  "The quartiles are still the averages of 2 and 3, and of 6 and 7. The IQR therefore increases by zero.","ordered");
ask("An extreme crosses the middle","In 1, 2, 3, 4, 5, 6, 7, 8 replace 1 by 9. Give the new minimum, maximum and range, in order.",
  ends,start(9,1,0),[2,9,7],"Reorder the revised list before subtracting.",
  "The ordered values now run from 2 to 9. The edited observation has become the maximum.",
  "The minimum is 2 and the maximum is 9. Their difference is 7, equal to the old span.","ordered");
ask("Negative endpoints","The lowest temperature was −6.5 degrees and the highest was 4.25 degrees. What was the range in degrees?",
  ends,start(11,3,1),10.75,"Subtract the signed minimum.",
  "The distance from −6.5 to zero is 6.5 and the distance from zero to 4.25 is 4.25.",
  "The range is ~4.25-(-6.5)=10.75~ degrees.");
ask("Choose a measure","A list of 21 waiting times has a single exceptional maximum. That maximum is doubled and remains the largest. Which measure best describes spread across the middle half?",
  ends,start(16,2,1),"Interquartile range","The middle half is bounded by the quartiles.",
  "The first and third quartiles depend on the middle positions of the two ten-value halves. None of those positions changes.",
  "Their difference measures the middle span. The range reaches the altered maximum and the mean describes location.",
  ["Range","Mean","Interquartile range"]);

section("Split by position",undefined,10,[11,12,13,15],
  "For an odd number of observations, exclude just the overall median position when making the two halves. A value equal to the median may appear again. For an even count, split equally. Within a half of even length, average its two central observations. State the convention if another method is possible.",
  ["A repeated median","Order the list as 3, 4, 5, 5, 5, 7, 11. Omit position 4. The halves 3, 4, 5 and 5, 7, 11 have medians 4 and 7. Thus the IQR is 3. Removing every 5 would lose genuine readings."]);
ask("Keep the other copies","The scores are 4, 8, 2, 4, 6, 0, 4. Give the lower quartile, median and upper quartile in order.",
  halves,start(8,2,1),[2,4,6],"Sort first and omit only the fourth position from the halves.",
  "The ordered list is 0, 2, 4, 4, 4, 6, 8. The median is 4.",
  "The halves are 0, 2, 4 and 4, 6, 8. Their middle entries are 2 and 6 respectively.","ordered");
ask("Even halves inside an odd list","A sample is 1, 3, 4, 5, 7, 8, 9, 14, 15. Find the lower and upper quartiles, in order.",
  halves,start(8,1,1),[3.5,11.5],"Omit 7, leaving four readings on each side.",
  "The lower half 1, 3, 4, 5 has median ~(3+4)/2=3.5~.",
  "The upper half 8, 9, 14, 15 has median ~(9+14)/2=11.5~.","ordered");
ask("A short even list","The values are 2, 4, 6, 8. Give the median and IQR, in order.",
  halves,start(8,3,1),[5,4],"Both halves contain exactly two entries.",
  "The median is ~(4+6)/2=5~. The quartiles are ~(2+4)/2=3~ and ~(6+8)/2=7~.",
  "Subtract the quartiles to get ~7-3=4~.","ordered");
ask("Repeated middle half","The readings are 0, 4, 4, 4, 4, 4, 11. Give the range and IQR in order.",
  halves,start(4,2,0),[11,0],"An IQR of zero can coexist with two different extremes.",
  "The range is ~11-0=11~. Excluding the fourth value gives 0, 4, 4 and 4, 4, 11.",
  "Both halves have median 4. Their difference is zero even though the full list varies.","ordered");
ask("Recover an upper entry","The ordered list 2, 4, 6, x has interquartile range 6. Find x.",
  halves,start(12,3,1),12,"The upper quartile is the average of 6 and x.",
  "The lower quartile is 3. The upper quartile must be ~3+6=9~.",
  "Solve ~(6+x)/2=9~ to get ~x=12~. It satisfies the ordering condition ~x\\ge6~.");

section("Square every deviation",undefined,12,[16,17,19],
  "A deviation is ~x-\\bar x~. The population variance is the mean squared deviation ~\\sigma^2=\\sum(x-\\bar x)^2/n~. Its units are squared. The standard deviation ~\\sigma~ is the non-negative square root of variance and uses the original units. For this description of a complete list divide by n.",
  ["A set of offsets","The readings 2, 2, 8, 8 have mean 5. Their deviations are −3, −3, 3, 3. The deviations sum to zero but their squares add to 36. Hence the variance is ~36/4=9~ and the SD is 3."]);
ask("Centred total first","For 2, 4, 6, 8 find the sum of squared deviations from the mean and the population variance, in order.",
  squared,start(8,3,1),[20,5],"The deviations have equal magnitudes in pairs.",
  "The mean is ~20/4=5~. Squaring −3, −1, 1, 3 gives 9, 1, 1, 9.",
  "Their sum is 20. The variance is ~20/4=5~.","ordered");
ask("Seven readings","The readings 0, 2, 4, 4, 4, 6, 8 have mean 4. Give the exact population variance as a fraction.",
  squared,start(8,2,1),"40/7","All seven readings contribute to the denominator.",
  "The three readings equal to 4 give zero squared deviations. The other four give 16, 4, 4 and 16.",
  "The total is 40. Divide by 7 to get ~40/7~. The three zero contributions still count as readings.");
ask("Variance in the correct units","The variance of some lengths is 6.25 square centimetres. Give their SD in centimetres.",
  squared,start(9,3,1),2.5,"Take the non-negative square root.",
  "Standard deviation squared is the variance. The positive number whose square is 6.25 is 2.5.",
  "Thus ~\\sigma=2.5~ cm. Taking a square root returns the original length unit.");
ask("Reject a shortcut","A learner squares the sum of deviations from the mean and divides by n. What result will this shortcut always produce for a non-empty list?",
  squared,start(16,1,1),0,"Add the signed deviations symbolically.",
  "The deviations sum to ~\\sum x-n\\bar x=0~ for every list.",
  "Squaring that total and dividing by n still gives zero. Variance needs the individual squares before addition.");
ask("Equal range, different SD","List A is 0, 0, 8, 8 and list B is 0, 4, 4, 8. Give the two population variances in order.",
  squared,start(8,3,0),[16,8],"Both means are 4. Compare how many observations sit at an extreme.",
  "In A all four squared deviations equal 16. Their average is 16.",
  "In B the squared deviations are 16, 0, 0, 16, so the variance is 8. Both ranges are 8.","ordered");

section("Check with raw moments",undefined,12,[21,22,24,26],
  "Write ~S=\\sum x~ and ~T=\\sum x^2~. Expanding the squares gives ~\\sum(x-\\bar x)^2=T-S^2/n~. Dividing by n gives ~T/n-(S/n)^2~. About a different reference a the square-total increases by ~n(a-\\bar x)^2~ because the deviations from the mean sum to zero.",
  ["A reference away from the mean","For 1, 4, 7 the mean is 4 and the centred square-total is 18. About 6 the total is ~25+4+1=30~. The extra amount is ~3(6-4)^2=12~, exactly the difference."]);
ask("Remove the square of the mean","For eight readings the sum is 36 and the sum of squares is 204. Find the mean and population variance, in order.",
  best,start(4,1,0),[4.5,5.25],"Compute the mean square and the square of the mean separately.",
  "The mean is ~36/8=4.5~ and the mean square is ~204/8=25.5~.",
  "Subtract ~4.5^2=20.25~ from 25.5. The variance is 5.25.","ordered");
ask("Restore the centred total","Seven readings have sum 28 and square-sum 152. Find the sum of squared deviations from their mean.",
  best,start(4,2,0),40,"Subtract the correction term once, without dividing the result by seven.",
  "The mean is ~28/7=4~. The correction is ~7(4^2)=112~.",
  "The centred square-total is ~152-112=40~. A further division by 7 would give the variance.");
ask("Detect an impossible summary","Five real readings are said to have sum 30 and square-sum 176. Which conclusion is correct?",
  best,start(6,3,0),"The summary is impossible.","The sum of squared deviations cannot be negative.",
  "The centred total would be ~176-30^2/5=176-180=-4~.",
  "Every squared deviation is non-negative. The totals cannot both be correct for five real observations.",
  ["The SD is 2.","The variance is zero.","The summary is impossible."]);
ask("Move the reference","For 2, 4, 6, 8 find the sum of squared distances from 7.",
  best,start(7,3,1),36,"Use the total about the mean and add the penalty for shifting the reference.",
  "The mean is 5 and the centred total is 20. Moving the reference to 7 adds ~4(7-5)^2=16~.",
  "The result is 36. Directly the squares give ~25+9+1+1=36~.");
ask("Choose the best real reference","The readings are 1 through 8, each once. Give the real reference that minimises the sum of squared distances and the minimum total, in order.",
  best,start(5,1,0),[4.5,42],"The minimum need not be an observation.",
  "The mean is 4.5. The total about a is ~204-36^2/8+8(a-4.5)^2~.",
  "Only the squared term varies. It vanishes at 4.5, leaving the minimum ~204-162=42~.","ordered");
ask("Restrict the reference to integers","For the values 1 through 8, each once, which integer references minimise the sum of squared distances? Select all that apply.",
  best,start(4,1,1),"4|5","Find the integers closest to the actual mean.",
  "The extra cost is ~8(a-4.5)^2~. The nearest integers 4 and 5 are each half a unit away.",
  "Both give an extra 2, making the total 44. Every other integer is further away and gives a larger total.",
  ["3","4","5","6"]);
ask("Recover the distance","For a list of nine observations the square-total about 12 exceeds the centred square-total by 81. How far is the mean from 12?",
  best,start(12,2,1),3,"The excess is the count times a squared distance.",
  "Let the distance be d. The excess gives ~9d^2=81~.",
  "So ~d^2=9~ and ~d=3~. Either side of 12 is possible, but distance is non-negative.");

section("Check a comparison",undefined,8,[28,29,30],
  "Report a centre alongside a spread. The median and IQR describe the middle and resist isolated extremes. The mean and SD use every value. A smaller range alone does not settle which group has the smaller SD. Support a comparison using the same measure and units in both groups.",
  ["Different questions","Both 0, 1, 2, 3, 4 and 0, 2, 2, 2, 4 have mean 2 and range 4. Their squared deviations total 10 and 8. The variances are 2 and 1.6. The second list has the smaller SD despite the equal ranges."]);
ask("Report the middle and spread","For 6, 0, 4, 9, 4, 2, 4 enter the median, IQR and range, in order.",
  halves,start(9,2,1),[4,4,9],"Keep the repeated values as separate positions.",
  "In order the readings are 0, 2, 4, 4, 4, 6, 9. The median is 4.",
  "The halves give quartiles 2 and 6, so the IQR is 4. The range is ~9-0=9~.","ordered");
ask("A displaced origin","Four readings have mean 5. Their squared distances from 8 add to 56. Give their centred square-total and population variance in order.",
  best,start(8,3,1),[20,5],"Remove the extra squared distance due to the reference.",
  "Using 8 instead of 5 costs ~4(8-5)^2=36~.",
  "The centred total is ~56-36=20~. Divide by 4 to get variance 5.","ordered");
ask("Two production lines","Line A produces lengths 4, 4, 12, 12 mm. Line B produces 6, 6, 10, 10 mm. Give the common mean and the SDs of A and B, in that order, in millimetres.",
  same,start(2,2,4),[8,4,2],"Use symmetry to find both means and the magnitude of every deviation.",
  "Each sum is 32 mm, so the mean is 8 mm. For A each distance from 8 is 4, giving variance 16 and SD 4 mm.",
  "For B each distance is 2, giving variance 4 and SD 2 mm. Line B is more consistent by SD.","ordered");

export const s1VariationDeck=assemble(advancedLessons.find(l=>l.id==="s1Variation")!,groups,cards,{model:same,seed:start(4,1,1)},{
  hook:"If two machines have the same mean output, how can one be more consistent than the other?",
  objective:"Use the range, quartiles, IQR, variance and standard deviation to compare raw data and justify a choice of reference.",
  success:"I can state my quartile convention, reproduce a variance by two methods and locate the minimum sum of squared distances.",
  codes:"9709 S1 · 5.1 Representation of data · Measures of variation",
  homework:"For the readings 2, 3, 5, 5, 5, 7, 8 report the median, IQR and range. Find the variance by two methods. Then determine the sum of squared distances from 7 and explain the extra cost of using 7.",
  examples,notes:[
    ["Range","Subtract the minimum from the maximum."],
    ["Quartiles","Order the list. Omit the one middle position from the halves when the count is odd."],
    ["IQR","Subtract the lower quartile from the upper quartile."],
    ["Population variance","Average the squared deviations from the mean. Take a square root to recover the original units."],
    ["Reference","Moving the reference a distance d from the mean increases the square-total by ~nd^2~."]
  ]
});
