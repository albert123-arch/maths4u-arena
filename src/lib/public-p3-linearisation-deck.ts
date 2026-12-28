import {advancedLessons} from "./public-advanced-lessons";
import type {P3LinearisationModel} from "./public-p3-linearisation-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<P3LinearisationModel>();
const axes="p3ChooseAxes",power="p3PowerPlot",growth="p3ExpPlot",natural="p3NaturalPlot",fit="p3FitPlot";
const start=(...v:number[])=>[...v,0];


section("Choose the axes",undefined,10,[1,3,4],
  "Read ‘Y against X’ with Y vertical. Use ~\\log~ for base ten. For ~y=Ax^n~ with ~A,x>0~, plot ~\\log y~ against ~\\log x~. For ~y=Ab^x~ with ~A,b>0~, plot ~\\log y~ against x. Apply a logarithm only to a positive quantity.",
  ["Which scale straightens the data?","Take ~F=40r^{-2}~ for ~r>0~. Then ~\\log F=\\log40-2\\log r~. A tenfold increase in r moves one unit right and two down on these axes. The graph of ~\\log F~ against untransformed r is curved."]);
ask("Straighten a calibration curve","A sensor gives ~V=10s^{3/2}~ for ~s>0~. With ~\\log V~ vertical, which horizontal variable produces a straight line?",
  axes,start(5,4,0),"log s","Expand the logarithm of the product.",
  "Taking logs gives ~\\log V=1+\\tfrac32\\log s~.",
  "The changing term is proportional to ~\\log s~, so use that as the horizontal coordinate.",
  ["s","log s","s²","1/s"]);
ask("Recognise the input in the exponent","For ~P=7(1.08)^t~, which vertical quantity plotted against t gives an exact straight line?",
  axes,start(2,4,1),"log P","A power in the argument becomes a multiplier.",
  "Taking common logarithms gives ~\\log P=\\log 7+t\\log(1.08)~.",
  "The coefficient of t is constant. Use ~\\log P~ as the vertical quantity.",
  ["P","P²","log P","1/P"]);
ask("Enter one transformed point","The recorded pair is ~x=0.01,\\ y=1000~. Give its coordinates on a plot of ~\\log y~ against ~\\log x~, horizontal first.",
  axes,start(1,5,1),[-2,3],"Write both values as powers of ten.",
  "Since ~0.01=10^{-2}~, the horizontal coordinate is ~-2~.",
  "Since ~1000=10^3~, the vertical coordinate is 3. The plotted point is ~(-2,3)~.","ordered");
ask("Screen the samples","Which of the following ~(x,y)~ pairs can be placed on a plot of ~\\ln y~ against ~\\ln x~? Select all that apply.",
  axes,start(3,0,1),"(0.2, 4)|(1, 0.1)","Test the arguments, not the signs of their logarithms.",
  "Both original values must be strictly positive. A zero output and a negative input are excluded.",
  "The two valid pairs are ~(0.2,4)~ and ~(1,0.1)~. Values between zero and one give negative logarithms.",
  ["(0.2, 4)","(3, 0)","(−2, 5)","(1, 0.1)"]);
ask("A shifted input","For ~y=9(x-4)^{-2}~ on ~x>4~, the horizontal axis is ~\\ln(x-4)~. What is the gradient when ~\\ln y~ is vertical?",
  axes,start(4,0,1),-2,"Keep the whole bracket as a single factor.",
  "The transformed relation is ~\\ln y=\\ln9-2\\ln(x-4)~.",
  "The coefficient of the specified horizontal variable is ~-2~.");

section("Read a power law",undefined,11,[6,7,8,10],
  "Comparing ~\\log y=n\\log x+\\log A~ with ~Y=mX+c~ gives ~n=m~ and ~A=10^c~. The vertical intercept occurs at ~\\log x=0~, where ~x=1~. A negative intercept gives a positive coefficient below one.",
  ["Recover a bending law","A wire obeys ~D=AL^n~. A graph of ~\\log D~ against ~\\log L~ has gradient 3 and intercept ~-2~. Thus ~n=3~ and ~A=10^{-2}=0.01~. At ~L=5~, ~D=0.01(125)=1.25~."]);
