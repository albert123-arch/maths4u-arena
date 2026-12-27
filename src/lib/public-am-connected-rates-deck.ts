import {additionalLessons} from "./public-additional-lessons";
import type {AmConnectedRatesModel} from "./public-am-connected-rates-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<AmConnectedRatesModel>();
const chain="amTimeChain",reverse="amReverseRate",plane="amPlaneFlow",solid="amSolidFlow",ladder="amLadderFlow";
const start=(...v:number[])=>[...v,0];

section("Follow a rate through a formula",undefined,10,[1,2,3,5],
  "If x changes with time t and y depends on x, connect the rates by ~\\frac{\\mathrm dy}{\\mathrm dt}=\\frac{\\mathrm dy}{\\mathrm dx}\\frac{\\mathrm dx}{\\mathrm dt}~. First differentiate the relationship. Then evaluate the factor ~\\mathrm dy/\\mathrm dx~ at the instant in question. A decreasing quantity has a negative rate.",
  ["Two changes at once","Suppose ~y=x^2~ and ~x=3~ when ~\\mathrm dx/\\mathrm dt=-2~. The local factor is ~2x=6~. Multiplying gives ~\\mathrm dy/\\mathrm dt=6(-2)=-12~. The value of y is 9 at this instant, while its rate is −12."]);
ask("Separate the factor and the final rate","For ~y=x^2+3x~, at ~x=2~ the rate ~\\mathrm dx/\\mathrm dt~ is 1.5. Give ~\\mathrm dy/\\mathrm dx~ and ~\\mathrm dy/\\mathrm dt~ in order.",chain,start(4,1,6),[7,"21/2"],
  "The first answer depends on the position. The second also depends on the speed through it.","At ~x=2~ the factor is ~2x+3=7~.",
  "Hence ~\\mathrm dy/\\mathrm dt=7(1.5)=10.5~.","ordered");
ask("Multiply two negative rates","For ~y=3x-x^2~, x is decreasing at 2 units per second when ~x=3~. Find the signed rate of change of y per second.",chain,start(6,2,-8),6,
  "Put a negative sign on the given rate before multiplying.","The factor is ~3-2x=-3~ at the specified input.",
  "The time rate is ~(-3)(-2)=6~. The output is increasing.");
ask("Use a reciprocal relationship","If ~y=12/x~ and ~\\mathrm dx/\\mathrm dt=2~, find ~\\mathrm dy/\\mathrm dt~ at ~x=4~.",chain,start(8,3,8),"-3/2",
  "Write the quotient as a negative power.","The derivative is ~-12/x^2~, which equals ~-3/4~ at 4.",
  "Thus the time rate is ~(-3/4)(2)=-3/2~.");
ask("Check a cubic reading","For ~y=x^3-2x~, find ~\\mathrm dy/\\mathrm dt~ when ~x=2~ and ~\\mathrm dx/\\mathrm dt=-1/4~.",chain,start(4,4,-1),"-5/2",
  "Differentiate the cubic before substituting 2.","The factor is ~3x^2-2=10~ at the stated instant.",
  "Multiply by ~-1/4~ to obtain ~-10/4=-5/2~.");
ask("Connect a logarithm to time","At ~x=2~ the input to ~y=\\ln x~ is increasing at one unit per second. What is the rate of change of y per second?",chain,start(4,5,4),"1/2",
  "Use the reciprocal of the current input.","For positive x we have ~\\mathrm dy/\\mathrm dx=1/x~.",
  "At this instant ~\\mathrm dy/\\mathrm dt=(1/2)(1)=1/2~.");

section("Recover a missing input rate",undefined,9,[6,7,9],
  "If the output rate is given, write the same chain equation first. Divide by the local factor only if it is non-zero. Where the factor is zero, any finite input rate gives output rate zero at that instant.",
  ["Work back through a square","For ~y=x^2~ at ~x=4~, an output rate of 12 gives ~12=8\\,\\mathrm dx/\\mathrm dt~. The input rate is ~12/8=3/2~. Multiplying back by 8 verifies the result."]);
