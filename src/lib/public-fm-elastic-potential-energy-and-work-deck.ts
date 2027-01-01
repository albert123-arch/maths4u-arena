import {advancedLessons} from "./public-advanced-lessons";
import type {FMElasticWorkModel} from "./public-fm-elastic-potential-energy-and-work-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<FMElasticWorkModel>();
const a="fmElasticWorkBuild",b="fmElasticWorkStrip",c="fmElasticWorkCross",d="fmElasticWorkPair",e="fmElasticWorkLower";
const start=(...v:number[])=>[...v,0];

section("Build the energy triangle",undefined,10,[1,2,4],
  "A light string is stretched slowly from its natural length l to extension x. The force rises from zero to ~T=kx~, so the area under its force graph is ~E=\\tfrac12 Tx=\\tfrac12 kx^2=\\lambda x^2/(2l)~. This is the elastic potential energy stored, measured in joules. Assume linear elasticity and no dissipation throughout.",
  ["Measure the area before using a formula","A cord of natural length 2 m and modulus 40 N is stretched to 2.6 m. Its stiffness is 20 N/m. The extension 0.6 m gives a final pull of 12 N. The triangular area is ~\\tfrac12(0.6)(12)=3.6~ J. Multiplying by the final force throughout would double the answer."]);
ask("A rising force","A cord obeying Hooke’s law starts at its natural length and is stretched slowly until the pull is 18 N. What is the mean force over that displacement in N?",
  a,start(0,0,0),9,"Use the straight force graph.",
  "The endpoints have pulls 0 and 18 N.",
  "Their mean is ~(0+18)/2=9~ N.");
ask("A short stretch","A 2 m string of modulus 40 N reaches a length of 2.5 m. Find its stored energy in J.",
  a,start(5,0,0),"5/2","The extension is the extra length.",
  "The stiffness is 20 N/m and the extra length is 0.5 m.",
  "Thus ~E=20(0.5)^2/2=2.5~ J.");
ask("Two gauge readings","A 2 m string of modulus 60 N is stretched by 0.8 m. Give the final tension in N and stored energy in J.",
  a,start(8,1,0),[24,"48/5"],"Use the final pull as the height of a triangle.",
  "The tension is ~60(0.8/2)=24~ N.",
  "Thus ~E=24(0.8)/2=9.6~ J.","ordered");
ask("Recover stiffness from energy","A cord stores 20 J at an extension of 1 m. Find the stiffness in N/m.",
  a,start(10,0,1),40,"Rearrange the quadratic energy formula.",
  "From ~20=k(1)^2/2~ we get ~k=40~.",
  "A final pull of 40 N over a 1 m triangle confirms 20 J.");
ask("A scaling test","The extension of a taut string is tripled without exceeding its elastic range. By what factor does the stored energy increase?",
  a,start(12,1,1),9,"Keep the stiffness fixed.",
  "Compare ~k(3x)^2/2~ with ~kx^2/2~.",
  "Their ratio is ~3^2=9~.");

section("Start from a loaded state",undefined,10,[6,7,9,10],
  "A slowly moving agent pulls horizontally against an elastic element. With no other work and no change in kinetic energy, the agent does work ~E_2-E_1~. The work of the elastic force is ~E_1-E_2~. On a straight branch the signed area is the mean of the endpoint forces multiplied by the signed change in extension.",
  ["Check the trapezium","For a 20 N/m string stretched from 0.4 m to 1 m extension the force rises from 8 to 20 N. The agent does ~\\tfrac12(8+20)(1-0.4)=8.4~ J. The energy difference is ~10(1^2-0.4^2)=8.4~ J as well. Returning slowly reverses the sign."]);
ask("Unload to natural length","A 20 N/m cord contracts from an extension of 0.4 m to zero. Give the work in J done by the cord.",
  b,start(0,0,0),"8/5","The cord releases its stored energy.",
  "Initially ~E=10(0.4)^2=1.6~ J and finally ~E=0~.",
  "Work by the cord is ~1.6-0=1.6~ J.");
ask("An area above the baseline","A horizontal string of stiffness 20 N/m is stretched slowly from 0.4 m to 0.8 m extension. Find the work of the pulling agent in J.",
  b,start(8,0,0),"24/5","Subtract the two energies.",
  "The stored energies are 1.6 J and 6.4 J.",
  "Hence the agent does ~6.4-1.6=4.8~ J.");
