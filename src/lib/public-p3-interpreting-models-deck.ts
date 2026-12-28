import {advancedLessons} from "./public-advanced-lessons";
import type {P3ModelMeaningModel} from "./public-p3-interpreting-models-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<P3ModelMeaningModel>();
const limit="p3DELimit",half="p3DEHalving",rate="p3DESignedRate",end="p3DEDryPoint",fit="p3DEForecast";
const start=(...v:number[])=>[...v,0];


section("Read the starting value and the limit",undefined,10,[1,3,5],
  "In a model ~Q=L+A\\mathrm e^{-kt}~ for ~t\\ge0~ and ~k>0~, the starting value is ~L+A~. The exponential factor tends to zero, so Q tends to L. Its sign stays positive at every finite time. For positive A the curve approaches from above. For negative A it approaches from below. Include units in the interpretation.",
  ["A display that rounds to the limit","Suppose a sensor reads ~T=18+12\\mathrm e^{-t/3}~ degrees Celsius. Initially it reads 30. It approaches 18 from above. A whole-degree display may show 18 while the exact difference ~12\\mathrm e^{-t/3}~ is still positive."]);
ask("Start and finish","A temperature is modelled by ~T=40+30\\mathrm e^{-t/2}~ in degrees Celsius, t minutes after recording begins. Give the initial temperature and limiting temperature in order.",
  limit,start(0,0,0),[70,40],"At time zero the exponential equals one.",
  "Initially ~T(0)=40+30=70~ degrees Celsius.",
  "As t increases without bound the exponential tends to zero. The limiting temperature is 40 degrees Celsius.","ordered");
ask("Approach from below","A temperature follows ~T=40-30\\mathrm e^{-t/2}~ for ~t\\ge0~. Which description is correct?",
  limit,start(3,1,0),"It rises towards 40","Look at the sign of the difference from 40.",
  "The temperature starts at 10 and the term subtracted from 40 is positive.",
  "That term decreases in size towards zero. The temperature rises towards 40 while remaining below it.",["It rises towards 40","It falls towards 10","It rises beyond 40"]);
ask("Can the limit be reached?","A tank has ~V=60-15\\mathrm e^{-0.4t}~ litres at time t minutes. When does this exact model give 60 L?",
  limit,start(8,1,1),"At no finite time","Set the model equal to 60 before considering the graph.",
  "Equality would require ~15\\mathrm e^{-0.4t}=0~.",
  "An exponential of a finite real number is positive. The volume tends to 60 L without attaining it in finite time.",["At 15 minutes","At 60 minutes","At no finite time"]);
ask("Identify a missing coefficient","The reading of an instrument follows ~R=25+A\\mathrm e^{-kt}~ with positive k. It starts at 9 units. Find A.",
  limit,start(0,1,0),-16,"Use the signed difference between the starting value and the limit.",
  "At time zero ~9=25+A~.",
  "Thus ~A=-16~. The reading starts below the limiting value.");
ask("A rational limit","A container holds ~V=\\frac{90}{1+2\\mathrm e^{-0.3t}}~ litres. Find the initial volume and the limiting volume in order.",
  limit,start(6,1,0),[30,90],"Evaluate the denominator at zero and in the limit.",
  "At zero the denominator is 3, giving ~V(0)=30~ L.",
  "It tends to 1 as t grows. The limiting volume is 90 L, approached from below.","ordered");

section("Find a threshold time",undefined,11,[6,7,9,10],
  "To find when a given level is reached, isolate the exponential factor and then take logarithms. Check that the result lies within the time interval of the model. Distinguish an instant of equality from a strict inequality. If observations occur only at whole times, check the next reading carefully.",
  ["Half the difference","Suppose ~T=22+18\\mathrm e^{-t/4}~ with t in minutes. To reach 31, solve ~\\mathrm e^{-t/4}=\\frac12~. Hence ~t=4\\ln2~ minutes. After this time, the temperature is below 31 because the function decreases."]);
ask("Count halvings","A dye has remaining mass ~Q=80\\cdot2^{-t/2}~ grams after t hours. Find the time in hours to reach 20 g.",
  half,start(2,0,0),4,"The half-life is two hours.",
  "Going from 80 g to 20 g needs two halvings, first to 40 g and then to 20 g.",
  "Thus ~t=2(2)=4~ hours. Check that ~80\\cdot2^{-2}=20~.");
ask("Give the exact multiplier","The mass of a sample is ~M=96\\mathrm e^{-t/5}~ grams with t in days. Its mass reaches 24 g at ~t=a\\ln2~. Find a.",
  half,start(4,0,1),10,"The target is one quarter of the starting value.",
  "From ~\\mathrm e^{-t/5}=\\frac14~ obtain ~-\\frac t5=-2\\ln2~.",
  "Hence ~t=10\\ln2~ days, so ~a=10~.");
