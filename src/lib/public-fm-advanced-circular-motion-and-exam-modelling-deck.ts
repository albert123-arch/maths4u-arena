import {advancedLessons} from "./public-advanced-lessons";
import type {FMOrbitReviewModel} from "./public-fm-advanced-circular-motion-and-exam-modelling-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<FMOrbitReviewModel>();
const a="fmOrbitReviewRotor",b="fmOrbitReviewPeg",c="fmOrbitReviewGauges",d="fmOrbitReviewStrike",e="fmOrbitReviewLimit";
const start=(...v:number[])=>[...v,0];

section("Read a horizontal force sensor",undefined,10,[1,2,4],
  "A radial force reading has meaning only after identifying the centre, the orbit radius and the forces that act towards it. On a smooth horizontal table the total horizontal force on a tethered particle is the tension. For a steady orbit ~T=mr\\omega^2=mv^2/r~. Take ~g=10~ metres per second squared throughout. Model the strings as light and inextensible, with no drag.",
  ["A two-speed calibration","A 2 kg slider is tied to a fixed point on a smooth table. A 16 N reading at 2 rad/s gives ~r=16/(2\\times 2^2)=2~ m. A 36 N reading on the same orbit gives ~\\omega=\\sqrt{36/(2\\times2)}=3~ rad/s. The speed rises from 4 to 6 m/s, while the reading increases by the factor ~9/4~."]);
ask("Identify the force in the formula","A tethered slider travels in a circle on a smooth horizontal table. Which force supplies its horizontal acceleration?",
  a,start(0,0,0),"The horizontal string tension","Draw the forces on the slider.",
  "The vertical normal and weight cancel. The string is horizontal.",
  "The tension alone is the radial resultant. Centripetal describes the role of that force.",["Its weight","The horizontal string tension","An extra centripetal force acting alongside the tension"]);
ask("Recover the angular speed","A 1 kg slider turns steadily at radius 2 m on a smooth table. The horizontal tether reads 18 N. What is the angular speed in rad/s?",
  a,start(4,0,0),3,"Use ~T=mr\\omega^2~.",
  "~18=2\\omega^2~, so ~\\omega^2=9~.",
  "Angular speed is the positive square root, 3 rad/s.");
ask("Solve for the orbit size","A 1 kg ball moves steadily in a horizontal circle on a smooth table. The only horizontal force is a pull of 27 N. Its speed is 9 m/s. Find the radius in metres.",
  a,start(8,1,0),3,"Use speed rather than angular speed.",
  "~27=1(9^2)/r~.",
  "Thus ~r=81/27=3~ m.");
ask("Diagnose a changed load","A horizontal orbit at 3 rad/s and radius 3 m needs a 54 N pull. Find the mass in kg if this is the entire radial force.",
  a,start(10,1,1),2,"The radial acceleration is ~r\\omega^2~.",
  "The acceleration is ~3(3^2)=27~ metres per second squared.",
  "~m=54/27=2~ kg.");
ask("A limit on revolutions","A 2 kg slider moves on a smooth horizontal table at radius 2 m. The horizontal cord can sustain 64 N. Find the greatest permitted angular speed in rad/s.",
  a,start(15,0,1),4,"Apply the strength limit to the whole radial force.",
  "~2(2)\\omega^2\\le64~, so ~\\omega^2\\le16~.",
  "The greatest angular speed is 4 rad/s.");

section("A peg changes the centre",undefined,10,[6,7,9,10],
  "A bob swings from rest through a vertical drop h. At the lowest point its taut string of length L catches a smooth peg a distance d vertically below the pivot. The direction of the tangent stays horizontal and the ideal catch does no work. Keep the speed, but change the radius to ~r=L-d~. At the bottom ~u^2=2gh~. At the top, ~v^2=u^2-4gr~ and ~T=m(v^2/r-g)~. For a complete loop with non-negative tension require ~u^2\\ge5gr~.",
  ["Place a peg as high as possible","A 2 kg bob on an 8 m string drops 5 m. Then ~u^2=100~. A loop needs ~r\\le100/50=2~ m, so ~d\\ge6~ m. With the peg exactly 6 m down, the tension rises from ~2(10+100/8)=45~ N to ~2(10+100/2)=120~ N at the catch. The speed remains 10 m/s."]);
