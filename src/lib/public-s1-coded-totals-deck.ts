import {advancedLessons} from "./public-advanced-lessons";
import type {S1CodedTotalsModel} from "./public-s1-coded-totals-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<S1CodedTotalsModel>();
const offset="s1OffsetSquares",stretch="s1SignedStretch",shift="s1SecondOrigin",expand="s1CrossTerm",lines="s1CalibrationLines";
const start=(...v:number[])=>[...v,0];


section("Keep the coded mean",undefined,9,[1,2,4],
  "Put ~u=x-a~ to work with smaller numbers. Write ~D=\\sum u~ and ~E=\\sum u^2~. The mean is ~\\bar x=a+D/n~. Subtracting the same number from every reading preserves all distances from the mean, so ~\\sigma_x^2=E/n-(D/n)^2~. Use the population divisor n throughout.",
  ["A zero near the readings","Five lengths measured from a 70 mm mark give codes −2, 0, 1, 2, 4. Their sum is 5 and their square-sum is 25. The mean length is ~70+5/5=71~ mm. The variance is ~25/5-1^2=4~ square millimetres, so the SD is 2 mm."]);
ask("Retain the correction","Four readings have ~\\sum(x-10)=4~ and ~\\sum(x-10)^2=24~. Give their original mean and population variance in order.",
  offset,start(10,1,1),[11,5],"The coded mean is 1, so its square matters.",
  "The mean is ~10+4/4=11~. The coded mean square is ~24/4=6~.",
  "Subtract ~1^2~ from 6 to get variance 5. A shift only changes the location.","ordered");
ask("Below the chosen origin","For four temperatures the codes ~x-10~ sum to −4 and their squares sum to 28. Give the mean temperature and variance, in order.",
  offset,start(10,2,0),[9,6],"The sign matters for the mean and disappears on squaring.",
  "The coded mean is ~-4/4=-1~. Restore the mean as ~10-1=9~.",
  "The population variance is ~28/4-(-1)^2=6~.","ordered");
ask("When is the shortcut valid?","A student divides the sum of squared codes by n and calls it the variance. Under which condition is this exact for codes ~x-a~?",
  offset,start(12,3,1),"The codes sum to zero.","Identify the term omitted from the variance formula.",
  "The omitted term is ~(\\sum u/n)^2~. A real square vanishes precisely when its base is zero.",
  "Since n is positive, the code sum must vanish. Having a zero code or an even sample size is insufficient.",
  ["One code is zero.","The sample size is even.","The codes sum to zero."]);
ask("Find the missing square-sum","Eight masses have mean 33 g and SD 2 g. Find ~\\sum(x-30)^2~ when x is measured in grams.",
  offset,start(9,3,1),104,"First find the coded mean and variance.",
  "The codes have mean 3 and variance 4. The mean of their squares is ~4+3^2=13~.",
  "Multiply by the count. The requested total is ~8(13)=104~.");
ask("Measure the error","For 25 readings, ~\\sum(x-80)=35~. By how much does the mean squared code exceed the population variance?",
  offset,start(13,1,0),1.96,"Only the signed total and count are needed.",
  "The difference is the square of the coded mean.",
  "It is ~(35/25)^2=(7/5)^2=49/25=1.96~.");

section("Undo a change of scale",undefined,10,[6,7,8,10],
  "Start by writing the original reading as ~x=a+bu~ with ~b\\ne0~. The mean is ~a+b\\bar u~. Each deviation is multiplied by b. The variance is multiplied by ~b^2~ and the SD by ~|b|~. A negative scale reverses order, so the two quartiles exchange roles.",
  ["A reversed scale","Codes of mean 2 and variance 9 give readings ~x=50-4u~. The mean is 42. Multiplying variance by 16 gives 144. The SD is 12 in the original units. A code of 3 maps to 38, below the restored mean."]);
ask("Restore a measure of spread","Four codes have sum 4 and square-sum 24. For ~x=20+3u~, find the original mean and variance in order.",
  stretch,start(3,1,0),[23,45],"Recover the coded variance before multiplying.",
  "The coded mean is 1 and variance is ~24/4-1=5~.",
  "The mean of x is ~20+3(1)=23~ and the variance is ~3^2(5)=45~.","ordered");
ask("Decode a decreasing instrument","The code is ~u=(20-x)/4~. It has mean 2 and SD 2. Find the mean and SD of x in order.",
  stretch,start(4,3,1),[12,8],"Multiply through by four and isolate x.",
  "The inverse rule is ~x=20-4u~. The restored mean is ~20-4(2)=12~.",
  "Multiply the coded SD by ~|-4|~. The original SD is 8.","ordered");
