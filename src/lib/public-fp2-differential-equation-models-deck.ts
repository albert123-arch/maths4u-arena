import {advancedLessons} from "./public-advanced-lessons";
import type {FP2EquationModelsModel} from "./public-fp2-differential-equation-models-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<FP2EquationModelsModel>();
const a="fp2EquationModelsBalance",b="fp2EquationModelsPeak",c="fp2EquationModelsGrowth",d="fp2EquationModelsDamping",e="fp2EquationModelsPeriodic";
const start=(...v:number[])=>[...v,0];

section("Translate a balance into a rate",undefined,10,[1,2,4],
  "Define the variables, the units and the assumptions. In a well-mixed tank the concentration leaving is the current mass divided by the volume. The mass rate equals the incoming mass per unit time minus the outgoing mass per unit time. Equal liquid flow rates keep the volume fixed. The equilibrium mass makes the net rate zero.",
  ["Dye in a mixing tank","A 20 L tank receives 5 L/min of liquid containing 2 g/L of dye. Mixed liquid leaves at 5 L/min. Let y be dye mass in grams after x minutes. Then ~y'=5(2)-5y/20=10-y/4~. The equilibrium is 40 g. The difference ~y-40~ decays at a rate proportional to its size, so ~y=40+(y_0-40)e^{-x/4}~. With no dye initially, ~y=40(1-e^{-x/4})~. Differentiating gives ~10e^{-x/4}~ g/min, equal to the net rate."]);
ask("Calculate the incoming mass rate","A pipe delivers 6 L/min at 1.5 g/L into a tank. How many grams enter per minute?",
  a,start(0,0),9,"Cancel the litres in the two units.",
  "Multiply the flow by the concentration to obtain ~6(1.5)~.",
  "The incoming mass rate is 9 g/min.");
ask("Write the outflow","A well-mixed tank holds 30 L and contains y grams of salt. Liquid leaves at 3 L/min. Which expression is the salt mass leaving per minute?",
  a,start(2,1),"~y/10~","Start with grams per litre.",
  "The concentration is ~y/30~ g/L.",
  "Multiplying by 3 L/min gives ~3y/30=y/10~ g/min.",["~3y~","~y/10~","~10y~"]);
ask("Interpret a negative rate","A dye mass y in grams satisfies ~y'=10-y/4~, where time is in minutes. What is the signed rate in g/min when the tank contains 60 g?",
  a,start(0,1),-5,"Substitute the current mass.",
  "Dye leaves at ~60/4=15~ g/min and enters at 10 g/min.",
  "The net rate is ~10-15=-5~ g/min. The mass is decreasing.");
ask("Predict a steady mass","A 24 L tank receives 4 L/min of liquid at 3 g/L. The same volume of mixed liquid leaves each minute. Find the equilibrium mass of solute in grams.",
  a,start(4,0),72,"Balance incoming and outgoing solute rates.",
  "The incoming rate is 12 g/min and the outgoing rate is ~4y/24=y/6~ g/min.",
  "Equating them gives ~y=72~ g. The resulting concentration is 3 g/L.");
ask("Time to halve a gap","A mass in grams follows ~y=40+20e^{-x/4}~ after x minutes. It first reaches 50 g at ~x=k\\ln 2~. Find k.",
  a,start(6,1),4,"Set the excess above 40 equal to 10.",
  "We need ~20e^{-x/4}=10~, so ~-x/4=\\ln(1/2)=-\\ln 2~.",
  "Thus ~x=4\\ln 2~ minutes and ~k=4~.");

section("Locate a maximum in the model domain",undefined,10,[6,7,9,10],
  "A changing input can make a quantity rise and then fall. Solve the rate equation, find where the derivative vanishes and check its sign on the allowed time interval. Compare endpoints when the model runs only for a fixed time.",
  ["A fading supply","A filter receives material at ~6e^{-x}~ mg/h and loses it at y mg/h, where y is its mass in mg after x hours. From ~y'+y=6e^{-x}~ we obtain ~(e^xy)'=6~, hence ~y=(6x+C)e^{-x}~. For ~y(0)=0~, ~C=0~. Then ~y'=6(1-x)e^{-x}~ is positive before hour 1 and negative afterwards. The maximum is ~6/e~ mg. As ~x\\to\\infty~, the mass tends to zero since the exponential decay dominates x."]);
