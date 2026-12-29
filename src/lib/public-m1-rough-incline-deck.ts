import {advancedLessons} from "./public-advanced-lessons";
import type {M1RoughInclineModel} from "./public-m1-rough-incline-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<M1RoughInclineModel>();
const weight="m1WeightSlope",slide="m1SlideSense",pull="m1ParallelPull",angled="m1AngledPull",turn="m1ReturnSlope";
const start=(...v:number[])=>[...v,0];

section("Choose axes along the plane and normal to it",undefined,10,[1,2,4],
  "Take uphill as positive throughout. The slope makes an angle ~\\theta~ with the horizontal. Weight ~mg~ has components ~mg\\sin\\theta~ down the plane and ~mg\\cos\\theta~ into it. While the block stays on the plane its normal acceleration is zero. If the other applied forces are parallel to the slope, the reaction is ~R=mg\\cos\\theta~. Use ~g=10\\,\\mathrm{m\\,s^{-2}}~ throughout.",
  ["Read a right triangle","A 5 kg block is on a slope with rise 3 for every horizontal run of 4. Its slope triangle has hypotenuse 5, giving ~\\sin\\theta=3/5~ and ~\\cos\\theta=4/5~. Weight contributes 30 N down the slope and 40 N into it. Their squared sum is ~30^2+40^2=50^2~."]);
ask("Resolve the downslope force","A 5 kg block lies on a plane inclined at ~30^\\circ~ to the horizontal. With ~g=10~ in SI units, find the magnitude of the weight component down the slope in newtons.",
  weight,start(6,0,1),25,"The parallel component vanishes on a horizontal surface.",
  "The weight is 50 N and ~\\sin30^\\circ=1/2~.",
  "The downslope component is ~50(1/2)=25~ N.");
ask("Find the normal reaction","A 6 kg box slides on a slope with ~\\cos\\theta=4/5~. Its only forces are weight and contact with the plane. Use ~g=10~ in SI units. Find the normal reaction in newtons.",
  weight,start(7,0,0),48,"The acceleration is parallel to the plane.",
  "The normal component of weight is ~60(4/5)=48~ N into the slope.",
  "The normal forces balance, so ~R=48~ N.");
ask("Use the slope ratio","A load weighs 130 N on a slope with ~\\tan\\theta=5/12~. Find the magnitudes of the weight components down and into the slope, in that order, in newtons.",
  weight,start(5,1,1),[50,120],"Construct a triangle with legs 5 and 12.",
  "The hypotenuse is 13, so ~\\sin\\theta=5/13~ and ~\\cos\\theta=12/13~.",
  "The components are ~130(5/13)=50~ N down and ~130(12/13)=120~ N into the slope.","ordered");
ask("Check a smooth slope","A particle moves freely along a smooth plane with ~\\sin\\theta=3/5~. Take ~g=10~ in SI units and uphill positive. Find its signed acceleration in metres per second squared.",
  weight,start(7,0,1),-6,"The reaction has no component along the plane.",
  "Use ~-mg\\sin\\theta=ma~.",
  "The mass cancels, giving ~a=-10(3/5)=-6\\,\\mathrm{m\\,s^{-2}}~.");
ask("Check the horizontal limit","A 7 kg block is supported on a horizontal surface with no other applied forces. Use ~g=10~ in SI units. Give the parallel weight component and then the normal reaction in newtons.",
  weight,start(0,0,1),[0,70],"Set the slope angle to zero.",
  "The parallel component is ~70\\sin0^\\circ=0~.",
  "The normal reaction is ~70\\cos0^\\circ=70~ N.","ordered");

section("Reverse friction when motion reverses",undefined,10,[6,7,9,10],
  "During sliding the friction magnitude is ~\\mu R~ and the direction opposes relative motion. With no applied pull, the signed equation uphill is ~ma=-mg\\sin\\theta-\\mu R~ while sliding up and ~ma=-mg\\sin\\theta+\\mu R~ while sliding down. The weight component has the same sign in both.",
  ["Compare the two journeys","For ~\\sin\\theta=3/5~, ~\\cos\\theta=4/5~ and ~\\mu=1/4~, the normal reaction is ~8m~ N. Friction has magnitude ~2m~ N. The signed accelerations are ~-6-2=-8~ on ascent and ~-6+2=-4~ on descent in metres per second squared."]);