ask("First reading below","An instrument displays ~Q=80\\cdot2^{-t}~ grams at the end of each complete hour. Give the first whole hour at which Q is strictly less than 10 g.",
  half,start(3,1,1),4,"Equality at a reading is insufficient.",
  "At ~t=3~, ~Q=10~ g exactly. All earlier readings were greater.",
  "At ~t=4~, ~Q=5~ g. The first reading below 10 g is at hour 4.");
ask("Use the remaining gap","A vessel fills according to ~V=50-30\\mathrm e^{-t/6}~ litres with t in minutes. It reaches 40 L at ~t=a\\ln3~. Find a.",
  half,start(5,1,0),6,"Subtract the volume from its limiting value before taking a ratio.",
  "The remaining gap at 40 L is 10 L. Thus ~30\\mathrm e^{-t/6}=10~.",
  "So ~-\\frac t6=-\\ln3~ and the time is ~6\\ln3~ minutes. Hence ~a=6~.");
ask("Reject an impossible target","A cooling object follows ~T=16+20\\mathrm e^{-0.2t}~ for ~t\\ge0~. Which temperature can it reach at a finite positive time?",
  half,start(6,0,0),"24 degrees","Check the initial temperature and the long-term limit.",
  "The object cools from 36 degrees towards 16. For positive finite time the exact range is ~16<T<36~.",
  "Only 24 degrees lies in that range. Solving gives ~t=5\\ln\\left(\\frac52\\right)>0~.",["16 degrees","24 degrees","38 degrees"]);

section("Interpret a signed rate",undefined,10,[11,12,14,15],
  "Read what is being asked for. An amount has the units of the quantity. A derivative has those units per unit of time. A negative derivative describes a decrease. When a question asks how fast the quantity is being lost, give the positive magnitude. Use the differential equation to find the rate at a specified level.",
  ["Rate from a level","A model has ~\\frac{\\mathrm dV}{\\mathrm dt}=\\frac{50-V}{5}~ with V in litres and t in minutes. At 65 L the rate is ~-3~ L/min. The vessel is losing 3 L/min. There is no need to determine the time when the level is 65 L."]);
ask("Read the initial gradient","A volume in litres satisfies ~\\frac{\\mathrm dV}{\\mathrm dt}=\\frac{60-V}{4}~ with t in minutes and ~V(0)=20~. Find the initial rate in L/min.",
  rate,start(0,0,0),10,"Use the starting volume in the rate equation.",
  "At time zero the gap below equilibrium is ~60-20=40~ L.",
  "Divide by 4 to get a positive rate of 10 L/min.");
ask("State both signs correctly","For ~\\frac{\\mathrm dV}{\\mathrm dt}=\\frac{60-V}{4}~, suppose ~V=100~ L. Give the signed derivative and the magnitude of the loss, in L/min and in that order.",
  rate,start(0,1,0),[-10,10],"A magnitude is never negative.",
  "Substitution gives ~\\frac{60-100}4=-10~ L/min.",
  "The volume is falling. Its loss has magnitude 10 L/min.","ordered");
ask("Differentiate before substituting","A reading follows ~R=12+9\\mathrm e^{-t/3}~ with t in seconds. Find the signed rate in units per second at ~t=3\\ln3~.",
  rate,start(3,1,0),-1,"Include the derivative of the exponent.",
  "Differentiating gives ~R'=-3\\mathrm e^{-t/3}~.",
  "At the specified time the factor is ~\\mathrm e^{-\\ln3}=\\frac13~, giving a signed rate of −1 unit per second.");
ask("When the rate has a given size","A quantity Q grows towards 80 according to ~\\frac{\\mathrm dQ}{\\mathrm dt}=0.25(80-Q)~. At what value of Q is the growth rate 3 units per minute?",
  rate,start(5,0,1),68,"Use the derivative as the known quantity.",
  "Set ~3=0.25(80-Q)~. Hence ~80-Q=12~.",
  "The required amount is ~Q=68~ units.");
ask("Set a time unit","A tank follows ~V=60-40\\mathrm e^{-t/4}~ litres, where t is measured in minutes. Find the initial rate in litres per second.",
  rate,start(0,0,0),"1/6","Convert the rate only after differentiating in minutes.",
  "The rate is ~10\\mathrm e^{-t/4}~ L/min, giving 10 L/min initially.",
  "One minute has 60 seconds, so the answer is ~\\frac{10}{60}=\\frac16~ L/s.");

section("Stop at the physical boundary",undefined,10,[16,18,20],
  "A formula may continue to give numbers after a physical process stops. Find the first boundary time and check the original model. You may be able to give a final amount by continuity even if the rate equation only holds before that instant. For elapsed time, start at zero unless a different starting time is given.",
  ["An empty tank and a singular rate","A tank has ~V=3\\sqrt{9-t}~ litres for ~0\\le t\\le9~. It is empty at 9 minutes. The rate ~V'=-\\frac9{2V}~ applies while ~V>0~. At 9 minutes the volume is defined but the derivative formula divides by zero."]);