ask("What crosses the boundary?","A taut string catches a smooth peg exactly at the bottom of a swing. The new and old tangents coincide. Which quantity must stay unchanged in the ideal model?",
  b,start(0,0,0),"Tangential speed","Decide whether a tangential impulse acts.",
  "The ideal catch supplies no impulse along the common tangent. The direction of travel already fits the new arc.",
  "The speed stays the same. The shorter radius increases the radial acceleration and tension.",["Tangential speed","Centripetal acceleration","String tension"]);
ask("Calculate the new radius","A bob hangs from a 6 m string. At the bottom the string catches a peg 4 m vertically below the pivot. Find the radius of the new orbit in metres.",
  b,start(3,0,0),2,"Measure from the peg to the bob.",
  "The part from the pivot to the peg uses 4 m of string.",
  "The free part has length ~6-4=2~ m.");
ask("Compare the two pulls","A 1 kg bob drops 4 m from rest. At the bottom a peg reduces the radius from 6 m to 2 m. With ~g=10~, find the increase in tension in N, giving an exact answer.",
  b,start(5,0,0),"80/3","The weight term is the same on each side of the catch.",
  "The common squared speed is ~2(10)(4)=80~.",
  "Subtract the readings to obtain ~80(1/2-1/6)=80/3~ N.");
ask("Design the limiting drop","A 6 m string catches a peg at the bottom and the new radius is 2 m. From what minimum vertical height in metres above the bottom must the bob be released from rest for a full loop with non-negative tension?",
  b,start(8,0,1),5,"Compare ~2gh~ with ~5gr~.",
  "For the limiting loop ~2gh=5g(2)~.",
  "Hence ~h=5~ m. This is below the 6 m pivot height so the string can be taut from release.");
ask("Where does the loop fail?","A bob has squared speed 80 at the bottom of a new circle of radius 2 m, with ~g=10~. Find the cosine of the angle from the downward vertical at which the string first goes slack.",
  b,start(16,0,0),"-2/3","Express both speed and tension in terms of the same cosine c.",
  "~v^2=80-40(1-c)=40+40c~ and ~T/m=v^2/2+10c=20+30c~.",
  "Thus ~c=-2/3~. The squared speed is still ~40/3~ there, so slackening precedes any turn.");

section("Two readings reveal the mass",undefined,11,[11,12,14,15],
  "Write B and A for bottom and top tensions of the same vertical loop. The two radial equations are ~B=m(u^2/r+g)~ and ~A=m(v^2/r-g)~. Since ~u^2-v^2=4gr~, subtraction gives ~B-A=6mg~. The difference identifies mass even without knowing the radius. To recover speed you also need a length.",
  ["Calibrate an unknown bob","For ~B=180~ N, ~A=60~ N and ~r=2~ m, the mass is ~(180-60)/60=2~ kg. Then ~u^2=2(180/2-10)=160~. The top squared speed is ~160-80=80~. Substitution gives ~A=2(80/2-10)=60~ N, so the readings are consistent."]);
ask("Eliminate the speed","A bob makes a full vertical circle on a string. The bottom and top tensions are 70 N and 10 N. With ~g=10~, find the mass in kg.",
  c,start(0,0,0),1,"Subtract the readings.",
  "~70-10=6m(10)~.",
  "Hence ~m=1~ kg.");
ask("Read the speed from the lower gauge","A 1 kg bob on a 2 m string has bottom tension 82 N. Take ~g=10~. Find its bottom speed in m/s.",
  c,start(3,1,0),12,"Weight points outwards at the bottom.",
  "~82-10=u^2/2~ gives ~u^2=144~.",
  "Therefore ~u=12~ m/s.");