ask("Control a contraction","A 40 N/m string shortens slowly from 1.2 m extension to 0.6 m extension. Give the work in J done by the controlling agent and then by the string.",
  b,start(6,1,1),["-108/5","108/5"],"Check the signs against the direction of motion.",
  "The energy change is ~20(0.6^2-1.2^2)=-21.6~ J.",
  "The agent absorbs 21.6 J, while the string does positive work of 21.6 J.","ordered");
ask("Diagnose a common error","An engineer calculates the work to increase an extension from a positive value a to b by using ~k(b-a)^2/2~. Which expression gives the missing work?",
  b,start(10,0,1),"~ka(b-a)~","Compare the triangle above the initial force with the entire trapezium.",
  "The correct result is ~k(b^2-a^2)/2~. Subtract the proposed expression.",
  "The difference is ~k(2ab-2a^2)/2=ka(b-a)~, the rectangular part.",["~kb^2/2~","~ka^2/2~","~ka(b-a)~"]);
ask("Recover the final extension","A string with stiffness 20 N/m starts at extension 0.4 m. A slow horizontal pull supplies another 12.8 J. What is the new extension in m?",
  b,start(12,0,0),"6/5","Add the work to the starting energy.",
  "The final energy is ~1.6+12.8=14.4~ J. Thus ~10x^2=14.4~.",
  "The positive extension is ~x=1.2~ m.");

section("Cross the natural length",undefined,11,[11,12,14,15],
  "Use signed change ~x=L-l~. A spring stores ~kx^2/2~ on either side of zero. For a string the same expression uses only positive extension. On the slack side ~E=0~. If a motion crosses zero, separate the energy released on one part from the energy supplied on the next.",
  ["From compression to stretch","A 40 N/m spring starts compressed by 0.4 m and finishes stretched by 0.6 m. It releases ~20(0.4)^2=3.2~ J before it stores ~20(0.6)^2=7.2~ J. The agent supplies 4 J net. A string with the same end separations would initially be slack and the agent would supply 7.2 J."]);
ask("A loose link","The ends of a 2 m string of stiffness 20 N/m are held 1.2 m apart. Find the elastic energy in J.",
  c,start(0,0,0),0,"Test whether the string is taut before squaring.",
  "The ends are closer than the natural length. The effective extension is zero.",
  "There is no elastic energy in the slack string.");
ask("A compressed coil","A 2 m spring of stiffness 20 N/m is held at 1.6 m. Find its stored energy in J.",
  c,start(4,1,0),"8/5","Compute the amount of compression.",
  "The signed change is ~1.6-2=-0.4~ m.",
  "The spring stores ~10(-0.4)^2=1.6~ J.");
ask("Equal distances on either side","A 40 N/m spring moves slowly from 0.4 m compression to 0.4 m extension. Find the net work of the external agent in J on a smooth horizontal bench.",
  c,start(12,1,1),0,"Compare the endpoint energies.",
  "Both endpoints have elastic energy ~20(0.4)^2=3.2~ J.",
  "The release and storage cancel. The net work is zero.");
ask("An unequal crossing","A 40 N/m spring changes from compression 0.4 m to extension 0.2 m. Find the work done by the elastic force in J.",
  c,start(10,1,1),"12/5","Positive work is possible even if the spring ends stretched.",
  "The initial energy is 3.2 J and final energy is 0.8 J.",
  "The spring does ~3.2-0.8=2.4~ J.");
ask("Separate two models","A spring and a string both have stiffness 40 N/m. Each begins with ends 0.4 m closer than its natural length and ends at 0.6 m extension. Give the net work of each slow horizontal pulling agent in J, spring first.",
  c,start(14,0,1),[4,"36/5"],"Only one device can return energy in the first part.",
  "The spring changes from 3.2 J to 7.2 J, requiring 4 J net.",
  "The string changes from zero to 7.2 J, requiring 7.2 J.","ordered");

section("Add the energy of each link",undefined,10,[16,17,19],
  "A bead between two fixed anchors moves right through distance x. If the two strings start extended by h, their effective extensions become ~\\max(0,h+x)~ and ~\\max(0,h-x)~. Add their stored energies. Even when the tensions balance, both may contain energy. Beyond the first slack point only one energy term remains.",
  ["A junction past the slack boundary","Two 20 N/m strings start with extension 0.4 m each. The initial total is ~2(10)(0.4)^2=3.2~ J. After a shift of 0.6 m right, the left extension is 1 m and the right string is slack. The total is now 10 J, a rise of 6.8 J."]);
