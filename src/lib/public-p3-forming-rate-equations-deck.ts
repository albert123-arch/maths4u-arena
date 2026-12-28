import {advancedLessons} from "./public-advanced-lessons";
import type {P3RateEquationsModel} from "./public-p3-forming-rate-equations-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<P3RateEquationsModel>();
const flow="p3FlowSigns",direct="p3ProportionSlope",fit="p3CalibratePower",inverse="p3InverseSpeed",net="p3BalanceFlow";
const start=(...v:number[])=>[...v,0];

const options=["A","B","C"];

section("Name the quantity and its rate",undefined,9,[1,3,5],
  "A differential equation relates a derivative to other quantities. Define the quantity and the independent variable first. If V is a volume in litres and t is time in minutes, then ~\\frac{\\mathrm dV}{\\mathrm dt}~ is the signed rate in litres per minute. Incoming flow adds volume and outgoing flow removes it. In the first lab the vertical axis shows volume, so the rate is the gradient.",
  ["Starting level and slope","A tank starts with 50 L. A pump adds 9 L/min while a drain removes 4 L/min. The initial condition is ~V(0)=50~ and the differential equation is ~\\frac{\\mathrm dV}{\\mathrm dt}=9-4=5~. The starting level sets the intercept on a graph of V against t."]);
ask("Read the signed rate","Water enters a vessel at 5 L/min and leaves at 2 L/min. Find ~\\frac{\\mathrm dV}{\\mathrm dt}~ in L/min while both flows continue.",
  flow,start(4,0,0),3,"List the flow into the vessel first.",
  "The gain contributes ~+5~ and the loss contributes ~-2~ litres per minute.",
  "The signed rate is ~5-2=3~ L/min. This is the slope of the volume graph.");
ask("A decreasing depth","A depth h falls at 7 mm per hour. Time t is measured in hours and h in millimetres. Find ~\\frac{\\mathrm dh}{\\mathrm dt}~.",
  flow,start(6,0,1),-7,"The speed of a fall is positive, but what happens to the depth?",
  "Each additional hour decreases h by 7 mm.",
  "The signed rate of change is ~-7~ mm per hour.");
ask("Match the time units","A pipe adds 180 L per hour to a tank. A second pipe removes 800 mL per minute. Find the rate of change of volume in L/min.",
  flow,start(2,1,1),"11/5","Express both flows in litres per minute before subtracting.",
  "The input is ~\\frac{180}{60}=3~ L/min. The output is ~\\frac{800}{1000}=\\frac45~ L/min.",
  "The net rate is ~3-\\frac45=\\frac{11}5~ L/min.");
ask("Separate data from a rule","A tank contains 36 L at noon. Starting at noon, a drain removes 3 L/min with no inflow. Which statement is the differential equation if t is minutes after noon? (A) ~V(0)=36~. (B) ~\\frac{\\mathrm dV}{\\mathrm dt}=-3~. (C) ~V=36-3t~.",
  flow,start(5,0,1),"B","Identify the statement that contains a derivative.",
  "A states an initial value. C gives the volume directly until the tank empties.",
  "B relates the signed rate to the outflow. It is the differential equation.",options);
ask("Infer the outlet flow","A vessel gains water at 5 L/min through an inlet. Its total volume falls from 16 L to 10 L in six minutes. Both flows are constant. Find the outflow in L/min.",
  flow,start(6,0,1),6,"Find the gradient and make it equal to inflow minus outflow.",
  "The gradient is ~\\frac{10-16}6=-1~ L/min. This is also the instantaneous rate because the flows are constant.",
  "If the outflow is R then ~5-R=-1~, so ~R=6~ L/min.");

section("Make proportionality precise",undefined,10,[6,7,8,10],
  "For a positive quantity q, proportional growth gives ~\\frac{\\mathrm dq}{\\mathrm dt}=kq~ with ~k>0~. Proportional loss gives ~\\frac{\\mathrm dq}{\\mathrm dt}=-kq~. The loss rate quoted in words is a positive magnitude. Here the graph shows rate against q, so its gradient is the signed multiplier. Keep the axis labels in view as you switch models.",
  ["From words to a rule","A coating loses mass at a rate proportional to its current mass m. When ~m=60~ g it loses 3 g per day. With t in days, ~-3=-60k~ gives ~k=\\frac1{20}~ per day. Thus ~\\frac{\\mathrm dm}{\\mathrm dt}=-\\frac{m}{20}~."]);