ask("Predict the upper gauge","In a lossless vertical circle the bottom reading is 164 N for a 2 kg bob. With ~g=10~, determine the top tension in N.",
  c,start(6,1,1),44,"The upper reading is six weights below the lower one.",
  "~B-A=6mg=120~ N.",
  "~A=164-120=44~ N. It is positive, consistent with a taut string.");
ask("Is a proposed loop credible?","A 2 kg bob is reported to complete a vertical loop with a bottom tension of 108 N. With ~g=10~, give the signed top tension in N predicted by the assumed circular model.",
  c,start(12,0,1),-12,"Do the algebra before deciding whether the answer is physical.",
  "~A=108-6(2)(10)=-12~ N.",
  "This negative prediction would require the string to push. The claim of a complete loop is inconsistent.");
ask("Locate a third gauge","A uniform gravitational field acts on a bob in a lossless vertical loop. The bottom and top string tensions are 164 N and 44 N. Find the tension in N at the level of the centre.",
  c,start(16,1,1),104,"The side is halfway up the total rise and the radial weight component vanishes there.",
  "At the side ~T=m(u^2/r-2g)=B-3mg~.",
  "Hence ~T=(B+A)/2=(164+44)/2=104~ N.");

section("A collision starts a swing",undefined,10,[16,17,19],
  "A striker of mass A travels horizontally at speed U towards a stationary bob of mass m at its lowest point. The line of impact is horizontal. During the short impact the string gives no horizontal impulse, so ~AU=Aw+mv~ where w and v are the signed outgoing velocities. With restitution coefficient e, ~v-w=eU~. Thus ~v=(1+e)AU/(A+m)~. After separation the bob swings freely. Keep the striker clear of its path.",
  ["A lighter striker rebounds","A 1 kg striker travelling at 16 m/s hits a stationary 2 kg bob with ~e=3/4~. Then ~v=(7/4)(16)/3=28/3~ m/s and ~w=28/3-12=-8/3~ m/s. Momentum after impact is ~-8/3+2(28/3)=16~ kg m/s. The greatest loop radius is ~v^2/(5g)=392/225~ m."]);
ask("Select the valid balance","A stationary suspended bob at the lowest point receives a short direct horizontal impact with coefficient of restitution 0.5. Which balance can be applied to the two particles during impact?",
  d,start(0,0,0),"Horizontal momentum is conserved","Consider the direction of the external impulse from the string.",
  "The string is vertical at impact and supplies no horizontal impulse.",
  "Horizontal momentum is conserved. With restitution below one some kinetic energy is lost.",["Total kinetic energy is conserved","Vertical momentum must be conserved in every impact","Horizontal momentum is conserved"]);
ask("Compute the outgoing bob speed","A 2 kg striker travels at 10 m/s and hits a stationary 1 kg bob directly at the bottom. For ~e=1/2~, find the bob speed in m/s immediately afterwards.",
  d,start(4,0,0),10,"Use ~2w+v=20~ and ~v-w=5~.",
  "Substitution gives ~2(v-5)+v=20~.",
  "Therefore ~v=10~ m/s.");
ask("Recover the striker velocity","A 3 kg striker moving right at 10 m/s hits a stationary 1 kg bob horizontally at the bottom. For ~e=1/2~, find the striker velocity in m/s after impact, right positive.",
  d,start(7,1,0),"25/4","The bob moves 5 m/s faster than the striker after impact.",
  "~3w+(w+5)=30~, so ~4w=25~.",
  "The striker leaves at ~25/4~ m/s to the right.");
ask("Account for lost energy","A 2 kg striker moving at 10 m/s hits a stationary 1 kg bob. They separate with speeds 5 and 10 m/s respectively. How many joules of kinetic energy are lost in the collision?",
  d,start(11,0,0),25,"Subtract both final kinetic energies from the initial one.",
  "Before impact the energy is ~2(10^2)/2=100~ J.",
  "After impact the energy is ~2(5^2)/2+10^2/2=75~ J, giving a loss of 25 J.");
