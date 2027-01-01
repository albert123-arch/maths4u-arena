import {advancedLessons} from "./public-advanced-lessons";
import type {FMElasticExamModel} from "./public-fm-advanced-elasticity-and-exam-modelling-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<FMElasticExamModel>();
const a="fmElasticExamCord",b="fmElasticExamSensors",c="fmElasticExamRough",d="fmElasticExamImpact",e="fmElasticExamFloor";
const start=(...v:number[])=>[...v,0];

section("Infer an elastic parameter",undefined,10,[1,2,4],
  "Use ~g=10~ metres per second squared, light elastic elements and SI units throughout. A vertical string has two positive turning extensions a and b for a load of mass m. With no dissipation, ~mg(b-a)=k(b^2-a^2)/2~. For distinct turns cancel the common factor to obtain ~k=2mg/(a+b)~. The equilibrium lies halfway between these extensions.",
  ["Two ruler readings","A 1 kg bead on a vertical string with natural length 2 m turns at lengths 2.2 m and 2.8 m. The extensions are 0.2 m and 0.8 m. Thus ~k=20/(0.2+0.8)=20~ N/m and modulus is 40 N. The weight releases 6 J between the two turns. The elastic energy rises by ~10(0.8^2-0.2^2)=6~ J, confirming the result."]);
ask("Identify what the sensor measures","A cord has natural length 2 m. A vertical motion sensor records separations of 2.2 m and 2.8 m at successive stops. Give the corresponding extensions in m.",
  a,start(0,0,0),["1/5","4/5"],"Use the unloaded length as the reference.",
  "The first extension is ~2.2-2=0.2~ m.",
  "The other is ~2.8-2=0.8~ m. Both are positive.","ordered");
ask("Eliminate the unknown energy","A 1 kg load moving on a taut vertical string has successive rest extensions of 0.1 m and 0.9 m. Recover the stiffness in N/m.",
  a,start(4,1,0),20,"Both endpoints have zero kinetic energy.",
  "The gravitational loss is ~10(0.9-0.1)=8~ J. The elastic gain is ~k(0.9^2-0.1^2)/2=0.4k~ J.",
  "Equating them gives ~k=20~ N/m.");
ask("Peak from the two stops","A mass of 1 kg oscillates between extensions 0.2 and 0.8 m on a 20 N/m vertical cord. Find its greatest squared speed in SI units.",
  a,start(8,0,0),"9/5","At balance the tension equals 10 N.",
  "At ~x=0.5~ m gravity has supplied 3 J since the upper stop. The elastic gain is ~10(0.25-0.04)=2.1~ J.",
  "The remaining 0.9 J gives ~v^2=1.8~. Acceleration changes sign there.");
ask("Infer the unknown mass","A vertical string has modulus 64 N and natural length 2 m. A load turns at extensions 0.2 and 0.425 m. Find the mass in kg.",
  a,start(12,0,1),1,"Use the sum of the turning extensions.",
  "The stiffness is 32 N/m. For two taut turns, ~2mg=32(0.2+0.425)=20~.",
  "Hence ~m=20/20=1~ kg.");
ask("Predict a second length","A 1 kg mass is released from rest on a 2 m vertical cord of stiffness 32 N/m at extension 0.1 m. Give the next turning extension and total length in m.",
  a,start(16,1,1),["21/40","101/40"],"The two turning extensions sum to ~2mg/k~.",
  "Their sum is ~20/32=0.625~ m. The lower extension is ~0.625-0.1=0.525~ m.",
  "The full length is ~2.525~ m. Both endpoints are in the taut range.","ordered");