ask("Form the loss equation","The volume q decreases at a rate proportional to q. In the form ~\\frac{\\mathrm dq}{\\mathrm dt}=akq~ with ~k>0~, find the sign factor ~a~ if k is the constant of proportionality.",
  direct,start(4,0,0),-1,"For a positive amount the derivative must be negative.",
  "The magnitude of the loss is ~kq~.",
  "Subtract that loss to get ~\\frac{\\mathrm dq}{\\mathrm dt}=-kq~. Thus ~a=-1~.");
ask("Find a growth constant","A liquid expands at a rate proportional to its current volume. At 40 L the instantaneous increase is 8 L/h. Find k in ~\\frac{\\mathrm dq}{\\mathrm dt}=kq~, with t in hours.",
  direct,start(4,1,0),"1/5","Pair the rate and the amount measured at the same time.",
  "Substitution gives ~8=40k~.",
  "Divide by the current volume to obtain ~k=\\frac8{40}=\\frac15~ per hour.");
ask("Predict a smaller loss","A dye fades at a rate proportional to the remaining mass. At 45 g the mass decreases at 6 g/h. Find the signed rate in g/h when 15 g remains.",
  direct,start(3,0,1),-2,"The new mass is one third of the measured mass.",
  "The positive constant is ~k=\\frac6{45}=\\frac2{15}~ per hour.",
  "At 15 g, ~\\frac{\\mathrm dm}{\\mathrm dt}=-\\frac2{15}(15)=-2~ g/h.");
ask("Choose the unit of k","If ~\\frac{\\mathrm dm}{\\mathrm dt}=km~ with m measured in grams and t in seconds, what is the unit of k?",
  direct,start(6,1,0),"Per second","Divide the unit of the rate by the unit of the amount.",
  "The derivative has units of grams per second.",
  "Dividing by grams leaves reciprocal seconds. Thus k is measured per second.",["Grams per second","Seconds","Per second"]);
ask("Identify a valid observation","A substance follows ~\\frac{\\mathrm dm}{\\mathrm dt}=-km~ with constant ~k>0~. At 24 g the signed rate is −3 g/min. Which observation is consistent with the same rule? (A) at 16 g, −2 g/min. (B) at 12 g, −3 g/min. (C) at 8 g, 1 g/min.",
  direct,start(2,0,1),"A","The signed rate divided by the mass must be constant.",
  "The required ratio is ~-\\frac3{24}=-\\frac18~ per minute.",
  "A gives ~-\\frac2{16}=-\\frac18~. B gives ~-\\frac14~, and C has the wrong sign.",options);

section("Calibrate a power law",undefined,11,[11,12,14,15],
  "If a rate is proportional to the square of q, write ~\\frac{\\mathrm dq}{\\mathrm dt}=kq^2~ for growth. A single non-zero observation fixes k once you have chosen the model. It cannot by itself decide between a direct law and a square law. In the lab switch the power while keeping the marked observation fixed.",
  ["One observation, two predictions","At ~q=3~ the rate is 18. The laws ~6q~ and ~2q^2~ both give 18 there. At ~q=6~ they predict 36 and 72 respectively. A new observation at that amount can distinguish them."]);
ask("Fit a square law","The volume q grows according to ~\\frac{\\mathrm dq}{\\mathrm dt}=kq^2~. The rate is 4 L/min when ~q=4~ L. Find k for these units.",
  fit,start(4,0,0),"1/4","Divide by the square of the observed amount.",
  "Use ~4=k(4^2)=16k~.",
  "Hence ~k=\\frac4{16}=\\frac14~.");
