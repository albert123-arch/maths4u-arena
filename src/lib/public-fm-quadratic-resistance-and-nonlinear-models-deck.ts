import {advancedLessons} from "./public-advanced-lessons";
import type {FMNonlinearDragModel} from "./public-fm-quadratic-resistance-and-nonlinear-models-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<FMNonlinearDragModel>();
const a="fmNonlinearDragCoast",b="fmNonlinearDragDrive",c="fmNonlinearDragLaunch",d="fmNonlinearDragDrop",e="fmNonlinearDragBrake";
const start=(...v:number[])=>[...v,0];

section("Write the drag with a sign",undefined,10,[1,2,4],
  "Use SI units. Quadratic resistance has magnitude ~kv^2~ and always opposes velocity. A signed expression valid for either direction is ~-kv\\lvert v\\rvert~. With no other force and initial speed ~u>0~, separate ~m\\,dv/dt=-kv^2~ on the forward branch. Then ~1/v=1/u+kt/m~. Integrating once more gives ~x=(m/k)\\ln(1+kut/m)~ from zero.",
  ["Half speed without a finite stop","With ~m=2~, ~k=0.5~ and ~u=4~, the velocity is ~4/(1+t)~. The speed halves after 1 s and reaches 1 m/s after 3 s. Travel is ~4\\ln(1+t)~, so it grows without bound even though speed approaches zero. Reversing the launch reverses the signs of velocity and displacement."]);
ask("A negative velocity","A particle moving left has velocity −4 m/s. Its quadratic drag coefficient is 0.5 kg/m. Give the signed resistance in N, right positive.",
  a,start(0,0,0),8,"Resistance opposes the actual motion.",
  "The magnitude is ~0.5(4)^2=8~ N.",
  "Motion is leftward, so resistance acts right and is positive 8 N.");
ask("Reciprocal law","A 2 kg body starts at 4 m/s and is subject only to resistance of magnitude ~0.5v^2~. Find its speed after 3 s in m/s.",
  a,start(2,0,0),1,"Integrate for reciprocal speed.",
  "The equation gives ~1/v=1/4+t/4~.",
  "At 3 s the reciprocal is 1, giving speed 1 m/s.");
ask("Opposite launch","A 2 kg slider is sent left at 4 m/s with quadratic drag coefficient 1 kg/m. Give the time in s when its speed halves and its signed velocity then in m/s.",
  a,start(8,1,1),["1/2",-2],"Work with speed first, then restore direction.",
  "Speed is ~4/(1+2t)~, so it reaches 2 at ~t=0.5~ s.",
  "The slider continues left, giving velocity −2 m/s.","ordered");
ask("Distance on the clock","A trolley’s velocity is ~4/(1+t)~. Write the distance over the first 3 s as ~q\\ln2~ m. Find q.",
  a,start(12,0,0),8,"Integrate the reciprocal linear function.",
  "Distance is ~4\\ln4~ m because velocity remains positive.",
  "Thus distance is ~8\\ln2~ m and ~q=8~.");
ask("Test a limiting claim","A particle moves at speed ~4/(1+2t)~ for all positive time. Which statement is true?",
  a,start(16,0,1),"Its speed tends to zero and its distance grows without bound","Compare the speed with its integral.",
  "Speed stays positive and tends to zero. The distance function is ~2\\ln(1+2t)~.",
  "That logarithm grows without bound.",["It stops after two seconds","Its total travel has a finite limit","Its speed tends to zero and its distance grows without bound"]);

