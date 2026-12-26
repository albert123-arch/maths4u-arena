import {additionalLessons} from "./public-additional-lessons";
import type {AmDataModelsModel} from "./public-am-data-models-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<AmDataModelsModel>();
const reciprocal="amReciprocalFit",power="amPowerFit",growth="amGrowthFit",square="amSquareFit";
const table=(set:number,x:number,y:number,reverse=0,view=0,b=4,offset=0)=>[set,1,b,view,offset,x,y,reverse];
const logPlot=(set:number,x:number,y:number,base=0,reverse=0,view=0,b=4,offset=0)=>[...table(set,x,y,reverse,view,b,offset),base];

section("Build a calibration from readings",undefined,9,[1,2,3,5],
  "A calibration connects an input x to a reading y. Label the transformed columns X and Y. Use two distinct rows to find a line ~Y=mX+c~, then test a row you did not use. Substitute the axis definitions before predicting an original input or output.",
  ["Keep the rows together","Use ~X=1/x~ and ~Y=\\sqrt[3]{y}~ for readings ~(1,343)~, ~(2,125)~ and ~(4,64)~. The first and last points become ~(1,7)~ and ~(1/4,4)~. The gradient is ~3/(3/4)=4~ and the intercept is 3. The middle row gives ~Y=4(1/2)+3=5~, so ~y=125~ as observed. The model is ~y=(4/x+3)^3~."]);
ask("One pair in two systems","A sensor gives ~y=64~ at ~x=3~. Its calibration uses ~X=1/x~ and ~Y=\\sqrt[3]{y}~. Give the plotted coordinates X then Y.",reciprocal,table(1,3,64),["1/3",4],
  "Take the reciprocal of the input and the cube root of the reading.","The horizontal coordinate is ~X=1/3~. Since ~4^3=64~, the vertical coordinate is 4.",
  "The point is ~(1/3,4)~. A row containing ~(3,4)~ would mix the two coordinate systems.","ordered");
ask("Fit the two end readings","The original readings are ~(1,512)~, ~(2,125)~, ~(3,64)~ and ~(6,27)~. Fit ~Y=mX+c~ using the first and last rows with ~X=1/x~ and ~Y=\\sqrt[3]{y}~. Find m then c.",reciprocal,table(1,2,125,0,1),[6,2],
  "The first transformed point is farther right on the plot than the last.","The chosen points are ~(1,8)~ and ~(1/6,3)~. Thus ~m=(8-3)/(1-1/6)=6~.",
  "From ~8=6(1)+c~ we obtain ~c=2~. At ~x=2~ the line gives ~Y=5~, matching ~y=125~.","ordered");
ask("Return to the sensor reading","Use the calibration ~\\sqrt[3]{y}=6/x+2~ to estimate the original reading at ~x=4~. Give the exact value.",reciprocal,table(1,4,64,0,1),"343/8",
  "The line first gives a cube root. Undo it before entering your estimate.","At ~x=4~ the transformed height is ~6/4+2=7/2~.",
  "Cube the whole result to obtain ~y=(7/2)^3=343/8~. The input lies between the measured inputs 3 and 6.");
ask("A rising output with a falling line","A calibration using ~X=1/x~ and ~Y=\\sqrt[3]{y}~ includes original readings ~(1,1)~ and ~(4,343)~. Which model fits both?",reciprocal,table(2,2,125,0,1,3),"~y=(9-8/x)^3~",
  "An increase in the positive input makes its reciprocal smaller.","The transformed readings are ~(1,1)~ and ~(1/4,7)~. Their gradient is ~6/(-3/4)=-8~. The intercept is ~1-(-8)=9~.",
  "Hence ~\\sqrt[3]{y}=9-8/x~ and ~y=(9-8/x)^3~. The original output rises because the horizontal variable decreases.",
  ["~y=(9+8/x)^3~","~y=9-8/x~","~y=(9-8/x)^3~","~y=(8-9/x)^3~"]);
