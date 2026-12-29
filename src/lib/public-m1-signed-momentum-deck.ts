import {advancedLessons} from "./public-advanced-lessons";
import type {M1SignedMomentumModel} from "./public-m1-signed-momentum-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<M1SignedMomentumModel>();
const axis="m1MomentumAxis",mass="m1MomentumMass",fixed="m1FixedMomentum",add="m1AddMomenta",balance="m1CancelMomenta";
const start=(...v:number[])=>[...v,0];

section("Give momentum a direction",undefined,9,[1,2,4],
  "Linear momentum is mass times velocity, ~p=mv~. It is a vector. On one line, state a positive direction and represent velocity and momentum by signed numbers. A positive mass preserves the sign. With kilograms and metres per second the unit of momentum is ~\\mathrm{kg\\,m\\,s^{-1}}~.",
  ["A cart rolls west","Take east as positive. A 3 kg cart moving west at 4 m/s has ~v=-4\\,\\mathrm{m\\,s^{-1}}~, so ~p=3(-4)=-12\\,\\mathrm{kg\\,m\\,s^{-1}}~. With west positive the same physical momentum is recorded as ~+12\\,\\mathrm{kg\\,m\\,s^{-1}}~."]);
ask("Multiply by signed velocity","A 2 kg trolley travels at 5 m/s to the right. Take right as positive. Find its momentum in kg m/s.",
  axis,start(11,0,0),10,"The velocity is positive on the chosen axis.",
  "Use ~p=mv~ with ~m=2~ and ~v=5~ in SI units.",
  "The momentum is ~2(5)=10\\,\\mathrm{kg\\,m\\,s^{-1}}~.");
ask("Report leftward motion","Take right as positive. A 4 kg package slides left at 3 m/s. Find its signed momentum in kg m/s.",
  axis,start(3,1,0),-12,"Turn speed into velocity before multiplying.",
  "Leftward velocity is ~-3\\,\\mathrm{m\\,s^{-1}}~.",
  "The signed momentum is ~4(-3)=-12\\,\\mathrm{kg\\,m\\,s^{-1}}~.");
ask("Read a stationary object","A 950 kg car is parked on level ground. Find its momentum in kg m/s relative to the ground.",
  axis,start(6,0,0),0,"The mass alone cannot produce motion.",
  "The car is at rest relative to the ground, so ~v=0~.",
  "Its momentum is ~950(0)=0\\,\\mathrm{kg\\,m\\,s^{-1}}~.");
ask("Reverse the convention","A 2 kg block moves right at 4 m/s. Give its signed momentum in kg m/s first with right positive, then with left positive.",
  axis,start(10,0,1),[8,-8],"Do not turn the block around when changing the convention.",
  "With right positive, ~v=4~ and ~p=2(4)=8~ in SI units.",
  "With left positive, ~v=-4~ and ~p=-8\\,\\mathrm{kg\\,m\\,s^{-1}}~. The block still moves right.","ordered");
ask("Read a momentum sign","North is positive on a straight track. A vehicle has momentum ~-36\\,\\mathrm{kg\\,m\\,s^{-1}}~. Which statement must hold?",
  axis,start(1,0,0),"It is travelling south","Can a positive mass change the direction of a velocity?",
  "The velocity is momentum divided by positive mass, so the velocity is negative.",
  "On this axis a negative velocity points south. The acceleration cannot be deduced.",
  ["It is slowing down","It is travelling south","It is travelling north","It is at rest"]);

section("Use compatible units",undefined,9,[6,7,9,10],
  "Convert grams to kilograms by dividing by 1000. Convert centimetres per second to metres per second by dividing by 100. Write a direction on the velocity, then multiply. Estimate the answer first. For example, a mass below 1 kg gives a smaller numerical momentum magnitude in SI units than the numerical speed.",
  ["Convert two readings","A 600 g model train travels at 250 cm/s to the left. Take right as positive. Its mass is 0.6 kg and velocity is ~-2.5~ m/s, giving ~p=0.6(-2.5)=-1.5\\,\\mathrm{kg\\,m\\,s^{-1}}~."]);