ask("A linear drain","A tank starts with 8 L and loses 2 L per minute until empty. At what time in minutes must the draining rule stop?",
  end,start(3,0,0),4,"The empty tank has volume zero.",
  "Set ~V=8-2t=0~.",
  "This gives ~t=4~ minutes. Continuing the formula past this point would predict negative volume.");
ask("Test the empty endpoint","For ~V=4\\sqrt{6-t}~ litres, the rate before the tank is empty is ~V'=-\\frac8V~. Which statement applies at ~t=6~?",
  end,start(6,1,1),"Zero volume, no finite rate","Evaluate the formula for V first.",
  "The volume at 6 is ~4\\sqrt0=0~.",
  "The rate formula then has zero denominator. The volume has a final value but there is no finite rate there.",["Zero volume, zero rate","Zero volume, no finite rate","No final volume"]);
ask("A formula that turns back","A tank drains according to ~V'=-2\\sqrt V~ and starts with 25 L. The expression ~V=(5-t)^2~ matches the draining process until the tank empties. Give the last time of this process in minutes.",
  end,start(5,1,0),5,"Check the sign of the derivative after the first zero.",
  "At ~t=5~ the volume first reaches zero. Before this time, ~V'=-2(5-t)=-2\\sqrt V~.",
  "After 5 the quadratic would increase, contradicting the draining law. The last time of the draining process is 5 minutes.");
ask("A valid intermediate measurement","For ~V=4\\sqrt{6-t}~, find the time in minutes when 8 L remains.",
  end,start(2,1,1),2,"Check the root is non-negative before squaring.",
  "Divide by 4 to get ~\\sqrt{6-t}=2~. Squaring gives ~6-t=4~.",
  "Hence ~t=2~ minutes, within the physical interval. Substitution confirms 8 L.");
ask("Volume and a rate before emptying","Suppose ~V=\\sqrt{64-4t}~ on the interval from the start until empty, with V in litres and t in minutes. Give the emptying time in minutes and the signed rate when ~V=4~, in that order.",
  end,start(4,0,1),[16,"-1/2"],"Differentiate the squared equation to express the rate in terms of volume.",
  "The equation ~64-4t=0~ gives ~t=16~. Before that time, ~2VV'=-4~.",
  "Thus ~V'=-\\frac2V~. At 4 units of volume the rate is ~-\\frac12~ L/min.","ordered");

section("Decide how far to trust a model",undefined,12,[21,23,25,27],
  "A prediction between observed times is interpolation. Beyond those times it is extrapolation and depends on the assumptions continuing to hold. A known capacity or change of conditions can rule out a prediction completely. Explain which limitation applies and tie it to the numbers in the question.",
  ["An observation window","A tank gains 6 L/min from an initial 12 L and holds 48 L. Measurements cover minutes 0 to 3. The model predicts 36 L at minute 4, an extrapolation. It reaches capacity at minute 6. At minute 7 the unclipped formula gives 54 L, which cannot fit."]);
ask("Classify a prediction","A tank obeys ~V=10+10t~ before it fills. Measurements cover 0 to 2 minutes and the tank holds 60 L. How should a prediction at 4 minutes be described?",
  fit,start(4,0,0),"Extrapolation before capacity","Compare 4 with the observation window and the filling time.",
  "At minute 4 the model predicts 50 L. The tank would fill at minute 5.",
  "Four minutes is beyond the measurements but before capacity. The prediction is an extrapolation.",["Interpolation","Extrapolation before capacity","Impossible because the tank is full"]);
ask("Find the filling time","An 80 L vessel contains 10 L and receives 10 L/min with no outflow. Find the time in minutes at which the vessel reaches capacity.",
  fit,start(3,1,0),7,"Use only the remaining capacity.",
  "The space available is ~80-10=70~ L.",
  "At 10 L/min this takes ~70\\div10=7~ minutes.");
ask("When the formula exceeds capacity","An uncovered tank holds 60 L. A model based on the initial fill gives ~V=10+10t~. Why is its prediction at minute 7 unsuitable?",
  fit,start(7,0,1),"It exceeds the known capacity","Calculate the predicted volume first.",
  "The formula gives ~10+70=80~ L.",
  "This exceeds capacity by 20 L. The model must account for overflow or a stopped inflow after filling.",["It predicts a negative rate","It exceeds the known capacity","The derivative is zero"]);
