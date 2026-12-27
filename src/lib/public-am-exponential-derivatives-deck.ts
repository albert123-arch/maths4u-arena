import {additionalLessons} from "./public-additional-lessons";
import type {AmExponentialDerivativesModel} from "./public-am-exponential-derivatives-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<AmExponentialDerivativesModel>();
const natural="amNaturalSlope",lift="amLiftExp",line="amLinearExp",bend="amBentExp",sum="amBalanceExp";
const start=(...v:number[])=>[...v,0];

section("Match a height to a gradient",undefined,10,[1,2,3,4],
  "The number ~e\\approx2.71828~ has a special property. At every point of ~y=e^x~ the tangent gradient equals the height. In symbols, ~\\frac{\\mathrm d}{\\mathrm dx}(e^x)=e^x~. Compare a short chord with the tangent, first at zero and then at the ends of the rail.",
  ["Shrink a step at zero","From zero to h the chord gradient is ~\\frac{e^h-1}{h}~. At ~h=0.1~ this is about 1.05171. At ~h=-0.1~ it is about 0.95163. Shorter steps give readings closer to the tangent gradient ~e^0=1~."]);
ask("Start at the intercept","On ~y=e^x~, what are the height and the gradient at zero, in that order?",natural,start(0,1,0),[1,1],
  "Use the zero exponent rule twice.","The curve has height ~e^0=1~.",
  "Its derived function is also ~e^x~, so the gradient there is 1.","ordered");
ask("Move to a logarithmic input","Find the gradient of ~y=e^x~ at ~x=\\ln 2~.",natural,start(8,2,0),2,
  "The natural logarithm undoes an exponential with base e.","The gradient function is ~e^x~.",
  "Substitution gives ~e^{\\ln 2}=2~.");
ask("Move the same distance to the left","On ~y=e^x~, give the exact gradient at ~x=-\\ln 2~.",natural,start(-8,2,1),"1/2",
  "A negative exponent gives a reciprocal.","The gradient is ~e^{-\\ln 2}=1/e^{\\ln 2}~.",
  "This is ~\\frac12~. The curve is still rising.");
ask("Compare the two short steps","At zero on ~y=e^x~, take one chord to ~x=-0.01~ and one to ~x=0.01~. How do their gradients compare with 1?",natural,start(0,3,1),"Left below 1 and right above 1",
  "Read each chord separately before narrowing the step.","The left gradient is ~\\frac{e^{-0.01}-1}{-0.01}\\approx0.99502~.",
  "The right gradient is ~\\frac{e^{0.01}-1}{0.01}\\approx1.00502~. The tangent reading lies between them.",
  ["Left below 1 and right above 1","Both below 1","Left above 1 and right below 1","Both equal to 1"]);
ask("Test a claim about small heights","Which statements hold for ~f(x)=e^x~ at every real x? Select all that apply.",natural,start(-8,4,0),"The gradient is positive.|The gradient equals the height.",
  "Think about what happens at large negative inputs as well as at zero.","Every exponential value is positive, however small it becomes.",
  "Since ~f'(x)=f(x)~, both statements hold. At ~-\\ln2~ the slope is only one half.",
  ["The gradient is positive.","The gradient exceeds 1.","The gradient equals the height.","The tangent is horizontal."]);

section("Separate a multiplier from a lift",undefined,9,[6,8,9],
  "A vertical translation changes every height by the same amount. It leaves the rise between any two inputs unchanged. For constants a and c, ~y=ae^x+c~ has gradient ~ae^x~. Try removing a lift and watch the lower dot.",
  ["A height below the axis","For ~y=3e^x-5~, the point above zero has height ~3-5=-2~. Its tangent goes uphill because ~y'=3e^x~ gives gradient 3 there."]);
ask("Spot the falling curve","For ~y=5-3e^x~, give the height and gradient at zero, in that order.",lift,start(0,-3,5),[2,-3],
  "Only the exponential term changes with x.","At zero, ~y=5-3(1)=2~.",
  "The constant has derivative zero. Hence ~y'=-3e^x~ and the gradient is −3.","ordered");
