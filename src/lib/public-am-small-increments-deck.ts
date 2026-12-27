import {additionalLessons} from "./public-additional-lessons";
import type {AmSmallIncrementsModel} from "./public-am-small-increments-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<AmSmallIncrementsModel>();
const square="amSquareStep",root="amNearbyRoot",inverse="amReciprocalStep",near="amNearZero",relative="amRelativeStep";
const start=(...v:number[])=>[...v,0];

section("Separate the change from the value",undefined,11,[1,2,3,5],
  "Start at a known input a. Write the signed step as ~h=\\text{new input}-a~. On a differentiable curve the tangent predicts ~\\Delta y\\approx f'(a)h~ for small h. Add this change to ~f(a)~ to estimate the new value. The true change is ~f(a+h)-f(a)~. Drag the rail and inspect the gap on its enlarged scale.",
  ["A square just below 25","Estimate ~4.97^2~ using ~f(x)=x^2~. From 5 the step is ~-0.03~. The gradient is 10, so the estimated change is ~-0.3~ and the estimated value is ~25-0.3=24.7~. Squaring gives 24.7009. The small gap is exactly ~(-0.03)^2~."]);
ask("Give both readings","Use the tangent to ~y=x^2~ at 3 for the step to 3.04. Give the estimated change in y, then the estimated new y.",square,start(4,3),[.24,9.24],
  "One answer starts at zero and the other starts at 9.","The step is 0.04. The gradient at 3 is ~2(3)=6~, giving ~6(0.04)=0.24~.",
  "Add the change to the starting value. The estimate is ~9+0.24=9.24~.","ordered");
ask("Move down the input scale","As x moves from 4 to 3.93, use differentiation to estimate the signed change in ~x^2~.",square,start(-7,4),-.56,
  "Subtract the old input from the new one.","Here ~h=3.93-4=-0.07~. The gradient at 4 is 8.",
  "The tangent gives ~\\Delta y\\approx8(-0.07)=-0.56~. Stop at the change.");
ask("Measure the missed term","For ~y=x^2~ the input moves from 3 to 2.95. Give the tangent estimate of the change and the actual change, in order.",square,start(-5,3),[-.3,-.2975],
  "Expand the square of a sum, keeping the squared step for the second reading.","At 3 use ~h=-0.05~. The linear change is ~6h=-0.3~.",
  "Expanding gives ~2.95^2-3^2=6h+h^2~. The extra 0.0025 makes the true change −0.2975.","ordered");
ask("Shrink the gap","For the square function at 2, compare steps ~h=0.08~ and ~h=0.04~. What fraction of the first absolute error remains when the step halves?",square,start(8,2),"1/4",
  "Use the Halve step button to test your prediction.","Subtracting the tangent prediction from ~(2+h)^2~ leaves ~h^2~.",
  "The ratio is ~0.04^2/0.08^2=(1/2)^2=1/4~. The step halves but the gap falls by a factor of four.");
ask("Test a flat tangent","At zero, use the tangent to estimate ~0.06^2~. Give the predicted value, then the actual value.",square,start(6,0),[0,.0036],
  "A zero gradient can mask a small change.","At zero both the square and its derivative vanish, so the tangent prediction is 0.",
  "Direct calculation gives ~0.06^2=0.0036~. A flat tangent alone cannot establish that the curve stays level.","ordered");

section("Start at a convenient square",undefined,10,[6,7,9,10],
  "To estimate a root, start at a nearby positive perfect square a. For ~f(x)=\\sqrt{x}~ the gradient is ~1/(2\\sqrt{x})~. Use the difference of the inputs for h. Check that the step is small compared with a and stays in the domain. The derivative formula cannot be used at zero.",
  ["A small step above 36","For ~\\sqrt{36.06}~, set ~a=36~ and ~h=0.06~. The starting value is 6 and the gradient is ~1/12~. The new value is approximately ~6+0.06/12=6.005~. The model starts at 36 when you set the starting square root to 6."]);
ask("Choose the nearby anchor","Estimate ~\\sqrt{4.08}~ by differentiation from 4. Give the tangent value.",root,start(8,2),2.02,
  "The tangent begins at (4, 2).","The gradient is ~1/(2\\sqrt4)=1/4~ and ~h=0.08~.",
  "The increase is approximately ~0.08/4=0.02~, so the estimate is ~2+0.02=2.02~.");