ask("Track two quartiles","Codes have lower and upper quartiles −2 and 5. The original values obey ~x=20-3u~. Give the lower quartile, upper quartile and IQR of x in order.",
  stretch,start(3,1,1),[5,26,21],"The larger code becomes the smaller reading.",
  "The lower quartile comes from 5 and equals ~20-15=5~. The upper comes from −2 and equals ~20+6=26~.",
  "The IQR is ~26-5=21~, three times the code IQR of 7.","ordered");
ask("Encode in the forward direction","Lengths in millimetres have variance 54. A device records ~u=(x-120)/3~. Find the variance of the device readings.",
  stretch,start(3,2,0),6,"Here the given variance is in the original scale.",
  "Subtracting 120 does not change the variance. Dividing every deviation by 3 divides every squared deviation by 9.",
  "The coded variance is ~54/9=6~.");
ask("Check a negative scale","A non-constant sample is transformed by ~y=6-2x~. Select every statement that must hold.",
  stretch,start(2,3,1),"The range doubles.|The variance quadruples.|The SD doubles.","Separate changes of order from changes of distance.",
  "Every distance is multiplied by 2, so the range and SD double. The average of squared deviations is multiplied by 4.",
  "The smallest input gives the largest output. The mean obeys ~\\bar y=6-2\\bar x~ and need not double.",
  ["The range doubles.","The mean doubles.","The variance quadruples.","The SD doubles.","The minimum maps to the minimum."]);

section("Move to a second origin",undefined,11,[11,12,14,15],
  "Use ~D_c=\\sum(x-c)~ and ~E_c=\\sum(x-c)^2~. If the new origin is ~d=c+h~, each new code is the old code minus h. Summing and expanding gives ~D_d=D_c-nh~ and ~E_d=E_c-2hD_c+nh^2~. Use a signed h even when moving left.",
  ["Move the origin down","For six readings, ~D_{30}=12~ and ~E_{30}=54~. Move to 28, so ~h=-2~. The new sum is ~12+12=24~ and the new square-sum is ~54+48+24=126~. The variance is 5 from either origin, since ~54/6-4=126/6-16~."]);
ask("Move three units right","Four readings have ~D_{10}=4~ and ~E_{10}=24~. Give ~D_{13}~ and ~E_{13}~ in order.",
  shift,start(3,1,0),[-8,36],"Each code falls by three.",
  "The new sum is ~4-4(3)=-8~.",
  "The square-sum is ~24-2(3)(4)+4(9)=36~. The variance remains ~36/4-(-2)^2=5~.","ordered");
ask("A shift with two negative signs","Four readings have ~D_{10}=-4~ and ~E_{10}=28~. Find ~E_8~.",
  shift,start(-2,2,0),28,"Write the middle term before evaluating its sign.",
  "The shift is ~h=8-10=-2~. The middle term is ~-2(-2)(-4)=-16~.",
  "Hence ~E_8=28-16+4(4)=28~. The two origins are equally far from the mean 9.");
ask("Find the shift from the totals","For nine observations ~D_c=18~ and ~D_d=-27~. Find the signed shift ~d-c~.",
  shift,start(5,3,1),5,"Every code has changed by the same amount.",
  "The total falls by ~18-(-27)=45~. The change in the origin has the opposite sign to the change in each code.",
  "The new origin is higher by ~45/9=5~, so ~d-c=5~.");
ask("Choose the best origin","For four readings ~D_{10}=8~ and ~E_{10}=32~. Give the origin that minimises the square-sum and that minimum, in order.",
  shift,start(2,3,0),[12,16],"Set the new code sum to zero.",
  "The mean is ~10+8/4=12~. This is the best origin because any displacement adds four times its squared distance from the mean.",
  "Moving by 2 gives ~32-2(2)(8)+4(4)=16~.","ordered");
ask("Find the matching origin","For four readings ~D_{10}=4~ and ~E_{10}=24~. Which origin other than 10 gives the same square-sum of 24?",
  shift,start(2,1,0),12,"Equate the shifted square-sum to its old value.",
  "Solve ~24-8h+4h^2=24~. This gives ~4h(h-2)=0~.",
  "The non-zero shift is 2. The other origin is ~10+2=12~, reflected across the mean 11.");

section("Rebuild both original totals",undefined,11,[16,17,19],
  "When ~x=a+bu~, add the terms of the identity ~x^2=a^2+2abu+b^2u^2~ over the whole sample. This gives ~\\sum x=na+bD~ and ~\\sum x^2=na^2+2abD+b^2E~. The cross term can add or subtract. Verify the result using the independently restored variance.",
  ["A three-part total","Five codes have sum −5 and square-sum 15. With ~x=8+2u~, the first total is ~40-10=30~. The square-sum is ~320-160+60=220~. This gives mean 6 and variance ~220/5-36=8~, four times the coded variance."]);