ask("Find the peak time","A mass in mg follows ~y=8xe^{-2x}~ for ~x\\ge0~ hours. At what time in hours is it largest?",
  b,start(0,0),"1/2","Factor the derivative into an exponential and a line.",
  "We have ~y'=8(1-2x)e^{-2x}~.",
  "The derivative changes from positive to negative at ~x=1/2~ hour, giving the maximum.");
ask("Begin with material present","With ~y'+y=6e^{-x}~ and ~y(0)=3~, the mass is ~y=(6x+3)e^{-x}~ mg. Find the peak time in hours.",
  b,start(1,1),"1/2","Differentiate both factors.",
  "The derivative is ~(3-6x)e^{-x}~.",
  "It changes from positive to negative at ~x=1/2~ hour. The starting mass brings the peak forward.");
ask("Read the peak mass","For ~y=12xe^{-x}~ mg at time ~x\\ge0~ hours, the maximum is ~k/e~ mg. Find k.",
  b,start(2,0),12,"Find the time first.",
  "The derivative ~12(1-x)e^{-x}~ changes sign from positive to negative at 1.",
  "Substitution gives ~y(1)=12/e~ mg, hence ~k=12~.");
ask("Respect a time window","A signal has strength ~y=xe^{-x/3}~ during ~0\\le x\\le2~ seconds. When, in seconds, does its largest recorded value occur?",
  b,start(4,1),2,"Check whether a stationary point lies in the interval.",
  "The derivative is ~(1-x/3)e^{-x/3}~, positive throughout the recording.",
  "The stationary point at 3 s lies outside the interval. The largest recorded value occurs at 2 s.");
ask("Compare long-term terms","What is the limiting mass in mg as ~x\\to\\infty~ for ~y=5+(4+7x)e^{-2x}~?",
  b,start(8,0),5,"Compare exponential growth with linear growth in the quotient.",
  "The term ~(4+7x)/e^{2x}~ tends to zero because the denominator grows faster.",
  "The mass therefore approaches 5 mg.");

section("Eliminate a growing term",undefined,11,[11,12,14,15],
  "Some models contain a growing exponential as well as a decaying one. For bounded motion at all future times, the coefficient of each growing component must vanish. Determine what this requires of the initial data. Check whether it is physically reasonable to extrapolate a model indefinitely.",
  ["Choose the launch rate","A displacement y in cm after x seconds satisfies ~y''+y'-2y=-8~ with ~y(0)=5~. The roots are ~1,-2~ and a constant PI is 4. Thus ~y=4+Ae^x+(1-A)e^{-2x}~. The initial velocity is ~3A-2~ cm/s. To stay bounded we require ~A=0~, hence velocity ~-2~ cm/s. The resulting displacement ~4+e^{-2x}~ tends to 4 cm. A velocity of ~-1/2~ cm/s gives ~A=1/2~, so the predicted displacement eventually grows without bound."]);
ask("Remove a growing component","For ~x\\ge0~ a temperature model is ~y=18+(k-3)e^{2x}+4e^{-x}~. Find k if the prediction stays bounded for all future time.",
  c,start(0,0),3,"Only one term grows without bound.",
  "The multiplier of ~e^{2x}~ must be zero, so ~k-3=0~.",
  "Hence ~k=3~. The remaining expression approaches 18.");
ask("Compute the surviving coefficient","A displacement is ~y=4+Ae^x+(1-A)e^{-2x}~ cm. Time is in seconds and the initial velocity is 1 cm/s. Find A.",
  c,start(2,1),1,"Evaluate the derivative at zero.",
  "The velocity at zero is ~A-2(1-A)=3A-2~.",
  "Solving ~3A-2=1~ gives ~A=1~. Here the decaying term vanishes.");