ask("Remove a downward shift","Find the gradient of ~y=2e^x-3~ at ~x=\\ln 2~.",lift,start(8,2,-3),4,
  "The −3 affects the height.","Differentiation gives ~2e^x~.",
  "At this input the exponential is 2, so the gradient is 4.");
ask("Combine reflection and translation","For ~f(x)=1-4e^x~, calculate ~f'(-\\ln 2)~.",lift,start(-8,-4,1),-2,
  "The negative multiplier reflects the direction of change.","Use ~f'(x)=-4e^x~.",
  "Then ~f'(-\\ln 2)=-4\\times\\frac12=-2~.");
ask("Reconstruct the curve","A curve ~f(x)=ae^x+c~ has height −1 and gradient 3 at zero. Find a and c in order. Use the sliders to check your pair.",lift,start(0,1,0),[3,-4],
  "Recover a from the slope first.","As ~f'(0)=a~, we have ~a=3~.",
  "The height gives ~3+c=-1~, so ~c=-4~.","ordered");
ask("Lift without tilting","A copy of ~y=2e^x-4~ is shifted vertically upwards by 8. At a fixed x, what happens to the gradient?",lift,start(0,2,-4),"It stays the same.",
  "Consider two points with different x coordinates.","Each height rises by 8, leaving their difference unchanged.",
  "Both curves have derivative ~2e^x~. Compare lifts of −4 and 4 in the model.",
  ["It rises by 8.","It stays the same.","It changes sign."]);

section("Read the rate inside the exponent",undefined,14,[11,12,14,16,17],
  "If ~y=ae^u~ and u depends on x, the chain rule gives ~y'=au'e^u~. Write down the original exponent and its derivative separately. For ~u=b(x-h)~, the inner rate is b. At ~x=h~ the exponent is zero and the exponential factor is 1.",
  ["A fading signal","A sensor reads ~S=3e^{-2(t-1)}~ volts at time t seconds. Its rate of change is ~-6e^{-2(t-1)}~ volts per second. At one second the reading is 3 volts and the rate is −6 volts per second. The sign indicates a fall."]);
ask("Triple the inner rate","Calculate the gradient of ~y=e^{3x}~ at zero.",line,start(0,1,3,0),3,
  "Find the derivative of the exponent first.","The inner rate is 3, so ~y'=3e^{3x}~.",
  "At zero the exponential factor is 1, giving gradient 3.");
ask("Read a falling signal","A signal has strength ~S=4e^{-2t}~ units after t seconds. Give its starting strength and its initial rate of change in units per second, in order.",line,start(0,4,-2,0),[4,-8],
  "Use the model with x standing for time. Keep the sign of the rate.","At ~t=0~ the strength is ~4e^0=4~.",
  "Its rate is ~\\frac{\\mathrm dS}{\\mathrm dt}=-8e^{-2t}~, giving −8 initially.","ordered");
ask("Find two sign changes","Find the gradient of ~y=-2e^{-3x}~ at ~x=0~.",line,start(0,-2,-3,0),6,
  "Both the multiplier and the derivative of the exponent are negative.","The gradient function is ~(-2)(-3)e^{-3x}=6e^{-3x}~.",
  "At ~x=0~ the gradient is positive and equals 6.");
ask("Keep the whole exponent","For ~y=e^{2x-2}~, find the gradient at ~x=1~.",line,start(0,1,2,1),2,
  "The exponent is zero here, but it is changing.","The derivative is ~2e^{2x-2}~.",
  "At ~x=1~ this gives ~2e^0=2~. Dropping the −2 inside the exponential would change the result.");
ask("Shift to the left","Find ~g'(-1)~ if ~g(x)=3e^{-x-1}~.",line,start(0,3,-1,-1),-3,
  "Write the exponent as ~-(x+1)~.","The inner derivative is −1. Hence ~g'(x)=-3e^{-x-1}~.",
  "At −1 the exponent is zero, so the gradient is −3.");
