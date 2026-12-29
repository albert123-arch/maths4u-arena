import {advancedLessons} from "./public-advanced-lessons";
import type {M1DrivingPowerModel} from "./public-m1-power-and-driving-force-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<M1DrivingPowerModel>();
const average="m1PowerInterval",force="m1EngineCurve",steady="m1SteadyRoad",level="m1LevelResponse",hill="m1HillResponse";
const start=(...v:number[])=>[...v,0];

section("Choose the work and time interval",undefined,10,[1,2,4],
  "Power is the rate of doing work. Over an interval of duration ~t~ the average power is ~P_{\\rm avg}=W/t~. Use joules per second for watts, or kilojoules per second for kilowatts. State whether the interval includes waiting. Use ~g=10\\,\\mathrm{m\\,s^{-2}}~ in this lesson.",
  ["Allow for a pause","A winch delivers 180 kJ in 30 s, then rests for 15 s. Its average output while running is ~180/30=6~ kW. Over all 45 s the average is ~180/45=4~ kW."]);
ask("Read the lift output","A hoist delivers 120 kJ of useful work in 40 s. Find its average useful power in kilowatts.",
  average,start(6,0,0),3,"Divide work in kilojoules by time in seconds.",
  "The useful work rate is ~120/40~ kilojoules per second.",
  "This is 3 kW.");
ask("Include an idle interval","A motor does 240 kJ of work in 40 s and then supplies no work for 10 s. Give its average power during the moving interval and then over the entire cycle, in kilowatts.",
  average,start(6,1,1),[6,"24/5"],"The numerator is the same for both averages.",
  "While moving, the average power is ~240/40=6~ kW.",
  "The cycle lasts 50 s, so the overall average is ~240/50=4.8~ kW.","ordered");
ask("Recover the work","A pump supplies useful power at an average rate of 2.4 kW for 3 minutes. Find the useful work in kilojoules.",
  average,start(8,0,0),432,"Use seconds for the duration.",
  "The time is ~3(60)=180~ s.",
  "The work is ~2.4(180)=432~ kJ.");
ask("Lift at a steady speed","A 600 kg load rises 12 m at constant speed in 24 s. Ignore losses. Find the average power delivered to the load by the lifting cable, in kilowatts.",
  average,start(6,0,0),3,"There is no change in kinetic energy.",
  "The cable supplies the gain in gravitational potential energy, ~600(10)(12)=72000~ J.",
  "The average power is ~72/24=3~ kW.");
ask("Combine two running periods","A drive supplies 8 kW for 15 s and 3 kW for the next 45 s. Find the average power over the complete minute in kilowatts.",
  average,start(10,1,0),"17/4","Weight the outputs by the time spent at each power.",
  "The total work is ~8(15)+3(45)=255~ kJ.",
  "Over 60 s the average is ~255/60=4.25~ kW.");

section("Use the speed at one instant",undefined,10,[6,7,9,10],
  "When a force acts along the motion, its instantaneous power is ~P=Fv~. Use newtons and metres per second to obtain watts. To recover the force at a positive speed, use ~F=P/v~. A constant positive power model cannot be used to calculate the force at rest.",
  ["Convert a power rating","A drive supplies 36 kW at 15 m/s. The driving force is ~36000/15=2400~ N. At 30 m/s the same power would give only 1200 N."]);
ask("Read a force from a power curve","A motor delivers 24 kW to a vehicle moving at 12 m/s. Find the driving force in newtons.",
  force,start(3,0,0),2000,"Convert kilowatts to watts.",
  "The power is 24000 W, so ~24000=12F~.",
  "The driving force is ~24000/12=2000~ N.");
ask("Double the speed at fixed power","A vehicle delivers 48 kW at the wheels. Find the driving forces in newtons when its speed is 10 m/s and 20 m/s, in that order.",
  force,start(2,1,0),[4800,2400],"At fixed power the force varies inversely with speed.",
  "At 10 m/s the force is ~48000/10=4800~ N.",
  "At 20 m/s the force is ~48000/20=2400~ N.","ordered");
ask("Hold the force fixed","A vehicle produces 1200 N of drive at 18 m/s. Find the instantaneous power in kilowatts.",
  force,start(6,0,1),"108/5","Multiply force and speed, then convert the unit.",
  "The power delivered is ~1200(18)=21600~ W.",
  "This is 21.6 kW.");
