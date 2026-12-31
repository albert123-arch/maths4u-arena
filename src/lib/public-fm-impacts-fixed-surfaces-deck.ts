import {advancedLessons} from "./public-advanced-lessons";
import type {FMFixedSurfaceModel} from "./public-fm-impacts-fixed-surfaces-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<FMFixedSurfaceModel>();
const a="fmFixedSurfaceDirect",b="fmFixedSurfaceSplit",c="fmFixedSurfaceAngle",d="fmFixedSurfaceImpulse",e="fmFixedSurfaceLoss";
const start=(...v:number[])=>[...v,0];

section("Start with the normal direction",undefined,10,[1,2,4],
  "A smooth fixed wall exerts an impulse perpendicular to its surface. Take the positive normal direction away from the wall. The incoming normal component is negative. If its magnitude is w, the outgoing normal component is ~ew~, where ~0\\le e\\le1~. The wall can supply a large external impulse, so the momentum of the ball alone need not be conserved.",
  ["A direct impact with a barrier","A 1.5 kg ball moves straight towards a wall at 4 m/s and ~e=1/2~. Its incoming normal velocity is ~-4~ m/s. Restitution gives ~v_n=-e(-4)=2~ m/s. The impulse is ~1.5[2-(-4)]=9~ N s away from the wall. The kinetic energy falls from ~\\frac12(1.5)(16)=12~ J to ~\\frac12(1.5)(4)=3~ J."]);
ask("Fix the positive direction","A ball moves directly towards a fixed wall at 11 m/s. With the outward normal positive, give its signed incoming velocity in m/s.",
  a,start(0,0,0),-11,"Compare its motion with the direction away from the wall.",
  "The ball moves opposite to the chosen positive normal.",
  "Its speed is 11 m/s, so the signed component is ~-11~ m/s.");
ask("Find the rebound speed","A sphere meets a smooth wall directly at 12 m/s. The coefficient of restitution is ~5/8~. Find the rebound speed in m/s.",
  a,start(4,1,0),"15/2","For direct impact the whole incident velocity is normal.",
  "The outgoing speed is e times the incoming speed.",
  "It is ~12(5/8)=15/2~ m/s.");
ask("Interpret the limiting case","A particle strikes a fixed wall along its normal with zero restitution. What happens immediately after the impact?",
  a,start(7,0,1),"Its velocity is zero","Check the two components independently.",
  "The outgoing normal component is zero. The original tangential component was zero and the smooth wall leaves it unchanged.",
  "Both components vanish, so the particle is instantaneously at rest.",["It returns at the original speed","Its velocity is zero","It leaves parallel to the wall with nonzero speed"]);
ask("Recover a surface coefficient","A ball strikes a wall perpendicularly at 15 m/s and returns along the same line at 9 m/s. Find e.",
  a,start(8,1,1),"3/5","Use positive magnitudes for the ratio of normal speeds.",
  "The wall remains fixed. Separation is 9 m/s and approach is 15 m/s.",
  "Hence ~e=9/15=3/5~.");
ask("Account for changed momentum","Which explanation allows a single ball’s momentum to reverse at a smooth fixed wall?",
  a,start(12,0,0),"The wall supplies an external normal impulse","Consider the forces acting on the ball during contact.",
  "Smoothness removes the tangential impulse. The normal force can still be large.",
  "Its impulse changes the ball’s normal momentum. A momentum equation for the ball alone must include this external impulse.",["The wall supplies an external normal impulse","Smoothness makes the impulse zero","Only the kinetic energy can change"]);