ask("Set the sliding force","A 5 kg block slides uphill with no pull on a rough slope with ~\\cos\\theta=4/5~ and ~\\mu=1/4~. Use ~g=10~ in SI units. Taking uphill as positive, find the signed friction component in newtons.",
  slide,start(2,0,0),-10,"Friction acts downhill during ascent.",
  "The reaction is ~50(4/5)=40~ N. Sliding friction has magnitude 10 N.",
  "Relative to the uphill axis its signed component is ~-10~ N.");
ask("Compare the signed accelerations","A block slides freely on a rough slope with ~\\sin\\theta=3/5~, ~\\cos\\theta=4/5~ and ~\\mu=1/2~. Use ~g=10~ in SI units. Give the signed accelerations while moving up and while moving down in metres per second squared, uphill positive.",
  slide,start(4,0,1),[-10,-2],"Only the friction direction changes.",
  "The weight contributes ~-6m~ N along the slope and the friction magnitude is ~0.5(8m)=4m~ N.",
  "Divide by mass. Uphill motion gives ~-6-4=-10~. Downhill motion gives ~-6+4=-2~.","ordered");
ask("Check downhill acceleration","A block is sliding down a rough plane with ~\\sin\\theta=4/5~, ~\\cos\\theta=3/5~ and ~\\mu=1/4~. There is no pull. Use ~g=10~ in SI units. Find the magnitude of acceleration in metres per second squared.",
  slide,start(2,1,1),"13/2","Subtract the friction magnitude from the downhill weight component.",
  "The signed acceleration uphill is ~-8+(1/4)6=-6.5~ in SI units.",
  "The magnitude is ~6.5\\,\\mathrm{m\\,s^{-2}}~ downhill.");
ask("A block slows on descent","A block slides down a slope with ~\\sin\\theta=3/5~, ~\\cos\\theta=4/5~ and ~\\mu=1~. Gravity and contact are its only forces. Use ~g=10~ in SI units and uphill positive. Find the signed acceleration in metres per second squared.",
  slide,start(8,0,1),2,"A downhill velocity can have an uphill acceleration.",
  "The friction per unit mass is 8 N/kg uphill. The weight component per unit mass is 6 N/kg downhill.",
  "Thus ~a=-6+8=2\\,\\mathrm{m\\,s^{-2}}~. The downhill speed decreases.");
ask("Recover a coefficient","A block slides down under gravity and contact forces at constant speed on a slope with ~\\tan\\theta=3/4~. Find the coefficient of friction.",
  slide,start(6,0,1),"3/4","The two forces along the plane balance.",
  "At constant downhill speed ~mg\\sin\\theta=\\mu mg\\cos\\theta~.",
  "So ~\\mu=\\tan\\theta=3/4~.");

section("Add a force parallel to the slope",undefined,10,[11,12,14,15],
  "A parallel pull ~P~ up the slope adds a positive term to the along-plane equation. It has no perpendicular component. Choose the sign of friction from the given velocity before deciding the sign of acceleration.",
  ["Find the required pull","A 4 kg box goes uphill with acceleration ~2\\,\\mathrm{m\\,s^{-2}}~ on a 3–4–5 slope with sine ~3/5~ and ~\\mu=1/4~. Normal reaction is 32 N and friction is 8 N downhill. Hence ~P-24-8=4(2)~ and ~P=40~ N."]);
ask("Calculate an uphill acceleration","A 5 kg block moves uphill under a 50 N parallel pull. Use ~\\sin\\theta=3/5~, ~\\cos\\theta=4/5~, ~\\mu=1/4~ and ~g=10~ in SI units. Find the signed acceleration in metres per second squared, uphill positive.",
  pull,start(10,0,0),2,"Subtract both weight along the slope and friction.",
  "The normal reaction is 40 N, so the friction is 10 N downhill.",
  "The force sum is ~50-30-10=10~ N, giving ~a=10/5=2~ in SI units.");
ask("Maintain uphill speed","A 5 kg crate slides steadily uphill on a slope with ~\\sin\\theta=3/5~, ~\\cos\\theta=4/5~ and ~\\mu=1/2~. Take ~g=10~ in SI units. Find the required parallel pull in newtons.",
  pull,start(10,1,0),50,"Set the resultant along the plane to zero.",
  "The weight component downhill is 30 N. The friction is ~0.5(40)=20~ N downhill.",
  "The pull must balance both contributions, so ~P=50~ N.");
