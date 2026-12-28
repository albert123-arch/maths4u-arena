import {advancedLessons} from "./public-advanced-lessons";
import type {S1CodingModel} from "./public-s1-coding-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<S1CodingModel>();
const translate="s1OriginShift",scale="s1ScaleRestore",reverse="s1ReverseCode",origins="s1TwoOrigins",pair="s1MomentPair";
const start=(...v:number[])=>[...v,0];


section("Put the origin back",undefined,9,[1,2,4],
  "A code ~u=x-a~ records how far a value lies from a chosen origin a. Write the inverse ~x=a+u~. Restoring n observations adds the origin n times to the total. Thus ~\\sum x=na+\\sum u~ and ~\\bar x=a+\\bar u~. Every deviation from the mean stays the same.",
  ["Temperatures near 20","Four codes relative to 20 degrees are ~-2,-1,1,4~. Their sum is 2. The actual total is ~4(20)+2=82~, so the mean is 20.5 degrees. The original readings 18, 19, 21, 24 confirm the result."]);
ask("Bring back a common offset","Using ~u=x-15~, five readings give ~\\sum u=5~. Give the original total and the original mean, in order.",
  translate,start(15,2,0),[80,16],"The origin was subtracted from five readings.",
  "Add back ~5(15)=75~ to the coded total 5. This gives ~\\sum x=80~.",
  "Divide by five to obtain ~\\bar x=16~. Equivalently add 15 to the coded mean 1.","ordered");
ask("A negative coded total","For 12 times, ~\\sum(t-40)=-18~. Find the mean time.",
  translate,start(20,1,-2),38.5,"A negative total puts the mean below the chosen origin.",
  "The mean deviation from 40 is ~-18/12=-1.5~.",
  "Restore 40 once to this mean to obtain ~40-1.5=38.5~.");
ask("Move the origin","Nine measurements have ~\\sum(x-10)=27~. Find ~\\sum(x-14)~.",
  translate,start(14,2,0),-9,"Every new code is four smaller.",
  "The same nine measurements are used in both sums. Each contributes an extra subtraction of 4.",
  "The new sum is ~27-9(4)=-9~. The original total of 117 has not changed.");
ask("Which features survive?","Every reading increases by 7. Which summaries must stay unchanged?",
  translate,start(12,1,0),"Range|Standard deviation|Interquartile range","Look for differences measured within the data.",
  "The extremes and both quartiles each increase by 7. The differences between the relevant pairs stay fixed.",
  "The mean also moves up 7. Every deviation from it is unchanged, so the standard deviation stays fixed.",
  ["Mean","Range","Standard deviation","Interquartile range"]);
ask("Find the origin","The codes ~u=x-a~ have mean ~-2.4~. The original observations have mean 51.6. Find a.",
  translate,start(22,1,-2),54,"Use the relationship between the two means.",
  "From ~\\bar x=a+\\bar u~ obtain ~51.6=a-2.4~.",
  "Add 2.4 to both sides to get ~a=54~. Check that subtracting 54 gives the required negative mean.");

section("Decode the scale as well",undefined,10,[6,7,8,10],
  "When ~u=(x-a)/b~ with ~b\\ne0~, solve for the original reading first. From ~x=a+bu~ obtain ~\\bar x=a+b\\bar u~. Original deviations are b times the coded deviations. Standard deviation scales by ~|b|~, and variance by ~b^2~. Use descriptive variance with divisor n throughout.",
  ["Restore the measuring unit","A code is ~u=(x-70)/4~. The codes have mean 1.5 and standard deviation 2. The original mean is ~70+4(1.5)=76~. The standard deviation is 8 and the variance is 64."]);
ask("Undo the two operations","Measurements are coded by ~u=(x-12)/3~. A code is 4. What is the original measurement?",
  scale,start(3,2,12),24,"Multiply the code first and add the origin last.",
  "Multiply by 3 to obtain ~x-12=12~.",
  "Add 12 to get ~x=24~. Substitution gives ~(24-12)/3=4~.");
ask("Mean and variance from codes","For ~x=15+3u~, the coded mean is 1 and the coded variance is 2. Find the original mean and variance, in that order.",
  scale,start(3,3,15),[18,18],"The multiplier for variance is the square of the scale factor.",
  "The original mean is ~15+3(1)=18~.",
  "Multiplying all deviations by 3 multiplies their squares by 9. The original variance is ~9(2)=18~.","ordered");