ask("Reverse the chain","At ~x=1.5~ on ~y=x^2+3x~, the output rate is −9. Find ~\\mathrm dx/\\mathrm dt~.",reverse,start(3,1,-9),"-3/2",
  "Substitute in the derivative first.","The factor is ~2(1.5)+3=6~, so ~-9=6\\,\\mathrm dx/\\mathrm dt~.",
  "Divide by 6 to get ~-3/2~.");
ask("An increasing output with a falling input","For ~y=3x-x^2~, the rate ~\\mathrm dy/\\mathrm dt~ is 10 when ~x=4~. Find ~\\mathrm dx/\\mathrm dt~.",reverse,start(8,2,10),-2,
  "The output gradient at this input is negative.","Here ~3-2x=-5~. The equation becomes ~10=-5\\,\\mathrm dx/\\mathrm dt~.",
  "The required input rate is −2.");
ask("Find the missing rate in a reciprocal","At ~x=2~ on ~y=12/x~, the output rate is −3. What is the input rate?",reverse,start(4,3,-3),1,
  "Find the signed gradient of the reciprocal.","The factor is ~-12/2^2=-3~.",
  "Since ~-3=-3\\,\\mathrm dx/\\mathrm dt~, the input rate is 1.");
ask("Test a contradictory measurement","For ~y=3x-x^2~ at ~x=1.5~, a sensor reports ~\\mathrm dy/\\mathrm dt=4~. Assume a finite input rate. Which judgement is correct?",reverse,start(3,2,4),"The readings are inconsistent.",
  "Test the local factor before trying to divide.","The factor is ~3-2(1.5)=0~.",
  "The chain equation would require 4 to equal zero times a finite number. No such input rate exists.",
  ["The input rate is 4.","The input rate must be zero.","The readings are inconsistent."]);
ask("Distinguish missing information","At ~x=1.5~ on ~y=3x-x^2~, we now have ~\\mathrm dy/\\mathrm dt=0~. What does this tell us about the finite input rate?",reverse,start(3,2,0),"It could be any finite rate.",
  "Compare the equations for zero output and zero factor.","The chain equation is ~0=0\\times\\mathrm dx/\\mathrm dt~.",
  "Every finite input rate satisfies this equation. A separate measurement is needed to determine it.",
  ["It must be zero.","It could be any finite rate.","Only a positive rate is possible."]);

section("Connect moving boundaries to area",undefined,10,[11,12,13,15],
  "Write the measurement in terms of a single changing length. A length rate in centimetres per second becomes an area rate in square centimetres per second after multiplication by the area derivative. The dashed outline shows a later size for comparison. Use the current dimensions for the instantaneous rate.",
  ["An expanding square","A square of side x has ~A=x^2~. When ~x=5~ cm and the side grows at ~0.4~ cm/s, ~\\mathrm dA/\\mathrm dt=2(5)(0.4)=4~ square centimetres per second."]);
ask("Measure a growing square","A square has side 4 cm increasing at 0.75 cm/s. Find the instantaneous area rate in square centimetres per second.",plane,start(4,1,3),6,
  "Use the current side, not the new side after a second.","From ~A=x^2~, we get ~\\mathrm dA/\\mathrm dt=2x\\,\\mathrm dx/\\mathrm dt~.",
  "Substitute to obtain ~2(4)(0.75)=6~.");
ask("Connect both dimensions","A rectangle has width x cm and length ~2x+1~ cm. At ~x=3~ the width grows at 0.5 cm/s. Find the area rate in square centimetres per second.",plane,start(3,2,2),"13/2",
  "Use the relation between the sides before differentiating.","The area is ~A=2x^2+x~, so ~\\mathrm dA/\\mathrm dx=4x+1=13~ at 3.",
  "The area rate is ~13(1/2)=13/2~. The length is changing too.");