ask("Time between observations","A constant-flow model is fitted using measurements at time 0 and time 4 minutes. The volume rises from 10 L to 50 L. What volume in litres does it predict at minute 3?",
  fit,start(3,0,1),40,"Use the constant rate implied by the two readings.",
  "The rate is ~\\frac{50-10}{4}=10~ L/min.",
  "At 3 minutes the volume is ~10+10(3)=40~ L. This is interpolation.");
ask("Check a second reading","A model gives ~Q=120\\cdot2^{-t/3}~ units. At hour 6, an observer measures 35 units. Find the signed discrepancy defined as observed minus predicted.",
  half,start(6,1,0),5,"Keep the order of subtraction.",
  "The prediction is ~120\\cdot2^{-2}=30~ units.",
  "The discrepancy is ~35-30=5~ units. A positive result means the prediction is too small.");
ask("Compare two schedules","A tank initially holds 15 L. It gains 5 L/min for three minutes. A drain then opens so that the net rate becomes −2 L/min. Find the volume at minute 8.",
  fit,start(3,1,0),20,"Use the volume at the change of conditions as the new initial value.",
  "The volume at minute 3 is ~15+3(5)=30~ L.",
  "Five further minutes remove 10 L, giving ~30-10=20~ L. The first rule ended when the drain opened.");
ask("Infer a time scale","A quantity follows ~Q=100-60\\mathrm e^{-kt}~. At time 4 its value is 70. At which time will it reach 85 under the same model?",
  limit,start(4,1,0),8,"Compare the gaps below the limiting value.",
  "The gap decreases from 60 to 30 in four time units. Thus ~\\mathrm e^{-4k}=\\frac12~.",
  "The gap at 85 is 15, another halving. Therefore the required time is ~4+4=8~.");

section("Exit check",undefined,7,[28,29,30],
  "Give each answer a meaning. Check whether the requested value is a level, a time, a signed rate or a loss magnitude. State any boundary that limits the prediction.",
  ["Time and amount are different answers","If ~M=32\\cdot2^{-t}~ grams with t in hours, M falls to 4 g at ~t=3~. At that time the amount is 4 g but the signed rate is ~-4\\ln2~ g/h."]);
ask("Exit · limiting reading","An instrument has ~R=75-18\\mathrm e^{-t/7}~. Give its starting value and limiting value in order.",
  limit,start(0,1,0),[57,75],"At zero use a factor of one, and in the limit a factor tending to zero.",
  "At the start ~R=75-18=57~.",
  "As t increases the term being subtracted tends to zero, so R approaches 75 from below.","ordered");
ask("Exit · threshold and sign","A volume in litres obeys ~V=30+24\\mathrm e^{-t/3}~ with t in minutes. It first reaches 42 L at ~t=a\\ln2~. Give a and the signed rate at that instant in L/min, in order.",
  rate,start(2,1,0),[3,-4],"Use the exponential factor determined by the target in the derivative.",
  "At 42 L we have ~\\mathrm e^{-t/3}=\\frac12~, giving ~t=3\\ln2~ and ~a=3~.",
  "The rate is ~-8\\mathrm e^{-t/3}=-4~ L/min at that instant.","ordered");
ask("Exit · predict within bounds","A 90 L vessel initially holds 18 L. The input is 12 L/min and the outlet removes 3 L/min. Find the latest time in minutes at which the constant net-flow rule gives a volume within capacity.",
  fit,start(5,1,1),8,"Use the net rate, then solve for capacity.",
  "The volume increases at ~12-3=9~ L/min. Set ~18+9t=90~.",
  "This gives ~t=8~ minutes. A later time requires a new assumption about the flow.");

export const p3ModelMeaningDeck=assemble(advancedLessons.find(l=>l.id==="p3ModelMeaning")!,groups,cards,{model:end,seed:start(4,0,1)},{
  hook:"The graph ends at an empty tank. Can the last volume be known even when the rate equation no longer gives a finite number?",
  objective:"Interpret a solution using limits, threshold times, signed rates and the interval on which the model makes sense.",
  success:"I can distinguish equality from a limiting value, give a rate with its sign and units, and justify the end of a prediction.",
  codes:"9709 P3 · 3.8 Differential equations · Interpreting models",
  homework:"For ~T=20+36\\mathrm e^{-t/5}~ in degrees Celsius, find the time in minutes to reach 29 and the signed rate then. For ~M=64\\cdot2^{-t/3}~ grams, find the first whole hour strictly below 8 g. A tank holds 75 L and follows ~V=15+6t~ until full. If readings stop at minute 5, classify predictions at minutes 4, 8 and 12.",
  examples,notes:[
    ["Limit","Check the starting side and whether equality is possible."],
    ["Threshold","Isolate the exponential before taking logarithms."],
    ["Rate","Use the sign of the derivative and the correct time unit."],
    ["Boundary","Check the final value and derivative separately."],
    ["Prediction","State which assumptions must continue to hold."]
  ]
});
