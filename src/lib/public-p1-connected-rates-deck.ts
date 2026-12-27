import {advancedLessons} from "./public-advanced-lessons";
import type {P1TimeRatesModel} from "./public-p1-connected-rates-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<P1TimeRatesModel>();
const feed="p1NetFeed",outline="p1ExpandingOutline",recover="p1RecoverInput",arm="p1RigidArm",step="p1ShortIncrement";
const start=(...v:number[])=>[...v,0];


section("Put the rates on one clock",undefined,9,[1,2,4],
  "A rate tells you which quantity changes and what it changes with respect to. Choose a positive direction. Convert all the rates to the same units before combining them. For a strip of fixed width w, area ~A=wl~ and length l vary with time. Differentiating gives ~dA/dt=w\\,dl/dt~.",
  ["Measure the loss as well","A strip is 8 cm wide. A machine adds 180 cm² per minute and removes 4 cm² per second. The net area rate is ~180/60-4=-1~ cm²/s. From ~A=8l~, the length rate is ~-1/8~ cm/s. The strip is getting shorter."]);
ask("A growing ribbon","A ribbon 4 cm wide gains 300 cm² per minute and loses 2 cm² per second. Give its net area rate in cm²/s and then its length rate in cm/s.",
  feed,start(10,2,2),[3,"3/4"],"Convert the gain before subtracting the loss.",
  "Each second the machine adds ~300/60=5~ cm² and removes 2 cm². The net area rate is ~5-2=3~ cm²/s.",
  "The width is fixed. From ~A=4l~, ~dl/dt=(dA/dt)/4=3/4~ cm/s.","ordered");
ask("A signed decrease","A 6 cm wide strip gains 90 cm² per minute while 4 cm² per second is cut off. Find its signed length rate in cm/s.",
  feed,start(3,3,4),"-5/12","Take addition as positive. Keep the sign when you divide by the width.",
  "The area rate is ~90/60-4=-5/2~ cm²/s.",
  "The length changes at ~(-5/2)/6=-5/12~ cm/s, so the strip shrinks.");
ask("Hold the length steady","A cutter takes 5 cm² per second from a strip of constant width 3 cm. What feed in cm² per minute will hold its length constant?",
  feed,start(6,1,5),300,"For steady length the two area rates must balance.",
  "Since ~A=3l~, a zero length rate requires zero net area rate. The incoming material must replace 5 cm² each second.",
  "One minute needs ~60\\times5=300~ cm². The required feed is 300 cm²/min.");
ask("Set a target speed","A strip 8 cm wide must lengthen at 0.25 cm/s while a cutter removes 3 cm²/s. What area must the feeder add each minute in cm²?",
  feed,start(4,4,3),300,"First find the required net area gain.",
  "The required net area rate is ~8\\times0.25=2~ cm²/s. Add the loss back to obtain a feed of ~2+3=5~ cm²/s.",
  "The amount added in a minute at this rate is ~5\\times60=300~ cm².");
ask("Double the width","A 3 cm wide strip and a 6 cm wide strip each gain 240 cm²/min and lose 1 cm²/s. Select every true statement.",
  feed,start(8,1,1),"Both gain 3 cm²/s overall.|The wider strip lengthens at 0.5 cm/s.",
  "Separate the common area rate from the two different length rates.",
  "Both strips gain ~240/60-1=3~ cm²/s overall.",
  "The length rates are ~3/3=1~ and ~3/6=0.5~ cm/s. Doubling the width halves the length rate.",
  ["Both gain 3 cm²/s overall.","The wider strip lengthens at 0.5 cm/s.","The narrower strip lengthens at 3 cm/s.","Both lengthen at the same rate."]);

section("Connect size to area or perimeter",undefined,10,[6,7,9],
  "Write the changing output as a function of the measured input. For ~A=f(x)~, the chain rule gives ~dA/dt=f'(x)\\,dx/dt~. Substitute the current size after differentiating. A diameter D changes twice as fast as the radius. Keep the factor ~\\pi~ when computing a circular area or perimeter.",
  ["Two descriptions of a disc","A radius of 3 cm grows at 0.5 cm/s. With ~A=\\pi r^2~, the rate is ~2\\pi(3)(0.5)=3\\pi~ cm²/s. The diameter is 6 cm and grows at 1 cm/s. Using ~A=\\pi D^2/4~ gives ~\\pi(6)(1)/2=3\\pi~ cm²/s again."]);
