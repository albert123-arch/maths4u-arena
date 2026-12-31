import {advancedLessons} from "./public-advanced-lessons";
import type {FMSphereImpactsModel} from "./public-fm-oblique-sphere-impacts-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<FMSphereImpactsModel>();
const a="fmSphereImpactsAxes",b="fmSphereImpactsPair",c="fmSphereImpactsExchange",d="fmSphereImpactsDirection",e="fmSphereImpactsSeparation";
const start=(...v:number[])=>[...v,0];

section("Locate the line of centres",undefined,10,[1,2,4],
  "At the instant two smooth spheres touch, take the unit normal ~\\mathbf n~ from the centre of B towards the centre of A. A unit tangent ~\\mathbf t~ is perpendicular to it. In the labs ~\\mathbf n~ points down and ~\\mathbf t~ points right in plan view. Write velocities as (tangent, normal) in m/s. The normal approach speed is ~u_{Bn}-u_{An}>0~. Smoothness means the impulse acts along the line of centres.",
  ["Identify which components matter","The velocities of A and B are ~(4,-3)~ and ~(-2,1)~ m/s. The approach speed along the normal is ~1-(-3)=4~ m/s. For ~e=1/2~ the separating speed along that normal is 2 m/s. A keeps its tangent component 4 m/s and B keeps ~-2~ m/s. Changing the sign of the first tangent changes the path but leaves the normal calculation unchanged."]);
ask("Choose the impulse axis","Two smooth spheres collide obliquely. Which direction contains the contact impulse?",
  a,start(0,0,0),"The line joining the centres at contact","Think about the normal to each surface at contact.",
  "For a sphere the normal passes through its centre. The two surface normals lie on the line of centres.",
  "Smooth contact exerts no tangential impulse, so the contact impulse lies along this line.",["The incoming velocity of A","The line joining the centres at contact","The common tangent"]);
ask("Calculate the normal approach","In (tangent, normal) coordinates, A and B have velocities ~(7,-5)~ and ~(1,3)~ m/s. The normal points from B to A. Find the speed of approach along it in m/s.",
  a,start(3,0,1),8,"Use the second coordinate of each velocity.",
  "The normal separation rate before impact is ~u_{An}-u_{Bn}=-5-3=-8~ m/s.",
  "The gap closes along the normal at 8 m/s.");
ask("Retain both tangent components","Two smooth spheres arrive with velocities ~(-3,-6)~ and ~(4,2)~ m/s in (tangent, normal) coordinates. Give their outgoing tangent components, A first.",
  a,start(5,1,0),[-3,4],"Apply the absence of tangential impulse to each sphere.",
  "For A the tangential momentum is unchanged, so ~v_{At}=-3~ m/s.",
  "Likewise ~v_{Bt}=4~ m/s. The tangential velocities remain with their original spheres.","ordered");
ask("Check whether a proposed contact is approaching","At contact the normal points from B to A. Which incoming pair ~u_{An},u_{Bn}~ in m/s gives a positive approach speed?",
  a,start(6,0,0),"~-4,-1~","Compute the normal velocity of B minus that of A.",
  "The three results are ~-3,0,3~ m/s respectively.",
  "Only the third gives a positive closure rate. A and B move in the same normal direction but A moves towards B faster.",["~5,2~","~3,3~","~-4,-1~"]);
ask("Use the right relative speed","A and B have incoming velocities ~(12,-2)~ and ~(-4,4)~ m/s in tangent and normal axes, with the normal from B to A. For ~e=1/3~, find the normal speed of separation in m/s.",
  a,start(7,1,1),2,"The difference of the tangent components is irrelevant to restitution.",
  "The normal approach speed is ~4-(-2)=6~ m/s.",
  "The separation speed is ~6/3=2~ m/s.");

section("Solve the two normal equations",undefined,10,[6,7,9,10],
  "Take positive normal from B to A. During the short impact neglect external impulses. The pair conserves normal momentum. Restitution gives ~v_{An}-v_{Bn}=e(u_{Bn}-u_{An})~. Solve these two equations for the normal components and keep the tangents unchanged. Check that the rate of change of the normal gap has the required sign.",
  ["Both spheres arrive moving","The 2 kg sphere A and 1 kg sphere B have velocities ~(3,-5)~ and ~(-2,1)~ m/s. Take ~e=1/2~. Write ~p=v_{An},q=v_{Bn}~. Momentum gives ~2p+q=-9~ and restitution gives ~p-q=3~. Hence ~3p=-6~, so ~p=-2,q=-5~ m/s. The full outgoing velocities are ~(3,-2)~ and ~(-2,-5)~ m/s. B moves away faster in the negative normal direction."]);