ask("Shrink a disc","A disc of radius 6 cm is shrinking. Its radius falls by 0.5 cm each second. The signed area rate is ~k\\pi~ square centimetres per second. Find k.",plane,start(6,3,-2),-6,
  "Use the sign of the radius rate.","Differentiating ~A=\\pi r^2~ gives ~\\mathrm dA/\\mathrm dt=2\\pi r\\,\\mathrm dr/\\mathrm dt~.",
  "The result is ~2\\pi(6)(-1/2)=-6\\pi~, so ~k=-6~.");
ask("Compare circumference and area","At radius 4 cm a circle expands radially at 0.25 cm/s. Its circumference rate is ~a\\pi~ cm/s and its area rate is ~b\\pi~ square centimetres per second. Give a and b in order.",plane,start(4,4,1),["1/2",2],
  "Start with separate formulas for the two measurements.","From ~C=2\\pi r~ the circumference rate is ~2\\pi(1/4)=\\pi/2~.",
  "From ~A=\\pi r^2~ the area rate is ~2\\pi(4)(1/4)=2\\pi~. The units are different.","ordered");
ask("Start with the area instead","A circular stain has area ~25\\pi~ square centimetres. Its area is increasing at ~15\\pi~ square centimetres per second. Find the radius rate in cm/s.",plane,start(5,3,4),"3/2",
  "Recover the positive radius and solve the rate equation. Adjust the model rate to test it.","Since ~\\pi r^2=25\\pi~, the radius is 5 cm.",
  "Now ~15\\pi=10\\pi\\,\\mathrm dr/\\mathrm dt~, so ~\\mathrm dr/\\mathrm dt=3/2~ cm/s.");

section("Change the volume of a solid",undefined,14,[16,18,19,21],
  "Use centimetres and seconds in this investigation. Identify the changing dimension before choosing the derivative. For a cylinder of fixed radius the volume is proportional to depth. For a cone filled from the tip, the surface radius can change with depth. Use the shape relation first.",
  ["Water in a cone","An inverted cone has water surface radius ~r=h/2~ at depth h. Substitute into ~V=\\pi r^2h/3~ to obtain ~V=\\pi h^3/12~. At ~h=2~ and ~\\mathrm dh/\\mathrm dt=1.5~, the volume rate is ~\\frac{\\pi h^2}{4}(1.5)=1.5\\pi~ cubic centimetres per second."]);
ask("Grow all edges of a cube","Each edge of a cube is 3 cm and grows at 0.5 cm/s. Find the volume rate in cubic centimetres per second.",solid,start(3,1,2,1),"27/2",
  "One variable describes every edge.","The volume is ~x^3~, so its rate is ~3x^2\\,\\mathrm dx/\\mathrm dt~.",
  "At this instant the rate is ~3(3^2)(1/2)=27/2~.");
ask("Inflate a sphere","A sphere has radius 3 cm increasing at 2 cm/s. Its volume rate is ~k\\pi~ cubic centimetres per second. Find k.",solid,start(3,2,8,2),72,
  "Differentiate the sphere volume with respect to its radius.","From ~V=\\frac43\\pi r^3~ we obtain ~\\mathrm dV/\\mathrm dr=4\\pi r^2~.",
  "Multiply by 2 to get ~4\\pi(9)(2)=72\\pi~.");
ask("Recover a shrinking radius","A spherical bubble of radius 4 cm loses volume at ~16\\pi~ cubic centimetres per second. Find the signed radius rate in cm/s.",solid,start(4,2,-4,3),"-1/4",
  "Loss gives a negative volume rate. Adjust the radius rate to match.","The rate equation is ~-16\\pi=4\\pi(4^2)\\,\\mathrm dr/\\mathrm dt~.",
  "Divide by ~64\\pi~ to obtain ~-1/4~ cm/s.");
ask("Fill a straight cylinder","Water in a vertical cylinder of fixed internal radius 3 cm has depth 2 cm. Its depth rises at 0.75 cm/s. The volume rate is ~k\\pi~ cubic centimetres per second. Give k.",solid,start(2,3,3,0),"27/4",
  "The constant cross-sectional area is the local factor.","The water volume is ~9\\pi h~, giving ~\\mathrm dV/\\mathrm dh=9\\pi~ at every depth.",
  "The volume rate is ~9\\pi(3/4)=27\\pi/4~.");
