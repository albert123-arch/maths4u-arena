import {advancedLessons} from "./public-advanced-lessons";
import type {FMLoadBalanceModel} from "./public-fm-equilibrium-and-changes-of-load-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<FMLoadBalanceModel>();
const a="fmLoadBalanceHang",b="fmLoadBalanceChange",c="fmLoadBalanceSupport",d="fmLoadBalanceSlope",e="fmLoadBalanceRelease";
const start=(...v:number[])=>[...v,0];

section("Suspend a mass",undefined,10,[1,2,4],
  "Take ~g=10~ metres per second squared throughout. For a stationary load on a single vertical string, the upward tension balances the weight. With natural length ~l~, modulus ~\\lambda~ and stiffness ~k=\\lambda/l~, the equilibrium extension satisfies ~kx=mg~. A force balance locates the rest position. It does not tell us that a moving particle will stop there.",
  ["A suspended sensor","A 1.5 kg sensor hangs from a 2 m cord of modulus 80 N. Its weight is 15 N and ~k=80/2=40~ N/m. The two forces balance when ~40x=15~, so ~x=0.375~ m. A ruler measures the full length ~2+0.375=2.375~ m."]);
ask("A force diagram","An instrument hangs at rest from one light vertical string. No other support is present. What forces act on the instrument?",
  a,start(0,0,0),"Its weight down and tension up","Isolate the instrument from its support.",
  "Gravity acts downwards. The taut string pulls towards the ceiling.",
  "These are weight and tension. Modulus describes the material.",["Its weight down and tension up","Its weight down and the modulus up","Its weight and tension both down"]);
ask("Hang a kilogram","A 1 kg load rests on the lower end of a suspended 2 m string of modulus 80 N. Find the extension in metres.",
  a,start(5,0,0),"1/4","Find the pull required for zero acceleration.",
  "The load weighs 10 N and the string stiffness is ~80/2=40~ N/m.",
  "Solving ~40x=10~ gives ~x=1/4~ m.");
ask("Read the length","A cord with natural length 1 m and modulus 40 N supports 2 kg at rest. Give the tension in N and loaded length in m.",
  a,start(10,1,1),[20,"3/2"],"Add the extension to the natural length.",
  "The tension is ~2(10)=20~ N, giving extension ~20/40=0.5~ m.",
  "The end separation is ~1+0.5=1.5~ m.","ordered");
ask("Weigh by extension","A suspended 2 m cord of modulus 80 N settles at 2.4 m with a small load attached. Find the mass in kg.",
  a,start(8,0,0),"8/5","Convert the measured length into a tension.",
  "Extension 0.4 m gives ~T=80(0.4/2)=16~ N.",
  "Equilibrium requires ~10m=16~, hence ~m=1.6~ kg.");
ask("Reconstruct an unloaded cord","A 2.4 kg load hangs still on a cord of modulus 80 N. Its loaded length is 2.6 m. Find the natural length in m.",
  a,start(12,1,0),2,"Express the extension as a fraction of the unknown length.",
  "The pull is 24 N, so ~x/l=24/80=0.3~.",
  "Therefore ~2.6=1.3l~ and ~l=2~ m.");

section("Change the load gradually",undefined,10,[6,7,9,10],
  "A support can be adjusted slowly so that the mass passes through successive equilibria. Subtract the two force equations to get ~k(L_2-L_1)=(m_2-m_1)g~. The unknown natural length cancels. You can then recover it from either reading. If a mass is replaced abruptly the old length is still present at the first instant.",
  ["Two marks on a scale","Loads of 0.6 kg and 1.4 kg give settled lengths of 1.35 m and 1.55 m. The additional weight is 8 N, giving ~k=8/0.2=40~ N/m. The first extension is ~6/40=0.15~ m. Hence ~l=1.2~ m and ~\\lambda=48~ N. The second extension checks at ~14/40=0.35~ m."]);
ask("The reference reading","A spring of free length 1.5 m and stiffness 20 N/m hangs vertically. A 0.4 kg load reaches equilibrium. What length in metres is recorded?",
  b,start(0,0,0),"17/10","Use weight in newtons.",
  "The weight is 4 N, so extension is ~4/20=0.2~ m.",
  "The length is ~1.5+0.2=1.7~ m.");
ask("Move the marker","A vertical spring of stiffness 20 N/m supports a total mass that rises gradually from 0.4 to 1.2 kg. How much further down in metres does the marker settle?",
  b,start(12,1,0),"2/5","Only the extra weight matters.",
  "The increase in weight is ~(1.2-0.4)10=8~ N.",
  "The extra extension is ~8/20=0.4~ m.");
