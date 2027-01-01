import {advancedLessons} from "./public-advanced-lessons";
import type {FMLaunchDataModel} from "./public-fm-projectile-motion-and-components-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<FMLaunchDataModel>();
const a="fmLaunchDataGravity",b="fmLaunchDataTriangle",c="fmLaunchDataHeight",d="fmLaunchDataDown",e="fmLaunchDataSpeed";
const start=(...v:number[])=>[...v,0];

section("Two axes, one clock",undefined,10,[1,2,4],
  "A projectile is in free flight after release. Model it as a particle near the Earth, neglect air resistance and take gravity as uniform. Ignore size, spin and rotation. Put the horizontal x direction to the right and y upwards. The accelerations are ~a_x=0~ and ~a_y=-g~. Take ~g=10~ metres per second squared unless stated otherwise. The equations apply only from release until the next contact.",
  ["Snapshots of a practice throw","A ball leaves level ground at 8 m/s horizontally and 10 m/s upwards. Its position after t seconds is ~x=8t~, ~y=10t-5t^2~. At 0, 0.5 and 1 s the positions in metres are ~(0,0)~, ~(4,3.75)~ and ~(8,5)~. Horizontal increments are equal. The vertical increments shrink because gravity opposes the upward motion."]);
ask("Which force is in the model?","A foam ball is already clear of the thrower. With air resistance ignored, which force acts on it before the next contact?",
  a,start(0,0,0),"Weight alone","Separate the short push from the flight.",
  "The hand no longer touches the ball. Ignoring the air removes drag and lift.",
  "Weight alone acts throughout the flight, even at the highest point.",["Weight and a forward throwing force","Weight alone","No force until it begins to fall"]);
ask("Two accelerations at the summit","A ball passes its highest point while travelling to the right. Use right and up positive and ~g=10~. Give its horizontal and vertical accelerations in that order, in metres per second squared.",
  a,start(4,0,0),[0,-10],"A zero component of velocity need not mean zero acceleration.",
  "No horizontal force acts, so ~a_x=0~.",
  "Gravity still acts downwards, so ~a_y=-10~.","ordered");
ask("Equal gaps in a film","A camera records a projectile every 0.125 s. Its horizontal velocity stays at 16 m/s. What horizontal distance in metres separates consecutive recorded positions?",
  a,start(6,1,0),2,"Use just the horizontal motion.",
  "The time step is ~1/8~ s.",
  "Each horizontal gap is ~16/8=2~ m.");
ask("Spot a limitation","A spinning practice ball curves sideways in a strong crosswind. Which feature of the simple vertical-plane model is least defensible?",
  a,start(8,0,1),"Assuming there is no horizontal force","A sideways change of velocity needs a sideways acceleration.",
  "Gravity has no sideways component. A crosswind can change the horizontal motion through air forces.",
  "Ignoring those forces prevents the model from explaining the observed sideways curve.",["Using seconds for time","Measuring height from the ground","Assuming there is no horizontal force"]);
ask("Check the common clock","A ball leaves the ground with horizontal speed 16 m/s and upward speed 15 m/s. Use ~g=10~. How high in metres is it when it has travelled 24 m horizontally?",
  a,start(10,1,1),"45/4","Use the horizontal coordinate to determine the time.",
  "~16t=24~ gives ~t=3/2~ s.",
  "~y=15(3/2)-5(3/2)^2=45/4~ m, still above the ground.");

section("Resolve the launch velocity",undefined,10,[6,7,9,10],
  "Write the initial speed as u and measure ~\\theta~ from the positive horizontal, positive above it. The horizontal and vertical components are ~u_x=u\\cos\\theta~ and ~u_y=u\\sin\\theta~. A direction ratio gives a triangle, which must be scaled to the given speed. An angle measured from the vertical uses different adjacent and opposite sides.",
  ["A direction given by a slope","A launch at 26 m/s rises 5 units for every 12 across at the instant of release. The direction triangle has hypotenuse 13. The scale factor is ~26/13=2~, so ~u_x=24~ and ~u_y=10~ m/s. The check is ~24^2+10^2=26^2~. The slope changes as soon as the ball is in flight."]);
ask("Resolve a ten-metre-per-second throw","A launch at 10 m/s makes an acute angle with the horizontal whose sine is ~3/5~. Give the rightward and upward velocity components in m/s.",
  b,start(0,0,0),[8,6],"Find the positive cosine first.",
  "~\\cos\\theta=\\sqrt{1-9/25}=4/5~.",
  "The components are ~10(4/5)=8~ and ~10(3/5)=6~ m/s.","ordered");