ask("Recover the input","A line fitted to a reciprocal calibration gives ~Y=6X-1~, with ~X=1/x~ and ~Y=\\sqrt[3]{y}~. Which positive input gives ~y=1~?",reciprocal,table(3,3,1,1,1),3,
  "Transform the requested output, solve for X, then take the reciprocal.","The target has ~Y=1~, so ~1=6X-1~ and ~X=1/3~.",
  "The original input is ~x=1/X=3~. Substituting gives ~(6/3-1)^3=1~.");

section("Use ratios to identify a power law",undefined,11,[6,7,10],
  "For positive readings satisfying ~y=Ax^n~, take logs of both coordinates in a common base. The slope n is the logarithm of the output ratio divided by the logarithm of the input ratio. Find A using one original reading and verify the result with a different row.",
  ["Identify an exponent from a change of scale","The readings ~(2,40)~ and ~(6,360)~ give an input ratio of 3 and an output ratio of 9. For a power law, ~3^n=9~, so ~n=2~. Using ~40=A(2^2)~ gives ~A=10~. The predicted reading at ~x=4~ is 160. Compare it with a separate measurement before accepting the model."]);
ask("Read the exponent from two ratios","An instrument gives 12 at ~x=2~ and 192 at ~x=8~. Assume ~y=Ax^n~. Find n.",power,[1,2,4,1,0,4,48,0,0],2,
  "Divide the equations to remove A. Check your answer on base-2 log axes.","The input ratio is ~8/2=4~ and the output ratio is ~192/12=16~. Thus ~4^n=16~.",
  "Hence ~n=2~. Equivalently, the rise on base-2 log axes is 4 and the run is 2.");
ask("Interpolate on the original scale","For ~y=Ax^2~, the measured pairs are ~(1,3)~, ~(2,12)~, ~(4,48)~ and ~(8,192)~. Estimate y at ~x=5~.",power,logPlot(1,5,75,1),75,
  "Use the first reading to recover the multiplier. The original curve is quadratic.","At ~x=1~ we have ~3=A(1)^2~, so ~A=3~. The other three readings also satisfy ~y=3x^2~.",
  "At ~x=5~ the estimate is ~3(5^2)=75~. This is interpolation because 5 lies within the observed input range.");
ask("A check in original units","A power model fitted through the first and last readings predicts ~y=3x^2~. At ~x=4~ a new reading is 60. Find observed y minus predicted y in the original units.",power,logPlot(1,4,60,0,0,2,4,25),12,
  "Use the original model here. A vertical gap in log coordinates would answer a different question.","The predicted reading is ~3\\times4^2=48~.",
  "The difference is ~60-48=12~ original units. The positive sign indicates that the observation is above the prediction.");
ask("Identify an inverse relation","A table contains ~(1,64)~, ~(2,32)~, ~(4,16)~ and ~(8,8)~. For ~Y=\\log_2 y~ against ~X=\\log_2 x~, find the gradient then the vertical intercept.",power,logPlot(2,4,16,0,0,1),[-1,6],
  "The inputs double and the outputs halve. Check the two end rows on the changed axes.","The endpoints become ~(0,6)~ and ~(3,3)~. Thus ~m=(3-6)/(3-0)=-1~.",
  "The first transformed point gives ~c=6~. The equation ~Y=6-X~ corresponds to ~y=64/x~.","ordered");
ask("Estimate a missing input","Positive readings ~(1,4)~, ~(4,8)~, ~(9,12)~ and ~(16,16)~ follow a power law. Estimate x for an output of 10.",power,logPlot(3,6,10,0,1,1),"25/4",
  "Compare the first and last rows. A factor of 16 in x produces a factor of 4 in y.","On base-2 log axes the end rows are ~(0,2)~ and ~(4,4)~. The gradient is ~1/2~, giving ~y=4\\sqrt{x}~.",
  "From ~10=4\\sqrt{x}~ we obtain ~x=(10/4)^2=25/4~. This is between 4 and 9, as expected.");