section("Resolve before applying restitution",undefined,10,[6,7,9,10],
  "Use a unit tangent ~\\mathbf t~ along the wall and a unit normal ~\\mathbf n~ away from it. Record components in the order (tangent, normal). The smooth wall leaves the signed tangent unchanged, while the normal component is reversed and multiplied by e. Thus ~(u_t,u_n)~ becomes ~(u_t,-eu_n)~. Recombine the perpendicular components by Pythagoras.",
  ["An oblique impact on a smooth wall","The incident velocity is ~(3,-4)~ m/s in the stated axes. With ~e=1/2~, the exit velocity is ~(3,2)~ m/s. The incident speed is ~\\sqrt{3^2+4^2}=5~ m/s and the exit speed is ~\\sqrt{3^2+2^2}=\\sqrt{13}~ m/s. Multiplying the full incident speed by e would incorrectly change the tangential component."]);
ask("Preserve a signed tangent","A velocity has components ~(-5,-8)~ m/s along the tangent and outward normal. The wall is smooth and ~e=3/4~. Give the outgoing components in that order.",
  b,start(0,0,0),[-5,6],"Smooth contact gives no tangential impulse.",
  "The first component stays at ~-5~. The second becomes ~-(3/4)(-8)=6~.",
  "Hence the velocity is ~(-5,6)~ m/s. The ball continues in the negative tangential direction.","ordered");
ask("Find the actual speed","A ball arrives with components ~(8,-10)~ m/s in tangent and outward normal axes. With ~e=3/5~, what is the speed after impact in m/s?",
  b,start(3,1,0),10,"Rebuild the vector before finding its length.",
  "The exit components are ~8,6~ m/s.",
  "The speed is ~\\sqrt{8^2+6^2}=\\sqrt{100}=10~ m/s.");
ask("Test a proposed exit","The incident components are ~(6,-8)~ m/s in tangent and outward normal axes. Which outgoing pair is possible for a smooth fixed wall and ~e=1/2~?",
  b,start(8,0,1),"~(6,4)~","Check tangential conservation first.",
  "The tangent stays at 6 m/s. Only the normal component changes.",
  "The new normal velocity is ~-(1/2)(-8)=4~ m/s, giving the third pair.",["~(-6,4)~","~(3,4)~","~(6,4)~"]);
ask("Read a vertical wall in standard axes","In horizontal and vertical axes, positive right and up, a ball with velocity ~(6,-8)~ m/s hits a vertical wall on its right. For ~e=1/3~, give the outgoing horizontal and vertical components.",
  b,start(11,1,1),[-2,-8],"Identify the coordinate perpendicular to the wall.",
  "The horizontal component is normal, so it becomes ~-(1/3)6=-2~ m/s.",
  "The vertical component is parallel and stays at ~-8~ m/s. The result is ~(-2,-8)~ m/s.","ordered");
ask("Slide along the wall","The incident velocity is ~(7,-24)~ m/s in tangent and outward normal axes. If ~e=0~, find the speed immediately afterwards in m/s.",
  b,start(13,0,0),7,"The ball has tangential motion before impact.",
  "The outgoing normal component is zero while the tangent remains 7 m/s.",
  "Thus the motion is along the wall at 7 m/s.");

section("Name the angle reference",undefined,11,[11,12,14,15],
  "For nonzero tangential speed a and incoming normal speed w, let ~\\alpha,\\beta~ be the acute angles the incoming and outgoing paths make with the wall. Then ~\\tan\\alpha=w/a~ and ~\\tan\\beta=ew/a=e\\tan\\alpha~. Angles with the normal are complementary. For positive e their tangents instead satisfy ~\\tan\\beta_n=\\tan\\alpha_n/e~.",
  ["Two descriptions of the same path","A ball arrives with tangential speed 8 m/s and normal speed 4 m/s. With ~e=1/2~ it leaves with normal speed 2 m/s. Measured from the wall the tangents change from ~4/8=1/2~ to ~2/8=1/4~. Measured from the normal they change from 2 to 4. The outgoing path lies closer to the wall."]);
ask("Resolve an angle to the wall","A ball approaches a smooth wall at 10 m/s at an angle of ~30^\\circ~ to the wall. Find the magnitude of its incoming normal component in m/s.",
  c,start(0,0,0),5,"The normal component is opposite the given angle.",
  "It is ~10\\sin 30^\\circ~ m/s.",
  "Since ~\\sin 30^\\circ=1/2~, the magnitude is 5 m/s.");