section("A drive and two logarithm branches",undefined,10,[6,7,9,10],
  "For positive motion with constant drive D, set ~V=\\sqrt{D/k}~. Then ~m\\,dv/dt=k(V^2-v^2)~. Separate by partial fractions using ~1/(V^2-v^2)=[1/(V-v)+1/(V+v)]/(2V)~. The integral involves an absolute value. Preserve the initial sign in ~q=(V-v)/(V+v)=q_0 e^{-2kVt/m}~. If ~u=V~, use the constant solution.",
  ["Above the steady speed","With ~m=2~, ~D=8~ and ~k=0.5~, the steady speed is 4 m/s. Launch at 8 m/s, so ~q_0=-1/3~. At ~t=(\\ln3)/2~, ~q=-1/9~. Solving ~v=4(1-q)/(1+q)~ gives 5 m/s. Keeping a positive ratio here would place the solution below its steady speed."]);
ask("Balance a constant drive","A forward drive of 8 N acts against drag ~0.5v^2~ N. Find the positive steady speed in m/s.",
  b,start(0,0,0),4,"Set the resultant to zero.",
  "Solve ~8=0.5V^2~, giving ~V^2=16~.",
  "The positive steady speed is 4 m/s.");
ask("Identify the ratio sign","A body has steady speed 4 m/s and initial speed 8 m/s. Find the initial value of ~(V-v)/(V+v)~.",
  b,start(4,1,0),"-1/3","Use the actual initial speed.",
  "The numerator is ~4-8=-4~ and the denominator is 12.",
  "The ratio is ~-4/12=-1/3~, selecting the branch above V.");
ask("Reach half the limiting speed","A 2 kg body starts from rest under ~8-0.5v^2~ N. Write the time to reach 2 m/s as ~q\\ln3~ s. Find q.",
  b,start(8,0,0),"1/2","Work with the ratio for ~V=4~.",
  "The initial ratio is 1 and the current ratio is ~2/6=1/3~. Its decay rate is ~2kV/m=2~.",
  "Thus ~e^{-2t}=1/3~, giving ~q=1/2~.");
ask("Test an upper branch","A 2 kg body starts at 8 m/s under ~18-0.5v^2~ N. Find its velocity in m/s when ~e^{-3t}=1/3~.",
  b,start(10,1,1),"33/5","Determine the new steady velocity.",
  "Here ~V=6~ and ~q_0=(6-8)/(6+8)=-1/7~. The new ratio is ~-1/21~.",
  "Substitution gives ~v=6(22/21)/(20/21)=6.6~ m/s.");
ask("Preserve an equilibrium","A 2 kg particle starts at exactly 6 m/s under ~18-0.5v^2~ N. Find the displacement in m over 4 s.",
  b,start(16,0,1),24,"Test the constant solution before dividing by the force.",
  "At 6 m/s the resultant vanishes. Constant velocity 6 satisfies the equation and starting value.",
  "The displacement is ~6(4)=24~ m.");

section("Climb against weight and quadratic drag",undefined,11,[11,12,14,15],
  "Use ~g=10~ metres per second squared. Take upward velocity positive. During ascent ~dv/dt=-g-(k/m)v^2~. Write ~V=\\sqrt{mg/k}~. Integrating ~1/(1+(v/V)^2)~ gives ~\\arctan(v/V)=\\arctan(u/V)-gt/V~. Stop this branch at the first zero. On descent gravity stays downward and resistance points up.",
  ["A first zero and a height","A 1 kg ball is launched at 10 m/s with ~k=0.1~. Then ~V=10~ and the top occurs at ~t=\\arctan(1)=\\pi/4~ s. To find height, integrate ~v\\,dv/dx=-10-0.1v^2~ from 10 to zero. The gain is ~5\\ln[(100+10^2)/100]=5\\ln2~ m."]);
ask("Select the ascent equation","A 1 kg ball moves upwards through still air with coefficient 0.1 kg/m. Taking up positive, which acceleration applies while rising?",
  c,start(0,0,0),"~-10-0.1v^2~","Identify the directions of both forces.",
  "Both weight and resistance act down during ascent.",
  "Their signed sum per unit mass is ~-10-0.1v^2~.",["~-10-0.1v^2~","~-10+0.1v^2~","~10-0.1v^2~"]);