ask("Control a descent","A 5 kg box moves downhill at constant speed. An uphill pull acts parallel to a slope with ~\\sin\\theta=3/5~, ~\\cos\\theta=4/5~ and ~\\mu=1/4~. Take ~g=10~ in SI units. Find the pull in newtons.",
  pull,start(4,0,1),20,"Friction and pull now both point uphill.",
  "The normal reaction is 40 N and friction is 10 N.",
  "Balance along the plane gives ~P+10-30=0~, so ~P=20~ N.");
ask("Infer friction from motion","A 5 kg box moving uphill has a parallel uphill pull of 55 N and uphill acceleration ~1\\,\\mathrm{m\\,s^{-2}}~. Use ~\\sin\\theta=3/5~, ~\\cos\\theta=4/5~ and ~g=10~ in SI units. Find the coefficient of friction.",
  pull,start(11,1,0),"1/2","Use the resultant to recover the friction magnitude.",
  "Along the slope ~55-30-f=5~ gives ~f=20~ N.",
  "The reaction is 40 N, so ~\\mu=20/40=1/2~.");
ask("Interpret the acceleration on descent","A 5 kg box is moving downhill with a 30 N uphill pull parallel to the slope. Use ~\\sin\\theta=3/5~, ~\\cos\\theta=4/5~, ~\\mu=1/2~ and ~g=10~ in SI units. What happens to its speed while it is moving downhill?",
  pull,start(6,1,1),"It decreases","Determine the acceleration direction and compare it with the motion.",
  "The force sum uphill is ~30+20-30=20~ N.",
  "The acceleration is uphill at ~4\\,\\mathrm{m\\,s^{-2}}~, opposite to the velocity. The speed decreases.",
  ["It increases","It decreases","It stays constant","Its change cannot be determined"]);

section("Resolve an angled pull or push",undefined,10,[16,17,19],
  "A force with an outward component reduces the reaction. A force pressing into the slope increases it. Resolve perpendicular to the slope before using ~\\mu R~. For an outward component ~Q~ and no normal acceleration, ~R+Q=mg\\cos\\theta~. If this gives ~R<0~, the plane cannot keep the body in contact.",
  ["Tilt the pulling rope","A 5 kg block slides uphill. The slope has sine ~3/5~ and cosine ~4/5~. A force has components 44 N uphill and 12 N outwards. With ~\\mu=1/4~, the reaction is ~40-12=28~ N. The uphill resultant is ~44-30-7=7~ N and the acceleration is ~1.4\\,\\mathrm{m\\,s^{-2}}~."]);
ask("Reduce the normal reaction","A block has weight component 32 N into a slope. A 30 N pull has components of 0.8 times its magnitude uphill and 0.6 times its magnitude outwards. Find the reaction in newtons.",
  angled,start(6,0,0),14,"Only the outward part of the pull affects the reaction.",
  "The outward component is ~0.6(30)=18~ N.",
  "Perpendicular balance gives ~R=32-18=14~ N.");
ask("Compare pulling and pressing","The inward component of weight is 32 N. A 30 N force has a normal component of magnitude 18 N. A box slides uphill with ~\\mu=1/2~. Give the friction magnitudes in newtons first for an outward pull, then for an inward push.",
  angled,start(6,1,1),[7,25],"Find the two possible reactions before applying the friction law.",
  "The reactions are ~32-18=14~ N and ~32+18=50~ N.",
  "The friction magnitudes are ~0.5(14)=7~ N and ~0.5(50)=25~ N.","ordered");
ask("Resolve on both axes","A 4 kg block slides uphill. The weight has components 24 N downhill and 32 N into the plane. A pull adds 32 N uphill and 24 N outwards. With ~\\mu=1/4~ find the signed acceleration in metres per second squared, uphill positive.",
  angled,start(8,0,0),"3/2","The pull changes the reaction as well as the uphill drive.",
  "The reaction is ~32-24=8~ N. Friction is 2 N downhill.",
  "The resultant is ~32-24-2=6~ N, giving ~a=6/4=1.5~ in SI units.");
ask("Test the contact model","A block has an inward weight component of 32 N. A rope pulls with force 60 N, of which 60% acts outwards normal to the plane. No other normal force acts except contact. Which conclusion is correct?",
  angled,start(12,0,0),"The block loses contact","Check whether the required reaction is non-negative.",
  "The outward component is 36 N. Keeping contact would require ~R=32-36=-4~ N.",
  "The plane cannot pull the block back. The block loses contact and the sliding model no longer applies.",
  ["The reaction is 4 N into the plane","The block loses contact","The reaction remains 32 N","Friction doubles"]);