ask("At the centre","A bead is held midway between identical strings, each extended 0.4 m with stiffness 20 N/m. Give the total stored energy in J.",
  d,start(0,0,0),"16/5","Energy is a scalar.",
  "Each string holds ~10(0.4)^2=1.6~ J.",
  "The total is ~1.6+1.6=3.2~ J, even though the forces cancel.");
ask("A small shift","Two identical 20 N/m cords start extended 0.4 m each. Their common bead moves 0.2 m towards the right anchor. Find the final total energy in J.",
  d,start(10,0,0),4,"One extension increases and the other decreases.",
  "The extensions are 0.6 m and 0.2 m.",
  "Their combined energy is ~10(0.6^2+0.2^2)=4~ J.");
ask("At the slack boundary","A bead links two opposed cords. The left stiffness is 20 N/m and the right stiffness is 40 N/m. Both start stretched 0.4 m. Give the final left and right energies in J after a 0.4 m shift to the right.",
  d,start(12,0,1),["32/5",0],"Calculate each deformation at the new point.",
  "Left extension is 0.8 m, giving ~10(0.8)^2=6.4~ J.",
  "Right extension is zero and so is its energy.","ordered");
ask("The stiffer side","Opposed strings of stiffness 20 N/m left and 40 N/m right are each extended 0.8 m. How much work in J does a slow horizontal agent do moving the junction 0.3 m left?",
  d,start(5,1,1),"15/2","Include the initial stored energy in both strings.",
  "Initially the total is ~30(0.8)^2=19.2~ J. Finally it is ~10(0.5)^2+20(1.1)^2=26.7~ J.",
  "The work is ~26.7-19.2=7.5~ J.");
ask("Outside the two-taut interval","Two 20 N/m strings start at extension 0.4 m each. The junction moves 0.8 m right. By how many joules would the energy be overestimated if a negative extension were squared for the right string?",
  d,start(16,0,0),"8/5","Evaluate only the spurious term.",
  "The formal signed change on the right is ~0.4-0.8=-0.4~ m.",
  "Squaring that would add ~10(-0.4)^2=1.6~ J to a string that actually stores zero.");

section("Track gravity as well",undefined,12,[21,22,24,26],
  "Lower a weight W from the point where a vertical cord is just straight. Measure x downwards and take gravitational potential zero at the start. Then ~V=\\tfrac12kx^2-Wx~. Slow lowering at negligible speed requires signed agent force ~kx-W~ downwards. Negative work means that energy passes from the system to the agent.",
  ["Lower a weight under control","A weight of 8 N moves down slowly by 0.6 m on a 20 N/m cord initially at natural length. Elastic energy increases by 3.6 J, while gravity releases 4.8 J. The total change is ~3.6-4.8=-1.2~ J. The agent absorbs 1.2 J."]);
ask("Choose the energy change","A 16 N weight descends 0.5 m. What is its change in gravitational potential energy in J?",
  e,start(0,0,0),-8,"The height change is negative.",
  "Its vertical height decreases by 0.5 m.",
  "Thus ~\\Delta G=16(-0.5)=-8~ J.");
ask("Minimum of the potential","An 8 N load stretches a vertical string of stiffness 20 N/m. Find the extension in metres at which the total potential ~10x^2-8x~ is least.",
  e,start(4,0,0),"2/5","Complete the square or use the slope of the potential.",
  "Write ~10x^2-8x=10(x-0.4)^2-1.6~.",
  "This is least at ~x=0.4~ m, where elastic force balances weight.");
ask("Three energy accounts","A 16 N load is lowered slowly by 0.5 m from the natural position on a 40 N/m string. Give the elastic energy gain and total potential change in J.",
  e,start(5,1,1),[5,-3],"The gravitational contribution has the opposite sign.",
  "Elastic energy rises by ~20(0.5)^2=5~ J and gravitational potential falls by 8 J.",
  "The total potential change is ~5-8=-3~ J.","ordered");
ask("Zero net supply","A weight of 16 N is lowered slowly on a vertical 40 N/m cord from zero extension. Find the positive extension in m at which the net agent work first returns to zero.",
  e,start(8,1,1),"4/5","Set the total energy change to zero.",
  "The equation is ~20x^2-16x=x(20x-16)=0~.",
  "Ignore the starting root to obtain ~x=0.8~ m.");