ask("Resolve an angle to the normal","The direction of approach makes ~60^\\circ~ with the normal to a wall. The incoming speed is 14 m/s. Find the normal speed in m/s.",
  c,start(4,1,0),7,"The normal component is now adjacent to the angle.",
  "Use ~14\\cos 60^\\circ~.",
  "The normal speed is ~14(1/2)=7~ m/s.");
ask("Predict an exit direction","The incoming angle to a smooth wall has tangent ~5/3~. Given ~e=2/5~, find the tangent of the outgoing angle to the wall.",
  c,start(7,0,1),"2/3","Only the numerator in the normal-to-tangential ratio is scaled.",
  "The outgoing tangent is e times the incoming tangent.",
  "It is ~(2/5)(5/3)=2/3~.");
ask("Infer e from angles to the normal","The tangents of the approach and rebound angles measured from the normal are ~3/4~ and ~5/4~ respectively. Find e.",
  c,start(9,1,1),"3/5","The normal speed appears in the denominator of both ratios.",
  "The outgoing tangent is the incoming tangent divided by e.",
  "Rearranging gives ~e=(3/4)/(5/4)=3/5~.");
ask("Compare the angles qualitatively","A smooth fixed wall has ~0<e<1~. A ball approaches with nonzero normal and tangential components. How does the acute angle with the wall change?",
  c,start(14,0,0),"It becomes smaller","Compare the positive tangents on the acute interval.",
  "Its tangent changes from ~w/a~ to ~ew/a~, which is smaller.",
  "Since tangent is increasing between zero and a right angle, the outgoing angle to the wall is smaller.",["It becomes smaller","It becomes larger","It is unchanged"]);

section("Use the wall impulse",undefined,10,[16,17,19],
  "Write ~u_n=-w~ and ~v_n=ew~. The normal impulse on a mass m is ~J_n=m(v_n-u_n)=m(1+e)w~ directed away from the wall. The tangent impulse is zero. This formula uses the normal approach speed, even when the ball has greater total speed.",
  ["Change one component only","A 2 kg ball arrives with components ~(4,-6)~ m/s in tangent and outward normal axes. For ~e=1/2~ it leaves with ~(4,3)~ m/s. The impulse is ~2[(4,3)-(4,-6)]=(0,18)~ N s. Changing the incoming tangent from 4 to 8 m/s leaves the impulse at 18 N s. Doubling the mass instead doubles the impulse."]);
ask("Recover the outward impulse","A 0.5 kg sphere hits a smooth wall with normal approach speed 8 m/s and ~e=3/4~. Find the magnitude of the impulse in N s.",
  d,start(0,0,0),7,"The incoming and outgoing normal velocities have opposite signs.",
  "The outgoing normal speed is 6 m/s. The signed change is ~6-(-8)=14~ m/s.",
  "The impulse is ~0.5(14)=7~ N s.");
ask("Determine a mass from the impulse","A ball approaches a wall with normal speed 5 m/s and rebounds with normal speed 3 m/s. The impulse magnitude is 6 N s. Find the mass in kg.",
  d,start(2,1,0),"3/4","Use the total change of normal velocity.",
  "The signed change is ~3-(-5)=8~ m/s.",
  "Thus ~8m=6~, giving ~m=3/4~ kg.");
ask("Recover restitution using impulse","A 2 kg particle has normal approach speed 4 m/s. The wall supplies an outward impulse of 14 N s. Find e.",
  d,start(8,0,1),"3/4","Divide by mass to find the change in normal velocity.",
  "The normal velocity changes by 7 m/s, so the outgoing component is ~-4+7=3~ m/s.",
  "Restitution is the ratio ~3/4~.");