ask("Find the limiting pull","The weight of a block has component 32 N into the plane. The only other forces are contact and a pull of magnitude ~P~ with outward component ~0.6P~. Find the value of ~P~ in newtons at which the reaction first becomes zero.",
  angled,start(10,0,0),"160/3","Set the reaction to zero in the normal balance.",
  "At the boundary ~32-0.6P=0~.",
  "Therefore ~P=32/0.6=160/3~ N.");

section("Decide whether the block returns",undefined,13,[21,22,24,27],
  "A block launched uphill may stop temporarily or remain at rest. At zero velocity check whether static friction can balance the downslope weight. With no pull, rest is possible if ~mg\\sin\\theta\\le\\mu R~. If the block returns, reverse the friction and calculate a fresh acceleration. Here the same coefficient is used for limiting and sliding friction.",
  ["Two accelerations on one slope","For sine ~3/5~, cosine ~4/5~ and ~\\mu=1/4~, an uphill launch at 8 m/s stops after 1 s and 4 m under acceleration ~-8\\,\\mathrm{m\\,s^{-2}}~. Rest would require ~6m~ N, above the limit ~2m~ N. The return acceleration is ~-4\\,\\mathrm{m\\,s^{-2}}~, so the speed at the launch point is ~\\sqrt{32}=4\\sqrt2~ m/s."]);
ask("Find the stopping time","A block starts uphill at 12 m/s on a slope with ~\\sin\\theta=3/5~, ~\\cos\\theta=4/5~ and ~\\mu=1/4~. Use ~g=10~ in SI units. Only gravity and contact act. Find the time in seconds to first rest.",
  turn,start(2,0,0),"3/2","Both the downslope weight component and friction slow the block.",
  "The acceleration on ascent is ~-6-2=-8\\,\\mathrm{m\\,s^{-2}}~.",
  "Set ~0=12-8t~, giving ~t=1.5~ s.");
ask("Find the distance up the slope","A block starts uphill at 10 m/s. The slope has sine ~3/5~, cosine ~4/5~ and ~\\mu=1/2~. Use ~g=10~ in SI units. Only gravity and contact act. Find the distance in metres to first rest.",
  turn,start(4,0,0),5,"Use the acceleration on the uphill stage only.",
  "The signed acceleration is ~-6-4=-10\\,\\mathrm{m\\,s^{-2}}~.",
  "The equation ~0=10^2-20s~ gives ~s=5~ m.");
ask("Test the threshold","A 5 kg block reaches rest on a slope with sine ~3/5~ and cosine ~4/5~. The coefficient of friction is ~3/4~. Use ~g=10~ in SI units. With only gravity and contact acting, which statement is correct?",
  turn,start(6,0,1),"It can remain at rest at the friction limit","Compare the required friction with the limiting value.",
  "The required uphill friction is 30 N. The limit is ~(3/4)(40)=30~ N.",
  "Equality is enough for possible rest. The friction is limiting.",
  ["It must slide down immediately","There is no friction","It can remain at rest at the friction limit","It accelerates uphill"]);
ask("Use the friction actually needed","A 5 kg block remains at rest on a rough plane. The downslope component of weight is 30 N, the reaction is 40 N and ~\\mu=1~. There is no applied pull. Find the friction magnitude in newtons.",
  turn,start(8,0,1),30,"Static friction can be smaller than its limiting value.",
  "The limit is ~1(40)=40~ N, enough to oppose 30 N.",
  "Equilibrium requires exactly 30 N uphill.");
ask("Find the return acceleration","A block just reaches rest on a slope with ~\\sin\\theta=4/5~, ~\\cos\\theta=3/5~ and ~\\mu=1/2~. It is free to move under gravity and contact. With ~g=10~ in SI units and uphill positive find its signed acceleration on return in metres per second squared.",
  turn,start(4,1,1),-5,"Test whether the downslope weight exceeds limiting friction.",
  "Per unit mass the weight along the slope has magnitude 8 and the friction limit is 3 in SI units. The block slides back.",
  "The friction now acts uphill, so ~a=-8+3=-5\\,\\mathrm{m\\,s^{-2}}~.");