ask("Set up the pair","A has mass 3 kg and normal velocity ~-4~ m/s. B has mass 1 kg and normal velocity 2 m/s. With normal from B to A and ~e=1/2~, give total normal momentum in kg m/s and normal separation speed in m/s.",
  b,start(0,0,0),[-10,3],"Weight the momentum by mass, but use only velocities for restitution.",
  "The initial normal momentum is ~3(-4)+1(2)=-10~ kg m/s.",
  "Normal closure is ~2-(-4)=6~ m/s and separation is 3 m/s.","ordered");
ask("Solve the simultaneous equations","Outgoing normal velocities p and q satisfy ~3p+q=-10~ and ~p-q=3~. Find ~p,q~ in m/s.",
  b,start(4,1,0),["-7/4","-19/4"],"Add the equations to eliminate q.",
  "Addition gives ~4p=-7~, so ~p=-7/4~.",
  "Then ~q=p-3=-19/4~. Check ~p-q=3>0~.","ordered");
ask("Resolve unequal masses","Masses 1 kg and 2 kg have normal velocities ~-8~ and 1 m/s, with positive normal from B to A. Given ~e=2/3~, find the final normal velocities of A and B in m/s.",
  b,start(7,0,1),[2,-4],"Form the conserved weighted sum and the separating difference.",
  "We have ~p+2q=-6~ and ~p-q=6~. Substituting ~p=q+6~ gives ~3q=-12~.",
  "Thus ~q=-4,p=2~ m/s. The outgoing normal velocities point in opposite directions.","ordered");
ask("Check a measured pair","Two equal smooth spheres have normal components ~-5,3~ m/s before impact and ~1,-3~ m/s afterwards, A first. The normal points from B to A. Determine e.",
  b,start(8,1,1),"1/2","Check the normal sums and then use the differences.",
  "Both sums are ~-2~ m/s, so normal momentum is consistent. The approach speed is 8 m/s and separation is 4 m/s.",
  "Therefore ~e=4/8=1/2~.");
ask("Recover the line impulse","A sphere of mass 2 kg changes velocity from ~(3,-5)~ to ~(3,-2)~ m/s in (tangent, normal) coordinates. Find both components of the impulse on it in N s.",
  b,start(14,1,0),[0,6],"Subtract incoming from outgoing velocity.",
  "The velocity change is ~(0,3)~ m/s.",
  "Multiplying by 2 kg gives ~(0,6)~ N s. It acts along the normal alone.","ordered");

section("Test the equal-mass shortcut",undefined,11,[11,12,14,15],
  "At unit restitution and equal mass, normal momentum fixes the sum while restitution reverses the relative normal velocity. Therefore the normal components exchange. Each sphere still keeps its own tangent component. If B is initially at rest, the nonzero outgoing velocities are perpendicular when A has both a normal and a tangential component.",
  ["A moving sphere strikes an identical stationary one","Let A arrive at ~(4,-6)~ m/s, B at rest and ~e=1~. With equal masses ~p+q=-6~ and ~p-q=6~. Thus ~p=0,q=-6~. A leaves at ~(4,0)~ and B at ~(0,-6)~ m/s. Their scalar product is zero. The squared speeds add to ~16+36=52~, equal to the incident squared speed, as required for equal masses."]);
ask("Exchange only the right components","Identical smooth spheres A and B arrive at ~(5,-7)~ and ~(2,1)~ m/s in tangent and normal axes, with normal from B to A and ~e=1~. Give the two outgoing components of A.",
  c,start(0,0,0),[5,1],"A keeps its tangent component.",
  "Equal masses and unit restitution exchange the normal components, so A takes the incoming normal component of B.",
  "A therefore leaves at ~(5,1)~ m/s.","ordered");