ask("Track the radius","A circular patch has radius 5 cm growing at 1.5 cm/s. Its area increases at ~k\\pi~ cm²/s. Find k.",
  outline,start(5,1,3),15,"The derivative of area with respect to radius is the circumference.",
  "From ~A=\\pi r^2~, ~dA/dt=2\\pi r\\,dr/dt~.",
  "The area rate is ~2\\pi(5)(1.5)=15\\pi~ cm²/s, so ~k=15~.");
ask("Read a shrinking diameter","The diameter of a disc is 8 cm and is decreasing at 1.5 cm/s. Find k if its signed area rate is ~k\\pi~ cm²/s.",
  outline,start(8,2,-3),-6,"Write area in terms of diameter, or halve both the size and its rate.",
  "Since ~A=\\pi D^2/4~, the area rate is ~dA/dt=(\\pi D/2)\\,dD/dt~.",
  "Using ~dD/dt=-1.5~ gives ~dA/dt=4\\pi(-1.5)=-6\\pi~ cm²/s. Hence ~k=-6~.");
ask("A square frame","The side of a square is 7 cm long and shortens at 0.5 cm/s. Find the signed rates of change of its area in cm²/s and perimeter in cm/s, in that order.",
  outline,start(7,3,-1),[-7,-2],"Use the same signed side rate in the two formulae.",
  "From ~A=x^2~, the area rate is ~2x\\,dx/dt=14(-0.5)=-7~ cm²/s.",
  "Since ~P=4x~, the perimeter rate is ~4(-0.5)=-2~ cm/s.","ordered");
ask("Enlarge both sides","A rectangle has sides x and ~3x~ centimetres at all times. When ~x=4~, its shorter side is growing at 2 cm/s. Find the area rate in cm²/s.",
  outline,start(4,4,4),48,"Express the whole area in terms of x before differentiating.",
  "The area is ~A=3x^2~, giving ~dA/dt=6x\\,dx/dt~.",
  "Substitute to find ~6(4)(2)=48~ cm²/s. Both sides are growing.");
ask("Compare two circumferences","Two circles have diameters 3 cm and 7 cm. Each diameter grows at 0.5 cm/s. Which statement about their circumference rates is correct?",
  outline,start(3,5,1),"Both are ~\\pi/2~ cm/s.","Express the circumference in terms of the measured length.",
  "The circumference is ~C=\\pi D~, so ~dC/dt=\\pi\\,dD/dt~.",
  "Each rate is ~\\pi(0.5)=\\pi/2~ cm/s, independent of current diameter.",
  ["Both are ~\\pi~ cm/s.","Both are ~\\pi/2~ cm/s.","The larger circle has the greater rate.","The smaller circle has the greater rate."]);

section("Work back through the chain rule",undefined,11,[11,12,14,15],
  "A point moves on ~y=f(x)~. Both coordinates depend on time, so ~dy/dt=f'(x)\\,dx/dt~. To recover the horizontal rate divide the vertical rate by the slope, provided the slope is nonzero. At zero slope every finite horizontal rate gives zero vertical rate.",
  ["Travel against the slope","For ~y=16/x~, at ~x=2~ the slope is ~-16/2^2=-4~. If ~dy/dt=6~, the relation ~6=-4\\,dx/dt~ gives ~dx/dt=-3/2~. The point moves left while rising."]);
ask("A falling point","A point on ~y=x^2-4x+8~ has ~x=4~ and ~dy/dt=-6~. Find ~dx/dt~.",
  recover,start(4,1,-6),"-3/2","Work out the gradient at this input before dividing.",
  "The slope ~2x-4~ is 4 at ~x=4~. Thus ~-6=4\\,dx/dt~.",
  "Divide by 4 to obtain ~dx/dt=-3/2~. Both coordinates are decreasing.");
ask("Reverse a reciprocal rate","On ~y=9/x~, at the instant ~x=3~ the value of y is increasing at 5 units per second. Give the signed rate of x in units per second.",
  recover,start(3,2,5),-5,"A reciprocal curve with a positive numerator falls as its positive input increases.",
  "At ~x=3~, the gradient is ~-9/x^2=-1~.",
  "Hence ~5=-1\\times dx/dt~, so x decreases at a signed rate of ~-5~ units per second.");