ask("Test the starting model","An engine is modelled as delivering a constant positive power once a vehicle is moving. Why can this model alone give no finite driving force at zero speed?",
  force,start(0,0,0),"A finite force at zero speed gives zero power","Substitute zero into the product of force and speed.",
  "For any finite ~F~, the product ~F(0)~ is zero.",
  "Solving ~F=P/v~ at zero speed would divide by zero. A different starting model is needed.",
  ["The vehicle must have zero mass","A finite force at zero speed gives zero power","Power can only be measured in kilowatts","The engine must have zero resistance"]);
ask("Use the speed of the vehicle","A lorry moves at 54 km/h while its wheels supply 67.5 kW. Find the driving force in newtons.",
  force,start(4,1,0),4500,"Convert both the speed and the power to SI units.",
  "The speed is ~54(1000)/3600=15~ m/s and the power is 67500 W.",
  "Thus ~F=67500/15=4500~ N.");

section("Maintain speed on a hill",undefined,11,[11,12,14,15],
  "Choose the direction of motion as positive. Let the slope angle ~\\alpha~ be positive uphill and negative downhill. The signed force required at the wheels to maintain steady speed is ~F=R+mg\\sin\\alpha~, where ~R~ is the resistance. A negative value means that a braking force is required.",
  ["Find a steady climbing power","An 800 kg car climbs a slope of sine 0.05 at 15 m/s against 300 N resistance. Its drive is ~300+8000(0.05)=700~ N. The power is ~700(15)=10500~ W, or 10.5 kW."]);
ask("Climb without accelerating","A 1000 kg car climbs a hill of sine 0.04 at a steady 10 m/s. Resistance is 600 N. Find the required driving force in newtons and then the power in kilowatts.",
  steady,start(4,0,0),[1000,10],"The drive balances both resistance and the weight component.",
  "The downslope component is ~10000(0.04)=400~ N, so ~F=600+400=1000~ N.",
  "Power is ~1000(10)=10000~ W, or 10 kW.","ordered");
ask("Find a coasting slope","A 1000 kg car descends at steady speed against resistance of 600 N without driving or braking. Find the positive sine of the angle the road makes with the horizontal.",
  steady,start(6,0,1),"3/50","The component of weight along the road exactly balances resistance.",
  "Using the positive magnitude of the slope angle, ~10000\\sin\\theta=600~.",
  "Hence ~\\sin\\theta=0.06~.");
ask("Use a gentle descent","A 1000 kg vehicle moves downhill at a steady 20 m/s on a slope of sine 0.02. Resistance is 600 N. Find the required forward power in kilowatts.",
  steady,start(2,1,1),8,"Gravity helps the drive on a descent.",
  "The weight component contributes 200 N along the motion. The drive supplies ~600-200=400~ N.",
  "Required power is ~400(20)/1000=8~ kW.");
ask("Find a braking rate","A 1000 kg van descends a slope of sine 0.10 at a constant 20 m/s. Resistance excluding braking is 600 N. Give the braking force magnitude in newtons and then the rate of energy removal by the brakes in kilowatts.",
  steady,start(10,1,1),[400,8],"The downhill weight component exceeds the resistance.",
  "Gravity supplies ~10000(0.10)=1000~ N downhill. The brakes must oppose the remaining 400 N.",
  "The brakes remove energy at ~400(20)/1000=8~ kW.","ordered");
ask("Infer a gradient","A 1200 kg car ascends at a steady 16 m/s. Its engine supplies 24 kW at the wheels and resistance is 300 N. Find the sine of the slope angle.",
  steady,start(10,0,0),"1/10","Calculate the driving force before resolving along the road.",
  "The engine supplies ~24000/16=1500~ N. This leaves 1200 N to balance the slope component.",
  "Then ~12000\\sin\\alpha=1200~, so ~\\sin\\alpha=0.1~.");

section("Recover instantaneous acceleration",undefined,10,[16,17,19],
  "On a level road the resultant force in the direction of travel is ~P/v-R~. Divide by the mass for the instantaneous acceleration. At constant power the driving force changes as the speed changes. The acceleration you find applies at the specified instant.",
  ["Use the current speed","A 900 kg car delivers 27 kW at 18 m/s against 600 N resistance. Its driving force is 1500 N. The resultant is 900 N, so its acceleration at that instant is ~1\\,\\mathrm{m\\,s^{-2}}~."]);
ask("Find the level acceleration","A 1000 kg car delivers 30 kW at 20 m/s on a level road against 500 N resistance. Find the acceleration in metres per second squared.",
  level,start(7,0,0),1,"Use the resultant force rather than the driving force alone.",
  "The engine provides ~30000/20=1500~ N. The resultant is 1000 N.",
  "Hence ~a=1000/1000=1~ in SI units.");