ask("Double the amount","A direct law and a square law each predict a growth rate of 4 L/min at 4 L. At 8 L, give their predicted rates in L/min, direct first.",
  fit,start(8,1,0),[8,16],"Doubling the input multiplies its square by four.",
  "The direct rule is ~\\frac{\\mathrm dq}{\\mathrm dt}=q~ and gives 8.",
  "The square rule is ~\\frac{\\mathrm dq}{\\mathrm dt}=\\frac14 q^2~ and gives ~\\frac{64}4=16~.","ordered");
ask("Change the observation","In a second trial the rate at 4 L is 8 L/min. Assuming the square law, find the rate in L/min at 3 L.",
  fit,start(3,1,1),"9/2","Calibrate again using the new data.",
  "Now ~k=\\frac8{16}=\\frac12~.",
  "At 3 L the predicted rate is ~\\frac12(3^2)=\\frac92~ L/min.");
ask("A shrinking area","An area A in square metres decreases at a rate proportional to the square root of A. It loses 12 square metres per day when ~A=64~. Write the equation as ~\\frac{\\mathrm dA}{\\mathrm dt}=c\\sqrt A~ and find c.",
  fit,start(4,1,0),"-3/2","Read the word decreases as a sign on the derivative.",
  "At the observation, ~-12=c\\sqrt{64}=8c~.",
  "Thus ~c=-\\frac32~. The negative sign records a loss.");
ask("Discriminate between powers","A rate is proportional to ~q^n~, where ~n~ is constant. When q triples from 2 to 6, the rate rises from 5 to 45. Find n.",
  fit,start(6,1,1),2,"Divide the two rate equations to eliminate the constant.",
  "The ratio is ~\\frac{45}5=\\left(\\frac62\\right)^n~, so ~9=3^n~.",
  "Since ~9=3^2~, the exponent is 2.");

section("Model an inverse rate",undefined,10,[16,18,20],
  "An increasing distance x that changes at a rate inversely proportional to its square satisfies ~\\frac{\\mathrm dx}{\\mathrm dt}=\\frac{k}{x^2}~ with ~x>0~. Multiplying the rate by ~x^2~ gives a constant. For an inverse first power multiply by x instead. A falling positive speed can still mean that distance is increasing.",
  ["Check the scale factor","A marker moves so that ~\\frac{\\mathrm dx}{\\mathrm dt}=\\frac{k}{x}~. Its speed is 5 m/s at 6 m, so ~k=30~. At 15 m its speed is ~\\frac{30}{15}=2~ m/s. Both observations have the same product of speed and distance."]);
ask("Read inverse square","A point moves away from the origin with speed inversely proportional to the square of its distance x. Which right-hand side gives ~\\frac{\\mathrm dx}{\\mathrm dt}~ for positive k? (A) ~kx^2~. (B) ~\\frac{k}{x}~. (C) ~\\frac{k}{x^2}~.",
  inverse,start(1,0,0),"C","Ask what happens when x doubles.",
  "An inverse-square speed is positive and becomes a quarter as large when the distance doubles.",
  "Only C has both properties. A grows by a factor of four and B halves.",options);
ask("Recover the constant","A positive distance x grows according to ~\\frac{\\mathrm dx}{\\mathrm dt}=\\frac{k}{x^2}~. When ~x=2~ m the speed is 3 m/s. Find k.",
  inverse,start(1,1,0),12,"Multiply both sides by the square of the distance.",
  "At the observation, ~3=\\frac{k}{2^2}~.",
  "Multiplying by 4 gives ~k=12~.");
ask("Compare two inverse laws","At 2 m, two models each predict 6 m/s. At 4 m, give the speeds in m/s predicted by an inverse first-power and an inverse-square law, in that order.",
  inverse,start(3,1,1),[3,"3/2"],"The input doubles between observations.",
  "For ~\\frac{k}{x}~ we get ~k=12~, so the new speed is ~\\frac{12}4=3~.",
  "For ~\\frac{c}{x^2}~ we get ~c=24~, so the new speed is ~\\frac{24}{16}=\\frac32~.","ordered");