ask("Select a bounded launch","A displacement ~y=Ae^{3x}+Be^{-x}~ cm starts at 6 cm. Find the initial velocity in cm/s that keeps y bounded for all ~x\\ge0~ seconds.",
  c,start(4,0),-6,"Eliminate the growing term before applying the height.",
  "We need ~A=0~ and ~A+B=6~, so ~B=6~.",
  "The derivative is then ~-6e^{-x}~, giving initial velocity ~-6~ cm/s.");
ask("Distinguish early and late behaviour","For ~y=4+\\frac12e^x+\\frac12e^{-2x}~ cm, which describes the displacement for ~x\\ge0~ seconds?",
  c,start(5,1),"It falls at first and eventually grows without bound","Compare the initial slope and the dominant term.",
  "The initial derivative is ~1/2-1=-1/2~ cm/s.",
  "The decaying term tends to zero while ~e^x/2~ grows without bound. The early decrease eventually reverses.",["It increases throughout","It tends to 4 cm","It falls at first and eventually grows without bound"]);
ask("Check the practical domain","A simple stock model predicts ~y=80-5x~ litres after x hours. What is the latest time in hours for which the prediction is nonnegative?",
  c,start(6,0),16,"A remaining volume cannot be negative.",
  "Requiring ~80-5x\\ge0~ gives ~x\\le16~.",
  "At 16 hours the supply is empty. Beyond that time the model predicts a negative volume.");

section("Read oscillations and damping",undefined,10,[16,17,19],
  "For ~A\\cos bx+B\\sin bx~ with ~b>0~, the amplitude is ~\\sqrt{A^2+B^2}~ and the period is ~2\\pi/b~. Write the wave as ~R\\cos(bx-\\phi)~ with ~R\\cos\\phi=A,R\\sin\\phi=B~. A decaying exponential multiplying the wave makes its deviation shrink.",
  ["Identify a limiting height","A height y in cm satisfies ~y''+2y'+5y=15~, ~y(0)=5,y'(0)=-2~ with time x in seconds. The roots are ~-1\\pm2i~. The solution is ~3+e^{-x}(A\\cos 2x+B\\sin 2x)~. The conditions give ~A=2~ and ~-A+2B=-2~, so ~B=0~. Since ~\\lvert y-3\\rvert\\le2e^{-x}~, the height tends to 3 cm. Without decay, ~3+2\\cos 2x~ continues between 1 cm and 5 cm."]);
ask("Find the amplitude","A position is ~y=8+5\\cos 2x-12\\sin 2x~ cm. Find the amplitude in cm.",
  d,start(0,0),13,"The centre does not contribute to amplitude.",
  "The oscillating part has coefficients 5 and ~-12~.",
  "Its amplitude is ~\\sqrt{5^2+(-12)^2}=13~ cm.");
ask("Use angular frequency","A signal varies as ~4\\sin(3x)~ with time x in seconds. Its period is ~k\\pi~ seconds. Find k.",
  d,start(2,1),"2/3","One cycle requires an angle change of ~2\\pi~.",
  "Setting ~3T=2\\pi~ gives ~T=2\\pi/3~ seconds.",
  "Hence ~k=2/3~.");
ask("Find both extreme values","A gauge gives ~y=10+3\\cos x+4\\sin x~ mm. Give its minimum and maximum readings in mm, in that order, over a whole cycle.",
  d,start(4,0),[5,15],"Combine the waves into a single amplitude.",
  "The amplitude is ~\\sqrt{9+16}=5~ mm.",
  "About the centre 10 mm the range is ~10-5~ to ~10+5~, giving 5 and 15 mm.","ordered");