ask("Complete the second vector","Identical smooth spheres have incoming velocities ~(5,-7)~ and ~(2,1)~ m/s in tangent and normal axes with normal from B to A. At unit restitution what is the outgoing velocity of B?",
  c,start(3,1,0),[2,-7],"Identify B’s own tangent and A’s original normal.",
  "The impulse changes only B’s normal component. For equal masses at unit restitution it becomes ~-7~ m/s.",
  "Its tangent is still 2 m/s, giving ~(2,-7)~ m/s.","ordered");
ask("Check the limit of the shortcut","A and B have equal masses. A arrives at ~(4,-6)~ m/s in tangent and normal axes and B is stationary. The normal is from B to A. For ~e=1/2~, determine the outgoing normal components in m/s.",
  c,start(5,0,1),["-3/2","-9/2"],"The full exchange requires unit restitution.",
  "The sum is ~p+q=-6~ and the difference is ~p-q=3~.",
  "Thus ~2p=-3~, giving ~p=-3/2,q=-9/2~ m/s.","ordered");
ask("Identify the right angle","A moving smooth sphere has nonzero normal and tangent velocities and strikes an identical stationary sphere with ~e=1~. Find the angle between their outgoing velocities in degrees.",
  c,start(8,0,0),90,"Resolve the final motion along the two contact axes.",
  "A loses its normal component and retains a nonzero tangent. B acquires that normal component and has no tangent.",
  "These contact axes are perpendicular, giving an angle of 90 degrees.");
ask("Avoid a false exchange","In a smooth oblique collision with equal masses and ~e=1~, which assertion is always correct?",
  c,start(12,1,1),"Both normal components exchange","The two masses have equal and opposite changes of normal velocity.",
  "Conservation of their sum and reversal of their difference exchange the normal components.",
  "The tangent components remain attached to the respective spheres, so a full exchange or equal final speeds is not guaranteed.",["Both complete velocities exchange","Both normal components exchange","The two final speeds are equal"]);

section("Recover speed and direction",undefined,10,[16,17,19],
  "Recombine the signed tangent and normal components using Pythagoras. To state a direction, name a reference axis and say which side of it the vector lies on. The acute angle to the tangent line has tangent ~\\lvert v_n/v_t\\rvert~ when ~v_t\\ne0~. A scalar product gives the angle between two nonzero velocity vectors.",
  ["Determine both directions","A of mass 1 kg has velocity ~(3,-6)~ m/s, and B of mass 3 kg has velocity ~(4,2)~ m/s. With ~e=1/2~, normal momentum gives ~p+3q=0~ and restitution gives ~p-q=4~. Thus ~p=3,q=-1~. A leaves at ~(3,3)~ m/s, speed ~3\\sqrt2~ m/s, at ~45^\\circ~ towards the positive normal from the positive tangent. B leaves at ~(4,-1)~ m/s, speed ~\\sqrt{17}~ m/s, at ~\\tan^{-1}(1/4)~ towards the negative normal."]);
ask("Recover the speed","A sphere leaves an impact with tangent and normal components 12 and ~-5~ m/s. Find its speed in m/s.",
  d,start(0,0,0),13,"Use both components, squared.",
  "The squared speed is ~12^2+(-5)^2=169~.",
  "Its positive square root is 13 m/s.");
ask("Name the correct quadrant","An outgoing velocity is ~(-4,3)~ m/s in tangent and normal coordinates. Which direction description is correct?",
  d,start(2,1,0),"Negative tangent and positive normal","Inspect the signs before using an inverse tangent.",
  "The first component is negative and the second positive.",
  "The vector is directed from the negative tangent towards the positive normal at an acute angle of ~\\tan^{-1}(3/4)~ to the tangent line.",["Positive tangent and negative normal","Negative tangent and negative normal","Negative tangent and positive normal"]);
ask("Find the tangent of an angle","An outgoing velocity has components ~(8,-6)~ m/s along the tangent and normal. Find the tangent of its acute angle to the line of centres.",
  d,start(4,0,1),"4/3","The line of centres is the normal axis.",
  "The opposite component has magnitude 8 and the adjacent one has magnitude 6.",
  "Hence the required tangent is ~8/6=4/3~.");
ask("Test two outgoing vectors","Two spheres move away from contact with velocities ~(3,4)~ and ~(8,-6)~ m/s in tangent and normal axes. Find the angle between the velocities in degrees.",
  d,start(8,1,1),90,"Calculate their scalar product.",
  "We obtain ~3(8)+4(-6)=0~.",
  "Both velocities are nonzero. A zero scalar product means the directions are perpendicular, so the angle is 90 degrees.");