ask("Use a negative step for a root","Use the tangent at a perfect square to estimate ~\\sqrt{8.94}~.",root,start(-6,3),2.99,
  "The closest perfect square is larger than the input.","With ~a=9~ the step is −0.06. The gradient is ~1/6~.",
  "Multiply before adding to the starting root. This gives ~3-0.06/6=2.99~.");
ask("Read a root change only","The input to ~\\sqrt{x}~ drops from 16 to 15.92. What signed change in the output does the tangent predict?",root,start(-8,4),-.01,
  "Do not add the original root when reporting a change.","The step is −0.08. The gradient at 16 is ~1/(2\\times4)=1/8~.",
  "The predicted change is ~-0.08/8=-0.01~. The prediction of 3.99 would be the new value.");
ask("Recover the input step","Starting at 25, the predicted change in ~\\sqrt{x}~ is 0.009. What signed input step produces this linear prediction?",root,start(9,5),.09,
  "Write the change as a multiple of the unknown step.","The local gradient is ~1/(2\\sqrt{25})=0.1~, so ~0.1h=0.009~.",
  "Divide by the gradient to get ~h=0.09~. Adding this to 25 would give the new input.");
ask("Decide which side of the root","The tangent at 16 predicts 4.005 for ~\\sqrt{16.04}~. Compare this prediction with the true root.",root,start(4,4),"It is too high.",
  "Compare positive numbers by squaring them.","The prediction is positive and ~4.005^2=16.040025~.",
  "This exceeds 16.04. Since squaring increases with positive input, the prediction exceeds the true root.",
  ["It is too low.","It is exact.","It is too high."]);

section("Reverse the sign for a reciprocal",undefined,10,[11,12,15],
  "For ~f(x)=1/x~ at a positive input a, the gradient is ~-1/a^2~. The estimated change is ~-h/a^2~. The tangent works locally. Stay away from a zero divisor and use a step small compared with the starting distance from zero.",
  ["A falling divisor","Estimate ~1/2.97~ from 3. The slope is ~-1/9~ and the step is −0.03, so the predicted increase is ~1/300~. Add it to ~1/3~ to obtain ~101/300~. A smaller positive divisor gives a larger reciprocal."]);
ask("Increase a unit divisor","Use the tangent to ~y=1/x~ at 1 to estimate ~1/1.02~.",inverse,start(2,1),.98,
  "Check that your answer is less than 1.","The slope at 1 is −1. The step is ~1.02-1=0.02~.",
  "The estimated change is −0.02. The predicted value is ~1-0.02=0.98~.");
ask("Combine two negative signs","As x falls from 2 to 1.95, use differentiation to estimate the change in ~1/x~ and its new value, in order.",inverse,start(-5,2),[.0125,.5125],
  "Look at the signs of the derivative and the step separately.","The slope is ~-1/4~. With ~h=-0.05~, the change is approximately ~(-1/4)(-0.05)=0.0125~.",
  "Add this to the initial value ~1/2~. The new value is approximately 0.5125.","ordered");
ask("Keep the square in the denominator","Estimate ~1/4.08~ from the tangent at 4.",inverse,start(8,4),.245,
  "The slope is the negative of the squared reciprocal.","At 4 the starting height is ~1/4~ and the slope is ~-1/16~.",
  "The tangent predicts ~1/4-0.08/16=0.245~.");
ask("Recover a divisor change","At an input of 5 the linear estimate for the change in ~1/x~ is −0.002. Find the corresponding signed change in x.",inverse,start(5,5),.05,
  "Solve a one-step equation involving the slope.","The predicted change is ~-h/25~, so ~-h/25=-0.002~.",
  "Multiply both sides by −25 to obtain ~h=0.05~. Increasing the positive divisor reduces the reciprocal.");
ask("Compare opposite steps","On ~y=1/x~ at 1, compare steps −0.1 and 0.1. Which step gives the larger absolute error in the tangent estimate?",inverse,start(-10,1),"The negative step",
  "Reverse the step. Look at the lower plot using the same scale.","Subtract the tangent ~1-h~ from ~1/(1+h)~. This gives ~h^2/(1+h)~.",
  "The numerators match. The smaller denominator 0.9 gives the larger gap, so the negative step has the larger error.",
  ["The positive step","The negative step","The two errors are equal"]);

section("Make quick estimates at zero",undefined,11,[16,17,18,21],
  "If a function is differentiable at zero, use ~f(h)\\approx f(0)+hf'(0)~. For a logarithm close to 1 use ~f(x)=\\ln(1+x)~ with ~x>-1~. Use radians for trigonometric changes. A small angle in degrees must first be converted to radians.",
  ["The same step, different heights","With ~h=0.04~, both ~e^x~ and ~\\ln(1+x)~ have slope 1 at zero. The exponential starts at 1 so ~e^{0.04}\\approx1.04~. The logarithm starts at 0 so ~\\ln(1.04)\\approx0.04~."]);