ask("Recover both parameters","For ~y=Ax^n~, a graph of ~\\log y~ against ~\\log x~ has equation ~Y=1.5X+1~. Give A then n.",
  power,start(2,3,1),[10,"3/2"],"Identify which constant has been logged.",
  "The intercept is ~\\log A=1~, so ~A=10~.",
  "The gradient is the exponent itself, ~n=1.5=3/2~.","ordered");
ask("Where is the intercept?","The transformed line ~\\log y=2\\log x-1~ crosses the vertical axis. Give the original pair ~(x,y)~ there.",
  power,start(0,4,-1),[1,"1/10"],"On the vertical axis the horizontal logarithm is zero.",
  "Solve ~\\log x=0~ to get ~x=10^0=1~.",
  "Then ~\\log y=-1~, so ~y=10^{-1}=1/10~. The original point is ~(1,1/10)~.","ordered");
ask("A falling response","A response obeys ~\\log R=2-\\tfrac12\\log d~. Find R when ~d=16~.",
  power,start(4,-1,1),25,"Recover the power law before substituting.",
  "Exponentiating gives ~R=100d^{-1/2}=100/\\sqrt d~.",
  "At ~d=16~, divide 100 by 4 to get ~R=25~.");
ask("Compare two readings","A graph of ~\\ln T~ against ~\\ln L~ is a line of gradient ~3/2~. Find the factor by which T changes when L is multiplied by 9.",
  power,start(3,3,0),27,"Cancel the constant in the ratio.",
  "The power law is ~T=AL^{3/2}~. Divide the later value by the earlier one.",
  "The ratio is ~A(9L)^{3/2}/(AL^{3/2})=9^{3/2}=27~.");
ask("Reconstruct a missing intercept","A straight graph of ~\\log M~ against ~\\log r~ passes through ~(2,1)~ with gradient ~-1/2~. In ~M=Ar^n~, find A.",
  power,start(2,-1,1),100,"Use the transformed point to solve for c.",
  "Substitution gives ~1=(-1/2)(2)+c~, hence ~c=2~.",
  "This is ~\\log A~, so ~A=10^2=100~. At ~r=100~ the mass is 10, matching the point.");

section("Measure a repeated multiplier",undefined,10,[11,12,14,15],
  "Taking common logs in ~y=Ab^x~ gives ~\\log y=x\\log b+\\log A~. The slope m gives ~b=10^m~. A unit increase in x multiplies y by b. A negative slope indicates decay.",
  ["Undo both logarithms","Suppose ~\\log N=3-0.5t~. At zero, ~N=10^3=1000~. The multiplier per unit is ~10^{-1/2}~. After two units it has acted twice, so ~N=1000(10^{-1/2})^2=100~."]);
ask("Read two powers of ten","For ~y=Ab^x~, the fitted line is ~\\log y=1-x~. Give A then b.",
  growth,start(0,-4,1),[10,"1/10"],"Both intercept and slope need an inverse logarithm.",
  "The intercept 1 gives ~A=10^1=10~.",
  "The slope ~-1~ gives ~b=10^{-1}=1/10~. The model decreases as x increases.","ordered");
ask("A fractional gradient","A graph of ~\\log P~ against t has gradient 0.25. Find the one-unit multiplier for P to 3 decimal places.",
  growth,start(1,1,0),"1.778","One unit adds 0.25 to the logarithm.",
  "The multiplier b satisfies ~\\log b=0.25~.",
  "Hence ~b=10^{1/4}=1.778279\\ldots~, which rounds to ~1.778~.","precision");