ask("A weighted puck","A 750 g puck moves along the positive axis at 2 m/s. Find its momentum in kg m/s.",
  mass,start(2,0,0),"3/2","First convert 750 g to kilograms.",
  "The mass is ~\\frac{750}{1000}=0.75\\,\\mathrm{kg}~.",
  "Then ~p=0.75(2)=1.5\\,\\mathrm{kg\\,m\\,s^{-1}}~.");
ask("Combine a conversion and a sign","A 1250 g box moves left at 4 m/s. Take right as positive and find its momentum in kg m/s.",
  mass,start(4,1,1),-5,"Convert the mass before using the negative velocity.",
  "The mass is 1.25 kg and the signed velocity is ~-4~ m/s.",
  "The result is ~1.25(-4)=-5\\,\\mathrm{kg\\,m\\,s^{-1}}~.");
ask("Read a small speed","A 400 g toy moves at 75 cm/s in the positive direction. Find its momentum in kg m/s.",
  mass,start(1,0,0),"3/10","Both units must change.",
  "Convert ~400\\,\\mathrm g=0.4\\,\\mathrm{kg}~ and ~75\\,\\mathrm{cm\\,s^{-1}}=0.75\\,\\mathrm{m\\,s^{-1}}~.",
  "Multiplying gives ~0.4(0.75)=0.3\\,\\mathrm{kg\\,m\\,s^{-1}}~.");
ask("Choose the correct unit","A sensor multiplies mass in kilograms by signed velocity in metres per second. Which expression gives the SI unit of the result?",
  mass,start(3,1,0),"kg m/s","Count the number of time factors in velocity.",
  "Mass contributes kilograms. Velocity contributes one metre divided by one second.",
  "Their product has unit ~\\mathrm{kg\\,m\\,s^{-1}}~.",
  ["kg m/s²","kg/s","kg m/s","kg m²/s²"]);
ask("Compare loaded and empty runs","An empty 500 g cart travels right at 4 m/s. In a separate run it carries a 750 g load and travels right at 2 m/s. How much larger is the loaded momentum in kg m/s?",
  mass,start(4,0,0),"1/2","Add the load to the cart mass for the second run.",
  "The momenta are ~0.5(4)=2~ and ~(0.5+0.75)(2)=2.5~ in SI units.",
  "Subtract the empty value to obtain ~0.5\\,\\mathrm{kg\\,m\\,s^{-1}}~.");

section("Recover mass or velocity",undefined,10,[11,12,14,15],
  "For positive mass use ~v=\\frac p m~. When velocity is non-zero use ~m=\\frac p v~. A negative mass result signals incompatible signs or a convention error. If velocity and momentum are both zero, every positive mass fits. Holding a non-zero momentum fixed makes speed inversely proportional to mass.",
  ["A different mass at fixed momentum","Two samples have the same momentum of ~-18\\,\\mathrm{kg\\,m\\,s^{-1}}~. For a 3 kg sample ~v=-18/3=-6~ m/s. For a 9 kg sample ~v=-18/9=-2~ m/s. Tripling the mass divides the speed by three."]);
ask("Divide by mass","A 4 kg trolley has momentum ~-12\\,\\mathrm{kg\\,m\\,s^{-1}}~. Find its signed velocity in m/s.",
  fixed,start(3,0,1),-3,"Retain the sign of the momentum.",
  "Rearrange ~p=mv~ as ~v=p/m~.",
  "The velocity is ~\\frac{-12}{4}=-3\\,\\mathrm{m\\,s^{-1}}~.");