ask("A steep launch","A ball initially rises 4 units for every 3 units to the right. Its launch speed is 10 m/s. Find the upward component in m/s.",
  b,start(4,1,0),8,"Scale the 3, 4, 5 triangle.",
  "The vertical side is 4 and the hypotenuse is 5.",
  "The upward component is ~10(4/5)=8~ m/s.");
ask("Angle from the vertical","A projectile starts at 20 m/s at an acute angle ~\\beta~ to the upward vertical, leaning to the right. Given ~\\cos\\beta=3/5~, find its horizontal velocity in m/s.",
  b,start(6,0,1),16,"The side adjacent to this angle is vertical.",
  "~\\sin\\beta=4/5~.",
  "Hence ~u_x=20\\sin\\beta=16~ m/s.");
ask("Normalize a launch ratio","The horizontal and upward components at release are in the ratio 3 to 4. Their resultant speed is 20 m/s. Give the two components in m/s in that order.",
  b,start(10,1,1),[12,16],"Write the components as ~3k~ and ~4k~.",
  "~9k^2+16k^2=400~ gives the positive scale ~k=4~.",
  "The components are 12 and 16 m/s.","ordered");
ask("Recover a trigonometric ratio","A ball leaves a ramp with horizontal velocity 16 m/s and upward velocity 12 m/s. Find the tangent of its launch angle above the horizontal.",
  b,start(12,0,1),"3/4","The tangent is opposite divided by adjacent.",
  "For the angle from the horizontal use the vertical component over the horizontal component.",
  "~\\tan\\theta=12/16=3/4~. This is a ratio, with no units.");

section("Ground height and vertical displacement",undefined,11,[11,12,14,15],
  "Put the origin on the ground directly below the launch. From a height h, ~x=u_xt~ and ~y=h+u_yt-gt^2/2~. The vertical displacement is ~y-h~. It may be negative while the height is still positive. For a horizontal launch the initial vertical component is zero, but it immediately becomes negative.",
  ["A tray above the floor","A bead rolls off a horizontal tray 1.8 m above the floor with speed 5 m/s. It has ~x=5t~ and ~y=1.8-5t^2~. At 0.4 s its vertical displacement is −0.8 m and its height is 1 m. It reaches the floor at ~t=\\sqrt{1.8/5}=0.6~ s, so the 0.4 s calculation belongs to the flight."]);
ask("Height and change of height","A ball starts 10 m above the ground with upward component 5 m/s. With ~g=10~, give its height and its vertical displacement in metres after 0.5 s, in that order.",
  c,start(0,0,0),["45/4","5/4"],"Calculate the change first and then add the original height.",
  "~\\Delta y=5(0.5)-5(0.5)^2=5/4~ m.",
  "~y=10+5/4=45/4~ m. The height is requested first.","ordered");
ask("Above ground but below release","From 15 m above ground a ball is launched with upward component 5 m/s. With ~g=10~, find its signed vertical displacement in metres after 1.5 s.",
  c,start(4,1,0),"-15/4","Upwards is positive.",
  "~\\Delta y=5(1.5)-5(1.5)^2=-15/4~ m.",
  "The height is still ~15-15/4=45/4~ m, so this is a valid point in flight.");
ask("Horizontal departure","A marble leaves a shelf horizontally at 12 m/s from height 10 m. Use ~g=10~. Give its horizontal distance from the shelf and height above the ground in metres after 1 s.",
  c,start(8,0,1),[12,5],"There is no initial upward component.",
  "~x=12(1)=12~ m.",
  "~y=10-5(1)^2=5~ m.","ordered");
ask("Infer the ledge height","A particle projected horizontally is 10 m above the ground after 1 s. Taking ~g=10~, find the height of the ledge from which it was projected, in metres.",
  c,start(10,1,1),15,"Add the distance already fallen.",
  "~10=h-5(1)^2~.",
  "Therefore ~h=15~ m.");
ask("Change the origin","A sensor uses the release point as its vertical origin and reads −7 m. The release point is 10 m above a flat floor. Give the height in metres that a floor-based sensor would display.",
  c,start(16,0,1),3,"The axes point upwards in both systems.",
  "The negative reading means 7 m below release.",
  "The floor-based coordinate is ~10+(-7)=3~ m.");

section("Aiming below the horizontal",undefined,10,[16,17,19],
  "For a launch at angle ~\\alpha~ below the horizontal use ~u_x=u\\cos\\alpha~ and ~u_y=-u\\sin\\alpha~. Then ~v_y=u_y-gt~. If the ground ends the flight, check that ~y\\ge0~ and the time is non-negative. A negative calculated height after the first ground crossing indicates that the equations have been used beyond their physical interval.",
  ["A descending shot from a platform","A 15 m/s shot from 20 m above ground points down to the right with sine of the depression angle ~3/5~. Its velocity starts at ~(12,-9)~ m/s. At 1 s the height is ~20-9-5=6~ m and velocity is ~(12,-19)~ m/s. At 2 s the expression gives −18 m. Ground contact ends the model before that time."]);