ask("Cross the original unit level","The fitted line is ~\\log I=1-0.25d~. At what value of d is the original intensity one?",
  growth,start(3,-1,1),4,"What is the logarithm of one?",
  "Set ~\\log I=\\log 1=0~. This requires ~1-0.25d=0~.",
  "Solving gives ~d=4~. The original intensity is then ~10^0=1~.");
ask("Use a longer interval","On a plot of ~\\log S~ against h, the gradient is ~-0.75~. Find ~S(h+4)/S(h)~.",
  growth,start(-4,-3,1),"1/1000","Multiply the gradient by the elapsed time.",
  "The difference between the logarithms is ~4(-0.75)=-3~.",
  "This is the logarithm of the desired ratio. The ratio is ~10^{-3}=1/1000~.");
ask("Work backwards from a ratio","A positive exponential signal grows by a factor of 100 in eight seconds. What is the gradient of ~\\log S~ against time in seconds?",
  growth,start(-1,1,-1),"1/4","Use the logarithm of the overall multiplier as the rise.",
  "The rise is ~\\log(100)=2~ over a run of 8.",
  "Thus the gradient is ~2/8=1/4~. Raising the per-second multiplier to the eighth power gives 100.");

section("Recover a continuous rate",undefined,10,[16,18,20],
  "For ~Q=Ae^{kt}~, plotting ~\\ln Q~ against t gives ~\\ln Q=kt+\\ln A~. Here the slope is k. The one-unit multiplier is ~e^k~ and the initial amount is ~e^c~. Keep the time units used on the horizontal scale.",
  ["Separate a rate from a factor","Suppose ~\\ln Q=\\ln 90-0.2t~ with t in hours. Then ~Q=90e^{-0.2t}~. The continuous rate is ~-0.2~ per hour. After five hours the amount is ~90/e\\approx33.11~."]);
ask("Read the decay constant","The model ~Q=Ae^{kt}~ gives a line ~\\ln Q=1-0.75t~. Find the signed value of k.",
  natural,start(2,-3,1),"-3/4","The natural logarithm cancels the base e.",
  "Write ~\\ln Q=\\ln A+kt~.",
  "Matching coefficients gives ~k=-0.75=-3/4~. The multiplier would be ~e^{-0.75}~.");
ask("Read an initial stock","A graph of ~\\ln S~ against years has intercept ~\\ln 54~ and slope ~1/8~. How large is S at time zero?",
  natural,start(0,1,1),54,"Only the intercept remains at zero.",
  "At time zero, ~\\ln S=\\ln 54~.",
  "Apply the exponential to get ~S=54~. The rate does not affect this starting value.");
ask("Compare the amounts","The relation is ~\\ln Q=1+0.5t~. Find ~Q(3)/Q(1)~ to 3 decimal places.",
  natural,start(6,2,1),"2.718","Subtract the logarithms for the two readings.",
  "The change in ~\\ln Q~ is ~0.5(3-1)=1~.",
  "Thus the ratio is ~e^1=2.718281\\ldots~, which gives ~2.718~.","precision");
ask("Change the time unit","A line fitted to ~\\ln Q~ against minutes has slope ~-0.02~. Find its slope when the time variable is hours.",
  natural,start(3,-1,0),"-6/5","A one-hour step covers 60 minutes.",
  "With h in hours the time in minutes is ~60h~. Substitute this into ~\\ln Q=c-0.02t~.",
  "This gives ~\\ln Q=c-1.2h~, so the new slope is ~-1.2=-6/5~.");
ask("Read a target time","A cooling experiment gives ~\\ln D=\\ln 36-0.25t~, where D is a positive temperature difference. Find t when ~D=12~ to 3 decimal places.",
  natural,start(8,-1,1),"4.394","Subtract the target logarithm from the intercept.",
  "Rearranging gives ~0.25t=\\ln36-\\ln12=\\ln3~.",
  "Hence ~t=4\\ln3\\approx4.394449~. The required time is 4.394.","precision");