ask("Drain the cylinder","Water leaves a vertical cylinder of fixed radius 3 cm at ~9\\pi/2~ cubic centimetres per second. Give the signed depth rate in cm/s.",solid,start(5,3,-4,2),"-1/2",
  "Take an increasing depth as positive.","For this cylinder ~\\mathrm dV/\\mathrm dt=9\\pi\\,\\mathrm dh/\\mathrm dt~.",
  "Use ~-9\\pi/2~ for the left side. The depth rate is ~-1/2~ cm/s.");
ask("Allow the surface radius to grow","In an inverted cone the water radius equals half its depth. When the depth is 4 cm it rises at 1 cm/s. Find k if the volume increases at ~k\\pi~ cubic centimetres per second.",solid,start(4,4,4,1),4,
  "The radius changes with the depth. Eliminate it first.","Substituting ~r=h/2~ gives ~V=\\pi h^3/12~, so ~\\mathrm dV/\\mathrm dh=\\pi h^2/4~.",
  "At 4 the volume rate is ~\\pi(16)(1)/4=4\\pi~.");
ask("Work backwards in the cone","In the same shape of inverted cone, ~r=h/2~. Water enters at ~18\\pi~ cubic centimetres per second. Find the depth rate in cm/s when ~h=6~ cm.",solid,start(6,4,4,3),2,
  "The factor at a depth of 6 is the current circular surface area.","For ~V=\\pi h^3/12~ the depth derivative at 6 is ~\\pi(6^2)/4=9\\pi~.",
  "Divide ~18\\pi~ by ~9\\pi~ to get 2 cm/s.");

section("Keep the ladder length fixed",undefined,11,[23,25,26],
  "A 5 m ladder rests against a vertical wall on level ground. Let x be the distance of its foot from the wall and y the height of its top, both in metres. Pythagoras gives ~y=\\sqrt{25-x^2}~. The local factor is ~-x/\\sqrt{25-x^2}=-x/y~. Rightwards and upwards count as positive.",
  ["Connect the two directions","At ~x=3~ the height is 4. If the foot moves out at 0.4 m/s, the top has rate ~(-3/4)(0.4)=-0.3~ m/s. The negative sign describes a downward motion."]);
ask("Check the direction at the wall","The foot of a 5 m ladder moves away from the wall at 1 m/s. At a distance of 3 m from the wall, find the signed vertical rate of the top in m/s.",ladder,start(6,4),"-3/4",
  "Use the fixed length to find the current height.","Pythagoras gives ~y=\\sqrt{25-9}=4~.",
  "The top rate is ~(-x/y)\\,\\mathrm dx/\\mathrm dt=(-3/4)(1)=-3/4~ m/s.");
ask("Lower the top from a different position","The foot of a 5 m ladder is 4 m from the wall and moving away at 0.75 m/s. Find the signed rate of the top in m/s.",ladder,start(8,3),-1,
  "Find the height before forming the ratio.","Here ~y=\\sqrt{25-16}=3~ and ~\\mathrm dy/\\mathrm dx=-4/3~.",
  "Multiplying by ~3/4~ gives ~-1~ m/s.");
ask("Reverse the motion","The foot of a 5 m ladder is 4 m from the wall and moving towards it at 1.5 m/s. Give the signed vertical rate of the top in m/s.",ladder,start(8,-6),2,
  "The distance from the wall is decreasing.","At ~x=4~ the height is 3 and the local factor is ~-4/3~.",
  "The input rate is ~-3/2~, so the output rate is ~(-4/3)(-3/2)=2~ m/s.");