ask("Go beyond the table","A power-law table gives the pairs ~(1,2)~, ~(2,16)~, ~(3,54)~ and ~(4,128)~. Use the model to estimate y at ~x=5~.",power,logPlot(4,5,128,0,0,1),250,
  "Use the ratio of outputs for the first two inputs to identify the exponent.","Doubling x from 1 to 2 multiplies y by 8, so ~2^n=8~ and ~n=3~. The first row gives ~A=2~.",
  "The estimate is ~2(5^3)=250~. It is an extrapolation because the largest observed input is 4.");

section("Fit growth and decay from time readings",undefined,12,[12,13,15,17],
  "If equal time intervals multiply the reading by the same factor, try ~y=Ar^x~. Put ~X=x~ and ~Y=\\ln y~ to obtain ~Y=(\\ln r)X+\\ln A~. Divide a change in the logged reading by the entire time interval. Keep full calculator precision until the requested output.",
  ["A multiplier over three hours","A sample gives 6 units at hour 0 and 48 at hour 3. The log gradient is ~\\ln(48/6)/3=\\ln2~. Thus the hourly multiplier is 2 and ~y=6\\times2^x~. The two-hour estimate is 24. A separate two-hour observation of 25 would be one unit above this prediction."]);
ask("Choose a plot from the readings","At times 0, 1, 2 and 3 hours the recorded amounts are 5, 10, 20 and 40. Which plot makes these four points collinear?",growth,logPlot(1,2,20,2),"~\\ln y~ against x",
  "The reading doubles every hour. The first time is zero.","Taking natural logs turns a doubling into a fixed increase of ~\\ln2~. The equation is ~\\ln y=\\ln5+x\\ln2~.",
  "Plot ~\\ln y~ vertically against x horizontally. A logarithm of the first time is undefined and the original readings have unequal differences.",
  ["y against x","~\\ln y~ against x","y against ~\\ln x~","~\\ln y~ against ~\\ln x~"]);
ask("Estimate between two times","An exponential model fits readings of 5 at hour 0 and 40 at hour 3. Estimate the reading at hour 2.5 to two decimal places.",growth,logPlot(1,2.5,20,2,0,1),"28.28",
  "Use the ratio over three hours to find the multiplier for one hour.","The three-hour factor is ~40/5=8~, so the hourly factor is ~8^{1/3}=2~. The model is ~y=5\\times2^x~.",
  "The estimate is ~5\\times2^{2.5}=20\\sqrt2=28.28427\\ldots~, giving 28.28 to two decimal places.","precision");
ask("Halving takes two hours","A quantity follows an exponential law. At times 0, 2, 4 and 6 hours it measures 96, 48, 24 and 12. Estimate the amount after 3 hours to two decimal places.",growth,logPlot(2,3,24,0,0,1),"33.94",
  "Measure the slope per hour on base-2 logarithmic axes. A two-hour interval gives a vertical drop of one.","The gradient is ~-1/2~ and the intercept is ~\\log_2 96~. Thus ~y=96\\times2^{-x/2}~.",
  "At ~x=3~, the prediction is ~96\\times2^{-3/2}=24\\sqrt2=33.9411\\ldots~, giving 33.94.","precision");
ask("When will it reach six?","An exponential decay model fitted to the readings ~(0,96)~, ~(2,48)~, ~(4,24)~ and ~(6,12)~ is ~y=96\\times2^{-x/2}~. At what time x is the predicted reading 6?",growth,logPlot(2,8,6,0,1,1),8,
  "Divide by the starting value and write the resulting ratio as a power of 2.","Since ~6/96=1/16=2^{-4}~, we need ~-x/2=-4~.",
  "Therefore ~x=8~. This lies beyond the last measurement, so it relies on the decay rate continuing.");
ask("Recover the multiplier","A culture gives 12, 18, 27 and 40.5 at times 0, 1, 2 and 3. For the model ~y=Ar^x~, find A then r.",growth,logPlot(3,2,27,2),[12,1.5],
  "Use the zero-time reading and compare consecutive ratios.","At ~x=0~ the output is A, hence ~A=12~. Each one-step ratio is ~18/12=27/18=40.5/27=3/2~.",
  "Thus ~r=3/2~. The line on a natural-log plot has gradient ~\\ln(3/2)~ and intercept ~\\ln12~.","ordered");