ask("Recover the exponent coefficient","For ~f(x)=ae^{bx}~, the values are ~f(0)=3~ and ~f'(0)=-6~. Find a and b in that order.",line,start(0,1,1,0),[3,-2],
  "The ratio of the gradient to the non-zero height gives b.","At zero the height is a, so ~a=3~.",
  "The gradient is ~abe^{bx}~, giving ~3b=-6~. Therefore ~b=-2~.","ordered");
ask("Apply the same rate twice","For ~y=-2e^{3(x+1)}~, find ~\\frac{\\mathrm d^2y}{\\mathrm dx^2}~ at ~x=-1~.",line,start(0,-2,3,-1),-18,
  "Each differentiation introduces another factor of 3.","The first derivative is ~-6e^{3(x+1)}~. Differentiate again to get ~-18e^{3(x+1)}~.",
  "At ~x=-1~ the exponential factor is 1, so the second derivative is −18.");

section("Follow a changing exponent",undefined,11,[18,19,21,22],
  "When the exponent is curved, its rate can change sign. Since ~e^u~ is always positive, the sign of the derivative of ~e^u~ is the sign of ~u'~. In the model compare two inputs where the exponent has the same value.",
  ["Equal heights with opposite slopes","For ~y=e^{1-x^2}~, the exponent has derivative ~-2x~. At ~x=\\pm1~ the height is 1. At −1 the slope is 2 and at 1 the slope is −2."]);
ask("Read a negative inner rate","Find the gradient of ~y=e^{x^2-1}~ at ~x=-1~.",bend,start(-8,1),-2,
  "Compute the exponent and its derivative as two separate numbers.","At −1 we have ~x^2-1=0~ and ~2x=-2~.",
  "Hence ~2xe^{x^2-1}=-2e^0=-2~.");
ask("Locate a flat tangent","For ~f(x)=e^{1-x^2}~, evaluate ~f'(0)~.",bend,start(0,2),0,
  "The exponential factor is positive. Check its multiplier.","Here ~f'(x)=-2xe^{1-x^2}~.",
  "At zero the multiplier is zero, so ~f'(0)=0~ even though ~f(0)=e~.");
ask("Use the sign of a product","Where does ~y=3e^{-x^2}~ have a positive gradient?",bend,start(-4,3),"At negative inputs only",
  "Find which factor of the gradient changes sign.","The derivative is ~-6xe^{-x^2}~.",
  "The exponential is positive, so the gradient is positive precisely when ~-6x>0~, that is, ~x<0~.",
  ["At positive inputs only","At negative inputs only","At every non-zero input"]);
ask("Two zero exponents","Give the gradients of ~y=e^{x^2-x}~ at 0 and 1, respectively.",bend,start(0,4),[-1,1],
  "The heights match. Check the inner rates.","The gradient function is ~(2x-1)e^{x^2-x}~.",
  "At both inputs the exponential is 1. The two multipliers are −1 and 1.","ordered");
ask("Work with a cubic exponent","For ~y=2e^{x^3-x}~, find the gradient at ~x=1~.",bend,start(8,5),4,
  "Include the outside 2 after differentiating the exponent.","The derivative is ~2(3x^2-1)e^{x^3-x}~.",
  "Substitution gives ~2(3-1)e^0=4~.");
ask("Put a wave in the exponent","For ~y=e^{\\sin x}~ with x in radians, calculate the gradient at zero.",bend,start(0,6),1,
  "Use the derivative of sine for the inner rate.","The gradient is ~e^{\\sin x}\\cos x~.",
  "At zero this becomes ~e^0\\times1=1~.");

section("Balance two contributions",undefined,10,[24,26],
  "For ~y=ae^x+bx~, the straight term contributes b to every gradient. Change b to move the gradient graph vertically. A horizontal tangent is possible wherever ~ae^x=-b~.",
  ["Find a balancing coefficient","For ~y=4e^x+bx~ the gradient at ~-\\ln 2~ is ~2+b~. A horizontal tangent there needs ~b=-2~. At zero the same curve has gradient ~4-2=2~."]);
ask("Combine an exponential and a line","At ~x=\\ln2~, find the gradient of ~y=2e^x-3x~.",sum,start(8,2,-3),1,
  "The derivative of the line is its coefficient.","Differentiation gives ~2e^x-3~.",
  "At ~\\ln 2~ the result is ~2(2)-3=1~.");