section("Reconstruct motion from speed readings",undefined,10,[6,7,9,10],
  "A spring fixed on the left is attached to a particle on a smooth horizontal track. Write ~L~ for measured length and l for free length. At any reading, ~mv^2+k(L-l)^2~ is twice the total energy. Distinct positions with the same speed must be equally far from the free length on opposite sides. Use a third reading to recover stiffness.",
  ["A calibration without a force meter","A 1 kg slider has squared speed 3 at lengths 1.75 m and 2.25 m. The midpoint gives ~l=2~ m. At 2 m its squared speed is 4. The decrease of 1 in squared speed accounts for ~k(0.25)^2~, giving ~k=16~ N/m. The turning lengths satisfy ~16(L-2)^2=4~, so they are 1.5 m and 2.5 m."]);
ask("Select a model","Two speed readings are equal at distinct lengths on a smooth bench. Between the readings the speed is greater. The device exerts a restoring force on both sides of its unloaded position. Which model fits?",
  b,start(0,0,0),"A spring attached to the slider","Decide whether a compressed device can exert a thrust.",
  "An attached spring stores energy in compression and extension. A string would be slack on the short side.",
  "The spring gives a speed maximum between equal readings.",["A spring attached to the slider","An elastic string alone","A constant horizontal pull"]);
ask("Find the symmetry point","A slider on a horizontal spring has the same speed at lengths 1.65 m and 2.35 m. With no other work, find the free length in m.",
  b,start(3,0,0),2,"Equal kinetic energy leaves equal stored energy.",
  "Equal squares at distinct positions imply ~1.65-l=-(2.35-l)~.",
  "Thus ~l=(1.65+2.35)/2=2~ m.");
ask("Calibrate a stiffer device","A 1 kg slider has squared speed 18 at natural length and 10 when compressed by 0.5 m. The bench is smooth. Find the stiffness in N/m.",
  b,start(8,1,1),32,"Compare twice the kinetic energies.",
  "The difference is ~18-10=8=k(0.5)^2~.",
  "Hence ~k=8/0.25=32~ N/m.");
ask("Determine a missing speed","A 1 kg mass starts at rest with a horizontal 16 N/m spring compressed by 0.75 m. Find its squared speed in SI units at extension 0.25 m.",
  b,start(10,1,0),8,"Use the initial and final energies, keeping both deformations.",
  "The released energy is ~8(0.75^2-0.25^2)=4~ J.",
  "Thus ~v^2=8~. The particle passes the stated position before its next turn.");
ask("Bound the measured length","A horizontal spring has free length 2 m and stiffness 32 N/m. A 1 kg slider reaches squared speed 18 at natural length. Give the two extreme lengths in m, smaller first.",
  b,start(16,1,1),["5/4","11/4"],"At either turn the energy is entirely elastic.",
  "Solve ~32(L-2)^2=18~. The magnitude of the deformation is 0.75 m.",
  "Thus the extremes are ~2-0.75=1.25~ m and ~2+0.75=2.75~ m.","ordered");

section("Check whether a first stop lasts",undefined,11,[11,12,14,15],
  "On a rough incline a parallel elastic cord can store energy on a descent and release it on a return. Friction removes energy in both directions. At the stop, compare the imbalance without friction against the available static limit. Only start a return calculation if equilibrium is impossible.",
  ["First stop and return test","A 2 kg block is released with a 20 N/m cord at natural length. The slope sine is 0.6 and the friction limit is 2 N. After travelling s down, ~K=(12-2)s-10s^2~. It stops at 1 m. The 20 N pull exceeds the weight component by 8 N, so it reverses. On the way up the resistance becomes ~12+2=14~ N. The return distance to the next stop solves ~10[1-(1-s)^2]=14s~, giving 0.6 m."]);
ask("Deduce friction from a stop","A 2 kg block starts from rest with a 20 N/m cord just straight. It descends 1 m on a slope of sine 0.6 and stops. Find the constant friction magnitude in N.",
  c,start(0,0,0),2,"Compare gravity’s work and stored energy.",
  "Gravity supplies 12 J and the cord stores 10 J.",
  "The remaining 2 J was dissipated in 1 m, so friction was 2 N.");