section("Rebuild a relationship from points",undefined,12,[21,22,24,26],
  "Read points from the fitted straight line on its labelled axes. Calculate ~m=(Y_2-Y_1)/(X_2-X_1)~ and ~c=Y_1-mX_1~. Recover the original quantities and test both points. Predictions far beyond the observed range depend on the model continuing to hold.",
  ["Identify the law from the labels","The points ~(1,3)~ and ~(3,2)~ on a plot of ~\\log H~ against ~\\log w~ give ~m=-1/2~ and ~c=3.5~. Thus ~H=10^{3.5}w^{-1/2}~. At ~w=10^3~ this gives ~10^2~, confirming the second point."]);
ask("A transformed pair","A plot of ~\\log y~ against ~\\log x~ passes through ~(-1,-1)~ and ~(1,3)~. For ~y=Ax^n~, give A then n.",
  fit,start(0,0,0),[10,2],"Use the difference in the plotted heights.",
  "The slope is ~4/2=2~, so ~n=2~. Substitution into ~3=2(1)+c~ gives ~c=1~.",
  "Recover ~A=10^1=10~. As a check, ~10(0.1)^2=0.1~, which gives the first point.","ordered");
ask("Same numbers, different axes","A straight graph of ~\\log y~ against x contains ~(-1,-1)~ and ~(1,3)~. For ~y=Ab^x~, give A then b.",
  fit,start(0,0,1),[10,100],"The horizontal input is already x.",
  "The slope is ~4/2=2~ and the intercept is ~3-2=1~.",
  "Now ~\\log b=2~ and ~\\log A=1~, so ~A=10~ and ~b=100~. At ~x=-1~, ~y=0.1~.","ordered");
ask("Fit two natural-log readings","A plot of ~\\ln Q~ against t contains ~(1,1)~ and ~(2,3)~. For ~Q=Ae^{kt}~, find A to 3 decimal places.",
  fit,start(1,3,2),"0.368","Extrapolate to zero on the transformed graph.",
  "The slope is ~2/1=2~. Using ~1=2(1)+c~ gives ~c=-1~.",
  "Thus ~A=e^{-1}=0.367879\\ldots~, or ~0.368~. With ~k=2~, the two logarithmic heights are 1 and 3.","precision");
ask("Predict at a fresh input","A calibration line for ~\\log F~ against ~\\log r~ contains ~(-2,3)~ and ~(2,1)~. Predict F at ~r=4~.",
  fit,start(1,1,0),50,"Use the points to obtain the exponent and coefficient.",
  "The slope is ~-2/4=-1/2~. Using ~1=(-1/2)(2)+c~ gives ~c=2~.",
  "Then ~F=100r^{-1/2}~, so ~F(4)=100/2=50~. The fitted range of r includes 4.");
ask("Reverse the axes","A graph of ~\\log x~ vertically against ~\\log y~ horizontally has equation ~\\log x=2\\log y-2~. Write the underlying law as ~y=Ax^n~. Give A then n.",
  fit,start(2,4,0),[10,"1/2"],"First make the logarithm of y the subject.",
  "Adding 2 and dividing by 2 gives ~\\log y=1+\\tfrac12\\log x~.",
  "Exponentiating gives ~y=10\\sqrt{x}~, so ~A=10~ and ~n=1/2~.","ordered");
ask("Start with untransformed data","For a power law ~T=AL^n~, the original pairs ~(L,T)~ are ~(1,6)~ and ~(4,48)~. Find the gradient of ~\\ln T~ against ~\\ln L~.",
  fit,start(1,0,0),"3/2","Form the differences after taking logarithms.",
  "The rise is ~\\ln(48/6)=\\ln8~. The run is ~\\ln(4/1)=\\ln4~.",
  "Since ~8=2^3~ and ~4=2^2~, the slope is ~3\\ln2/(2\\ln2)=3/2~. Indeed ~6(4^{3/2})=48~.");