ask("Write a vector impulse","A 3 kg particle arrives with components ~(-7,-5)~ m/s in tangent and outward normal axes. With ~e=2/5~, find both impulse components in N s in the same order.",
  d,start(11,1,1),[0,21],"Subtract the complete velocity vectors.",
  "The outgoing velocity is ~(-7,2)~ m/s, so the change is ~(0,7)~ m/s.",
  "Multiplying by 3 gives ~(0,21)~ N s.","ordered");
ask("Check the admissible range","A 2 kg ball arrives with normal speed 6 m/s. For ~0\\le e\\le1~, give the smallest and largest possible magnitudes of the normal impulse in N s.",
  d,start(16,0,0),[12,24],"Evaluate the impulse at the endpoints of the e interval.",
  "Here ~J_n=12(1+e)~ N s increases with e.",
  "It ranges from 12 N s at zero restitution to 24 N s at unit restitution.","ordered");

section("Compare energies component by component",undefined,12,[21,22,24,26],
  "With tangential speed a and approach speed w, ~K_{\\text{in}}=\\frac12m(a^2+w^2)~ and ~K_{\\text{out}}=\\frac12m(a^2+e^2w^2)~. Subtraction cancels the tangential energy. The loss is ~\\frac12m(1-e^2)w^2~. The fraction of total energy lost depends on the incoming direction as well as e.",
  ["The same loss at two speeds","A 2 kg ball arrives with normal speed 8 m/s and ~e=3/4~. Its outgoing normal speed is 6 m/s. The loss is ~\\frac12(2)(64-36)=28~ J. With tangential speed 6 m/s the energies are 100 J and 72 J. In a direct impact they are 64 J and 36 J. The losses agree while the fractions differ."]);
ask("Find the change in energy","A 4 kg ball hits a smooth fixed wall with normal speed 5 m/s and tangential speed 12 m/s. For ~e=3/5~, find the kinetic energy lost in joules.",
  e,start(0,0,0),32,"Only the energy associated with normal motion changes.",
  "Normal speed falls from 5 to 3 m/s.",
  "The loss is ~\\frac12(4)(25-9)=32~ J.");
ask("Find the fraction of total energy lost","The normal and tangential approach speeds are 8 and 6 m/s respectively. For ~e=3/4~, determine the fraction of the initial kinetic energy lost.",
  e,start(4,1,0),"7/25","Divide the loss by the full initial energy.",
  "The initial squared speed is ~64+36=100~. The outgoing squared speed is ~36+36=72~.",
  "The loss fraction is ~(100-72)/100=7/25~.");
ask("Recover e from energy measurements","A 2 kg sphere has normal approach speed 10 m/s. It loses 64 J when striking a smooth wall. Determine e.",
  e,start(7,0,1),"3/5","Solve for the square of the outgoing normal speed.",
  "The incoming normal kinetic energy is 100 J, leaving 36 J in the normal motion.",
  "The outgoing normal speed is 6 m/s. Thus ~e=6/10=3/5~.");
ask("Preserve the tangential energy","A 3 kg ball with tangent speed 4 m/s and normal speed 9 m/s strikes a wall with zero restitution. Find the remaining kinetic energy in joules.",
  e,start(8,1,1),24,"Tangential motion survives the collision.",
  "The final normal component is zero and the speed along the wall is 4 m/s.",
  "Thus the remaining energy is ~\\frac12(3)(4^2)=24~ J.");
ask("Limit the loss at an acute angle","A ball approaches a smooth wall at an angle of ~30^\\circ~ to its surface. What is the maximum possible fraction of the incident kinetic energy lost?",
  e,start(10,0,0),"1/4","Maximum loss occurs at zero restitution.",
  "For incident speed u, the normal speed is ~u\\sin 30^\\circ=u/2~.",
  "The normal fraction is ~(u/2)^2/u^2=1/4~. No tangential energy can be lost in this model.");