ask("Undo two links","For ~y=(2x+1)^2~, find ~dx/dt~ when ~x=2~ and ~dy/dt=4~.",
  recover,start(2,4,4),"1/5","Include the derivative of the inner linear expression.",
  "The gradient is ~2(2x+1)\\times2=4(2x+1)~, which equals 20 at this point.",
  "Solve ~4=20\\,dx/dt~ to obtain ~dx/dt=1/5~.");
ask("A flat tangent and zero output","A differentiable motion on ~y=x^3-3x~ passes through ~x=1~ with ~dy/dt=0~. What follows about ~dx/dt~ at that instant?",
  recover,start(1,3,0),"The horizontal rate could be any finite value.","Test whether the gradient is zero before dividing.",
  "The gradient is ~3x^2-3~, so at ~x=1~ it vanishes.",
  "The equation is ~0=0\\times dx/dt~. For any finite c, choosing ~x=1+ct~ gives this vertical rate at ~t=0~.",
  ["The horizontal rate must be zero.","The horizontal rate must be positive.","The horizontal rate could be any finite value.","The motion is impossible."]);
ask("An impossible reading","A sensor claims that at ~x=2~ on ~y=x^2-4x+8~, the vertical rate is 3. Assume a finite horizontal rate. Select all correct conclusions.",
  recover,start(2,1,3),"The gradient is zero.|The reading is inconsistent with the curve.","Calculate what the chain rule predicts for every finite input speed.",
  "The gradient is ~2x-4=0~ at the stated point.",
  "For finite ~dx/dt~, the predicted vertical rate is zero. No choice of such a rate can produce 3.",
  ["The gradient is zero.","The reading is inconsistent with the curve.","The horizontal rate is 3.","The horizontal rate must be negative."]);

section("Resolve the motion of a rotating arm",undefined,11,[16,17,19,20],
  "A rigid arm of length L metres turns about the origin. Its tip has coordinates x and y metres, with ~x\\ge0~ and ~y>0~. The path is a quarter circle. From ~y=\\sqrt{L^2-x^2}~, the gradient is ~-x/y~. Multiply this by the horizontal velocity to find the vertical velocity. Take right and up as positive, and measure time in seconds.",
  ["Watch the signs","A 10 m arm has tip ~(6,8)~ moving left at 2 m/s. The gradient is ~-6/8~. The vertical velocity is ~(-6/8)(-2)=1.5~ m/s upwards. The speed is ~\\sqrt{2^2+1.5^2}=2.5~ m/s."]);
ask("Follow the tip","The tip of a 5 m arm is above the horizontal axis and has horizontal coordinate ~x=3~ m. It moves right at 2 m/s. Give its height in metres and then its signed vertical velocity in m/s.",
  arm,start(6,1,4),[4,"-3/2"],"Use the positive square root for the height.",
  "The height is ~y=\\sqrt{25-3^2}=4~ m. The tangent gradient is ~-3/4~.",
  "The vertical velocity is ~(-3/4)(2)=-3/2~ m/s, so the tip is moving down.","ordered");
ask("Swing back","A 10 m arm has tip coordinates ~(8,6)~ metres. The tip moves left at 1.5 m/s. Find its signed vertical velocity in m/s.",
  arm,start(8,2,-3),2,"A leftward horizontal velocity is negative.",
  "The gradient of the tip path is ~-8/6=-4/3~.",
  "With ~dx/dt=-1.5~, ~dy/dt=(-4/3)(-1.5)=2~ m/s, upwards.");
ask("Find the horizontal velocity","The tip of a 15 m arm is at ~(9,12)~ metres and descends at 1.5 m/s. Find its signed horizontal velocity in m/s.",
  arm,start(6,3,1),2,"Divide a signed vertical velocity by the slope.",
  "The slope at the tip is ~-9/12=-3/4~. A downward velocity means ~dy/dt=-3/2~.",
  "Solve ~-3/2=(-3/4)\\,dx/dt~ to obtain ~dx/dt=2~ m/s, to the right.");