ask("Time the descent","A block comes to rest 8 m uphill from a marker. It then slides back from rest with constant downhill acceleration ~4\\,\\mathrm{m\\,s^{-2}}~. Find the time in seconds from the turn to the marker.",
  turn,start(2,0,1),2,"Use zero initial speed for this stage.",
  "Taking downhill distances, ~8=\\frac12(4)t^2~.",
  "This gives ~t^2=4~, so ~t=2~ s.");
ask("Complete a return trip","A block is launched uphill at 10 m/s along a slope with sine ~3/5~, cosine ~4/5~ and ~\\mu=1/2~. Only gravity and contact act. Use ~g=10~ in SI units. Find the square of its speed on returning to the launch point in ~\\mathrm{m^2\\,s^{-2}}~.",
  turn,start(4,0,1),20,"Find the uphill distance before changing the acceleration.",
  "On ascent ~a=-10~ in SI units, giving ~s=100/20=5~ m. At rest the downslope component per unit mass, 6, exceeds the friction limit per unit mass, 4.",
  "The return acceleration has magnitude ~6-4=2~ in SI units. Hence ~v^2=2(2)(5)=20~.");

section("Exit check · choose the force model",undefined,7,[28,29,30],
  "Check the reaction first, choose friction for the current stage and keep one signed axis. A negative acceleration on an uphill axis can mean either slowing on ascent or gaining speed on descent.",
  ["Read the wording","A box slides downhill at constant speed with a 12 N uphill pull. Its weight component downhill is 20 N. Friction acts uphill and has magnitude ~20-12=8~ N. If the reaction is 32 N, the coefficient is ~8/32=1/4~."]);
ask("Exit · compare directions","A slope has sine ~3/5~, cosine ~4/5~ and ~\\mu=1/8~. Use ~g=10~ in SI units. With only weight and contact acting, give the signed accelerations in metres per second squared on ascent and descent, taking uphill positive.",
  slide,start(1,0,1),[-7,-5],"Calculate the friction per unit mass.",
  "Its magnitude per unit mass is ~(1/8)(8)=1~ in SI units.",
  "On ascent ~a=-6-1=-7~ and on descent ~a=-6+1=-5~.","ordered");
ask("Exit · include a normal component","A 4 kg box slides uphill with a force of 30 N giving 24 N uphill and 18 N into the plane. Weight gives 24 N downhill and 32 N into the plane. With ~\\mu=1/2~ find the normal reaction in N and then the signed acceleration in metres per second squared, uphill positive.",
  angled,start(6,1,1),[50,"-25/4"],"The two inward components add.",
  "The reaction is ~32+18=50~ N. Friction acts downhill with magnitude 25 N.",
  "Thus ~4a=24-24-25=-25~, so ~a=-6.25\\,\\mathrm{m\\,s^{-2}}~.","ordered");
ask("Exit · test for permanent rest","A block reaches rest with a downslope weight component of 18 N and reaction 24 N. No pull acts. Find the least coefficient of friction that allows it to stay at rest.",
  turn,start(6,0,1),"3/4","At the least value, limiting friction just balances 18 N.",
  "The requirement is ~24\\mu\\ge18~.",
  "Hence ~\\mu_{\\min}=18/24=3/4~.");

export const m1RoughInclineDeck=assemble(advancedLessons.find(l=>l.id==="m1RoughIncline")!,groups,cards,{model:turn,seed:start(5,0,0)},{
  hook:"A block slides uphill, stops and starts down again. Which force changes direction at the turn?",
  objective:"Resolve normal and parallel forces, select friction for each stage and decide whether a stopped block returns.",
  success:"I can distinguish contact loss from sliding, check the friction limit and use separate accelerations on ascent and descent.",
  codes:"9709 Mechanics · 4.4 Newton’s laws · Rough inclines",
  homework:"Use g of 10 metres per second squared, a 5 kg block and a slope with sine 3/5 and cosine 4/5. Find the reaction with a 10 N outward normal pull. With no pull and coefficient 1/4, find the signed downhill-stage acceleration, uphill positive. With coefficient 1/2 and no pull, find the stopping distance for an uphill launch at 20 m/s.",
  examples,notes:[
    ["Normal","Resolve perpendicular to the slope first."],
    ["Sliding","Friction of magnitude ~\\mu R~ opposes motion."],
    ["Contact","The reaction cannot be negative."],
    ["Rest","Compare the required friction with its limit."],
    ["Return","Recalculate acceleration after a reversal."]
  ]
});