ask("Divide two negative readings","A package has velocity ~-8~ m/s and momentum ~-24\\,\\mathrm{kg\\,m\\,s^{-1}}~. Find its mass in kilograms.",
  fixed,start(2,1,1),3,"Use the same axis for both measurements.",
  "Rearrange to give ~m=p/v~.",
  "Dividing the two negatives gives ~m=\\frac{-24}{-8}=3\\,\\mathrm{kg}~.");
ask("Recover a light mass","A moving sample has momentum magnitude ~1.8\\,\\mathrm{kg\\,m\\,s^{-1}}~ at speed 12 m/s. Find its mass in grams.",
  fixed,start(0,0,0),150,"Start with kilograms and then convert.",
  "Using magnitudes gives ~m=1.8/12=0.15\\,\\mathrm{kg}~.",
  "There are 1000 g in a kilogram, so the mass is 150 g.");
ask("Recognise missing information","A particle has zero velocity and zero momentum. What does this tell you about its mass?",
  fixed,start(5,0,0),"Any positive mass fits","Consider the equation before dividing by velocity.",
  "The equation becomes ~0=m(0)~, true for all positive masses.",
  "Division by zero is undefined. These readings alone cannot determine mass.",
  ["Its mass is zero","Its mass is 1 kg","Any positive mass fits","The readings are inconsistent"]);
ask("Keep the same momentum","An object of mass 1.5 kg moving at 8 m/s to the right has the same momentum as a 5 kg object. Find the speed of the heavier object in m/s.",
  fixed,start(4,0,0),"12/5","The momentum magnitude is common to the two objects.",
  "The common momentum magnitude is ~1.5(8)=12\\,\\mathrm{kg\\,m\\,s^{-1}}~.",
  "The second speed is ~12/5=2.4\\,\\mathrm{m\\,s^{-1}}~.");

section("Combine signed momenta",undefined,11,[16,17,19],
  "For two particles use a single positive direction. The total along that axis is ~P=m_Av_A+m_Bv_B~. Use a negative velocity for motion against the chosen direction. The magnitude of the total is ~|P|~, which can be much smaller than the sum of the separate magnitudes.",
  ["Two carts on parallel tracks","A 5 kg cart moves right at 3 m/s and a 2 kg cart moves left at 6 m/s. Taking right positive gives ~P=5(3)+2(-6)=3\\,\\mathrm{kg\\,m\\,s^{-1}}~. The slower cart contributes the larger momentum magnitude."]);
ask("Both move right","A 2 kg cart and a 3 kg cart travel to the right at 3 m/s and 4 m/s respectively. With right positive, find their total momentum in kg m/s.",
  add,start(10,0,0),18,"Calculate each contribution separately.",
  "The momenta are ~2(3)=6~ and ~3(4)=12~ in SI units.",
  "Both are positive, so ~P=6+12=18\\,\\mathrm{kg\\,m\\,s^{-1}}~.");
ask("Opposite directions","A 2 kg cart travels right at 3 m/s and a 3 kg cart travels left at 5 m/s. Take right as positive and find their total momentum in kg m/s.",
  add,start(1,0,0),-9,"Use a negative velocity for the leftward cart.",
  "The two momenta are 6 and ~-15~ in SI units.",
  "Their sum is ~6-15=-9\\,\\mathrm{kg\\,m\\,s^{-1}}~, directed left.");
ask("Change the common axis","A 2 kg cart moves right at 3 m/s and a 1 kg cart moves left at 4 m/s. Taking left as positive, find the total momentum in kg m/s.",
  add,start(2,1,1),-2,"Assign both signs again for this convention.",
  "The signed velocities are ~-3~ m/s and ~+4~ m/s.",
  "Thus ~P=2(-3)+1(4)=-2\\,\\mathrm{kg\\,m\\,s^{-1}}~.");
ask("Find the missing motion","Two carts have total momentum ~-6\\,\\mathrm{kg\\,m\\,s^{-1}}~. A 2 kg cart has velocity 3 m/s. Find the signed velocity of the other 3 kg cart in m/s.",
  add,start(2,0,0),-4,"Remove the known momentum from the total.",
  "The missing contribution is ~-6-2(3)=-12\\,\\mathrm{kg\\,m\\,s^{-1}}~.",
  "Its velocity is ~-12/3=-4\\,\\mathrm{m\\,s^{-1}}~.");