ask("Restore ordinary coordinates","The tangent and normal unit vectors in fixed horizontal and vertical axes are ~\\mathbf t=(3/5,4/5)~ and ~\\mathbf n=(-4/5,3/5)~. A ball leaves with velocity ~3\\mathbf t+4\\mathbf n~ m/s. Give the horizontal and vertical components.",
  d,start(14,0,1),["-7/5","24/5"],"Multiply each unit vector by its signed coefficient.",
  "The horizontal component is ~9/5-16/5=-7/5~.",
  "The vertical component is ~12/5+12/5=24/5~. The speed is 5 m/s.","ordered");

section("Check total energy and actual separation",undefined,12,[21,22,24,26],
  "The tangential energy of each sphere remains unchanged. With reduced mass ~\\mu=m_Am_B/(m_A+m_B)~, only the relative normal motion contributes to the loss ~L=\\frac12\\mu(1-e^2)(u_{Bn}-u_{An})^2~. At zero restitution the outgoing normal velocities agree. Different tangent components can still carry the spheres apart.",
  ["Zero normal separation speed","Two 2 kg spheres have velocities ~(4,-4)~ and ~(-2,4)~ m/s. For ~e=0~ the common normal component is zero by momentum. The final velocities are ~(4,0)~ and ~(-2,0)~ m/s. Their initial and final energies are ~32+20=52~ J and ~16+4=20~ J. The loss is 32 J. After t seconds their tangential separation is ~6t~. If their centres were d apart at contact, the new distance is ~\\sqrt{d^2+36t^2}~."]);
ask("Decide what zero restitution means","Two smooth spheres have equal outgoing normal velocities and unequal tangent velocities. With no subsequent forces, which statement is correct?",
  e,start(0,0,0),"Their centres separate through tangential motion","Compare the relative components of velocity.",
  "The normal difference is zero but the tangent difference is nonzero.",
  "Tangential separation grows with time. By Pythagoras the distance between the centres grows beyond its contact value.",["Their centres separate through tangential motion","Their complete velocities must agree","They must remain in contact"]);
ask("Find a common normal velocity","In (tangent, normal) coordinates A of mass 2 kg arrives at ~(3,-5)~ and B of mass 3 kg at ~(3,1)~ m/s. With normal from B to A and ~e=0~, find the common normal velocity in m/s.",
  e,start(3,1,0),"-7/5","Divide the total normal momentum by the total mass.",
  "The normal momentum is ~2(-5)+3(1)=-7~ kg m/s.",
  "The common value is ~-7/5~ m/s. The tangent velocities agree here as well.");
ask("Select the energy term","A and B have equal masses of 2 kg and incoming velocities ~(8,-3)~ and ~(-4,5)~ m/s in tangent and normal axes, with normal from B to A. For ~e=1/2~, find the loss of kinetic energy in joules.",
  e,start(5,0,1),24,"Use the difference of the normal components only.",
  "The reduced mass is 1 kg and normal approach speed is ~5-(-3)=8~ m/s.",
  "Thus ~L=\\frac12(1)(1-1/4)8^2=24~ J.");
ask("Compare full velocities after contact","Two smooth equal spheres enter with velocities ~(4,-4)~ and ~(4,4)~ m/s in tangent and normal axes. Positive normal is from B to A. Find the common speed in m/s after impact with ~e=3/4~.",
  e,start(7,1,1),5,"The normal momentum vanishes.",
  "The normal separation speed is ~8(3/4)=6~ m/s. The final normal components are 3 and ~-3~ m/s.",
  "Each retains tangent 4 m/s, so each has speed ~\\sqrt{16+9}=5~ m/s.");
ask("Measure a later gap","At contact the centres are 0.6 m apart. The outgoing normal velocities agree and the tangents differ by 4 m/s. With constant velocities what is the distance between centres after 0.2 s, in metres?",
  e,start(9,0,0),1,"The unchanged normal separation and new tangent separation are perpendicular.",
  "The tangential separation is ~4(0.2)=0.8~ m.",
  "The distance is ~\\sqrt{0.6^2+0.8^2}=1~ m.");