ask("Inward motion","A point moves towards the origin along the positive x axis. Its speed is inversely proportional to x and is 8 m/s at ~x=3~ m. Find ~\\frac{\\mathrm dx}{\\mathrm dt}~ in m/s at ~x=12~ m.",
  inverse,start(2,0,1),-2,"Speed is a magnitude. Decide the direction of the change in x.",
  "The positive speed constant is ~8(3)=24~.",
  "As x decreases, ~\\frac{\\mathrm dx}{\\mathrm dt}=-\\frac{24}{x}~. At 12 m the signed rate is −2 m/s.");
ask("What stays fixed?","Suppose the positive speed v obeys an inverse-square law in distance x. Which expression remains constant? (A) ~xv~. (B) ~x^2v~. (C) ~\\frac{v}{x^2}~.",
  inverse,start(7,1,0),"B","Rearrange the rate law to isolate k.",
  "Write ~v=\\frac{k}{x^2}~ for ~x>0~.",
  "Multiplying by ~x^2~ gives ~x^2v=k~, so B is constant.",options);

section("Combine inputs and losses",undefined,13,[21,22,24,27],
  "A steady input g and a loss proportional to q give the model ~\\frac{\\mathrm dq}{\\mathrm dt}=g-kq~ with ~g,k>0~. For an equilibrium the right-hand side is zero. Below the equilibrium a positive rate pushes q upwards. Above it a negative rate pushes q downwards. Check that the proposed balance lies within any physical limit.",
  ["Input and a proportional leak","An inlet adds 15 L/min. The leak removes 6 L/min at 30 L and is proportional to the volume. Its constant is ~\\frac6{30}=0.2~ per minute. The net rate is ~15-0.2q~, so the balance is ~q=75~ L. At 60 L the liquid still gains 3 L/min."]);
ask("Find the balance volume","A tank gains 8 L/min. Its loss in L/min equals 0.2 times its current volume q in litres. Find the volume at which the rate is zero.",
  net,start(4,0,0),40,"Equate the input and output rates.",
  "The differential equation is ~\\frac{\\mathrm dq}{\\mathrm dt}=8-0.2q~.",
  "For a balance, ~0.2q=8~. Hence ~q=40~ L.");
ask("Test both sides","For ~\\frac{\\mathrm dq}{\\mathrm dt}=12-0.4q~, find the signed rates at ~q=20~ and ~q=50~, in order.",
  net,start(5,1,1),[4,-8],"Evaluate the whole expression at each amount.",
  "At 20, the rate is ~12-0.4(20)=4~.",
  "At 50, the rate is ~12-0.4(50)=-8~. The two signs point towards the equilibrium at 30.","ordered");
ask("Recover a leak constant","A vessel receives 14 L/min. At 50 L its volume is increasing at 4 L/min. If the loss rate is k times the volume, find k.",
  net,start(5,1,0),"1/5","The observed 4 L/min is the net rate.",
  "The outgoing flow at 50 L is ~14-4=10~ L/min.",
  "Hence ~50k=10~ and ~k=\\frac15~ per minute.");
ask("Use two readings","The net rate in L/min is ~a-bq~. At 10 L the rate is 7 L/min and at 40 L it is 1 L/min. Find ~a,b~ in order.",
  net,start(1,0,0),[9,"1/5"],"Subtract the two equations to remove the steady input.",
  "We have ~a-10b=7~ and ~a-40b=1~. Thus ~30b=6~, giving ~b=\\frac15~.",
  "Use the first reading to get ~a=7+10\\left(\\frac15\\right)=9~.","ordered");
ask("Balance beyond the rim","A container holds at most 35 L. Before it fills, ~\\frac{\\mathrm dq}{\\mathrm dt}=8-0.2q~ in L/min. What is the predicted incoming net rate just as q reaches capacity, before overflow is included?",
  net,start(3,0,0),1,"Check whether the theoretical equilibrium lies above the rim.",
  "The balance would be at ~q=40~ L. This exceeds capacity.",
  "At the rim the rate from the given law is ~8-0.2(35)=1~ L/min. Beyond this point overflow needs its own term.");
ask("Rate towards a target","The temperature T of an object changes at a rate proportional to the signed difference ~18-T~. At ~T=30~ it cools by 3 degrees per minute. Find the signed rate at ~T=10~, in degrees per minute.",
  net,start(2,1,0),2,"Use a negative derivative for the cooling observation.",
  "Write ~\\frac{\\mathrm dT}{\\mathrm dt}=k(18-T)~. Then ~-3=k(18-30)~ gives ~k=\\frac14~.",
  "At 10 degrees the rate is ~\\frac14(18-10)=2~ degrees per minute. The object warms up.");