ask("Find the gradient from two loads","The same unloaded spring gives settled lengths 1.6 m and 1.8 m under loads 0.4 kg and 1.2 kg respectively. Determine its stiffness in N/m.",
  b,start(6,1,1),40,"Divide the change in weight by the length change.",
  "The pull changes by ~12-4=8~ N while length changes by 0.2 m.",
  "Thus ~k=8/0.2=40~ N/m.");
ask("Recover the label","Settled readings for a vertical spring are 1.6 m with 0.4 kg and 1.8 m with 1.2 kg. Give the free length in m and modulus in N.",
  b,start(2,0,1),["3/2",60],"Use the slope first, then either extension.",
  "The stiffness is ~(12-4)/(1.8-1.6)=40~ N/m. The first extension is 0.1 m.",
  "Thus ~l=1.6-0.1=1.5~ m and ~\\lambda=40(1.5)=60~ N.","ordered");
ask("Remove part of a load","The length of a suspended spring of stiffness 40 N/m decreases from 2.0 m to 1.8 m between equilibria. Find the mass removed in kg.",
  b,start(10,1,1),"4/5","Use the magnitude of the change in pull.",
  "A decrease of 0.2 m reduces the force by ~40(0.2)=8~ N.",
  "The removed mass is ~8/10=0.8~ kg.");

section("Support from below",undefined,11,[11,12,14,15],
  "A vertical spring beneath a load pushes upwards when compressed. Write the compression as a positive amount ~c=l-L~. For equilibrium ~kc=mg~, so ~L=l-mg/k~. Require a positive remaining length and a compression within the spring’s operating range. A string attached to a point below a mass cannot push upwards on it.",
  ["Test a proposed support","A spring of free length 0.9 m and stiffness 50 N/m carries a 3 kg platform. Its compression is ~30/50=0.6~ m, leaving 0.3 m. For a 5 kg platform the same calculation predicts 1 m compression. That exceeds the free length, so this second proposal cannot work in the model."]);
ask("Find the correct inequality","A vertical spring below a loaded tray supplies the entire upward force in equilibrium. How does the final spring length L compare with free length l?",
  c,start(0,0,0),"L is less than l","Decide whether the tray needs a pull or a push.",
  "To support the tray a spring beneath it must push up.",
  "A positive thrust requires positive compression, hence ~L<l~.",["L exceeds l","L equals l","L is less than l"]);
ask("A platform height","A vertical spring of free length 1.2 m and modulus 48 N supports a 1.6 kg tray from below. Find the compressed length in m.",
  c,start(8,0,0),"4/5","Subtract the compression.",
  "Stiffness is ~48/1.2=40~ N/m. Supporting 16 N takes 0.4 m compression.",
  "The height is ~1.2-0.4=0.8~ m.");
ask("A changed free length","A spring 1.6 m long when free has stiffness 40 N/m. It supports a 2.4 kg load from below. Give the compression and the final length in m.",
  c,start(12,1,1),["3/5",1],"Set thrust equal to weight.",
  "The compression is ~24/40=0.6~ m.",
  "The remaining length is ~1.6-0.6=1~ m.","ordered");
ask("A safety stop","A platform sits on a spring with free length 1.2 m and stiffness 40 N/m. Its length must remain at least 0.7 m. Find the greatest total mass in kg that it can support in equilibrium within this limit.",
  c,start(10,1,0),2,"Work at the specified minimum length.",
  "Compression is limited to ~1.2-0.7=0.5~ m, so thrust is at most 20 N.",
  "Thus the mass is at most ~20/10=2~ kg.");
ask("Reject a length","A spring has free length 0.6 m and stiffness 40 N/m. The proposed loads above it are 1 kg, 2 kg and 3 kg. How many yield a strictly positive spring length at equilibrium?",
  c,start(16,1,0),2,"Require ~mg/k<l~.",
  "The limiting mass for zero length is ~40(0.6)/10=2.4~ kg.",
  "Only 1 kg and 2 kg are below that value. Both give positive lengths.");

section("Resolve an inclined support",undefined,10,[16,17,19],
  "A smooth plane rises to the right at angle ~\\theta~. A string pulls the load uphill along the plane and a horizontal force H acts to the right. Along the plane ~T+H\\cos\\theta=mg\\sin\\theta~. Into the plane H contributes ~H\\sin\\theta~, so ~R=mg\\cos\\theta+H\\sin\\theta~. Check ~T\\ge0~ and ~R\\ge0~.",
  ["Horizontal assistance","A 3 kg body is held by a string of stiffness 30 N/m on a plane with sine 0.6 and cosine 0.8. A 15 N horizontal pull acts to the right. The required tension is ~30(0.6)-15(0.8)=6~ N, giving extension 0.2 m. The reaction is ~30(0.8)+15(0.6)=33~ N. Both forces are admissible."]);