ask("Given the downward speed","The top of a 5 m ladder is 4 m above the ground and sliding down at 1.5 m/s. How fast is the foot moving away from the wall in m/s?",ladder,start(6,4),2,
  "Recover x from the known height. Then solve for the horizontal rate.","Here ~x=\\sqrt{25-16}=3~. The rate equation is ~-3/2=(-3/4)\\,\\mathrm dx/\\mathrm dt~.",
  "Division gives ~\\mathrm dx/\\mathrm dt=2~ m/s. Check the sign against the motion.");
ask("Compare speeds fairly","The foot of a 5 m ladder moves out at a fixed positive speed. At which of the two positions does its top move faster?",ladder,start(6,4),"When the foot is 4 m from the wall",
  "Compare the magnitudes of the two factors.","At 3 m the magnitude is ~3/4~. At 4 m it is ~4/3~.",
  "The input speed is the same, and ~4/3>3/4~. The second position gives the greater downward speed.",
  ["When the foot is 3 m from the wall","When the foot is 4 m from the wall","The speeds are equal."]);

section("Exit check",undefined,6,[28,29,30],
  "Identify what changes, write one relationship and differentiate before inserting the current dimensions. Distinguish a signed rate from a speed. Check the units of the requested rate.",
  ["Read the units","For ~y=5x~ with x in seconds and y in metres, ~\\mathrm dy/\\mathrm dx=5~ metres per second. For an area in square centimetres changing with a radius in centimetres, the factor has units of centimetres. Multiplying it by cm/s gives square centimetres per second."]);
ask("Exit · a changing exponent","For ~y=e^{x-1}~, find ~\\mathrm dy/\\mathrm dt~ at ~x=1~ if ~\\mathrm dx/\\mathrm dt=-5/4~.",chain,start(2,6,-5),"-5/4",
  "At this input the exponential factor is 1.","The derivative with respect to x is ~e^{x-1}~, which is ~e^0=1~ at the stated instant.",
  "The time rate is ~1(-5/4)=-5/4~.");
ask("Exit · work back to a length","A rectangle has width x cm and length ~2x+1~ cm. Its area is 10 square centimetres and decreasing at 2.25 square centimetres per second. Find the signed width rate in cm/s.",plane,start(2,2,-4),"-1/4",
  "Use the area to get the positive width first.","Solve ~2x^2+x-10=(2x+5)(x-2)=0~. The positive width is 2 cm, and ~4x+1=9~ there.",
  "The rate equation is ~-2.25=9\\,\\mathrm dx/\\mathrm dt~, giving ~-1/4~ cm/s.");
ask("Exit · give a height and a rate","The foot of a 5 m ladder is 3 m from the wall and moving away at 1.5 m/s. Give the current height in metres and the signed vertical rate of the top in m/s, in order.",ladder,start(6,6),[4,"-9/8"],
  "Find the height first and use it in the rate factor.","The height is ~\\sqrt{25-3^2}=4~ m.",
  "The vertical rate is ~(-3/4)(3/2)=-9/8~ m/s. The two answers describe different quantities.","ordered");

export const amConnectedRatesDeck=assemble(additionalLessons[99],groups,cards,{model:chain,seed:start(4,1,4)},{
  hook:"The foot of a ladder moves at a steady speed. Does that mean the top also moves at a steady speed?",
  objective:"Connect rates through a common variable and interpret changes of length, area, volume and position with signed units.",
  success:"I can choose the correct factor, solve for a missing rate and explain what a negative or zero rate means.",
  codes:"0606 · 14.7 · Connected rates of change",
  homework:"For ~y=x^2+1~ find the output rate at 4 when the input rate is −3. A sphere of radius 5 cm gains ~20\\pi~ cubic centimetres per second. Find its radius rate. A 5 m ladder has its foot 4 m from the wall and moving in at 0.6 m/s. Find the vertical rate of the top.",
  examples,notes:[
    ["Link","Write both changing quantities in one equation."],
    ["Order","Differentiate the relationship before inserting the current size."],
    ["Signs","A falling quantity has a negative time rate."],
    ["Reversing","Check that the local factor is non-zero before dividing."],
    ["Units","Track the input and output dimensions separately."]
  ]
});