ask("Find the steady level speed","An engine supplies 30 kW at the wheels on a horizontal road. Constant resistance is 1500 N. Find the speed in metres per second at which the acceleration is zero.",
  level,start(7,0,1),20,"Zero acceleration means the driving force balances resistance.",
  "At steady speed ~F=1500~ N.",
  "Then ~v=P/F=30000/1500=20~ m/s.");
ask("A positive drive while slowing","A 1000 kg car moves at 30 m/s on a level road with 30 kW of driving power and resistance of 1500 N. Find the signed acceleration in metres per second squared, forwards positive.",
  level,start(12,0,1),"-1/2","Compare the available drive with the resistance.",
  "The driving force is ~30000/30=1000~ N, smaller than the resistance.",
  "The acceleration is ~(1000-1500)/1000=-0.5~ in SI units.");
ask("Work backwards to resistance","An 800 kg car accelerates at ~1.5\\,\\mathrm{m\\,s^{-2}}~ on a level road when its speed is 15 m/s. Power at the wheels is 30 kW. Find the resistance in newtons.",
  level,start(4,0,0),800,"The drive must supply the resultant as well as overcome resistance.",
  "The force at the wheels is ~30000/15=2000~ N. The resultant is ~800(1.5)=1200~ N.",
  "Hence ~R=2000-1200=800~ N.");
ask("Choose a valid prediction","A car speeds up on a level road with constant positive driving power and constant resistance. What happens to its acceleration while the speed increases?",
  level,start(5,1,0),"It decreases","Compare the driving force at two increasing positive speeds.",
  "As ~v~ increases, the force ~P/v~ decreases. The resistance stays the same.",
  "The resultant and therefore the acceleration decrease.",
  ["It stays constant","It increases in proportion to speed","It decreases","It doubles when speed doubles"]);

section("Compare force and power balances",undefined,12,[21,22,24,26],
  "Along the road, ~ma=P/v-R-mg\\sin\\alpha~. Multiplying by ~v~ gives the rate of increase of kinetic energy, ~mav=P-Rv-mgv\\sin\\alpha~. The term in height is positive as a cost uphill. Keep its signed value on a descent.",
  ["Check a hill calculation twice","A 1000 kg car at 20 m/s supplies 40 kW against 500 N resistance on a climb of sine 0.05. The resultant is ~2000-500-500=1000~ N, so ~a=1~ in SI units. The kinetic energy increases at ~40-10-10=20~ kW, also given by ~mav~."]);
ask("Accelerate uphill","A 1200 kg car travels uphill at 10 m/s on a slope of sine 0.05. The drive supplies 24 kW against resistance of 600 N. Find the acceleration in metres per second squared.",
  hill,start(2,0,0),1,"Subtract the weight component and the resistance from the drive.",
  "The driving force is ~24000/10=2400~ N. The weight component is ~12000(0.05)=600~ N.",
  "Thus ~a=(2400-600-600)/1200=1~ in SI units.");
ask("Reverse the hill","A 1200 kg vehicle descends a slope of sine 0.05 with forward driving power 24 kW at 10 m/s. Resistance is 600 N. Find the acceleration in metres per second squared, downhill positive.",
  hill,start(2,0,1),2,"Downhill, gravity contributes to the forward force.",
  "Resistance and the downhill weight component are both 600 N and cancel.",
  "The whole driving force accelerates the vehicle. Thus ~a=2400/1200=2~ in SI units.");
ask("Budget a steady climb","A 1200 kg car moves at a steady 20 m/s up a slope of sine 0.05 against 600 N resistance. Give the rate of gain of gravitational potential energy and then the required driving power in kilowatts.",
  hill,start(7,0,0),[12,24],"Find the rate of vertical rise first.",
  "The vertical speed is ~20(0.05)=1~ m/s, giving a gravitational energy rate of ~12000(1)=12000~ W.",
  "Resistance costs ~600(20)=12000~ W. The engine must supply ~12+12=24~ kW.","ordered");
ask("Measure the kinetic energy rate","A 1200 kg vehicle climbs a slope of sine 0.05 at 20 m/s. Its engine supplies 48 kW at the wheels and resistance is 600 N. Find the instantaneous rate of increase of kinetic energy in kilowatts.",
  hill,start(7,1,0),24,"Subtract both energy costs from the input power.",
  "The slope and resistance together oppose with ~600+600=1200~ N.",
  "Their combined cost is ~1200(20)=24000~ W. The remaining ~48-24=24~ kW increases kinetic energy.");