ask("Join the two stages","A 3 kg striker arrives at 12 m/s, hits a stationary 1 kg bob directly at the bottom with ~e=1/2~ and moves clear. The string length is 2 m. With ~g=10~, find the bob’s squared speed at the top.",
  d,start(16,1,1),"409/4","Calculate the bob speed before applying conservation of energy.",
  "The bottom speed is ~(3/2)(3)(12)/4=27/2~ m/s. Its square exceeds the loop threshold 100.",
  "The top squared speed is ~(27/2)^2-4(10)(2)=409/4~.");

section("Design a loop from linked data",undefined,12,[21,22,24,26],
  "Start at the final condition and work backwards. A string loop requires ~v^2\\ge5gr~ at the bottom. Insert the outgoing speed found from momentum and restitution. State whether equality is allowed. Check that any extra limits, such as cord strength, also hold. The maximum tension occurs at the bottom since the speed and inward pull both fall on ascent.",
  ["Two constraints on a design","A 2 kg striker hits a stationary 1 kg bob with ~e=1/2~. Its incoming speed U becomes the bob speed. For a 2 m loop and maximum tension 82 N, ~U^2\\ge100~ and ~10+U^2/2\\le82~. The allowed interval is ~10\\le U\\le12~ m/s. At the lower end the top tension is zero and at the upper end the bottom tension reaches 82 N."]);
ask("Maximum radius after a direct hit","A 2 kg striker at 11 m/s hits a stationary 1 kg bob horizontally with ~e=1/2~. The bob starts at the bottom. For ~g=10~, find the largest radius in metres for a complete loop allowing zero tension at the top.",
  e,start(0,0,0),"121/50","The mass and restitution factors cancel in the bob speed formula.",
  "~v=(3/2)(2)(11)/3=11~ m/s.",
  "~r\\le v^2/(5g)=121/50~ m. A 3 m loop would fail.");
ask("Find the first loss of tension","After a hit the bob starts at the bottom at 11 m/s on a 3 m string. Let c be the cosine from the downward vertical. With ~g=10~, find c when the string goes slack.",
  e,start(4,0,0),"-61/90","Use energy up to the unknown point.",
  "~v^2=121-60(1-c)=61+60c~. The pull per kg is ~(61+60c)/3+10c~.",
  "Setting this to zero gives ~c=-61/90~. The squared speed is still ~61/3~, so the free flight starts before the top.");
ask("Recheck after increasing the speed","A 1 kg bob starts at the bottom at 13 m/s on a 3 m string. Take ~g=10~. Find the tension at the top in N.",
  e,start(5,1,0),"19/3","Check the threshold before using the top equation.",
  "~169>5(10)(3)~ so the loop is possible. The top squared speed is ~169-120=49~.",
  "~T=49/3-10=19/3~ N.");
ask("A smaller loop with a force limit","A 1 kg bob on a 2 m string leaves the bottom at 11 m/s. With ~g=10~, find the largest tension in N anywhere on the circle.",
  e,start(8,0,1),"141/2","The bottom has the largest speed and weight acts outwards there.",
  "The tension decreases on ascent and increases on descent.",
  "At the bottom ~T=10+121/2=141/2~ N.");
ask("Match both end readings","A 1 kg bob starts a 2 m loop with speed 13 m/s. With ~g=10~, give its bottom and top tensions in N in that order.",
  e,start(9,1,1),["189/2","69/2"],"Use ~B=mg+mu^2/r~ and ~A=B-6mg~.",
  "The bottom tension is ~10+169/2=189/2~ N.",
  "The top tension is ~189/2-60=69/2~ N.","ordered");
ask("Infer the restitution threshold","A 2 kg striker at 12 m/s hits a stationary 1 kg bob at the bottom of a 2 m loop. Take ~g=10~. Find the least coefficient of restitution that permits a complete loop.",
  e,start(12,0,1),"1/4","Write the outgoing speed in terms of e and use the threshold speed.",
  "~v=2(12)(1+e)/3=8(1+e)~ and the required minimum speed is 10 m/s.",
  "~8(1+e)\\ge10~ gives ~e\\ge1/4~. The lower bound lies between zero and one.");