ask("A trigonometric stopping time","A body rises with ~dv/dt=-10-v^2/10~ and ~v(0)=10~. Write its time to maximum height as ~q\\pi~ s. Give q.",
  c,start(4,0,0),"1/4","Integrate after scaling v by 10.",
  "The equation gives ~\\arctan(v/10)=\\pi/4-t~.",
  "At the first zero ~t=\\pi/4~, hence ~q=1/4~.");
ask("A different drag coefficient","A 1 kg projectile starts vertically upwards at 20 m/s under gravity with drag coefficient 0.025 kg/m. Write the ascent time as ~q\\pi~ s. Find q.",
  c,start(8,1,1),"1/2","Calculate ~V=\\sqrt{10/0.025}~.",
  "Here V is 20 m/s. The top time is ~(20/10)\\arctan(20/20)~.",
  "This equals ~2(\\pi/4)=\\pi/2~, so ~q=1/2~.");
ask("Infer the height coefficient","A 1 kg body is projected vertically up at 20 m/s with coefficient 0.025 kg/m. Its height gain is ~q\\ln2~ m. Determine q.",
  c,start(12,1,1),20,"Integrate velocity divided by the magnitude of acceleration.",
  "Height equals ~\\int_0^{20}v/(10+0.025v^2)\\,dv~.",
  "The integral is ~20\\ln[(10+0.025(20)^2)/10]=20\\ln2~, giving ~q=20~.");
ask("Change the sign after the top","A 1 kg body now descends with upward velocity −5 m/s and drag coefficient 0.1 kg/m. Find the signed acceleration in metres per second squared.",
  c,start(16,0,0),"-15/2","The drag now acts up.",
  "Its upward magnitude is ~0.1(5)^2=2.5~ N. Weight is 10 N down.",
  "The acceleration is ~-10+2.5=-7.5~.");

section("Find speed after a given drop",undefined,10,[16,17,19],
  "Measure x and v downwards on descent. The equation ~m v\\,dv/dx=mg-kv^2~ separates using ~w=v^2~ and ~dw/dx=2v\\,dv/dx~. Thus ~dw/dx=2g-2kw/m~. With initial speed u, ~w=V^2+(u^2-V^2)e^{-2kx/m}~. The positive square root gives downward speed.",
  ["Match a spatial measurement","A 1 kg body falls from rest with coefficient 0.1 kg/m. With ~g=10~ its squared speed after distance x is ~100(1-e^{-x/5})~. At ~x=5\\ln2~ m the squared speed is 50. The remaining downward acceleration is ~10-0.1(50)=5~ metres per second squared."]);
ask("Apply the substitution","Let ~w=v^2~ for motion with velocity v depending on position x. Which expression equals ~v\\,dv/dx~?",
  d,start(0,0,0),"~\\tfrac12\\,dw/dx~","Differentiate w with respect to x.",
  "By the chain rule, ~dw/dx=2v\\,dv/dx~.",
  "Rearrangement gives half the derivative of w.",["~dw/dx~","~\\tfrac12\\,dw/dx~","~2\\,dw/dx~"]);
ask("Read the terminal value","A 1 kg particle falls with downward equation ~dv/dt=10-0.4v^2~. Give its terminal speed in m/s.",
  d,start(4,0,1),5,"Choose the positive zero.",
  "The steady solution has ~V^2=10/0.4=25~.",
  "The downward speed is 5 m/s.");
ask("Include a nonzero launch","A 1 kg particle enters a descent at 2 m/s, with ~g=10~ and drag coefficient 0.4 kg/m. Find its squared speed after a drop satisfying ~e^{-0.8x}=1/2~.",
  d,start(8,1,1),"29/2","Start the squared-speed equation at 4.",
  "The terminal square is 25, so ~w=25+(4-25)e^{-0.8x}~.",
  "The reading is ~25-21/2=14.5~.");