ask("Beyond the balance point","An 8 N weight on a 20 N/m cord is lowered slowly from extension 0.4 m to 1.2 m. Find the agent’s work in J.",
  e,start(12,0,0),"32/5","Use the change in total potential.",
  "The elastic gain is ~10(1.2^2-0.4^2)=12.8~ J. Gravity contributes ~-8(0.8)=-6.4~ J.",
  "The agent supplies ~12.8-6.4=6.4~ J.");
ask("Identify the agent force","At extension 1 m a 40 N/m vertical string supports an 8 N weight being lowered very slowly. Find the applied force in N, positive downwards.",
  e,start(10,0,1),32,"Balance all forces on the load.",
  "The tension is 40 N upwards. Gravity supplies 8 N downwards.",
  "The extra downward force must be ~40-8=32~ N.");
ask("What happens without an agent?","A 16 N weight is released from rest at natural length on a 20 N/m vertical string. No resistive force acts. Find its kinetic energy in J at extension 0.6 m.",
  e,start(6,1,0),6,"Replace slow control with conservation of energy.",
  "Gravity releases ~16(0.6)=9.6~ J and the cord stores ~10(0.6)^2=3.6~ J.",
  "The remaining ~9.6-3.6=6~ J is kinetic energy.");

section("Exit check",undefined,7,[28,29,30],
  "Choose the system first. For an externally controlled change with no losses, work by the agent equals the change in kinetic plus potential energy. For free motion use the same account with no agent. When using elastic potential, the work of the same elastic force must not be counted twice.",
  ["A guided release","A spring of stiffness 50 N/m is initially compressed by 0.6 m on a horizontal track. A slider starts from rest and loses 2 J to resistance before compression falls to 0.2 m. The released elastic energy is ~25(0.6^2-0.2^2)=8~ J. The remaining 6 J is kinetic energy."]);
ask("Exit · recover a modulus","A horizontal cord of natural length 2 m needs 8.4 J of agent work to increase extension slowly from 0.4 m to 1 m. Find its modulus in N.",
  b,start(10,0,0),40,"First recover stiffness from the squared extensions.",
  "Solve ~8.4=k(1-0.16)/2~, giving ~k=20~ N/m.",
  "The modulus is ~kl=20(2)=40~ N.");
ask("Exit · a slack link","Two 20 N/m opposed strings are both extended 0.4 m initially. Give the final total stored energy in J after the bead moves 0.6 m towards the right anchor.",
  d,start(14,0,0),10,"Only count the active extensions.",
  "Left extension is 1 m. The right cord is slack.",
  "Total stored energy is ~10(1)^2+0=10~ J.");
ask("Exit · two changes of potential","An 8 N load is lowered from zero extension to 0.8 m on a 20 N/m vertical string. Give the elastic and gravitational potential changes in J, including their signs.",
  e,start(8,0,0),["32/5","-32/5"],"Work with one zero level for gravity.",
  "Elastic energy increases by ~10(0.8)^2=6.4~ J.",
  "Gravitational potential changes by ~-8(0.8)=-6.4~ J.","ordered");

export const fmElasticWorkDeck=assemble(advancedLessons.find(l=>l.id==="fmElasticWork")!,groups,cards,{model:a,seed:start(0,0,0)},{
  hook:"Can two equal and opposite tensions store energy even when their resultant is zero?",
  objective:"Calculate stored energy and signed work for single elements, joined strings and a hanging load.",
  success:"I can explain the area on the force graph and use each energy contribution once.",
  codes:"9231 Further Mechanics · Hooke’s law · 3.4",
  homework:"A cord of natural length 1.5 m and modulus 45 N supports a 12 N load. Take gravitational potential zero where the cord first becomes taut. Find the total potential at extensions 0.2 m and 0.8 m. Find the agent work in lowering the load slowly between those positions. If released from rest instead at zero extension, calculate the kinetic energy at 0.4 m and identify the next position of rest.",
  examples,notes:[
    ["Area","For a straight force graph use the trapezium between the two extensions."],
    ["Sign","Elastic force does positive work when stored energy falls."],
    ["Slackness","A loose string stores no elastic energy."],
    ["System","Add separate stored energies before taking their change."],
    ["Gravity","A downward displacement reduces gravitational potential."]
  ]
});