ask("Signed launch component","A 10 m/s launch points down to the right. The acute angle of depression has sine 2/5. Taking up as positive, find the initial vertical component in m/s.",
  d,start(0,0,0),-4,"Include the direction in the answer.",
  "The vertical magnitude is ~10(2/5)=4~ m/s.",
  "It points downwards, so ~u_y=-4~ m/s.");
ask("Where is the particle?","A launch from 20 m above ground has components ~(12,-4)~ m/s. For ~g=10~, give x and height in metres after 1 s, with x measured from directly below launch.",
  d,start(4,1,0),[12,11],"Both the initial vertical motion and gravity reduce the height.",
  "~x=12(1)=12~ m.",
  "~y=20-4(1)-5(1)^2=11~ m.","ordered");
ask("Sign of the later velocity","A projectile starts 20 m above the ground with downward component 8 m/s. Find its signed vertical velocity in m/s after 0.75 s, using ~g=10~ and up positive.",
  d,start(6,0,1),"-31/2","Use the velocity equation, which is linear in t.",
  "~v_y=-8-10(3/4)=-31/2~ m/s.",
  "Its height ~20-6-45/16~ is positive, so the time is admissible.");
ask("A sensor in the path","A ball is sent from height 20 m with components ~(12,-8)~ m/s. Take ~g=10~. A vertical light beam is 6 m to the right. At what height in metres does the ball cross it?",
  d,start(10,1,1),"59/4","First work out how long it takes to reach the beam.",
  "~12t=6~ gives ~t=1/2~ s.",
  "The height is ~20-8(1/2)-5(1/2)^2=59/4~ m.");
ask("Reject an extrapolation","A downward launch from 20 m has ~y=20-4t-5t^2~ above a solid floor. What does the formula’s prediction at 2 s tell you?",
  d,start(16,0,0),"The ball has already met the floor","Substitute the time and compare the result with the domain.",
  "The expression gives ~20-8-20=-8~ m. It fell continuously from positive height.",
  "The first floor contact must have occurred before 2 s. A new model would be needed afterwards.",["The ball has already met the floor","The ball is 8 m above the floor","The ball must be moving upwards"]);

section("Velocity has direction, speed does not",undefined,12,[21,22,24,26],
  "At time t the velocity components are ~v_x=u_x~ and ~v_y=u_y-gt~. Speed is ~\\sqrt{v_x^2+v_y^2}~. When a projectile passes a height twice, the vertical velocities have opposite signs but equal magnitudes. The two speeds match if there is no air resistance. At the apex the projectile still travels horizontally.",
  ["Two images at one height","A ground launch with components ~(9,12)~ m/s reaches height 6.4 m when ~12t-5t^2=6.4~. The times are 0.8 and 1.6 s. The velocities are ~(9,4)~ and ~(9,-4)~ m/s. At both instants the speed is ~\\sqrt{97}~ m/s. The direction changes from above to below the horizontal."]);
ask("Speed at release","A ball is launched with components 9 m/s to the right and 12 m/s upwards. Find the initial speed in m/s.",
  e,start(0,0,0),15,"Use perpendicular components.",
  "~u^2=9^2+12^2=225~.",
  "The magnitude is ~\\sqrt{225}=15~ m/s.");
ask("Velocity at the apex","A ground launch starts at 9 m/s horizontally and 12 m/s upwards. Give the two velocity components in m/s at maximum height, horizontal first.",
  e,start(5,0,0),[9,0],"Only the vertical component vanishes at the top.",
  "No horizontal acceleration acts, so ~v_x=9~ m/s.",
  "At the top ~v_y=0~. The speed is still 9 m/s.","ordered");
ask("Use a non-standard value of gravity","A ball starts at ground level with velocity ~(15,12)~ m/s. For this question use ~g=9.8~. Find the signed vertical velocity in m/s after 1 s.",
  e,start(7,1,0),"11/5","Read the value of gravity specified in this question.",
  "~v_y=12-9.8(1)=2.2~ m/s.",
  "The component is still upwards and equals ~11/5~ m/s.");