ask("Find a coefficient indirectly","A 2 kg slider on a plane of sine 0.6 starts from rest at zero extension of a 20 N/m cord. It stops after 0.8 m downhill. Find the coefficient of friction.",
  c,start(4,1,0),"1/4","Recover frictional work and the normal force.",
  "Gravity supplies 9.6 J and the cord stores 6.4 J. Thus friction is ~3.2/0.8=4~ N.",
  "Reaction is ~20(0.8)=16~ N. The coefficient is ~4/16=0.25~.");
ask("Midway to the stop","A 2 kg load starts from zero extension at rest. Constant downhill drive after friction is 10 N and stiffness is 40 N/m. Find the distance in m at peak speed and the kinetic energy there in J.",
  c,start(8,0,1),["1/4","5/4"],"Locate the maximum of ~10s-20s^2~.",
  "The resultant vanishes at ~s=10/40=0.25~ m and changes from positive to negative.",
  "Then ~K=10(0.25)-20(0.25)^2=1.25~ J.","ordered");
ask("A limiting rest","A block reaches zero speed with tension 16 N uphill and a weight component of 12 N downhill. Static friction has limit 4 N. What happens in the ideal model if the block is left undisturbed?",
  c,start(12,1,1),"It can remain at rest at limiting friction","Reconsider the direction of friction at rest.",
  "The missing downhill force is ~16-12=4~ N.",
  "Exactly the limiting friction can supply it, so equilibrium is possible.",["It must reverse at once","It can remain at rest at limiting friction","It must continue downhill"]);
ask("The return distance","A block starts uphill from rest with a 20 N/m cord extended 1 m and constant opposing force 14 N. Give the travel and the remaining extension in m at the next stop.",
  c,start(16,0,0),["3/5","2/5"],"Compare energy released with work against the resistance.",
  "Solve ~10[1-(1-s)^2]=14s~. The positive solution is ~s=0.6~ m.",
  "This is before slackness. Remaining extension is ~1-0.6=0.4~ m.","ordered");

section("Capture followed by compression · §3.6 link",undefined,10,[16,17,19],
  "A puck strikes a stationary carriage and they stick. The spring is initially unstressed. In the short impact neglect external impulse along the smooth track, so momentum gives ~mu=(m+M)V~. Start a new energy account with speed V immediately after impact. The collision is inelastic. The energy available for compression is less than the incoming kinetic energy.",
  ["A horizontal buffer","A 1 kg puck arrives at 8 m/s and sticks to a 3 kg cart. Their common speed is ~8/4=2~ m/s. The kinetic energy changes from 32 J to 8 J. A spring of stiffness 64 N/m then stores 8 J at maximum compression. Thus ~32c^2=8~, giving ~c=0.5~ m. A free length greater than 0.5 m is required."]);
ask("Choose the impact law","A puck sticks to a cart at the free position of a spring. The impact interval is very short with negligible external horizontal impulse. Which law first determines their common velocity?",
  d,start(0,0,0),"Conservation of horizontal momentum","Consider the combined system during the short impact.",
  "Internal collision impulses cancel in the total momentum balance.",
  "The negligible external impulse preserves horizontal momentum. Sticking dissipates some kinetic energy.",["Conservation of the pair’s kinetic energy","Static equilibrium of the spring","Conservation of horizontal momentum"]);
ask("Speed just after capture","A 1 kg puck at 12 m/s sticks to a stationary 3 kg cart on a smooth horizontal track. Find their common speed in m/s.",
  d,start(4,1,0),3,"Include both masses after impact.",
  "Initial momentum is ~1(12)=12~ kg m/s.",
  "Thus ~4V=12~ gives ~V=3~ m/s.");
ask("Account for the loss","A 1 kg puck travelling at 12 m/s sticks to a stationary 3 kg cart. Their common speed is 3 m/s. Find the energy lost in the collision in J.",
  d,start(6,1,1),54,"Subtract the kinetic energies on the two sides of the impact.",
  "Incoming energy is 72 J and the pair has ~4(3)^2/2=18~ J.",
  "The loss is ~72-18=54~ J.");