ask("Find the feasible radius interval","A 1 kg bob receives a horizontal speed of 12 m/s at the bottom. The string can carry at most 90 N. With ~g=10~, give the minimum and maximum radius in metres allowing a complete loop with non-negative tension.",
  e,start(16,1,1),["9/5","72/25"],"The strength condition and the top condition give opposite bounds.",
  "~10+144/r\\le90~ gives ~r\\ge144/80=9/5~.",
  "~144\\ge50r~ gives ~r\\le72/25~. Both end values are allowed.","ordered");

section("Exit · choose the boundary before calculating",undefined,7,[28,29,30],
  "In a written solution label each stage, state which quantities survive the transition and give a physical conclusion. A negative calculated tension rules out the assumed string motion. Do not continue the circular equations past that point.",
  ["A rejected sensor reading","A 1.5 kg bob has a measured bottom tension of 78 N. A full loop would predict ~A=78-6(1.5)(10)=-12~ N. The string must slacken first because ~u^2/r=78/1.5-10=42~ gives a bottom speed above the turning threshold ~2gr~ in squared form but below ~5gr~."]);
ask("Exit · minimum peg distance","A bob starts from rest 5 m above the bottom on a 6 m string. At the bottom it catches a peg directly below the pivot. For a full loop, what is the smallest peg distance below the pivot in metres?",
  b,start(5,1,1),4,"The largest allowed new radius gives the highest peg.",
  "~2gh\\ge5gr~ gives ~r\\le2h/5=2~ m.",
  "The minimum distance is ~6-2=4~ m.");
ask("Exit · mass and squared speed","Bottom and top sensors record 140 N and 20 N for a string loop of radius 2 m. With ~g=10~, give the mass in kg and the squared bottom speed in that order.",
  c,start(12,0,1),[2,120],"Use the difference to find the mass first.",
  "~m=(140-20)/60=2~ kg.",
  "~u^2=2(140/2-10)=120~.","ordered");
ask("Exit · work backwards from the loop","A 2 kg striker hits a stationary 1 kg bob directly at the bottom with ~e=1/2~. For a 2 m loop and ~g=10~, what is the minimum incident speed in m/s for non-negative tension throughout?",
  e,start(16,0,1),10,"Write the bob speed as a multiple of the incoming speed.",
  "~v=(3/2)(2)U/3=U~.",
  "~v^2\\ge5(10)(2)=100~ requires ~U\\ge10~ m/s.");

export const fmOrbitReviewDeck=assemble(advancedLessons.find(l=>l.id==="fmOrbitReview")!,groups,cards,{model:a,seed:start(0,0,0)},{
  hook:"Two force readings are available but the mass label is missing. How much of a loop can you reconstruct?",
  objective:"Choose the centre and force balance for each stage, then combine an ideal impact or peg capture with a test for a complete loop.",
  success:"I can show which quantity stays continuous, infer missing data and reject an impossible tension or unsafe design.",
  codes:"9231 Further Mechanics · Circular motion · 3.3",
  homework:"A 3 kg striker moving at 8 m/s hits a stationary 1 kg bob horizontally at its lowest point. The string length is 1.5 m and the coefficient of restitution is 0.5. Use g = 10 metres per second squared. Find both outgoing velocities. Decide if a full loop is possible and predict the top tension. Find the interval of incoming speeds allowing a loop if the cord can sustain at most 64 N.",
  examples,notes:[
    ["Centre","At a smooth peg catch keep the speed and change the radius."],
    ["Readings","The bottom tension exceeds the top tension by six weights."],
    ["Impulse","Conserve horizontal momentum during a direct horizontal impact."],
    ["Energy","Use the outgoing bob speed as the initial speed of the swing."],
    ["Bounds","Compare maximum tension at the bottom and minimum tension at the top."]
  ]
});