ask("Balance at the centre","For ~g(x)=3e^x-3x~, what is ~g'(0)~?",sum,start(0,3,-3),0,
  "Compare the two contributions at zero.","The exponential contributes ~3e^0=3~. The line contributes −3.",
  "Together they give zero. The tangent is horizontal.");
ask("Use a pair of gradient readings","A curve ~y=ae^x+bx~ has gradient 1 at zero and −1 at ~\\ln 2~. Find a and b in order.",sum,start(0,1,-1),[-2,3],
  "Subtract the first gradient equation from the second.","The derivative is ~ae^x+b~, so ~a+b=1~ and ~2a+b=-1~.",
  "Subtracting gives ~a=-2~. Then ~b=1-a=3~. Check both readings.","ordered");
ask("Choose a balancing input","At which input is the tangent to ~y=2e^x-x~ horizontal?",sum,start(-8,2,-1),"−ln 2",
  "Set the sum of the two gradient contributions to zero.","The equation ~2e^x-1=0~ gives ~e^x=\\frac12~.",
  "Thus ~x=\\ln(1/2)=-\\ln2~.",
  ["0","ln 2","−ln 2"]);

section("Exit check",undefined,6,[28,29,30],
  "Keep the exponent intact and multiply by its derivative. Check which terms have a fixed gradient and which vary with x. Test each unknown coefficient against the original data.",
  ["Check a proposed rule","For ~y=-e^{2x}+x~, the proposed gradient ~-e^{2x}+1~ gives zero at ~x=0~. The correct derivative is ~-2e^{2x}+1~, giving −1 there. The factor of 2 comes from the exponent."]);
ask("Exit · a reflected decay","Find the gradient of ~y=-3e^{2-2x}~ at ~x=1~.",line,start(0,-3,-2,1),6,
  "Factor the exponent as ~-2(x-1)~.","Differentiate to obtain ~(-3)(-2)e^{2-2x}=6e^{2-2x}~.",
  "When ~x=1~ this equals 6.");
ask("Exit · add inside the exponent","Find ~f'(-1)~ for ~f(x)=e^{x^2+x}~.",bend,start(-8,7),-1,
  "The two terms in the exponent cancel at the given input.","Use ~f'(x)=(2x+1)e^{x^2+x}~.",
  "At −1 the multiplier is −1 and the exponential is 1. The result is −1.");
ask("Exit · predict a second gradient","For ~y=ae^x-3x~, the gradient at ~-\\ln 2~ is −1. Give a and the gradient at ~\\ln 2~, in order.",sum,start(-8,1,-3),[4,5],
  "First use the reading on the left to fix the unknown multiplier.","The gradient is ~ae^x-3~. Hence ~\\frac a2-3=-1~, so ~a=4~.",
  "At the other input the gradient is ~4(2)-3=5~.","ordered");

export const amExponentialDerivativesDeck=assemble(additionalLessons[93],groups,cards,{model:natural,seed:start(0,0,0)},{
  hook:"Can a curve tell you its exact gradient just by showing you its height? Move the probe and check.",
  objective:"Differentiate exponentials with base e, including multiples, sums, linear exponents and curved exponents.",
  success:"I can keep the whole exponent, find its rate, explain a sign and use gradient readings to recover coefficients.",
  codes:"0606 · 14.3 · Exponential derivatives",
  homework:"Find the gradient of ~4e^{-3x}~ at zero. Compare the gradients of ~e^{x^2-4}~ at −2 and 2. Choose b so that ~y=2e^x+bx~ has a horizontal tangent at ~\\ln 2~.",
  examples,notes:[
    ["Natural exponential","The height and tangent gradient of the basic exponential match."],
    ["Constant lift","A vertical shift changes the height and preserves the gradient."],
    ["Chain rule","Keep the exponent and multiply by its derivative."],
    ["Signs","The exponential factor stays positive."],
    ["Sums","Add the contributions to the gradient before solving for a coefficient."]
  ]
});