ask("Velocity and speed","The tip of a 5 m arm is at ~(4,3)~ metres and moves right at 1.5 m/s. Give its vertical velocity and its speed, in that order, both in m/s.",
  arm,start(8,1,3),[-2,"5/2"],"Velocity components have signs, while speed is the length of the velocity vector.",
  "From ~dy/dt=(-4/3)(1.5)~, the vertical velocity is ~-2~ m/s.",
  "The speed is ~\\sqrt{1.5^2+(-2)^2}=5/2~ m/s.","ordered");
ask("Locate equal component sizes","The tip of a 10 m arm is in the first quadrant and moves at nonzero speed. Its horizontal and vertical velocities have equal magnitudes. Find ~x^2~ in m².",
  arm,start(7,2,2),50,"Use the ratio of the component magnitudes and the fixed length.",
  "The magnitudes are equal and nonzero. Since ~|dy/dt|=(x/y)|dx/dt|~, this requires ~x=y~.",
  "Then ~x^2+y^2=100~ gives ~2x^2=100~. Thus ~x^2=50~ m².");

section("Test a small-change estimate",undefined,13,[21,22,24,27],
  "For a small signed step h from a, use the tangent at a. The predicted change is ~\\Delta y\\approx f'(a)h~, so the predicted new value is ~f(a)+f'(a)h~. Compare with the actual change ~f(a+h)-f(a)~. An instantaneous rate relation is exact. The tangent estimate over a finite step can have an error.",
  ["Compare with an exact calculation","For ~f(x)=x^2~, move from 3 to 2.98. The step is ~-0.02~, so the predicted change is ~6(-0.02)=-0.12~. The estimate for the new square is 8.88. The true value is 8.8804, higher by 0.0004."]);
ask("Separate a change from a new value","Use the derivative of ~y=x^2~ at ~x=4~ to estimate the change in y as x increases to 4.05 and then estimate the new y. Give the two numbers in that order.",
  step,start(4,6,9),["2/5","82/5"],"Multiply the original slope by the change in x before adding the starting height.",
  "The step is 0.05 and the slope at 4 is 8. The change is approximately ~8(0.05)=0.4~.",
  "The starting value is 16. The tangent gives ~y\\approx16+0.4=16.4~.","ordered");
ask("A small fall in the input","Use the tangent to ~y=9/x~ at ~x=3~ to estimate the signed change in y when x falls to 2.9.",
  step,start(3,2,1),"1/10","Both the slope and the step have negative signs.",
  "The original slope is ~-9/3^2=-1~. The input step is ~2.9-3=-0.1~.",
  "The predicted change is ~(-1)(-0.1)=0.1~. A smaller positive denominator gives a larger output.");
ask("Estimate a square root","Use the derivative of ~\\sqrt{x}~ at 9 to estimate ~\\sqrt{9.06}~.",
  step,start(9,5,10),"301/100","Identify the exact square root at the base point.",
  "The slope at 9 is ~1/(2\\sqrt{9})=1/6~. A step of 0.06 predicts a change of ~0.06/6=0.01~.",
  "Add this to the starting value to get ~\\sqrt{9.06}\\approx3+0.01=3.01~.");
ask("Measure what the tangent missed","For ~y=x^2~, x changes from 5 to 5.1. Find the actual change minus the first-order estimate.",
  step,start(5,6,11),"1/100","Expand the new square to see the term missing from the estimate.",
  "The first-order estimate is ~2(5)(0.1)=1~. The actual change is ~5.1^2-5^2=1.01~.",
  "The difference is ~1.01-1=0.01~, precisely the square of the input step.");
ask("A vanishing estimate","For ~y=x^2-4x+8~, the input moves from 2 to 2.2. Give the tangent estimate of the change and the exact change, in that order.",
  step,start(2,1,12),[0,"1/25"],"Complete the square to compare the two heights directly.",
  "The slope at 2 is ~2(2)-4=0~, so the predicted change is zero.",
  "Write ~y=(x-2)^2+4~. The exact increase is ~0.2^2=0.04~.","ordered");
ask("Choose a step for a target change","For ~y=(2x+1)^2~ near ~x=1~, use a linear estimate to find the input step needed for y to decrease by 0.24.",
  step,start(1,4,4),"-1/50","Solve the approximate change relation for the signed input step.",
  "The gradient is ~4(2x+1)=12~ at ~x=1~.",
  "Using ~-0.24\\approx12h~ gives ~h\\approx-0.02~.");