ask("Identify the phase quadrant","Write ~-3\\cos x+4\\sin x=5\\cos(x-\\phi)~ with ~0\\le\\phi<2\\pi~. Which quadrant contains ~\\phi~?",
  d,start(6,1),"Second","Check the signs of cosine and sine in the phase angle.",
  "Expansion gives ~5\\cos\\phi=-3~ and ~5\\sin\\phi=4~.",
  "Negative cosine and positive sine put the angle in the second quadrant.",["First","Second","Fourth"]);
ask("Bound the deviation","For ~y=7+e^{-x}(3\\cos 2x-4\\sin 2x)~ cm, find the smallest K such that ~\\lvert y-7\\rvert\\le Ke^{-x}~ for all ~x\\ge0~.",
  d,start(8,1),5,"Find the amplitude before applying decay.",
  "After cancelling the positive exponential the bound must cover the wave of amplitude ~\\sqrt{3^2+4^2}=5~.",
  "The wave attains both extrema during a cycle, so the smallest K is 5.");

section("A periodic input can survive",undefined,12,[21,22,24,26],
  "A decaying complementary function need not imply a constant limiting value. If the particular integral is periodic, the difference from that periodic curve can tend to zero while the quantity itself keeps changing. State which part vanishes and what remains.",
  ["Follow a driven sensor","A voltage y satisfies ~y'+y=6+7\\cos x+\\sin x~, ~y(0)=5~, with time x in hours. A PI ~6+A\\cos x+B\\sin x~ requires ~A+B=7~ and ~B-A=1~, so ~A=3,B=4~. Adding ~Ce^{-x}~ and fitting the reading gives ~C=-4~. Thus ~y=6+3\\cos x+4\\sin x-4e^{-x}~ V. The last term decays. The remaining wave has amplitude 5 V and period ~2\\pi~ hours. There is no constant limit."]);
ask("Recover a starting correction","A sensor reads ~y=6+3\\cos x+4\\sin x+Ce^{-x}~ V. Find C for an initial reading of 11 V.",
  e,start(0,0),2,"Evaluate at zero.",
  "At zero the cosine is 1 and the sine is 0.",
  "Thus ~9+C=11~, giving ~C=2~.");
ask("Isolate the persistent terms","For ~y=4+2\\sin x-7e^{-3x}~ V, which function differs from y by a quantity tending to zero as x increases?",
  e,start(2,1),"~4+2\\sin x~","Remove only the vanishing term.",
  "Subtracting ~4+2\\sin x~ leaves ~-7e^{-3x}~, which tends to zero.",
  "Subtracting either of the other choices leaves a nonzero oscillation.",["~4+2\\sin x~","~4~","~-7e^{-3x}~"]);
ask("Compare two records","Two sensors follow ~y'+2y=8+3\\cos x~ with readings differing by 6 V at zero. Their absolute difference at ~x=\\ln 2~ hours is how many volts?",
  e,start(4,0),"3/2","Subtract their equations.",
  "The difference w satisfies ~w'+2w=0~, so ~\\lvert w\\rvert=6e^{-2x}~.",
  "At ~\\ln 2~ this is ~6/4=3/2~ V.");
ask("Recover a periodic PI","A voltage satisfies ~y'+y=8+6\\cos x~. Find ~A,B~ in the periodic response ~8+A\\cos x+B\\sin x~.",
  e,start(5,1),[3,3],"The missing sine coefficient is zero.",
  "Substitution gives ~A+B=6~ and ~B-A=0~.",
  "Thus ~A=B=3~, so the periodic response is ~8+3\\cos x+3\\sin x~ V.","ordered");
ask("Prove that a limit fails","For ~y=5+2\\cos x+e^{-x}~, compare ~x=2n\\pi~ with ~x=(2n+1)\\pi~ as the integer n tends to infinity. Give the two limiting readings in that order.",
  e,start(6,0),[7,3],"Evaluate cosine at even and odd multiples of pi.",
  "The exponential tends to zero in both sequences. The cosine values are 1 and ~-1~.",
  "The limits are ~5+2=7~ and ~5-2=3~. Their difference rules out a single limiting reading.","ordered");