ask("Resolve the weight","A 2 kg slider is held by a cord parallel to a smooth slope of sine 0.6. There is no horizontal pull. Find the equilibrium tension in N.",
  d,start(0,0,0),12,"Use the component along the slope.",
  "The weight is 20 N and its downhill component is ~20(0.6)=12~ N.",
  "The string alone balances this component, so ~T=12~ N.");
ask("Calibrate on a slope","A 2 kg slider on a smooth plane of sine 0.6 rests on a string parallel to the plane. The natural length is 1 m and the measured extension is 0.3 m. Find the modulus in N.",
  d,start(6,0,0),40,"Equate the elastic force and the downhill component.",
  "The tension is ~20(0.6)=12~ N.",
  "Hence ~12=\\lambda(0.3/1)~ and ~\\lambda=40~ N.");
ask("Assist the string","A smooth slope rises right with sine 0.6. A 2 kg load rests with an uphill string and a horizontal pull of 10 N to the right. Find the tension and normal reaction in N.",
  d,start(2,0,1),[4,22],"Resolve the horizontal pull both ways.",
  "Cosine is 0.8, so ~T=20(0.6)-10(0.8)=4~ N.",
  "Perpendicular balance gives ~R=20(0.8)+10(0.6)=22~ N.","ordered");
ask("A steeper plane","A 2 kg block is in equilibrium on a smooth slope rising right with sine 0.8. A horizontal force of 10 N acts right and a string of stiffness 40 N/m pulls uphill. Find its extension in m.",
  d,start(5,1,1),"1/4","The horizontal component along the slope is now 6 N.",
  "The tension is ~20(0.8)-10(0.6)=10~ N.",
  "The extension is ~10/40=0.25~ m.");
ask("Limit of a taut string","A 2 kg load rests on a smooth plane rising right with sine 0.6. An uphill cord is just losing tension as a horizontal pull to the right increases. Find this limiting pull in N.",
  d,start(0,0,1),15,"At the boundary the horizontal pull supplies the whole uphill force.",
  "With ~T=0~, the balance is ~0.8H=20(0.6)~.",
  "Thus ~H=15~ N. Any greater pull would require the cord to push.");

section("Make a sudden change",undefined,12,[21,22,24,26],
  "Replace a load while holding the support at its old position. Release from rest without an impulse. The old elastic force is unchanged at the first instant, while the new mass controls both weight and inertia. With downward positive, ~a=(m_{\\rm new}g-kx_{\\rm old})/m_{\\rm new}~. A different calculation gives the new equilibrium.",
  ["Two distinct predictions","A cord of stiffness 50 N/m supports 2 kg at rest. At the same extension of 0.4 m the load is replaced with 1.25 kg. Immediately after release the elastic force is still 20 N. Thus ~a=(12.5-20)/1.25=-6~ metres per second squared. The new equilibrium extension is only ~12.5/50=0.25~ m."]);
ask("At the first instant","A load on a taut cord is replaced by a lighter one while held in the old position. Which quantity is unchanged on release from that position?",
  e,start(0,0,0),"The elastic force","What fixes the tension at a given instant?",
  "The modulus, natural length and actual separation are unchanged.",
  "Hooke’s law therefore gives the same elastic force on release.",["The weight","The elastic force","The equilibrium extension"]);
ask("A quick removal","A suspended mass of 2 kg rests on a string. One kilogram is removed without impulse. With down positive, find the initial acceleration of the remainder in metres per second squared.",
  e,start(10,0,0),-10,"Use the old tension and new mass.",
  "The tension remains 20 N initially. The remaining weight is 10 N.",
  "Thus ~a=(10-20)/1=-10~, directed upwards.");
ask("A heavier replacement","A string supporting 2 kg at equilibrium now carries 3 kg released from rest at that same position. Find the initial downward acceleration in metres per second squared.",
  e,start(10,1,0),"10/3","Use the mass that actually moves.",
  "The new weight is 30 N and the unchanged pull is 20 N.",
  "The downward resultant is 10 N, so ~a=10/3~.");