ask("Demand an acceleration","A 900 kg car is moving uphill at 12 m/s on a slope of sine 0.04. Resistance is 240 N. Find the driving power in kilowatts needed at that instant for acceleration ~2\\,\\mathrm{m\\,s^{-2}}~ uphill.",
  hill,start(3,1,0),"144/5","Rearrange the force equation for the drive.",
  "The required force is ~900(2)+240+9000(0.04)=2400~ N.",
  "The power is ~2400(12)/1000=28.8~ kW.");
ask("Infer the resistance uphill","When a 1000 kg car travels at 20 m/s up a slope of sine 0.03, its engine supplies 36 kW. Its uphill acceleration is ~0.8\\,\\mathrm{m\\,s^{-2}}~. Find the resistance in newtons.",
  hill,start(7,1,0),700,"Use power to find the drive. Then subtract the slope component and the resultant.",
  "The drive is ~36000/20=1800~ N. The slope component is 300 N and the resultant is 800 N.",
  "The resistance is ~1800-300-800=700~ N.");
ask("Interpret a negative energy rate","A 1200 kg car travels uphill at 30 m/s on a slope of sine 0.05 with resistance 600 N. Power at the wheels is 24 kW. Give the signed rate of change of kinetic energy in kilowatts and then the signed acceleration in metres per second squared, uphill positive.",
  hill,start(12,0,0),[-12,"-1/3"],"Calculate the net power and divide its value in watts by mass times speed.",
  "The losses and potential energy gain require ~1200(30)=36000~ W, so net power is ~24-36=-12~ kW.",
  "Then ~a=-12000/(1200\\times30)=-1/3~ in SI units.","ordered");

section("Exit check · identify the requested rate",undefined,7,[28,29,30],
  "For a whole interval start with work divided by time. For a specified instant identify the current speed and the force responsible for the requested power. Check watts, kilowatts and the sign along the road.",
  ["Average or instantaneous","A cart gains 9 kJ of kinetic energy over 3 s. The average net power is 3 kW. At the end a resultant force of 500 N acts at 8 m/s, giving an instantaneous net power of 4 kW."]);
ask("Compare two outputs","A drive delivers 240 kJ during a 20 s run. At the end it exerts 900 N along the travel at 15 m/s. Give its average power and then its final instantaneous power in kilowatts.",
  average,start(2,1,0),[12,"27/2"],"Use different information for the interval and its endpoint.",
  "The average is ~240/20=12~ kW.",
  "At the endpoint the power is ~900(15)=13500~ W, or 13.5 kW.","ordered");
ask("Select the steady road speed","An 800 kg vehicle delivers 20 kW steadily up a slope of sine 0.05 against resistance of 600 N. Find the constant speed in metres per second.",
  steady,start(5,1,0),20,"Use the force needed for steady motion on this slope.",
  "The required force is ~600+8000(0.05)=1000~ N.",
  "The speed is ~20000/1000=20~ m/s.");
ask("Descend while gaining speed","A 1500 kg van descends a hill of sine 0.04. At 16 m/s it has forward driving power 24 kW and resistance 900 N. Find the signed acceleration in metres per second squared, downhill positive.",
  hill,start(5,0,1),"4/5","The weight component assists the engine.",
  "The engine supplies ~24000/16=1500~ N and gravity contributes ~15000(0.04)=600~ N.",
  "The acceleration is ~(1500+600-900)/1500=0.8~ in SI units.");

export const m1DrivingPowerDeck=assemble(advancedLessons.find(l=>l.id==="m1DrivingPower")!,groups,cards,{model:hill,seed:start(7,0,0)},{
  hook:"At the same engine power, why can a car accelerate at one speed and slow down at another?",
  objective:"Distinguish average and instantaneous power and use the driving force to calculate acceleration on level and sloping roads.",
  success:"I can select the right time interval, convert units and check a signed force equation against the rate of energy change.",
  codes:"9709 Mechanics · 4.5 Energy, work and power · Driving power",
  homework:"A 1000 kg car moves uphill at 15 m/s on a slope of sine 0.04. Power at the wheels is 30 kW, resistance is 600 N and g is 10 metres per second squared. Find the driving force. Calculate its instantaneous acceleration. Determine the rate of increase of kinetic energy in kilowatts.",
  examples,notes:[
    ["Average","Divide work by the duration of the requested interval."],
    ["Instant","For forward drive, ~P=Fv~."],
    ["Units","Use watts with newtons and metres per second."],
    ["Slope","Resolve weight along the road before calculating acceleration."],
    ["Check","The net power is the rate of increase of kinetic energy."]
  ]
});