ask("An uneven prediction time","At hours 0, 2, 4 and 6 a signal measures 40, 50, 62.5 and 78.125. Estimate the signal at hour 5 using an exponential model. Give one decimal place.",growth,logPlot(4,5,50,2,0,1),"69.9",
  "Use the factor for two hours and the number of two-hour intervals in five hours.","The ratio is ~50/40=1.25~ every two hours. Thus ~\\ln y=\\ln40+\\frac{x}{2}\\ln1.25~.",
  "At ~x=5~, the reading is ~40(1.25)^{5/2}=69.8771\\ldots~, giving 69.9 to one decimal place.","precision");

section("Respect the model limits",undefined,10,[18,19,21],
  "Some sensors report a non-negative length y. If a straight line fits ~X=x~ and ~Y=y^2~, the predicted length is ~\\sqrt{mx+c}~. The line can extend to a negative Y even though the original length cannot. Always check the domain separately from the measured range.",
  ["A final real output","Two readings ~(0,6)~ and ~(10,4)~ become ~(0,36)~ and ~(10,16)~. The line is ~Y=36-2X~, so ~y=\\sqrt{36-2x}~. A reading at ~x=12~ is outside the measured range but still gives a real estimate. At ~x=19~ the line height is −2 and the model has no real length."]);
ask("Square the readings first","A non-negative length y is recorded as 1, 2, 3 and 4 at inputs 0, 3, 8 and 15. Find the gradient and intercept, in that order, of the straight line obtained by plotting ~y^2~ against x.",square,table(1,8,3,0,1),[1,1],
  "The vertical column contains the squares of the four lengths.","The transformed points are ~(0,1)~, ~(3,4)~, ~(8,9)~ and ~(15,16)~. The gradient is ~(16-1)/15=1~.",
  "The intercept at zero is 1. Hence ~Y=X+1~, giving ~y=\\sqrt{x+1}~.","ordered");
ask("Use a falling calibration","Readings ~(0,4)~, ~(7,3)~, ~(12,2)~ and ~(15,1)~ give a line on axes ~X=x~ and ~Y=y^2~. Choose the model's exact non-negative length at ~x=10~.",square,table(2,10,2,0,1),"~\\sqrt6~",
  "Fit the line in the squared values, then return to the length.","The transformed end points are ~(0,16)~ and ~(15,1)~. The line has gradient −1 and intercept 16.",
  "At ~x=10~, we get ~Y=16-10=6~, giving the length ~\\sqrt6~. The value 6 represents the square of the length.",
  ["~6~","~\\sqrt6~","~-\\sqrt6~","~5/2~"]);
ask("Set a target length","A straight line fits ~y^2~ against x for the readings ~(0,1)~, ~(4,3)~, ~(12,5)~ and ~(24,7)~. Find the input required for a length of 6.",square,table(3,12,6,1,1),17.5,
  "The desired point has a vertical coordinate of 36.","The transformed end points are ~(0,1)~ and ~(24,49)~, giving ~Y=2X+1~.",
  "Set ~36=2x+1~. Then ~x=35/2=17.5~, between the readings at inputs 12 and 24.");
ask("Where the line stops helping","A calibration obtained from non-negative lengths has ~y^2=16-x~. Its readings cover ~0\\le x\\le15~. What happens when ~x=18~?",square,table(2,18,1,0,1),"The line gives a negative square, so no real length is predicted.",
  "Check the sign of the predicted square before taking its root.","The transformed line gives ~Y=16-18=-2~. This cannot equal a real square.",
  "There is no real length at 18. The model reaches zero at ~x=16~, just beyond the measured range.",
  ["The length is −2.","The length is the square root of 2.","Every extrapolation gives a real length.","The line gives a negative square, so no real length is predicted."]);