ask("Add all three terms","Four codes have sum 4 and square-sum 24. For ~x=5+3u~, give the sum and square-sum of x in order.",
  expand,start(5,1,3),[32,436],"The constant contributes once per observation.",
  "The first total is ~4(5)+3(4)=32~.",
  "The square-sum is ~4(25)+2(5)(3)(4)+9(24)=100+120+216=436~.","ordered");
ask("Retain a negative cross term","Four codes have sum 8 and square-sum 32. Restore ~x=10-2u~. Find the original square-sum.",
  expand,start(10,3,2),208,"Evaluate the mixed term with the signed multiplier.",
  "The three terms are ~4(100)=400~, ~2(10)(-2)(8)=-320~ and ~4(32)=128~.",
  "Their sum is 208. Check that the restored mean is 6 and variance is ~208/4-36=16~.");
ask("Explain a discrepancy","A calculation for ~x=7+3u~ uses only ~49n+9\\sum u^2~ for the square-sum. The codes sum to −6. Find the signed correction to add to that calculation.",
  expand,start(7,2,3),-252,"The missing contribution is linear in the signed code sum.",
  "The middle term in each square is ~2(7)(3)u=42u~.",
  "Summing gives ~42(-6)=-252~. The incomplete result is too large by 252.");
ask("Reverse the expansion","Four original readings satisfy ~x=4-2u~, ~\\sum x=24~ and ~\\sum x^2=240~. Give ~\\sum u~ and ~\\sum u^2~ in order.",
  expand,start(4,2,2),[-4,28],"Use the first total to recover the cross term.",
  "The linear relation ~24=16-2D~ gives ~D=-4~.",
  "The square-sum gives ~240=64-16(-4)+4E~. Hence ~4E=112~ and ~E=28~.","ordered");
ask("When is there no middle term?","For ~x=a+bu~ with non-zero b, which conditions each guarantee that the cross term in the restored square-sum vanishes? Select all that apply.",
  expand,start(0,1,3),"The offset is zero.|The coded mean is zero.","Factor the mixed contribution.",
  "The term is ~2ab\\sum u~. It vanishes when ~a=0~ or ~\\sum u=0~.",
  "An even count guarantees neither condition. Identical non-zero codes have zero SD but a non-zero sum.",
  ["The offset is zero.","There are an even number of values.","The coded mean is zero.","The coded SD is zero."]);

section("Determine a calibration",undefined,12,[21,22,24,26],
  "A calibration ~y=pu+q~ maps the point ~(\\bar u,\\bar y)~ onto its line. For positive input SD, ~|p|=\\sigma_y/\\sigma_u~. Use both possible signs unless an order condition or a known pair decides between them. Each possible slope gives ~q=\\bar y-p\\bar u~.",
  ["Choose the decreasing branch","The input has mean 7 and SD 2. The output has mean 19 and SD 6. The slope has magnitude 3. A decreasing rule has slope −3 and intercept ~19+21=40~. Verify ~-3(7)+40=19~ and ~3(2)=6~."]);
ask("Find the two possible slopes","A calibration maps inputs of SD 2 to outputs of SD 8. Give both possible slopes in increasing order.",
  lines,start(4,3,0),[-4,4],"Divide the two standard deviations.",
  "An affine calibration gives ~8=|p|(2)~. Thus ~|p|=4~.",
  "Both ~p=-4~ and ~p=4~ are possible. An SD cannot identify the direction.","ordered");
ask("Use the direction","Input mean and SD are 7 and 2. Output mean and SD are 18 and 6. The calibration is decreasing. Give its slope and intercept in order.",
  lines,start(3,3,1),[-3,39],"The sign comes from the word decreasing.",
  "The slope is ~-6/2=-3~. Substitute the means into ~18=-3(7)+q~.",
  "Thus ~q=39~. The output SD is ~|-3|(2)=6~, as required.","ordered");
ask("Two possible intercepts","A line maps a sample with mean 6 and variance 5 to one with mean 18 and variance 20. Give all possible intercepts in increasing order.",
  lines,start(2,1,0),[6,30],"Take the square root of the variance ratio.",
  "The slope satisfies ~p^2=20/5=4~. For ~p=2~, the intercept is ~18-12=6~.",
  "For ~p=-2~, the intercept is ~18+12=30~. Both rules meet the two conditions.","ordered");
ask("A point off the centre","The input has mean 4 and variance 6. The output has mean 18 and variance 54. Input 6 is known to give output 12. Give the slope and intercept in order.",
  lines,start(3,2,1),[-3,30],"Use the point formed by the means together with the known pair.",
  "The slope through ~(4,18)~ and ~(6,12)~ is ~-6/2=-3~. This agrees with the squared slope ~54/6=9~.",
  "The intercept is ~18-(-3)(4)=30~. Check that ~-3(6)+30=12~.","ordered");