ask("Restore a coded sum","For 20 values, ~u=(x-60)/5~ and ~\\sum u=18~. Give the original total and mean in order.",
  scale,start(5,2,15),[1290,64.5],"Rearrange to express x and sum both terms.",
  "Each value is ~x=60+5u~. The total is ~20(60)+5(18)=1290~.",
  "The original mean is ~1290/20=64.5~.","ordered");
ask("Work in the coding direction","Original measurements have mean 34 and standard deviation 6. For ~u=(x-10)/2~, give the coded mean and coded standard deviation.",
  scale,start(2,3,10),[12,3],"Here the requested values are codes.",
  "Apply the coding to the mean. The result is ~(34-10)/2=12~.",
  "The shift has no effect on spread. Dividing by 2 gives a coded standard deviation of 3.","ordered");
ask("Choose a positive multiplier","For ~x=8+bu~ with positive b, coded standard deviation 2.5 corresponds to original standard deviation 10. Find b.",
  scale,start(4,1,10),4,"Compare the two standard deviations.",
  "For a positive multiplier, ~10=b(2.5)~.",
  "Divide by 2.5 to obtain ~b=4~. The offset of 8 affects only the location.");

section("Reverse an ordered scale",undefined,10,[11,12,14],
  "If b is negative, increasing u makes x smaller. The minimum and maximum swap roles. With medians of halves, the transformed lower quartile comes from the previous upper quartile. The median still transforms directly. Every spread stays non-negative.",
  ["A reversed score","The transformation is ~x=50-2u~. For coded quartiles 4 and 9, the original lower quartile is ~50-2(9)=32~ and the upper is ~50-2(4)=42~. The IQR is 10, twice the coded IQR."]);
ask("A negative multiplier","The coding is ~x=18-3u~. The codes have mean 1 and standard deviation 2. Give the mean and standard deviation of x in order.",
  reverse,start(3,2,18),[15,6],"Use the signed multiplier for location and its magnitude for SD.",
  "The mean is ~18-3(1)=15~.",
  "A standard deviation measures distance. Its value is ~|-3|(2)=6~.","ordered");
ask("Swap the extreme readings","The smallest and largest codes are ~-2~ and 5. Under ~x=20-4u~, give the smallest and largest original values in order.",
  reverse,start(4,1,20),[0,28],"Start with the largest code to obtain the smallest x.",
  "The code 5 gives ~20-4(5)=0~. Every smaller code gives a larger x.",
  "At code ~-2~, ~x=20+8=28~. The two extremes are 0 and 28.","ordered");
ask("Reverse the quartiles","The code quartiles are 3 and 8 with median 6. Use ~x=45-3u~. Give the lower quartile, median and upper quartile of x in order.",
  reverse,start(3,3,15),[21,27,36],"Reverse the order of the two halves.",
  "The lower quartile uses 8, giving ~45-24=21~. The median uses 6, giving 27.",
  "The upper quartile uses 3, giving ~45-9=36~. The IQR is 15.","ordered");
ask("Recover two possible scales","The standard deviation of u is 3 and the variance of ~x=10+bu~ is 36. Give every possible real b in increasing order.",
  reverse,start(2,2,10),[-2,2],"A variance cannot determine the sign of a scale.",
  "The coded variance is 9. Solve ~9b^2=36~ to get ~b^2=4~.",
  "Both ~-2~ and 2 produce the required variance. Report them in that order.","ordered");
ask("Determine the sign as well","For ~x=10+bu~, the codes have mean 2 and standard deviation 3. The original mean is 6 and standard deviation is 6. Find b.",
  reverse,start(2,3,10),-2,"The two spreads give the magnitude. Use the means to choose the sign.",
  "The SD equation ~6=3|b|~ gives ~|b|=2~.",
  "Use ~6=10+2b~ to obtain ~b=-2~. The positive choice would produce a mean of 14.");

section("Recover the count from two origins",undefined,10,[16,17,19,20],
  "Suppose the same n readings are coded twice. Write ~A=\\sum(x-a)~ and ~B=\\sum(x-b)~. Subtract the sums to get ~A-B=n(b-a)~. Use distinct origins and check that n is a positive integer. A second calculation of the original total checks the result.",
  ["Two calibrations","A list gives ~\\sum(x-30)=42~ and ~\\sum(x-36)=-30~. Each term in the first sum exceeds the matching second term by 6. The count is ~72/6=12~, and either coding gives an original sum of 402."]);