ask("Compare two sums","Two particles have signed momenta 11 and ~-17~ in kg m/s. Find the magnitude of their total, then the sum of the individual magnitudes, both in kg m/s.",
  add,start(0,0,0),[6,28],"Apply the magnitude operation at two different stages.",
  "The magnitude of the sum is ~|11-17|=6~.",
  "The sum of magnitudes is ~|11|+|-17|=28~.","ordered");

section("Balance moving particles",undefined,14,[21,22,24,27],
  "For a pair with zero total momentum, ~m_Av_A=-m_Bv_B~. If either body moves, the two velocities have opposite signs and their speed ratio is the inverse mass ratio. This is a statement about one instant. No collision or change of speed is needed.",
  ["Compare unequal masses","Two gliders have masses 4 kg and 6 kg. If the lighter travels right at 9 m/s and total momentum is zero, ~4(9)+6v=0~. The heavier glider travels left at 6 m/s. Its larger mass compensates for its smaller speed."]);
ask("Tune the second velocity","A 2 kg trolley moves at 3 m/s in the positive direction. A second trolley has mass 3 kg. Find its signed velocity in m/s if their total momentum is zero.",
  balance,start(4,0,0),-2,"The second momentum must cancel the first.",
  "The first momentum is ~2(3)=6\\,\\mathrm{kg\\,m\\,s^{-1}}~.",
  "Solve ~6+3v=0~ to obtain ~v=-2\\,\\mathrm{m\\,s^{-1}}~.");
ask("Find the balancing mass","A 1.2 kg glider moves right at 5 m/s. Another glider moves left at 4 m/s. Find the mass of the second glider in kilograms if the pair has zero total momentum.",
  balance,start(8,0,1),"3/2","Use the equality of momentum magnitudes.",
  "The first magnitude is ~1.2(5)=6\\,\\mathrm{kg\\,m\\,s^{-1}}~.",
  "The second must satisfy ~4m=6~, giving ~m=1.5\\,\\mathrm{kg}~.");
ask("Use a mass ratio","A and B have masses in the ratio ~3:5~ and have zero total momentum while moving. Find the speed of A divided by the speed of B.",
  balance,start(8,1,0),"5/3","Write the equality using positive speeds.",
  "Let the masses be ~3k~ and ~5k~. The balance gives ~3k|v_A|=5k|v_B|~.",
  "Dividing through gives ~\\frac{|v_A|}{|v_B|}=\\frac53~.");
ask("Balance in grams","A 300 g ball travels left at 12 m/s. A 450 g ball travels right. Find its speed in m/s if the total momentum is zero.",
  balance,start(8,1,0),8,"The masses must use the same unit.",
  "With right positive, ~-0.3(12)+0.45v=0~.",
  "This gives ~v=3.6/0.45=8\\,\\mathrm{m\\,s^{-1}}~.");
ask("Test a claim about rest","The total momentum of two particles of positive mass is zero. One particle is at rest. What must be true of the other?",
  balance,start(0,0,0),"It is at rest","Subtract the stationary particle’s contribution.",
  "The first contribution is zero. The second momentum must also be zero.",
  "Since the second mass is positive, its velocity must be zero.",
  ["It can have any velocity","It must be lighter","It is at rest","It must be moving left"]);
ask("Two moving carts and a third","Three carts move on one line. Their masses are 2 kg, 3 kg and 4 kg. The first two have signed velocities 6 m/s and ~-2~ m/s. Find the third velocity in m/s for zero total momentum.",
  balance,start(4,1,0),"-3/2","Replace the first two contributions by their signed sum.",
  "The first two have total momentum ~2(6)+3(-2)=6\\,\\mathrm{kg\\,m\\,s^{-1}}~.",
  "Solve ~6+4v=0~ to get ~v=-1.5\\,\\mathrm{m\\,s^{-1}}~.");