ask("A redundant observation","Two linear calibrations have the same output mean and SD for a given non-constant input sample. The two possible slopes are opposite and non-zero. Which extra fact always selects one?",
  lines,start(2,1,1),"An output at an input different from the mean","The lines meet at the mean pair only.",
  "Both lines give the same output at the input mean. The variance also agrees because the squared slopes agree.",
  "Away from their common point, the lines have different heights. One known output there decides which line fits.",
  ["The output at the input mean","The output variance","An output at an input different from the mean"]);
ask("Detect an impossible request","A constant input sample is to be mapped by ~y=pu+q~ to a sample with SD 5. How many real pairs of coefficients can do this?",
  lines,start(1,3,0),0,"Every identical input gives an identical output.",
  "The input SD is zero, so the output SD must be ~|p|(0)=0~ for every finite real p.",
  "No such rule can produce SD 5. The number of pairs is zero.");
ask("Fix an increasing calibration","The input mean is 6 and its variance is 5. The target mean is 18 and variance is 125. An increasing linear rule is required. What is its output at input 8?",
  lines,start(5,1,0),28,"Compare 8 with the input mean.",
  "The positive slope is ~\\sqrt{125/5}=5~. The line passes through ~(6,18)~.",
  "At input 8 the change from 6 is 2. The output is ~18+5(2)=28~.");

section("Verify on the original scale",undefined,7,[28,29,30],
  "Use two checks when possible. Restoring both raw totals should give the same variance as scaling the coded variance. A change of origin must leave variance unchanged. A direction statement must agree with the sign of the multiplier.",
  ["A total and a variance","Four codes have sum 8 and square-sum 20. With ~x=6-2u~, the new sum is 8 and square-sum is ~144-192+80=32~. Hence the variance is ~32/4-2^2=4~. Scaling the coded variance ~20/4-4=1~ by 4 confirms it."]);
ask("Re-centre and check","Four readings have ~D_{10}=-4~ and ~E_{10}=28~. Give the new sum, new square-sum and variance when the origin is moved to 11, in order.",
  shift,start(1,2,1),[-8,40,6],"Use a shift of one and keep the negative original sum.",
  "The new sum is ~-4-4=-8~. The new square-sum is ~28-2(-4)+4=40~.",
  "The variance is ~40/4-(-8/4)^2=6~, unchanged from ~28/4-1~.","ordered");
ask("Recover the original moments","Four codes have sum 4 and square-sum 24. The readings are ~x=8-2u~. Give their sum, square-sum and variance in order.",
  expand,start(8,1,2),[24,224,20],"Compute the original moments before checking with the variance multiplier.",
  "The sum is ~32-8=24~. The square-sum is ~256-128+96=224~.",
  "The variance is ~224/4-6^2=20~. This equals four times the coded variance 5.","ordered");
ask("A final direction test","A sample has mean 7 and SD 2. Its calibrated mean and SD are 18 and 4. Input 9 maps to an output above 18. Give the slope, intercept and output at 9, in order.",
  lines,start(2,3,0),[2,4,22],"Decide the sign before finding the intercept.",
  "The magnitude is ~4/2=2~. Input 9 is above the mean and its output is also above the mean, so the slope is positive.",
  "The intercept is ~18-2(7)=4~. The output at 9 is ~2(9)+4=22~.","ordered");

export const s1CodedTotalsDeck=assemble(advancedLessons.find(l=>l.id==="s1CodedTotals")!,groups,cards,{model:shift,seed:start(3,1,0)},{
  hook:"Can two instruments agree on a mean and an SD yet send the same high reading in opposite directions?",
  objective:"Restore population statistics and raw totals from coded values, change an origin and determine an unknown calibration.",
  success:"I can justify the sign of a scale, include the cross term and check an answer using a second origin or the variance ratio.",
  codes:"9709 S1 · 5.1 Representation of data · Coded totals and scale",
  homework:"For five values, the codes u have sum 10 and square-sum 30. For x equal to 12 minus 3u find the mean and variance. Restore both raw totals and verify the variance. For a separate affine rule mapping the same inputs to mean 14 and SD twice the input SD, find both possible slopes and intercepts.",
  examples,notes:[
    ["Translation","A shift preserves variance. Retain the square of the coded mean in the calculation."],
    ["Scale","Variance scales by the squared multiplier and SD by its absolute value."],
    ["New origin","A shift h subtracts nh from the coded sum. Expand the squared codes as well."],
    ["Raw totals","For ~x=a+bu~, the mixed contribution to the square-sum is ~2ab\\sum u~."],
    ["Calibration","Both slope signs may work. An observed pair away from the mean can determine the sign."]
  ]
});