ask("A shorter buffer","A 4 kg combined mass moves at 3 m/s at zero compression of a horizontal 100 N/m spring on a smooth track. Give the greatest compression in m and peak thrust in N.",
  d,start(12,1,1),["3/5",60],"Use energy during compression, then force at the end.",
  "Solve ~18=50c^2~ to obtain ~c=0.6~ m.",
  "The peak thrust is ~100(0.6)=60~ N.","ordered");
ask("Infer the incoming speed","A 1 kg puck sticks to a stationary 3 kg cart at the natural position of a 64 N/m spring. Maximum compression is 0.5 m on a smooth track. Find the puck speed before impact in m/s.",
  d,start(16,0,0),8,"Reverse the order of the two calculations.",
  "The spring stores ~32(0.5)^2=8~ J, so ~4V^2/2=8~ gives common speed 2 m/s.",
  "The incoming momentum is ~4(2)=8~ kg m/s, giving puck speed 8 m/s.");

section("Test a clearance constraint",undefined,12,[21,22,24,26],
  "A falling mass starts with its string slack. With free drop a followed by extension x, its kinetic energy is ~mg(a+x)-kx^2/2~. Compare the first positive turn with the available distance. At a floor the elastic motion model ends. A negative predicted kinetic energy at the floor means it is unreachable on that fall.",
  ["Is the floor reached?","A 1 kg load drops 1 m freely before a 20 N/m string straightens. A floor lies 1.5 m below the starting position. Extension there would be 0.5 m. Gravity supplies 15 J and the string stores 2.5 J, leaving 12.5 J. The load reaches the floor at 5 m/s. A free turn predicted later is not part of this motion."]);
ask("Identify the first interval","A 1 kg particle is released 1 m below the anchor of a string of natural length 2 m. Find the work of the elastic force in J during the first 0.8 m of fall.",
  e,start(0,0,0),0,"Check the separation at the end of this interval.",
  "The separation is only 1.8 m, so the string is slack throughout.",
  "The pull vanishes and no elastic work is done.");
ask("A floor close to the boundary","A 1 kg load falls from rest. Its first 1 m is free, then a 40 N/m string stretches. A floor is 1.5 m below release. Find the kinetic energy in J just before reaching it.",
  e,start(4,0,1),10,"Evaluate the extension at the floor.",
  "Gravity supplies 15 J and the string stores ~20(0.5)^2=5~ J.",
  "The remaining kinetic energy is 10 J. It is positive, so arrival occurs before the turn.");
ask("Recover the lower turn","A 1 kg particle falls freely for 1 m from rest before stretching a 40 N/m cord. The floor is 2.5 m below release. Give the greatest extension and the clearance above the floor at the turn in m.",
  e,start(8,1,1),[1,"1/2"],"Solve the energy equation before substituting the floor height.",
  "The first positive solution of ~10(1+x)=20x^2~ is ~x=1~ m.",
  "Total descent is 2 m. The remaining clearance is ~2.5-2=0.5~ m.","ordered");
ask("Can a softer cord protect the load?","A 1 kg load first falls freely 1 m, then stretches a 20 N/m cord. Find the kinetic energy in J at a floor 2.5 m below release.",
  e,start(10,1,0),"5/2","The floor corresponds to 1.5 m of stretch.",
  "The energy available is ~10(2.5)-10(1.5)^2~.",
  "This equals 2.5 J. It is positive, so the softer cord does not prevent contact.");
ask("Threshold stiffness","A 1 kg load falls freely 1 m and then stretches a string. Find the stiffness in N/m for arrival at a floor 2.5 m below release with exactly zero speed.",
  e,start(12,1,0),"200/9","The extension at contact is 1.5 m.",
  "Set ~25=k(1.5)^2/2~.",
  "This gives ~k=50/2.25=200/9~ N/m. Strictly greater stiffness is needed to turn before contact.");