ask("A possible range is wider than a table","The readings ~(2,1)~, ~(5,2)~, ~(10,3)~ and ~(17,4)~ fit a straight line for ~y^2~ against x. If x and y are non-negative, what is the least x the model allows?",square,table(4,1,0,0,1),1,
  "Find the intercept from the transformed readings and allow a zero length.","The transformed slope is ~(16-1)/(17-2)=1~. At ~x=2~ the height is 1, giving ~Y=X-1~.",
  "Require ~x-1\\ge0~, so ~x\\ge1~. At 1 the length is zero. This is a mathematical limit, outside the measured interval.");

section("Test an estimate against the evidence",undefined,11,[23,24,26,27],
  "A line through two chosen points will fit those two points exactly. Check the remaining readings. A vertical difference on log axes describes a ratio on the original scale. Keep full precision in the fitted constants and treat predictions outside the observed inputs as extrapolations.",
  ["A log gap is a ratio","At one input a fit predicts 20 units and a measurement gives 30. The difference in original units is 10. On a plot of ~\\lg y~ against x, the signed vertical gap is ~\\lg30-\\lg20=\\lg(3/2)~. An identical log gap at a prediction of 80 would mean a reading of 120, a difference of 40."]);
ask("Measure the gap on the plot","A model predicts 48 at a certain input. The actual reading is 60. On a plot using ~Y=\\log_2 y~, choose the exact value of observed Y minus fitted Y.",power,logPlot(1,4,60,0,0,2,4,25),"~\\log_2(5/4)~",
  "Subtract the two logarithms in the given order.","The signed gap is ~\\log_2 60-\\log_2 48~. By the quotient law this equals ~\\log_2(60/48)~.",
  "Reducing the ratio gives ~\\log_2(5/4)~. Taking the logarithm of the difference 12 would give a different value.",
  ["~12~","~\\log_2 12~","~\\log_2(5/4)~","~\\log_2(4/5)~"]);
ask("Change the fitted pair","The readings are ~(1,3)~, ~(2,12)~, ~(4,60)~ and ~(8,192)~. Use only rows 1 and 3 on a plot of ~\\log_2 y~ against ~\\log_2 x~. Find the gradient to two decimal places.",power,logPlot(1,4,60,0,0,1,3,25),"2.16",
  "Find the logarithm of each ratio. The horizontal ratio is 4, so the run is 2.","The rise is ~\\log_2(60/3)=\\log_2 20~. The gradient is ~\\log_2 20/2=2.160964\\ldots~.",
  "This gives 2.16. Rows 1 and 4 would give 2 exactly. Compare the other rows before deciding how well either line describes the data.","precision");
ask("Check a reciprocal estimate","Original pairs ~(1,729)~, ~(2,125)~, ~(4,27)~ and ~(8,8)~ are fitted using ~X=1/x~ and ~Y=\\sqrt[3]{y}~. Estimate x for the target ~y=64~.",reciprocal,table(4,2,64,1,1),"8/3",
  "Fit the transformed line and look for the horizontal coordinate at height 4.","The end rows give ~(1,9)~ and ~(1/8,2)~, so ~m=7/(7/8)=8~ and ~c=1~.",
  "At ~Y=4~ we have ~4=8X+1~, giving ~X=3/8~. The original input is ~x=8/3~, between 2 and 4.");
ask("Avoid early rounding","A model fitted to consecutive readings of 12 and 18 has ~\\ln y=\\ln12+x\\ln(3/2)~. Predict y at ~x=4~ using the full gradient. Give the answer to two decimal places.",growth,logPlot(3,4,27,2,0,1),"60.75",
  "Exponentiate before rounding. Use the original growth factor for an exact result.","The original model is ~y=12(3/2)^x~, so at 4 it gives ~12\\times81/16=60.75~.",
  "Rounding the gradient to 0.4 first would give ~12e^{1.6}\\approx59.44~. Retaining the full value gives 60.75.","precision");
ask("Which predictions need extrapolation?","An exponential model is fitted to times 0, 2, 4 and 6 hours. Select every time that requires extrapolation.",growth,logPlot(4,8,50,2,0,2),"7 hours|10 hours",
  "Compare each time with the entire measured interval, including both endpoints.","The observations span ~0\\le x\\le6~. The times 1 and 5 hours lie between observations.",
  "Both 7 and 10 hours lie beyond the last reading. Using the fitted pattern there assumes that it continues.",
  ["1 hour","5 hours","7 hours","10 hours"]);