ask("A changing cross-section","A tank gains 12 cubic metres of water per minute and loses ~2h~ cubic metres per minute at depth h metres. Its water volume is ~V=3h^2~ cubic metres. Find ~\\frac{\\mathrm dh}{\\mathrm dt}~ in m/min at ~h=2~.",
  net,start(2,1,1),"2/3","Write the volume rate first. Convert it to a depth rate using the chain rule.",
  "The net rate is ~\\frac{\\mathrm dV}{\\mathrm dt}=12-2h~. Since ~\\frac{\\mathrm dV}{\\mathrm dh}=6h~, we have ~6h\\frac{\\mathrm dh}{\\mathrm dt}=12-2h~.",
  "At ~h=2~, this gives ~12\\frac{\\mathrm dh}{\\mathrm dt}=8~, so the depth increases at ~\\frac23~ m/min.");

section("Exit check",undefined,7,[28,29,30],
  "State the changing quantity, set the sign and choose the factor named in the question. Insert the observations to find the constant. Check the equation at another value, at a balance or by comparing its units.",
  ["A prediction to challenge","A model gives ~\\frac{\\mathrm dq}{\\mathrm dt}=6-0.5q~. Someone predicts that q increases when ~q=14~. Substitution gives ~6-7=-1~, contradicting the prediction. The balance is 12."]);
ask("Exit · a signed coefficient","The mass m decreases at a rate proportional to m. It loses 9 g per hour when ~m=48~ g. For ~\\frac{\\mathrm dm}{\\mathrm dt}=cm~ with time in hours, find c.",
  direct,start(6,1,1),"-3/16","Include the sign in c.",
  "The observation gives ~-9=48c~.",
  "Hence ~c=-\\frac9{48}=-\\frac3{16}~ per hour.");
ask("Exit · an inverse prediction","A speed is inversely proportional to the square of the distance x. At ~x=3~ m it is 8 m/s. Find the speed in m/s at ~x=12~ m.",
  inverse,start(2,1,1),"1/2","The new distance is four times as large.",
  "The law is ~v=\\frac{72}{x^2}~ because ~8(3^2)=72~.",
  "At 12 m, ~v=\\frac{72}{144}=\\frac12~ m/s.");
ask("Exit · choose the input","A tank has a constant input R in L/min and loses ~0.3q~ L/min at volume q litres. The required equilibrium is 70 L. Determine R.",
  net,start(7,1,0),21,"Set the derivative to zero at the target volume.",
  "The net rate is ~R-0.3q~.",
  "At balance ~0=R-0.3(70)~, so ~R=21~ L/min.");

export const p3RateEquationsDeck=assemble(advancedLessons.find(l=>l.id==="p3RateEquations")!,groups,cards,{model:fit,seed:start(4,0,0)},{
  hook:"Two rate laws match a measurement at four litres. Switch between them, then move to eight litres. What second measurement would separate their predictions?",
  objective:"Translate a statement into a signed differential equation, determine a constant and test the model against a second observation.",
  success:"I can identify the dependent variable, choose a sign and power, track units and check the behaviour near a balance.",
  codes:"9709 P3 · 3.8 Differential equations · Forming a model",
  homework:"A quantity q falls at a rate proportional to its square and loses 3 units per hour at 6 units. Form its differential equation. A speed varies inversely with distance and is 7 m/s at 4 m. Predict it at 14 m. For a tank gaining 10 L/min and losing 6 L/min at 24 L in proportion to its volume, find the balance volume.",
  examples,notes:[
    ["Units","Divide the unit of the quantity by the unit of time."],
    ["Sign","A positive loss magnitude contributes a negative term."],
    ["Constant","Use the amount and the instantaneous rate at the same moment."],
    ["Inverse square","The rate multiplied by the square of the input is constant."],
    ["Balance","Set the net rate to zero and test both sides."]
  ]
});