ask("Find the drop","A particle falling from rest has ~v^2=100(1-e^{-x/5})~. Find q if the drop to squared speed 75 is ~q\\ln2~ m.",
  d,start(12,0,0),10,"Solve first for the exponential.",
  "The equation gives ~e^{-x/5}=1/4~.",
  "Thus ~x=5\\ln4=10\\ln2~ m, and ~q=10~.");
ask("Recover drag from acceleration","A 1 kg falling particle has speed 4 m/s and downward acceleration 3.6 metres per second squared. Use ~g=10~ and quadratic resistance. Find k in kg/m.",
  d,start(16,0,1),"2/5","Use the current signed resultant.",
  "Downward balance gives ~3.6=10-16k~.",
  "Hence ~k=6.4/16=0.4~ kg/m.");

section("Brake with two resistances",undefined,12,[21,22,24,26],
  "On a forward leg under a constant braking force C and quadratic resistance, ~m\\,dv/dt=-C-kv^2~. Put ~B=\\sqrt{C/k}~. The stop time is ~m\\arctan(u/B)/\\sqrt{Ck}~. For distance integrate ~mv/(C+kv^2)~ from zero to u. Treat the first zero as the end of this sliding model.",
  ["Stop without using average speed","A 2 kg cart at 4 m/s brakes with ~C=8~ N and ~k=0.5~. Then ~B=4~ and the stop time is ~\\pi/4~ s. The stopping distance is ~[m/(2k)]\\ln(1+ku^2/C)=2\\ln2~ m. The deceleration is greater at first, so a constant-deceleration estimate would not fit."]);
ask("Initial brake load","A 2 kg cart at 4 m/s experiences a constant 8 N brake and quadratic coefficient 0.5 kg/m. Give the total resistance magnitude in N and signed acceleration in metres per second squared.",
  e,start(0,0,0),[16,-8],"Add the magnitudes of the opposing forces.",
  "The drag is ~0.5(4)^2=8~ N and the brake adds 8 N.",
  "The resultant is −16 N, giving acceleration ~-16/2=-8~.","ordered");
ask("Integrate to the stop","A cart slows according to ~dv/dt=-4-v^2/4~ from speed 4 m/s. Its stopping time is ~q\\pi~ s. Find q.",
  e,start(4,0,0),"1/4","Use the substitution ~v=4z~.",
  "Time is ~\\int_0^4 4/(16+v^2)\\,dv=\\arctan(1)~.",
  "This is ~\\pi/4~ s, so ~q=1/4~.");
ask("A faster approach","A 2 kg cart at 8 m/s brakes under resistance ~8+0.5v^2~ N. Write its stopping time as ~\\arctan q~ s. Find q.",
  e,start(6,1,0),2,"Scale speed by 4 in the separated integral.",
  "The time integral gives ~[\\arctan(v/4)]_0^8~.",
  "Thus the stopping time is ~\\arctan2~ s, so ~q=2~.");
ask("A stronger brake","A 2 kg cart starts at 8 m/s with braking force ~18+0.5v^2~ N. Its stop time is ~A\\arctan(4/3)~ s. Determine A.",
  e,start(8,1,1),"2/3","Use ~B=\\sqrt{18/0.5}~.",
  "Here ~B=6~ and ~u/B=4/3~.",
  "The factor is ~m/\\sqrt{Ck}=2/\\sqrt9=2/3~.");
ask("Braking distance","A 2 kg cart slows from 8 m/s under ~8+0.5v^2~ N. Its stopping distance is ~q\\ln5~ m. Find q.",
  e,start(10,1,0),2,"Use the position form of acceleration.",
  "Distance is ~\\int_0^8 2v/(8+0.5v^2)\\,dv~.",
  "This is ~2\\ln[(8+32)/8]=2\\ln5~ m, giving ~q=2~.");