ask("Inverse free fall","A 1 kg load released from rest reaches a floor 1.5 m below with speed 5 m/s. The initially slack cord has stiffness 20 N/m and has become taut before arrival. Find the free distance in m.",
  e,start(14,0,0),1,"Recover elastic energy from the residual kinetic energy.",
  "Stored energy is ~15-12.5=2.5~ J. Thus ~10x^2=2.5~ gives ~x=0.5~ m.",
  "The free distance is ~1.5-0.5=1~ m.");
ask("Peak force with clearance","A 1 kg mass falls from rest through 1 m before a 40 N/m cord stretches. It turns before the floor. Find the maximum tension in N.",
  e,start(16,1,1),40,"Find the turn and evaluate the pull there.",
  "At rest ~20x^2=10(1+x)~ gives positive root ~x=1~ m.",
  "Tension increases with extension, so the maximum is ~40(1)=40~ N.");

section("Exit check",undefined,7,[28,29,30],
  "Present a solution as a sequence of physical events. Give the positive direction, identify the active links, specify what is conserved and test the solution against every available length. Reserve the final line for a numerical or physical check.",
  ["Audit a claim about energy","A 1 kg puck sticks to a 3 kg cart. Only one quarter of its original kinetic energy remains, since the combined speed is one quarter as large and the mass is four times as large. A prediction using the entire incoming energy gives twice the correct compression because compression is proportional to the square root of energy."]);
ask("Exit · distinguish the lengths","A vertical cord of natural length 2 m carries a 1 kg load between taut turns 2.2 m and 2.8 m below the peg. Find its equilibrium length in m.",
  a,start(8,0,0),"5/2","Use the midpoint of the two taut turns.",
  "The two extensions are 0.2 m and 0.8 m. Their midpoint is 0.5 m.",
  "The full equilibrium length is ~2+0.5=2.5~ m.");
ask("Exit · choose the correct energy","A 1 kg puck at 8 m/s sticks to a 3 kg cart at zero compression of a 100 N/m spring. On a smooth track give the kinetic energy just after impact in J and maximum compression in m.",
  d,start(16,0,1),[8,"2/5"],"Compute momentum before using energy.",
  "Common speed is ~8/4=2~ m/s, giving kinetic energy 8 J.",
  "Thus ~50c^2=8~ and the positive compression is 0.4 m.","ordered");
ask("Exit · deduce floor speed","A 1 kg mass drops from rest through 1 m without tension. It then stretches a cord of stiffness 20 N/m by 0.5 m before contact. Find its speed in m/s just before contact.",
  e,start(16,0,0),5,"Use the total fall of 1.5 m.",
  "Kinetic energy is ~15-10(0.5)^2=12.5~ J.",
  "Thus ~v^2=25~ and speed is 5 m/s.");

export const fmElasticExamDeck=assemble(advancedLessons.find(l=>l.id==="fmElasticExam")!,groups,cards,{model:a,seed:start(0,0,0)},{
  hook:"Which part of an energy calculation changes when an impact, a stop or a slack interval comes first?",
  objective:"Combine measurements, force laws and energy in a justified sequence of elastic models.",
  success:"I can recover an unknown parameter and check whether the predicted event actually occurs.",
  codes:"9231 Further Mechanics · Hooke’s law · 3.4",
  homework:"A 2 kg cart at rest on a smooth bench is attached to an uncompressed spring of natural length 1 m. A 1 kg puck travelling at 9 m/s sticks to the cart. The maximum compression on a clear track is 0.6 m. Find the common speed and kinetic energy lost on capture. Infer the stiffness and modulus. A stop is now fitted at compression 0.4 m. Calculate the speed immediately before contact and explain why the earlier maximum is no longer reached.",
  examples,notes:[
    ["Measurements","Compare two states using the same reference length."],
    ["Proof","Check the factors before dividing a difference of squares."],
    ["Friction","Test the force required for rest at each stop."],
    ["Capture","Momentum links the two sides of a short inelastic impact."],
    ["Clearance","End the current stage at the earliest reachable boundary."]
  ]
});