ask("Test an outgoing speed","A ball has incident tangent and normal speeds 9 and 12 m/s. Which proposed speed immediately after impact is impossible for a smooth fixed wall?",
  e,start(12,1,0),"8 m/s","The tangential component alone gives a lower bound.",
  "The squared outgoing speed is ~81+144e^2~, between 81 and 225.",
  "Thus the speed lies between 9 and 15 m/s inclusive. A speed of 8 m/s is impossible.",["15 m/s","8 m/s","9 m/s"]);
ask("Reconstruct the impact direction","A 1 kg ball arrives at 13 m/s and hits a wall with ~e=0~. Its kinetic energy loss is 50 J. Find its normal approach speed in m/s.",
  e,start(15,1,1),10,"All of the normal kinetic energy is lost.",
  "Writing the normal speed as w gives ~w^2/2=50~.",
  "The speed is positive, so ~w=10~ m/s. This is less than the given total speed.");

section("Check axes, speed and energy",undefined,7,[28,29,30],
  "Begin by labelling the wall and normal before resolving. Apply restitution to the normal alone and reconstruct the signed velocity in the original axes. Check that the wall impulse has no tangent component and that the kinetic energy has not increased.",
  ["Translate back to horizontal and vertical axes","A 1 kg ball moves at ~(5,12)~ m/s, right and up positive, and strikes the underside of a smooth horizontal barrier. Take ~e=1/2~. The vertical component becomes ~-6~ m/s and the horizontal component stays at 5 m/s. The impulse is ~(0,-18)~ N s. The squared speed falls from 169 to 61, giving a loss of ~\\frac12(169-61)=54~ J."]);
ask("Exit · Rebuild the vector","A particle arrives with components ~(12,-9)~ m/s along a smooth wall and its outward normal. Given ~e=5/9~, find the speed after impact in m/s.",
  b,start(4,0,0),13,"Find the new normal component.",
  "It is ~-(5/9)(-9)=5~ m/s.",
  "The speed is ~\\sqrt{12^2+5^2}=13~ m/s.");
ask("Exit · Use the wall angle","The tangents of the angles to the wall before and after an impact are ~7/4~ and ~1/2~. Find the coefficient of restitution.",
  c,start(8,1,1),"2/7","The denominator of the tangent is the unchanged speed along the wall.",
  "The outgoing tangent is e times the incoming tangent.",
  "Hence ~e=(1/2)/(7/4)=2/7~.");
ask("Exit · Separate the components","A 2 kg ball meets a smooth wall with tangential speed 3 m/s and normal speed 4 m/s. Given ~e=1/2~, find the impulse magnitude in N s and the energy lost in J, in order.",
  d,start(13,0,1),[12,12],"Use signed normal velocities for impulse and squared speeds for energy.",
  "The normal velocity changes from ~-4~ to 2 m/s. Impulse is ~2(2+4)=12~ N s.",
  "The loss is ~\\frac12(2)(16-4)=12~ J.","ordered");

export const fmFixedSurfaceDeck=assemble(advancedLessons.find(l=>l.id==="fmFixedSurface")!,groups,cards,{model:a,seed:start(0,0,0)},{
  hook:"Can a smooth wall stop a ball completely when the ball arrives obliquely?",
  objective:"Resolve velocities along and normal to a smooth fixed surface, then calculate the outgoing direction, impulse and energy.",
  success:"I can identify the correct angle reference, preserve tangential velocity and check a rebound using its energy change.",
  codes:"9231 Further Mechanics · Momentum · 3.6",
  homework:"A 2 kg sphere strikes a smooth vertical wall on its right with velocity ~(12,5)~ m/s in rightward and upward axes. Take ~e=1/2~. Find the final velocity and speed. Give the tangents of both angles to the wall. Calculate the signed impulse vector and energy loss.",
  examples,notes:[
    ["Orientation","State the tangent and the outward normal before resolving."],
    ["Smoothness","The tangential velocity has no change."],
    ["Restitution","Reverse and scale only the incoming normal component."],
    ["Angle","The tangent of the angle to the wall uses normal speed over tangential speed."],
    ["Energy","Only the normal part of kinetic energy can be lost."]
  ]
});