ask("Choose the overestimate","For ~f(x)=\\sqrt x~ a student estimates ~\\sqrt{4.2}~ using the tangent at 4. Select every correct statement.",
  step,start(4,5,12),"The estimate is 2.05.|The estimate is too high.|The gradient decreases as x increases.",
  "Find the estimate. Compare its square to 4.2 and check the slope formula.",
  "The slope at 4 is ~1/4~, so the estimate is ~2+(1/4)(0.2)=2.05~.",
  "Since ~2.05^2=4.2025>4.2~, the positive estimate is too high. The slope ~1/(2\\sqrt x)~ decreases as x increases.",
  ["The estimate is 2.05.","The estimate is too high.","The gradient decreases as x increases.","The exact increase is 0.05."]);

section("Exit check",undefined,6,[28,29,30],
  "Name the measured input, connect the rates at the stated instant and preserve signs and units. For a finite step, say whether you need a change or a new value.",
  ["A rate and a prediction","A square side of 4 cm grows at a steady 1.5 cm/s. The area rate now is ~2(4)(1.5)=12~ cm²/s. Over the next 0.1 s the estimated gain is ~12(0.1)=1.2~ cm². The actual gain is ~4.15^2-16=1.2225~ cm²."]);
ask("A shrinking circle","The area of a disc of radius 4 cm is falling at ~12\\pi~ cm²/s. Find its signed diameter rate in cm/s.",
  outline,start(4,1,-3),-3,"Find the radius rate from the area rate, then double it.",
  "The relation ~-12\\pi=2\\pi(4)\\,dr/dt~ gives ~dr/dt=-3/2~ cm/s.",
  "Since ~D=2r~, ~dD/dt=2(-3/2)=-3~ cm/s.");
ask("Two coordinates, one instant","A point moving on ~y=x^3-3x~ has ~x=2~ and moves down at 6 units per second. Find its signed horizontal rate in units per second.",
  recover,start(2,3,-6),"-2/3","Use a negative vertical velocity.",
  "The slope is ~3x^2-3=9~ at ~x=2~.",
  "The chain rule gives ~-6=9\\,dx/dt~ and hence ~dx/dt=-2/3~ units per second.");
ask("Check a short forecast","Use the tangent for ~y=(2x+1)^2~ at 2 to estimate y at 1.99. Then give the true value minus your estimate.",
  step,start(2,4,5),["124/5","1/2500"],"Start from the original value and keep the negative input step.",
  "At ~x=2~, ~y=25~ and ~dy/dx=20~. The predicted value is ~25+20(-0.01)=24.8~.",
  "The true value is ~4.98^2=24.8004~, exceeding the estimate by 0.0004.","ordered");

export const p1TimeRatesDeck=assemble(advancedLessons.find(l=>l.id==="p1TimeRates")!,groups,cards,{model:feed,seed:start(4,2,2)},{
  hook:"A machine adds 240 cm² of material per minute and cuts away 4 cm² every second. Is the strip getting longer?",
  objective:"Link signed rates with the chain rule, resolve motion on a circle and test a tangent estimate against the true change.",
  success:"I can distinguish a slope from a time rate, check whether I can divide by the slope and explain the error in a short prediction.",
  codes:"9709 P1 · 1.7 Differentiation · Connected rates and changes",
  homework:"A 6 cm wide strip gains 270 cm²/min and loses 2 cm²/s. Find its length rate. On ~y=9/x~, find ~dx/dt~ when ~x=6~ and ~dy/dt=2~. Use the tangent at 4 to estimate ~\\sqrt{3.96}~ and decide whether the estimate is high or low.",
  examples,notes:[
    ["Units","Convert all time units before combining rates. A decrease has a negative rate."],
    ["Connection","For ~y=f(x)~, use ~dy/dt=f'(x)\\,dx/dt~ at the same instant."],
    ["Reversing","Divide by the slope only if it is nonzero."],
    ["Circular path","For ~x^2+y^2=L^2~ with y positive, ~dy/dt=-(x/y)\\,dx/dt~."],
    ["Tangent","Use ~f(a+h)\\approx f(a)+f'(a)h~ for a small signed step."]
  ]
});