section("Exit check",undefined,7,[28,29,30],
  "Write the axis rules, fit two rows, recover the original relation and estimate the requested variable. Check its scale, allowed values and position relative to the measured range.",
  ["Check an answer by substitution","A fitted rule is ~\\ln y=\\ln7+x\\ln2~. For a target of 56, solve ~x=\\ln(56/7)/\\ln2=3~. Substitution gives ~7\\times2^3=56~. The answer is an input, so it does not need another exponential."]);
ask("Exit · below the smallest input","An inverse power model fits ~(1,64)~, ~(2,32)~, ~(4,16)~ and ~(8,8)~. Estimate the output at ~x=1/2~.",power,logPlot(2,0.5,128),128,
  "Compare the effect of doubling x with the effect of halving it.","The log gradient is −1 because doubling x halves y. At ~x=1~ the multiplier is 64, giving ~y=64/x~.",
  "Thus ~y=64/(1/2)=128~. The input lies below the observed range, so this is an extrapolation.");
ask("Exit · estimate a time","An exponential model fits readings of 5, 10, 20 and 40 at hours 0, 1, 2 and 3. Estimate the time in hours when the reading reaches 60. Give two decimal places.",growth,logPlot(1,3,60,0,1,1),"3.58",
  "The hourly multiplier is 2. Solve for the exponent using logarithms.","The rule is ~y=5\\times2^x~. Setting ~y=60~ gives ~2^x=12~.",
  "Hence ~x=\\ln12/\\ln2=3.58496\\ldots~, giving 3.58 hours. This is beyond the three-hour observation period.","precision");
ask("Exit · fit and reverse","The original readings are ~(1,1)~, ~(2,125)~, ~(4,343)~ and ~(8,512)~. Fit ~Y=mX+c~ with ~X=1/x~ and ~Y=\\sqrt[3]{y}~. Give m, then c, then the original x for ~y=216~.",reciprocal,table(2,4,216,1,1),[-8,9,"8/3"],
  "Use the transformed end points to get the line. The requested reading has cube root 6.","The transformed points ~(1,1)~ and ~(1/8,8)~ give ~m=7/(-7/8)=-8~ and ~c=9~. The second row checks because ~9-8/2=5~.",
  "The target gives ~6=9-8X~, so ~X=3/8~ and the required input is ~x=8/3~. This lies between the readings for 125 and 343.","ordered");

export const amDataModelsDeck=assemble(additionalLessons[18],groups,cards,{model:reciprocal,seed:table(1,4,64)},{
  hook:"Four readings suggest a curve. Can two rows predict the other two, and how far beyond the measurements would you trust the prediction?",
  objective:"Transform data, determine constants from a straight line, test a further reading and estimate an original input or output.",
  success:"I can fit and check a line in consistent coordinates, undo the transformations and explain when an estimate is unreliable or impossible.",
  codes:"0606 · 7.4 · Data and predictions",
  homework:"Record a simulated signal of 80, 60, 45 and 33.75 units at times 0, 1, 2 and 3. Fit a line using time and log signal. Verify a third reading. Predict the signal at time 5 and the time it reaches 20. Explain the limitation shared by both predictions.",
  examples,notes:[
    ["Prepare the table","Keep original x and y beside transformed X and Y. Apply the same transformations to every row."],
    ["Fit the line","Find ~m=\\Delta Y/\\Delta X~ and ~c=Y_1-mX_1~. Test a different row before predicting."],
    ["Log models","For a power law take logs of both variables. For an exponential law take a log of the output only. Keep the base consistent."],
    ["Reverse the estimate","Transform the target y into Y. For ~m\\ne0~, solve ~X=(Y-c)/m~. Then recover the original x."],
    ["Reliability","Check signs and the model domain. A prediction outside the measured input range is an extrapolation, even if its value is real."]
  ]
});