ask("Move left on an exponential","Using the tangent at zero, estimate ~e^{-0.07}~.",near,start(-7,1),.93,
  "The exponential has the same value and gradient at zero.","We have ~f(0)=1~ and ~f'(0)=1~. The signed step is −0.07.",
  "The estimate is ~1+1(-0.07)=0.93~.");
ask("Recognise a logarithm near one","Estimate ~\\ln(1.09)~ by applying the tangent to ~\\ln(1+x)~ at zero.",near,start(9,2),.09,
  "Choose the step that makes the log argument 1.09.","Here ~h=0.09~. The function starts at ~\\ln1=0~.",
  "The derivative ~1/(1+x)~ is 1 at zero, so the prediction is ~0+1(0.09)=0.09~.");
ask("Use a negative angle","Find the linear estimate of ~\\sin(-0.08)~ from zero, with the angle in radians.",near,start(-8,3),-.08,
  "Differentiate sine with respect to a radian angle.","At zero the starting height is 0 and the slope is ~\\cos0=1~.",
  "The tangent therefore gives ~0+1(-0.08)=-0.08~.");
ask("Read the cosine tangent","Which statement describes the tangent estimate for ~\\cos(0.05)~ at zero radians?",near,start(5,4),"The estimate is 1 and is too high.",
  "Find the value of the derivative before multiplying by the step.","Since ~\\cos0=1~ and ~-\\sin0=0~, the tangent is horizontal at 1.",
  "At 0.05 radians the cosine is strictly less than 1, so the estimate is too high.",
  ["The estimate is 0.","The estimate is 1 and is exact.","The estimate is 1 and is too high."]);
ask("Convert degrees before estimating","Use the sine tangent at zero to estimate ~\\sin(3^\\circ)~. Give the coefficient of ~\\pi~ in the estimate.",near,start(6,5),"1/60",
  "Set six half-degree ticks. Use radians for the tangent calculation.","Convert first. The angle is ~3\\pi/180=\\pi/60~ radians.",
  "The sine tangent gives the radian angle itself, so the requested coefficient is ~1/60~.");
ask("Unpack an inner step","Use the tangent at zero to estimate ~\\ln(1-2x)~ when ~x=0.03~.",near,start(-6,2),-.06,
  "Decide which step to enter on the log model.","Write ~u=-2x~. The step for ~\\ln(1+u)~ is ~-2(0.03)=-0.06~.",
  "The value at ~u=0~ is zero and the slope there is 1. The estimate is −0.06.");

section("Turn a change into a percentage",undefined,12,[22,24,27],
  "For a positive starting value, divide the signed change by the original value and multiply by 100 to get the percentage change. For ~f(x)=Cx^n~ with positive C and a, the predicted fractional change is ~nh/a~. When judging an estimate, percentage error uses the magnitude of the true value in the denominator.",
  ["Comparing two sensitivities","A positive input increases by 2%. For ~y=x^2~ the approximate percentage increase is ~2\\times2=4~. For ~y=\\sqrt{x}~ it is ~\\tfrac12\\times2=1~. The factor C cancels when you divide the change by the original output."]);
ask("Compare changes in area","A square of side 4 cm gains 3% in side length. Give the predicted and actual percentage increases in area, in order. Enter numbers without the percent sign.",relative,start(3,2,1),[6,6.09],
  "Compare a derivative calculation with an enlargement by a scale factor.","The estimated fractional change is ~2h/4=2(0.03)=0.06~, or 6%.",
  "The actual area factor is ~1.03^2=1.0609~, so the actual rise is 6.09%.","ordered");
ask("Track area units","A square with side 9 cm loses 2% of its side length. Estimate the signed change in area in square centimetres and then the signed percentage change. Omit the percent sign.",relative,start(-2,3,1),[-3.24,-4],
  "First calculate the signed length change in centimetres.","The length step is ~-0.02(9)=-0.18~. The area change is approximately ~18(-0.18)=-3.24~ square centimetres.",
  "Divide by the initial 81 square centimetres. The signed percentage is ~100(-3.24)/81=-4~.","ordered");