ask("Measure the transient","A sensor differs from its periodic response by ~-8e^{-x}~ V after x hours. When the absolute error first reaches 1 V, ~x=k\\ln 2~. Find k.",
  e,start(7,1),3,"Work with the magnitude of the error.",
  "We need ~8e^{-x}=1~, giving ~x=\\ln 8~ hours.",
  "Since ~\\ln 8=3\\ln 2~, we have ~k=3~.");
ask("Read the persistent period","A signal is ~y=2+5\\sin(4x)+e^{-x}~ V. The persistent part has period ~k\\pi~ hours. Find k.",
  e,start(8,0),"1/2","Ignore the decaying term only when considering the persistent part.",
  "The remaining wave has angular frequency 4 radians per hour.",
  "Its period is ~2\\pi/4=\\pi/2~ hours, giving ~k=1/2~.");

section("Report a result in context",undefined,7,[28,29,30],
  "Translate the final expression back into the measured quantity. State the time domain and units. Distinguish a limiting level, a peak and a persistent oscillation. A quantity can approach a value without reaching it at any finite time.",
  ["Reach a specified level","A room starts at 28 degrees Celsius and cools according to ~y'=-\\frac12(y-20)~ with time x in hours. Solving for the excess gives ~y=20+8e^{-x/2}~. To reach 22 degrees, solve ~8e^{-x/2}=2~, so ~x=2\\ln 4~ hours. The model predicts approach to 20 degrees from above. At every finite time the exponential is positive."]);
ask("Exit · Predict a limiting concentration","In a 40 L tank the mass in grams is ~y=100-60e^{-x/8}~ after x minutes. Find the limiting concentration in g/L.",
  a,start(5,0),"5/2","Use the limiting mass and the fixed volume.",
  "As x increases, the mass tends to 100 g.",
  "Divide by 40 L to obtain ~100/40=5/2~ g/L.");
ask("Exit · Time of greatest mass","A filter holds ~y=(2+6x)e^{-x}~ mg for ~x\\ge0~ hours. Find the time of maximum mass in hours.",
  b,start(1,1),"2/3","Differentiate both factors.",
  "The derivative is ~(4-6x)e^{-x}~.",
  "The sign changes from positive to negative at ~x=4/6=2/3~ hour.");
ask("Exit · Interpret the surviving wave","A pressure in kPa follows ~y=12+8\\cos 2x+6\\sin 2x-3e^{-x}~. Give the centre and amplitude of the persistent oscillation in kPa, in that order.",
  e,start(2,0),[12,10],"Separate the decaying part first.",
  "The remaining constant is 12 and the wave amplitude is ~\\sqrt{8^2+6^2}=10~.",
  "The persistent pressure oscillates about 12 kPa with amplitude 10 kPa.","ordered");

export const fp2EquationModelsDeck=assemble(advancedLessons.find(l=>l.id==="fp2EquationModels")!,groups,cards,{model:a,seed:start(0,0)},{
  hook:"If two records get closer and closer, must either reading settle to one number?",
  objective:"Build rate equations with consistent units, use initial data and distinguish maxima, equilibrium, growth and persistent oscillation.",
  success:"I can check a peak in the model domain, find a limiting value or explain why no constant limit exists.",
  codes:"9231 Further Pure Mathematics 2 · Differential equations · 2.6",
  homework:"A 30 L tank initially contains 15 g of dye. Liquid at 3 g/L enters at 6 L/min and well-mixed liquid leaves at the same rate. Form and solve the mass equation. Find when the mass reaches 75 g. Explain whether the concentration ever reaches 3 g/L.",
  examples,notes:[
    ["Balance","Use rates with consistent units and state the mixing assumption."],
    ["Peak","Check the derivative sign and the permitted interval."],
    ["Growth","A bounded solution cannot contain a nonzero growing exponential."],
    ["Envelope","A decaying multiplier controls the distance from the centre."],
    ["Long term","A vanishing transient can leave a periodic response."]
  ]
});