ask("Count the readings","The same readings give ~\\sum(x-20)=5~ and ~\\sum(x-23)=-10~. Find their number.",
  origins,start(5,2,3),5,"The difference of the two codes is 3 per reading.",
  "The difference of the sums is ~5-(-10)=15~.",
  "There are ~15/3=5~ readings. Both sums give an original total of 105.");
ask("Recover both n and the total","A set gives ~\\sum(x-15)=44~ and ~\\sum(x-19)=12~. Find the number of observations and then their original total.",
  origins,start(8,2,4),[8,164],"Subtract the two coded sums before restoring an origin.",
  "The difference is ~44-12=32~. The origins differ by 4, so ~n=8~.",
  "The total is ~8(15)+44=164~. The other coding gives ~8(19)+12=164~.","ordered");
ask("Recover a second origin","A sample of 14 observations gives ~\\sum(x-7)=56~ and ~\\sum(x-b)=-28~. Find b.",
  origins,start(7,1,6),13,"Divide the difference of totals by the known count.",
  "Each second code is smaller by ~(56+28)/14=6~.",
  "The second origin is 6 larger than 7. Hence ~b=13~.");
ask("Detect an impossible record","Two exact totals are stated for the same sample. They are ~\\sum(x-8)=31~ and ~\\sum(x-12)=6~. Which conclusion follows?",
  origins,start(6,2,4),"The totals cannot both be correct.","The gap between the origins is 4.",
  "The difference of the totals is ~31-6=25~. It would have to equal ~4n~.",
  "The implied count is ~25/4~. An observation count cannot be fractional, so no sample fits both totals.",
  ["There are six observations.","There are seven observations.","The totals cannot both be correct."]);
ask("Negative sums on both sides","The same data have ~\\sum(x-50)=-15~ and ~\\sum(x-53)=-45~. Find the original mean.",
  origins,start(10,1,3),48.5,"First use the difference of the two negative totals.",
  "The count is ~[-15-(-45)]/3=10~.",
  "The original mean is ~50-15/10=48.5~. The other origin gives ~53-45/10=48.5~.");

section("Recover a pair from two moments",undefined,13,[21,22,24,26],
  "Let two unknown observations be u and v. If ~S=u+v~ and ~T=u^2+v^2~, then ~2uv=S^2-T~. The numbers are roots of ~z^2-Sz+uv=0~. A second route uses ~(u-v)^2=2T-S^2~. A negative result rules out real observations. Check the original sums and any order requirement.",
  ["Two missing readings","Suppose ~S=14~ and ~T=106~. The product is ~(196-106)/2=45~. Factor ~z^2-14z+45=(z-5)(z-9)~. Thus the readings are 5 and 9, and ~25+81=106~ checks the square sum."]);
ask("Find a product first","Two readings have sum 10 and sum of squares 58. Find their product.",
  pair,start(3,1,2),21,"Expand the square of the sum.",
  "The equation ~10^2=58+2uv~ gives ~2uv=42~.",
  "Divide by two to get ~uv=21~. The square of a sum includes the cross term.");
ask("Restore both readings","Two unknown lengths have sum 12 and sum of squares 90. Find the lengths in increasing order.",
  pair,start(3,2,3),[3,9],"Use the sum and product to form a quadratic.",
  "The product is ~(144-90)/2=27~. Solve ~z^2-12z+27=0~.",
  "Factoring gives ~(z-3)(z-9)=0~. The lengths 3 and 9 have squares adding to 90.","ordered");
ask("Remove the known contributions","Four values ~2,7,u,v~ have total 23 and sum of squares 159. Give u and v in increasing order.",
  pair,start(5,3,2),[5,9],"Subtract the known values and their squares from the matching totals.",
  "The missing sum is ~23-2-7=14~. The missing square sum is ~159-4-49=106~.",
  "The product is 45, so ~(z-5)(z-9)=0~. The two missing values are 5 and 9.","ordered");
ask("Use the gap between two values","Two readings have sum 10 and square sum 82. Give their positive difference and then the smaller value.",
  pair,start(1,1,4),[8,1],"Calculate the squared difference first.",
  "The squared difference is ~2(82)-10^2=64~, so the positive difference is 8.",
  "The smaller value is ~(10-8)/2=1~. Its partner is 9, and their squares give 82.","ordered");