ask("A ratio inside a logarithm","A cart has mass 2 kg, initial speed 8 m/s and resistance ~18+0.5v^2~ N. Write the stopping distance as ~2\\ln q~ m. Give q.",
  e,start(12,1,1),"25/9","Compare the initial and final resistance magnitudes.",
  "The logarithm contains ~(18+0.5(8)^2)/18~.",
  "This is ~50/18=25/9~.");
ask("Just before the stop","A 2 kg cart approaches rest from positive velocity under resistance ~18+0.5v^2~ N. Find the signed acceleration limit in metres per second squared before rest.",
  e,start(16,0,1),-9,"The speed-dependent term tends to zero.",
  "The resultant tends to −18 N as the velocity tends to zero from above.",
  "Dividing by 2 kg gives −9. At rest the braking model must be reviewed.");

section("Exit check",undefined,7,[28,29,30],
  "Identify whether the separated denominator is a sum or difference of squares. A sum leads to an inverse tangent. A difference leads to logarithms with a branch fixed by the initial condition. Retain any equilibrium solution that would be lost through division. Test the resistance direction if the sign of velocity changes.",
  ["Check the two sides of a launch","For ~m=1~, ~g=10~ and ~k=0.1~, the signed upward acceleration at velocity 6 is ~-10-3.6=-13.6~. At velocity −6 the acceleration is ~-10+3.6=-6.4~. Both are negative, but resistance points in opposite directions. At zero velocity the common value is −10."]);
ask("Exit · recover resistance","A 2 kg body coasts from 4 to 2 m/s in 1 s under pure quadratic resistance. Determine the coefficient in kg/m.",
  a,start(8,0,0),"1/2","Compare the reciprocals of the two speeds.",
  "The equation is ~1/2-1/4=k(1)/2~.",
  "Hence ~k=1/2~ kg/m.");
ask("Exit · choose a side","Under ~2\\,dv/dt=8-0.5v^2~ a particle starts at 8 m/s. How many times in finite positive time does it cross 4 m/s?",
  b,start(12,1,0),0,"Inspect the sign of the ratio with steady speed 4.",
  "The ratio is ~-(1/3)e^{-2t}~, strictly negative for finite time.",
  "Speed stays above 4 m/s, approaching it without crossing.");
ask("Exit · force after a drop","A 1 kg body falls from rest under gravity with ~g=10~ and drag coefficient 0.1 kg/m. At a drop of ~5\\ln2~ m give the squared speed and downward resultant in N.",
  d,start(8,0,0),[50,5],"Use the spatial decay factor.",
  "Squared speed is ~100(1-1/2)=50~.",
  "Downward force is ~10-0.1(50)=5~ N.","ordered");

export const fmNonlinearDragDeck=assemble(advancedLessons.find(l=>l.id==="fmNonlinearDrag")!,groups,cards,{model:a,seed:start(0,0,0)},{
  hook:"Can a particle slow towards zero forever and still travel an unlimited distance?",
  objective:"Select a signed quadratic resistance model, solve the correct branch and check its physical interval.",
  success:"I can distinguish logarithmic and inverse tangent solutions and restart gravity-driven motion with the correct drag sign.",
  codes:"9231 Further Mechanics · Linear motion under a variable force · 3.5",
  homework:"A 1 kg ball is projected vertically upwards at 10 m/s. Take g = 10 metres per second squared and quadratic drag coefficient 0.1 kg/m. Find the exact time and height at the top. Write the squared speed after a downward drop x from that point. Find the speed on returning to the launch height and explain why it is less than the launch speed.",
  examples,notes:[
    ["Sign","Drag always opposes velocity."],
    ["Pure resistance","Reciprocal speed is linear in time on a forward coast."],
    ["Drive","Preserve the sign of the gap to steady speed."],
    ["Ascent","Use an inverse tangent up to the first zero."],
    ["Descent","Use squared speed to obtain a separable spatial equation."]
  ]
});