ask("Recover restitution from the loss","Two spheres of masses 2 kg and 6 kg have normal approach speed 4 m/s. Their total kinetic energy loss is 9 J. Find e.",
  e,start(12,1,0),"1/2","Tangential kinetic energies cancel in the loss.",
  "The reduced mass is ~12/8=3/2~ kg. Thus ~9=\\frac12(3/2)(16)(1-e^2)~.",
  "We obtain ~e^2=1/4~, so ~e=1/2~.");
ask("Check the vector momentum","A 1 kg sphere and a 3 kg sphere leave with velocities ~(3,3)~ and ~(4,-1)~ m/s in the same axes. Determine the two components of the total momentum in kg m/s.",
  e,start(16,0,1),[15,0],"Weight both components by mass.",
  "The tangent component is ~1(3)+3(4)=15~ kg m/s.",
  "The normal component is ~1(3)+3(-1)=0~ kg m/s. Hence the total is ~(15,0)~ kg m/s.","ordered");

section("Reconstruct and verify",undefined,7,[28,29,30],
  "Label the axes and write the normal equations. Restore each sphere’s own tangent component. Check total vector momentum, the normal speed ratio and the direction of each final velocity. Use kinetic energy as a further check.",
  ["Both bodies keep moving","A of mass 3 kg enters at ~(2,-3)~ m/s and B of mass 1 kg at ~(-4,5)~ m/s in tangent and normal axes. With ~e=1/2~, ~3p+q=-4~ and ~p-q=4~. Thus ~p=0,q=-4~. They leave at ~(2,0)~ and ~(-4,-4)~ m/s. The total momentum is ~(2,-4)~ kg m/s before and after. With reduced mass ~3/4~ kg, the loss is ~\\frac12(3/4)(3/4)(8^2)=18~ J."]);
ask("Exit · Identify the approach","A and B enter with velocities ~(-6,-7)~ and ~(8,2)~ m/s in tangent and normal axes with normal from B to A. Find the normal speed of separation for ~e=2/3~.",
  a,start(4,0,0),6,"Look only at the two normal velocities.",
  "The normal approach speed is ~2-(-7)=9~ m/s.",
  "The outgoing normal separation speed is ~9(2/3)=6~ m/s.");
ask("Exit · Solve for the normals","Two equal smooth spheres approach with normal velocities ~-6,2~ m/s in the direction from B to A. Given ~e=1/2~, find both outgoing normal components in m/s, A first.",
  b,start(8,1,1),[0,-4],"Use sum and difference.",
  "Momentum gives ~p+q=-4~. Restitution gives ~p-q=4~.",
  "Addition yields ~p=0~, hence ~q=-4~ m/s.","ordered");
ask("Exit · Restore the speed","A ball keeps a tangential component of ~-9~ m/s and gains an outgoing normal component of 12 m/s. Find its final speed in m/s.",
  d,start(13,0,0),15,"Speed is the magnitude of the velocity vector.",
  "The squared speed is ~(-9)^2+12^2=225~.",
  "The final speed is 15 m/s.");

export const fmSphereImpactsDeck=assemble(advancedLessons.find(l=>l.id==="fmSphereImpacts")!,groups,cards,{model:a,seed:start(0,0,0)},{
  hook:"If the normal separation speed is zero, can the centres of two smooth spheres still move apart?",
  objective:"Resolve both velocities along the contact axes, solve the coupled normal equations and reconstruct the full outgoing motion.",
  success:"I can preserve the correct tangent for each body and verify vector momentum, direction and energy loss.",
  codes:"9231 Further Mechanics · Momentum · 3.6",
  homework:"A of mass 2 kg enters at ~(5,-6)~ and B of mass 1 kg at ~(-3,3)~ m/s in tangent and normal axes. The normal points from B to A and ~e=2/3~. Find the exit vectors. Find the signed normal impulse on each sphere. Check vector momentum and calculate the kinetic energy loss.",
  examples,notes:[
    ["Axes","The contact normal joins the centres at impact."],
    ["Tangents","Smooth contact preserves each individual tangent component."],
    ["Restitution","Use the relative normal speeds."],
    ["Direction","State the reference axis and the signs of both components."],
    ["Energy","The unchanged tangential energies cancel in the loss."]
  ]
});