ask("A repeated root","Two readings sum to 12 and their squares sum to 72. Give their common value.",
  pair,start(6,2,1),6,"Check whether the squared difference is zero.",
  "The squared difference is ~2(72)-12^2=0~. Thus the two readings are equal.",
  "Each is half of 12, giving 6. Their squares sum to ~36+36=72~.");
ask("Can real values fit?","Two real observations are said to have sum 14 and square sum 90. Which verdict is correct?",
  pair,start(7,3,1),"No real pair fits.","The square of a real difference cannot be negative.",
  "The proposed squared difference is ~2(90)-14^2=180-196=-16~.",
  "This is impossible for real observations. Even two equal readings of 7 give a square sum of 98.",
  ["The pair is 5 and 9.","Both readings are 7.","No real pair fits."]);
ask("Allow a negative code","Two codes have sum 4 and sum of squares 40. Give them in increasing order.",
  pair,start(1,2,5),[-2,6],"A code can be below zero even for a positive original observation.",
  "Their product is ~(4^2-40)/2=-12~. The quadratic is ~z^2-4z-12=0~.",
  "The factors are ~(z+2)(z-6)~. The codes are ~-2~ and 6. Check ~4+36=40~.","ordered");

section("Exit check",undefined,8,[28,29,30],
  "Identify the direction of coding. Use all signs for the location, an absolute factor for standard deviation and a squared factor for variance. For unknown readings, verify every condition against the original data.",
  ["A final direction check","If ~u=(12-x)/2~, then ~x=12-2u~. A coded mean of 3 gives original mean 6. A coded standard deviation of 1.5 gives original standard deviation 3."]);
ask("A reversed measurement","A device reports ~u=(30-x)/4~. The codes have mean 2.5 and variance 9. Give the original mean and standard deviation in order.",
  reverse,start(4,3,20),[20,12],"Take a square root before scaling the standard deviation.",
  "Solve for x to obtain ~x=30-4u~. The mean is ~30-4(2.5)=20~.",
  "The coded SD is 3. Multiply by 4 to obtain the original SD of 12.","ordered");
ask("Two origins and a missing entry","A list has ~\\sum(x-10)=30~ and ~\\sum(x-15)=-10~. All but one observation sum to 94. Give the list size and the missing observation in order.",
  origins,start(8,3,5),[8,16],"Use the two sums to get the full count.",
  "The number of readings is ~[30-(-10)]/5=8~. Their total is ~8(10)+30=110~.",
  "The missing observation is ~110-94=16~. Check ~110-8(15)=-10~.","ordered");
ask("Decode the missing pair","Two codes have sum 12 and square sum 80. The original readings satisfy ~x=20-2u~. Give the original readings in increasing order.",
  pair,start(4,2,2),[4,12],"Find the codes first. Their order reverses on decoding.",
  "The product is ~(144-80)/2=32~. The equation ~z^2-12z+32=0~ gives codes 4 and 8.",
  "Decode to 12 and 4 respectively. The smaller original reading is 4, so report 4 and 12.","ordered");

export const s1CodingDeck=assemble(advancedLessons.find(l=>l.id==="s1Coding")!,groups,cards,{model:translate,seed:start(15,2,0)},{
  hook:"Two assistants subtract different starting values from the same list. Could their totals reveal how many records they used?",
  objective:"Restore means and spreads after a change of scale and recover missing counts or readings using independent totals.",
  success:"I can invert a code, handle a negative multiplier and verify two recovered observations in both moment equations.",
  codes:"9709 S1 · 5.1 Representation of data · Coding and scale",
  homework:"Ten records give ~\\sum(x-18)=35~. Find their mean and the total of ~x-25~. The codes ~u=(x-18)/5~ have SD 1.4. Find the original SD. In a separate sample two codes sum to 16 and their squares sum to 146. Recover them and decode with the same rule.",
  examples,notes:[
    ["Origin","For ~u=x-a~, restore a to the mean and ~na~ to the sum."],
    ["Scale","For ~x=a+bu~ use ~\\bar x=a+b\\bar u~ and ~\\sigma_x=|b|\\sigma_u~."],
    ["Direction","A negative multiplier swaps the low and high ends when you reorder."],
    ["Two origins","Each reading adds the same difference to the two sums. Check that the computed count is a positive integer."],
    ["Two readings","Use both ~u+v~ and ~u^2+v^2~. Recover the product, solve the quadratic and check the required order."]
  ]
});