ask("Separate the two magnitudes","A ball is projected from the ground with components ~(15,20)~ m/s. With ~g=10~, give its speed at release and its speed at the highest point, in m/s.",
  e,start(8,1,1),[25,15],"Compare the initial vector with its horizontal projection.",
  "Initially ~u=\\sqrt{15^2+20^2}=25~ m/s.",
  "At the highest point the velocity is ~(15,0)~ m/s, so the speed is 15 m/s.","ordered");
ask("Same height, different signs","A ground launch has components ~(9,20)~ m/s. With ~g=10~, give the signed vertical velocities in m/s after 1 s and 3 s respectively.",
  e,start(12,0,1),[10,-10],"Use one equation for both times.",
  "~v_y=20-10t~ gives 10 m/s and −10 m/s.",
  "The heights are both 15 m. The first observation is on ascent and the second on descent.","ordered");
ask("Recover the missing component","At one instant a projectile has speed 17 m/s and travels right at 15 m/s horizontally. It is descending. Give its signed vertical velocity in m/s, taking up as positive.",
  e,start(14,1,1),-8,"Squaring loses the direction.",
  "~v_y^2=17^2-15^2=64~.",
  "The descending branch requires ~v_y=-8~ m/s.");
ask("A change of velocity","A projectile starts at ground level with components ~(9,12)~ m/s. Use ~g=10~. Give the horizontal and vertical changes in velocity in m/s from 0.25 s to 1.75 s.",
  e,start(16,0,0),[0,-15],"Subtract the earlier velocity from the later one.",
  "Horizontal velocity is constant, so its change is zero.",
  "The vertical change is ~-10(1.75-0.25)=-15~ m/s. Both times are within the 2.4 s flight.","ordered");

section("Exit · one set of launch data",undefined,7,[28,29,30],
  "Specify the origin, positive directions and the time interval before using an equation. Use the horizontal component to locate a time, the vertical component to locate a height and both components to find speed. Give the sign when the question asks for a component.",
  ["Read a tracking record","A ball leaves a platform 8 m high at 10 m/s horizontally and 6 m/s upwards. At a gate 15 m away, ~t=1.5~ s, ~y=8+9-11.25=5.75~ m, ~v_y=6-15=-9~ m/s. It passes through the gate descending with speed ~\\sqrt{181}~ m/s."]);
ask("Exit · resolve from a ratio","A launch at 25 m/s has direction 4 units to the right for every 3 upwards. Give the horizontal and upward components in m/s.",
  b,start(8,0,1),[20,15],"Divide the speed by the length of the direction triangle.",
  "The direction has length 5, so the scale is ~25/5=5~.",
  "The components are ~4(5)=20~ and ~3(5)=15~ m/s.","ordered");
ask("Exit · height at a marker","A ball is launched from a 10 m platform with components ~(12,5)~ m/s. Take ~g=10~. Find its height in metres when it is 18 m to the right of the platform.",
  c,start(12,0,0),"25/4","The horizontal motion determines the elapsed time.",
  "~t=18/12=1.5~ s.",
  "~y=10+5(1.5)-5(1.5)^2=25/4~ m.");
ask("Exit · velocity after a downward launch","A ball starts 20 m above ground with components ~(12,-4)~ m/s. Use ~g=10~. Give the horizontal and vertical velocity components in m/s after 0.5 s.",
  d,start(6,1,0),[12,-9],"The horizontal component is constant.",
  "~v_x=12~ and ~v_y=-4-10(0.5)=-9~ m/s.",
  "The height is ~20-2-1.25=16.75~ m, so contact has not interrupted the flight.","ordered");

export const fmLaunchDataDeck=assemble(advancedLessons.find(l=>l.id==="fmLaunchData")!,groups,cards,{model:a,seed:start(0,0,0)},{
  hook:"A camera records equal horizontal gaps and unequal vertical gaps. How can one clock produce both patterns?",
  objective:"Set up and use two component equations from a signed launch direction and a chosen height reference.",
  success:"I can describe the model, calculate position and velocity and check whether a predicted event belongs to free flight.",
  codes:"9231 Further Mechanics · Motion of a projectile · 3.1",
  homework:"A ball leaves a platform 12 m above level ground at 25 m/s. Its initial direction rises 7 units for every 24 across. Use g = 10 metres per second squared. Resolve the velocity and write the two position equations. Find the height and signed vertical velocity 36 m from the platform. Test whether the flight equations are still valid at 3 s and give one limitation of the model.",
  examples,notes:[
    ["Assumptions","Gravity is the only force during ideal free flight."],
    ["Clock","The same elapsed time is used on both axes."],
    ["Direction","A downward projection has a negative initial vertical component when up is positive."],
    ["Height","Add the starting height to the vertical displacement."],
    ["Velocity","Speed is the magnitude of the velocity, including both components."]
  ]
});