ask("Use a relative speed","Two gliders of masses 2 kg and 3 kg move towards each other at a closing speed of 10 m/s. Their total momentum is zero. Find the speed of the 2 kg glider and then the speed of the 3 kg glider in m/s.",
  balance,start(8,1,0),[6,4],"Use a speed sum and a momentum balance.",
  "Let the speeds be ~x~ and ~y~. Then ~x+y=10~ and ~2x=3y~.",
  "Substituting ~x=10-y~ gives ~20=5y~, so ~y=4~ and ~x=6~ m/s.","ordered");

section("Exit check · audit the signs and units",undefined,7,[28,29,30],
  "Before accepting an answer, check the mass unit, the chosen positive direction and whether a signed value or a magnitude was requested. Substitute an unknown velocity back into the total. Its sign must describe the stated motion.",
  ["Detect inconsistent data","With right positive, a 2 kg trolley moving left at 3 m/s cannot have momentum ~+6\\,\\mathrm{kg\\,m\\,s^{-1}}~. Its velocity is ~-3~ m/s and the product is ~-6~ in SI units. A positive report would require a different direction or convention."]);
ask("Exit · choose south as positive","A 350 g sensor travels north at 6 m/s. Taking south as positive, find its signed momentum in kg m/s.",
  mass,start(0,1,1),"-21/10","Convert the mass and change the sign of the velocity.",
  "The mass is 0.35 kg and northward motion has velocity ~-6~ m/s.",
  "Thus ~p=0.35(-6)=-2.1\\,\\mathrm{kg\\,m\\,s^{-1}}~.");
ask("Exit · recover an unknown mass","A 3 kg cart moves at 5 m/s to the right. A second cart moves left at 4 m/s. Their total momentum is 7 kg m/s to the right. Find the second mass in kilograms.",
  add,start(2,0,0),2,"Take right as positive in all three readings.",
  "The momentum equation is ~3(5)-4m=7~.",
  "Hence ~4m=8~ and ~m=2\\,\\mathrm{kg}~.");
ask("Exit · compare two measurements","A 2 kg cart travels right at 6 m/s and a 3 kg cart travels left at 4 m/s. In a second trial only the first cart changes, now travelling right at 3 m/s. Give the two signed totals in kg m/s in trial order, with right positive.",
  balance,start(8,1,0),[0,-6],"Use the same negative contribution from the second cart in each trial.",
  "Initially ~P=2(6)-3(4)=0~.",
  "In the second trial ~P=2(3)-3(4)=-6\\,\\mathrm{kg\\,m\\,s^{-1}}~.","ordered");

export const m1SignedMomentumDeck=assemble(advancedLessons.find(l=>l.id==="m1SignedMomentum")!,groups,cards,{model:balance,seed:start(4,0,0)},{
  hook:"Two moving carts have zero total momentum. What would you expect to see if one cart has twice the mass of the other?",
  objective:"Calculate signed linear momenta on a shared axis and solve for missing masses or velocities.",
  success:"I can convert to SI units, interpret a negative total and show how non-zero momenta can cancel.",
  codes:"9709 Mechanics · 4.3 Momentum · Linear momentum",
  homework:"Take right as positive. Find the momentum of a 650 g ball moving left at 8 m/s. Find the velocity of a 2.5 kg cart with momentum 15 kg m/s to the right. A 4 kg glider moves left at 3 m/s. Find the velocity of a 1.5 kg glider for zero total momentum.",
  examples,notes:[
    ["Definition","Use ~p=mv~."],
    ["Units","Use kilograms and metres per second."],
    ["Direction","Momentum has the sign of velocity."],
    ["Total","Sum signed contributions on a shared axis."],
    ["Balance","Opposite equal momenta cancel."]
  ]
});