ask("Test a fitted value","A log-log line ~\\log y=2\\log x+1~ was estimated for ~1\\le x\\le10~. At ~x=5~, the observed value is 275. Find the percentage by which it exceeds the predicted value.",
  fit,start(2,0,0),10,"Use the predicted value as the percentage base.",
  "The line corresponds to ~y=10x^2~. At 5 the prediction is 250.",
  "The excess is ~275-250=25~. Relative to the prediction this is ~100(25/250)=10~ per cent.");

section("Check the scale before reporting",undefined,7,[28,29,30],
  "Name the horizontal and vertical quantities, state the domain, and convert the intercept and gradient according to the model. Verify the result with an original observation.",
  ["Check a claim about decay","An experiment gives ~\\log I=2-0.5d~. A claim that I halves every unit confuses the slope with a multiplier. The actual one-unit multiplier is ~10^{-0.5}\\approx0.316~. Checking two units gives ~I(2)=10~ compared with ~I(0)=100~."]);
ask("Exit · choose a power","The graph ~\\ln v=\\ln 6-2\\ln u~ is fitted for ~u>0~. Find v at ~u=3~.",
  power,start(2,-4,1),"2/3","The horizontal quantity is a logarithm.",
  "The line gives ~v=6u^{-2}~ with positive input and output.",
  "Substitute ~u=3~ to obtain ~6/9=2/3~.");
ask("Exit · determine the base","A graph of ~\\log y~ against x passes through ~(0,-2)~ and ~(3,1)~. For ~y=Ab^x~, give A then b.",
  growth,start(4,4,-1),["1/100",10],"The slope is the logarithm of b.",
  "The slope is ~3/3=1~ and the intercept is ~-2~.",
  "Thus ~A=10^{-2}=1/100~ and ~b=10~. At 3 this gives 10, whose logarithm is 1.","ordered");
ask("Exit · transform a difference","A probe is modelled by ~T=18+Ae^{kt}~ with ~A>0~. A plot of ~\\ln(T-18)~ against t has intercept ~\\ln 32~ and gradient ~-0.5~. Find the original starting temperature.",
  natural,start(0,-2,1),50,"Identify what was logged and then restore the offset.",
  "The positive difference at zero is ~A=e^{\\ln32}=32~.",
  "Since the graph tracks the difference above 18, the original reading is ~18+32=50~. The logarithm is valid throughout the model.");

export const p3LinearisationDeck=assemble(advancedLessons.find(l=>l.id==="p3Linearisation")!,groups,cards,{model:axes,seed:start(6,5,0)},{
  hook:"Can the same two points describe a power law and an exponential law? Cover the axis labels, make a prediction, then uncover them.",
  objective:"Transform power and exponential relationships to straight lines, recover unknown constants and check predictions on the original scales.",
  success:"I can label the axes, check the domain, measure a slope and intercept and recover a law that matches the data.",
  codes:"9709 P3 · 3.2 Logarithmic and exponential functions · Linearisation",
  homework:"For ~P=Ar^n~, use the pairs ~(r,P)=(1,12),(9,4)~ to find both constants. Recover ~Q=Ab^t~ from ~\\log Q=2+0.5t~ and check at two units. A graph of ~\\ln(S-5)~ against t passes through ~(0,2),(4,0)~. Predict S at time 2 and state the restriction on S.",
  examples,notes:[
    ["Axes","For a power law take logs of both variables. For an exponential law keep the input scale."],
    ["Domain","Check the sign of every logarithm argument, including shifted variables."],
    ["Intercept","Undo the logarithm with the matching base."],
    ["Gradient","It can be a power, a logarithm of a multiplier or a continuous rate."],
    ["Verification","Substitute on the original scales and check whether the input is within the measured range."]
  ]
});