ask("Compare the positions","A 2.4 kg load on a vertical cord of stiffness 40 N/m is replaced by 1 kg. Give the old and new equilibrium extensions in metres.",
  e,start(12,0,1),["3/5","1/4"],"Make two separate static calculations.",
  "Originally ~x=24/40=0.6~ m.",
  "The new equilibrium requires ~x=10/40=0.25~ m.","ordered");
ask("Release above balance","A load of 3 kg is released from the old equilibrium position for 2.4 kg on the same hanging cord. Find the initial downward acceleration in metres per second squared.",
  e,start(12,1,1),2,"The difference in weights gives the initial resultant.",
  "Initially the cord still pulls with 24 N while the load weighs 30 N.",
  "The resultant 6 N gives ~a=6/3=2~.");
ask("Infer the original mass","A mass is replaced with 1 kg at the original equilibrium position. On release the replacement accelerates upwards at 14 metres per second squared. What was the original mass in kg?",
  e,start(6,0,1),"12/5","Use the upward equation to find the old tension.",
  "If the original mass is M, then ~10M-10=1(14)~.",
  "Thus ~M=24/10=2.4~ kg.");
ask("Pass through balance","A 3 kg load moving downwards reaches extension 0.75 m on a vertical cord of stiffness 40 N/m. What is its instantaneous acceleration in metres per second squared?",
  e,start(15,1,0),0,"Force determines acceleration even when speed is non-zero.",
  "The pull is ~40(0.75)=30~ N and the weight is 30 N.",
  "Net force is zero, so acceleration is zero. The load is still moving.");

section("Exit check",undefined,7,[28,29,30],
  "Draw the elastic force on the load. Select its direction from the geometry and its size from the actual deformation. Test the proposed equilibrium for positive length and a force the device can provide.",
  ["Distinguish equilibrium from release","A spring of stiffness 60 N/m beneath a 3 kg tray is compressed 0.5 m. A 1.2 kg item is lifted off. The upward force remains 30 N at first. The remaining mass is 1.8 kg and accelerates upwards at ~12/1.8=20/3~ metres per second squared. At its new equilibrium the compression would be ~18/60=0.3~ m."]);
ask("Exit · measure the stiffness","A vertical spring grows from 1.45 m to 1.65 m when the settled load increases by 0.8 kg. Find its stiffness in N/m.",
  b,start(8,0,1),40,"Compare the change in force with the change in length.",
  "The extra weight is 8 N and the extra length is 0.2 m.",
  "The stiffness is ~8/0.2=40~ N/m.");
ask("Exit · resolve twice","A 2 kg load is held on a smooth plane of sine 0.8 by a string parallel to the plane. With no horizontal force, give the tension and normal reaction in N.",
  d,start(8,1,0),[16,12],"The plane has cosine 0.6.",
  "Along the plane the tension is ~20(0.8)=16~ N.",
  "Perpendicular to it the reaction is ~20(0.6)=12~ N.","ordered");
ask("Exit · instant and final position","A string of natural length 2 m and modulus 80 N supports 2 kg in equilibrium. Replace the load with 1 kg at the same position. Give the immediate length and the new equilibrium length in metres.",
  e,start(10,0,0),["5/2","9/4"],"The first length still corresponds to 20 N.",
  "Initially ~L=2+20/40=2.5~ m.",
  "A static 1 kg load instead requires ~L=2+10/40=2.25~ m.","ordered");

export const fmLoadBalanceDeck=assemble(advancedLessons.find(l=>l.id==="fmLoadBalance")!,groups,cards,{model:a,seed:start(0,0,0)},{
  hook:"If half a hanging load is removed, does the string tension halve at once?",
  objective:"Find an admissible equilibrium and predict the acceleration just after a load changes.",
  success:"I can distinguish the old position, the initial resultant and the new equilibrium of an elastic system.",
  codes:"9231 Further Mechanics · Hooke’s law · 3.4",
  homework:"A vertical spring below a tray has lengths 1.2 m and 0.9 m under total loads 1.5 kg and 3 kg. Use g = 10 metres per second squared. Determine its free length, stiffness and modulus. At the second equilibrium remove 1.2 kg without impulse and calculate the initial acceleration. Find the new equilibrium length and check whether the length stays above 1 m at that equilibrium.",
  examples,notes:[
    ["Static","A stationary load in equilibrium has zero resultant."],
    ["Calibration","Subtract the two force equations before solving for the free length."],
    ["Compression","The supported platform height must stay positive."],
    ["Slope","A horizontal force can change both tension and reaction."],
    ["Release","Keep the old deformation while using the new mass."]
  ]
});