ask("Relate time to speed","For a fixed distance, a cyclist increases a constant speed of 16 km/h by 4%. Estimate the signed percentage change in travel time. Omit the percent sign.",relative,start(4,4,2),-4,
  "Write time as a constant times a power of speed.","For distance D and speed v, ~t=Dv^{-1}~. The power is −1.",
  "The fractional change is approximately ~-1(0.04)=-0.04~. The signed percentage change is −4%.");
ask("Use a square root model","A signal strength is proportional to ~\\sqrt{x}~. The input increases from 4 to 4.24. Estimate the signed percentage change in strength. Omit the percent sign.",relative,start(6,2,3),3,
  "Calculate the fractional change in the input first.","The fractional input change is ~0.24/4=0.06~.",
  "The power is one half, so the estimated fractional change is 0.03, an increase of 3%.");
ask("Work back from an area tolerance","A controller uses the tangent estimate for the area of a square with side 25 mm. What percentage increase in side gives a predicted increase of 4% in area? Omit the percent sign.",relative,start(2,5,1),2,
  "The question concerns a prediction. A physical tolerance would need an exact check.","Let p be the percentage increase in length. The predicted increase in area is ~2p~ per cent.",
  "Solving ~2p=4~ gives 2%. The actual area increase at this setting is 4.04%, slightly above the prediction.");
ask("Choose the correct error denominator","A side grows from 4 cm to 4.4 cm. The tangent gives an area of 19.2 square centimetres. Find the absolute percentage error of this estimate as an exact fraction. Omit the percent sign.",relative,start(10,2,1),"100/121",
  "Percentage error compares the gap with the true area.","The actual area is ~4.4^2=19.36~. The absolute difference is ~19.36-19.2=0.16~.",
  "The percentage error is ~100(0.16)/19.36=100/121~ per cent. Dividing by the starting area would answer a different question.");

section("Exit check",undefined,6,[28,29,30],
  "Choose an anchor, calculate the signed step and decide whether to report a change, a value or a percentage. Keep the tangent estimate distinct from an exact evaluation.",
  ["Read an error in context","The tangent at 1 predicts 1.06 for ~1.03^2~. The true value is 1.0609. Thus the change was underestimated by 0.0009. The predicted percentage change is 6% and the actual one is 6.09%, a gap of 0.09 percentage points."]);
ask("Check a nearby root","Use the tangent at 25 to estimate ~\\sqrt{24.95}~.",root,start(-5,5),4.995,
  "Start at 5 and move down.","The gradient is ~1/10~ and the input step is −0.05.",
  "The estimated change is −0.005, so the predicted value is ~5-0.005=4.995~.");
ask("Estimate a scaled exponential","Use differentiation at zero to estimate ~e^{3x}~ at ~x=0.02~.",near,start(6,1),1.06,
  "Account for the coefficient in the exponent once.","The derivative is ~3e^{3x}~, so the local slope at zero is 3.",
  "The prediction is ~1+3(0.02)=1.06~. Equivalently, move 0.06 on the simple exponential model.");
ask("Finish with a journey","A 12 km trip at 4 km/h takes 3 hours. Speed falls by 3%. Give the predicted signed percentage change in time without the percent sign, then the predicted time in hours.",relative,start(-3,2,2),[3,3.09],
  "Use the reciprocal relation, then apply the resulting percentage to the original time.","Time varies inversely with speed, so the estimated percentage change is ~(-1)(-3)=3~.",
  "The predicted increase is ~0.03(3)=0.09~ hours. The new estimate is ~3+0.09=3.09~ hours.","ordered");

export const amSmallIncrementsDeck=assemble(additionalLessons[100],groups,cards,{model:square,seed:start(-3,5)},{
  hook:"A machine can square 5 instantly. How closely can its tangent predict the square of 4.97?",
  objective:"Use a derivative to predict a signed change, a nearby value and a percentage change, then check the error.",
  success:"I can choose a useful starting input and explain the sign and scale of the difference between a tangent and a curve.",
  codes:"0606 · 14.7 · Small increments and approximations",
  homework:"Use the tangent at 9 to estimate ~\\sqrt{9.03}~. Predict the change in ~1/x~ as x moves from 5 to 4.96. A square has side 6 cm. Estimate the area after the side rises by 1%, then find how much the true area exceeds your estimate.",
  examples,notes:[
    ["Anchor","Choose a nearby input with a known value and derivative."],
    ["Change","Multiply the gradient at the start by the signed step."],
    ["Value","Add the change to the original value."],
    ["Scale","Use radians for angles and convert percentage steps into fractions."],
    ["Error","Compare the prediction with the actual value. A small step alone is no guarantee near a singularity."]
  ]
});
