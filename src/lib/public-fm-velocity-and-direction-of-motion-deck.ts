import {advancedLessons} from "./public-advanced-lessons";
import type {FMTangentFlightModel} from "./public-fm-velocity-and-direction-of-motion-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<FMTangentFlightModel>();
const a="fmTangentFlightSigned",b="fmTangentFlightChord",c="fmTangentFlightParallel",d="fmTangentFlightNormal",e="fmTangentFlightInverse";
const start=(...v:number[])=>[...v,0];

section("A signed direction at a point",undefined,10,[1,2,4],
  "Let right and up be positive. In free flight with no air resistance, ~v_x=u_x>0~ and ~v_y=u_y-gt~. Use ~g=10~ metres per second squared throughout. Speed is ~\\sqrt{v_x^2+v_y^2}~. The signed angle from the positive horizontal is ~\\beta=\\tan^{-1}(v_y/v_x)~. On descent report a negative signed angle or a positive acute angle with the words below the horizontal, as requested.",
  ["At a gate beyond the apex","A ground launch starts at ~(12,16)~ m/s. At a gate 30 m away, ~t=30/12=2.5~ s, so ~v_y=16-25=-9~ m/s. The speed is ~\\sqrt{144+81}=15~ m/s. The signed angle is ~\\tan^{-1}(-9/12)\\approx-36.87^\\circ~, or ~36.87^\\circ~ below the horizontal. The height there is 8.75 m, so this is still free flight."]);
ask("Read the sign before the angle","A projectile moves to the right with vertical velocity −7 m/s. What can be concluded about its signed angle from the positive horizontal, measured anticlockwise?",
  a,start(0,0,0),"It is negative","Check the signs of both velocity components.",
  "Rightward motion gives a positive denominator in ~v_y/v_x~.",
  "The ratio is negative, so the forward direction is below horizontal and the signed angle is negative.",["It is positive","It is negative","It must be zero"]);
ask("Velocity at a marked position","A ground launch has components ~(10,15)~ m/s. Take ~g=10~. Give the horizontal and vertical velocity components in m/s when ~x=10~ m.",
  a,start(4,0,0),[10,5],"Use the horizontal coordinate to locate the observation time.",
  "~t=10/10=1~ s. The horizontal component is unchanged.",
  "~v_y=15-10(1)=5~ m/s, so the components are 10 and 5.","ordered");
ask("Horizontal direction at one instant","A ball leaves level ground with components ~(15,15)~ m/s. Find its horizontal coordinate in metres when the direction is horizontal, with ~g=10~.",
  a,start(8,1,0),"45/2","The vertical component must vanish.",
  "~15-10t=0~ gives ~t=1.5~ s.",
  "Hence ~x=15(1.5)=45/2~ m.");
ask("Signed angle on descent","A projectile leaves level ground with components ~(10,20)~ m/s. Use ~g=10~. Find its signed direction angle in degrees at ~x=30~ m, measured anticlockwise from the positive horizontal.",
  a,start(12,0,1),-45,"Find the sign of the vertical velocity at this point.",
  "After 3 s, ~v_y=20-30=-10~ m/s. The horizontal component is 10 m/s.",
  "~\\beta=\\tan^{-1}(-1)=-45^\\circ~. The time is before landing at 4 s.");
ask("A speed at impact","A ball is projected from the ground with components ~(15,20)~ m/s. Use ~g=10~. Find its speed in m/s immediately before it returns to the ground.",
  a,start(16,1,1),25,"The velocity components no longer have their original signs.",
  "At 4 s the velocity is ~(15,-20)~ m/s.",
  "The speed is ~\\sqrt{225+400}=25~ m/s, equal to the launch speed.");

section("Tangent or chord?",undefined,10,[6,7,9,10],
  "Since ~dx/dt=v_x~ and ~dy/dt=v_y~, the instantaneous slope is ~dy/dx=v_y/v_x~. For ~y=Ax-Cx^2~, the tangent slope is ~A-2Cx~. The chord from launch to the current point has slope ~y/x=A-Cx~ for ~x>0~. The chord gives an average direction. A photograph of two endpoints alone does not show the instantaneous direction.",
  ["A rising chord and a falling ball","The flight follows ~y=2x-x^2/10~. At ~x=15~ m, ~y=7.5~ m, so the chord has slope ~7.5/15=1/2~. The tangent slope is ~2-2(15)/10=-1~. The ball is above launch but travelling downwards at ~45^\\circ~ below horizontal."]);
ask("Different slopes at the same point","A ball follows ~y=3x/2-x^2/20~ from launch. At ~x=10~ m, give the slope of the chord from launch and then the slope of the tangent.",
  b,start(0,0,0),[1,"1/2"],"Divide by x for the chord and differentiate for the tangent.",
  "~y/x=3/2-x/20=1~.",
  "~dy/dx=3/2-x/10=1/2~. The second slope gives the direction of motion.","ordered");
ask("Infer a tangent using components","A ground launch has components ~(15,15)~ m/s. For ~g=10~, find the tangent gradient of the trajectory at ~x=15~ m.",
  b,start(4,1,0),"1/3","Use the ratio of the current components.",
  "~t=1~ s gives ~v_y=15-10=5~ m/s.",
  "Hence ~dy/dx=5/15=1/3~.");
ask("Chord at the highest point","A ball follows ~y=2x-x^2/20~ from the origin. Find the slope of the line from launch to the highest point.",
  b,start(8,0,1),1,"Locate the vertex first.",
  "~dy/dx=2-x/10=0~ at ~x=20~ m. The height is ~40-20=20~ m.",
  "The chord slope is ~20/20=1~. The tangent there is horizontal.");
ask("Where is the velocity ratio measured?","A projectile is observed at a point with coordinates ~(30,10)~ m from launch and velocity ~(15,-5)~ m/s relative to horizontal and vertical axes. Find the tangent gradient there.",
  b,start(12,1,1),"-1/3","The point coordinates describe position. Use the velocity components.",
  "~dy/dx=v_y/v_x~.",
  "The ratio is ~-5/15=-1/3~, irrespective of the choice of position origin.");
ask("Recover a missing launch gradient","At a point to the right of the launch origin the chord gradient is ~3/5~ and the tangent gradient is ~-1/5~. Find the initial gradient A for ~y=Ax-Cx^2~.",
  b,start(16,0,0),"7/5","Eliminate ~Cx~ using the two gradients.",
  "Twice the chord gradient minus the tangent gradient equals ~2(A-Cx)-(A-2Cx)=A~.",
  "Thus ~A=6/5+1/5=7/5~.");

section("Travel parallel to a line",undefined,11,[11,12,14,15],
  "For a non-vertical reference line of gradient m, parallel motion requires ~v_y=mv_x~. This gives ~t=(u_y-mu_x)/g~. Confirm that the time is within the flight. A line’s intercept affects where the ball meets it but has no effect on when the directions are parallel.",
  ["Parallel to a descending roof","A ground launch has components ~(8,14)~ m/s. The roof has slope ~-3/4~. Parallel motion needs ~v_y=(-3/4)(8)=-6~ m/s. From ~14-10t=-6~, obtain ~t=2~ s. The position is ~(16,8)~ m and the speed is 10 m/s. This establishes a direction, not contact with the roof."]);
ask("Match a shallow positive slope","A shot starts from ground level with components ~(10,15)~ m/s. With ~g=10~, after how many seconds is it travelling parallel to a line of gradient ~1/2~?",
  c,start(0,0,0),1,"Find the vertical component when the slopes match.",
  "Parallel motion needs ~v_y=10/2=5~ m/s.",
  "~15-10t=5~ yields ~t=1~ s.");
ask("Position for a parallel velocity","A ground launch has components ~(10,15)~ m/s. For ~g=10~, give the coordinates in metres relative to launch when the velocity is parallel to ~y=x+4~.",
  c,start(3,1,0),[5,"25/4"],"The line gradient is 1. Its intercept is irrelevant for parallelism.",
  "~15-10t=10~ gives ~t=1/2~ s.",
  "Then ~x=5~ m and ~y=15/2-5/4=25/4~ m.","ordered");
ask("Parallel to a falling ramp","A ball leaves level ground with velocity ~(10,20)~ m/s. Take ~g=10~. At what horizontal distance in metres from launch is its velocity parallel to a ramp of slope ~-1/2~?",
  c,start(8,0,1),25,"Match the signed gradient.",
  "~20-10t=-5~ gives ~t=2.5~ s.",
  "The horizontal distance is ~10(2.5)=25~ m. This is before the 4 s landing.");
ask("A gradient never attained","A ball starts from level ground with components ~(10,20)~ m/s. Which gradient cannot be the tangent slope at any time between release and landing, including both endpoints?",
  c,start(12,1,1),"3","The tangent gradient decreases at a constant rate.",
  "The gradient is ~2-t~ and ~0\\le t\\le4~.",
  "It runs from 2 to −2. A gradient of 3 lies outside that interval.",["1","−1","3"]);
ask("Recover the initial upward component","A ball has horizontal speed 10 m/s. At 1.25 s its velocity is parallel to a line of gradient ~1/4~. For ~g=10~, what was its initial upward speed in m/s?",
  c,start(16,0,0),15,"Reconstruct the vertical velocity at the observation.",
  "~v_y=10/4=2.5~ m/s.",
  "Adding back the change due to gravity gives ~u_y=2.5+12.5=15~ m/s.");

section("A perpendicular velocity",undefined,10,[16,17,19],
  "A velocity perpendicular to a line of non-zero finite slope m has gradient ~-1/m~. Equivalently, if a line has direction components ~(a,b)~, perpendicular motion satisfies ~av_x+bv_y=0~. This component test also works for horizontal and vertical lines. Check the time before reporting a direction.",
  ["At right angles to a steep cable","A ball leaves the ground with components ~(12,18)~ m/s. The cable has slope 2. The perpendicular slope is ~-1/2~, so ~v_y=-6~ m/s. This occurs when ~18-10t=-6~, giving 2.4 s, before landing at 3.6 s. The component check is ~1(12)+2(-6)=0~."]);
ask("Negative reciprocal","A projectile travels at right angles to an inclined line of gradient ~3/2~. Find the gradient of its velocity direction.",
  d,start(0,0,0),"-2/3","Perpendicular finite non-zero gradients multiply to −1.",
  "Write ~m(3/2)=-1~.",
  "Dividing gives ~m=-2/3~.");
ask("Find the normal time","A ball starts at ground level at ~(10,15)~ m/s. Use ~g=10~. When in seconds is it travelling perpendicular to a line of gradient 1?",
  d,start(5,0,0),"5/2","The required velocity has gradient −1.",
  "~15-10t=-10~ gives ~t=5/2~ s.",
  "The landing time is 3 s, so the perpendicular direction occurs in flight.");
ask("A normal direction from component pairs","A cable has horizontal and vertical direction components ~(1,2)~. A ball passes perpendicular to it with horizontal velocity 10 m/s. Find the signed vertical velocity in m/s.",
  d,start(7,1,0),-5,"Set the sum of component products equal to zero.",
  "~1(10)+2v_y=0~.",
  "Therefore ~v_y=-5~ m/s. Its gradient is ~-1/2~.");
ask("Locate the perpendicular point","A projectile starts from ground level at ~(10,20)~ m/s. With ~g=10~, give its horizontal distance and height in metres when its motion is perpendicular to a line of slope 2.",
  d,start(10,1,1),[25,"75/4"],"Set ~v_y/v_x=-1/2~.",
  "~20-10t=-5~ gives ~t=5/2~ s. Thus ~x=25~ m.",
  "~y=20(5/2)-5(25/4)=75/4~ m.","ordered");
ask("Perpendicular to a vertical wall","A forward-moving ball travels perpendicular to the direction of a vertical wall in a vertical cross-section. Which condition holds at that instant?",
  d,start(14,0,1),"Vertical velocity is zero","A direction perpendicular to the vertical is horizontal.",
  "A vertical line has direction components ~(0,1)~.",
  "The perpendicularity condition is ~0v_x+1v_y=0~. Hence the motion is horizontal.",["Vertical velocity is zero","Horizontal velocity is zero","Both components are zero"]);

section("Recover a trajectory from a tangent",undefined,12,[21,22,24,26],
  "Suppose a projectile from the origin passes through ~(d,h)~, ~d>0~, with tangent gradient m. For ~y=Ax-Cx^2~, let ~q=h/d~. Then ~q=A-Cd~ and ~m=A-2Cd~. Subtraction gives ~C=(q-m)/d~ and ~A=2q-m~. A physical forward flight under gravity needs ~C>0~. Recover ~u_x=\\sqrt{g/(2C)}~ and ~u_y=Au_x~.",
  ["One position with an observed direction","At ~(12,10.8)~ m the tangent slope is 0.3. Then ~q=0.9~, ~C=(0.9-0.3)/12=1/20~ and ~A=1.5~. The launch components are ~(10,15)~ m/s. At 1.2 s the position is ~(12,10.8)~ and the slope is ~(15-12)/10=0.3~. Both observations agree."]);
ask("Separate the two measured gradients","A ground launch passes through ~(10,10)~ m with tangent slope ~1/2~. Find A and C in ~y=Ax-Cx^2~ in that order.",
  e,start(0,0,0),["3/2","1/20"],"The chord slope is 1.",
  "~C=(1-1/2)/10=1/20~.",
  "Then ~A=2(1)-1/2=3/2~.","ordered");
ask("Recover a horizontal component","A projectile from the origin passes through ~(15,10)~ m with tangent slope ~1/3~. For ~g=10~, find the horizontal speed in m/s.",
  e,start(3,1,0),15,"Subtract the tangent slope from the chord slope.",
  "~q=2/3~ and ~C=(2/3-1/3)/15=1/45~.",
  "~u_x=\\sqrt{5/C}=\\sqrt{225}=15~ m/s.");
ask("Use a horizontal tangent","A projectile launched from the origin is moving horizontally at ~(20,20)~ m. With ~g=10~, give both initial components in m/s, horizontal first.",
  e,start(6,0,1),[10,20],"The tangent slope is zero at this point.",
  "~q=1~, ~A=2~ and ~C=1/20~.",
  "Hence ~u_x=\\sqrt{5(20)}=10~ and ~u_y=2(10)=20~ m/s.","ordered");
ask("Check a descending observation","A ball from the origin reaches ~(45,15)~ m with tangent slope ~-2/3~. Use ~g=10~. Find the initial speed in m/s.",
  e,start(9,1,1),25,"Reconstruct the initial slope before combining components.",
  "~q=1/3~, ~C=(1/3+2/3)/45=1/45~ and ~A=4/3~.",
  "The components are 15 and 20 m/s, so the speed is 25 m/s.");
ask("A faulty pair of readings","A tracker claims that a shot from the origin passes through ~(8,4)~ m with tangent slope ~3/4~. Find the signed value of C that would be required in ~y=Ax-Cx^2~.",
  e,start(11,0,0),"-1/32","The chord slope is ~1/2~.",
  "~C=(1/2-3/4)/8=-1/32~.",
  "This negative value would make the curve bend upwards. The observations are inconsistent with the model.");
ask("Time from a known slope","A ball projected from the origin passes through ~(15,10)~ m with slope ~1/3~. For ~g=10~, find its elapsed time in seconds at the observation.",
  e,start(13,1,0),1,"Recover the horizontal speed first.",
  "~C=(2/3-1/3)/15=1/45~ gives ~u_x=\\sqrt{225}=15~ m/s.",
  "The time is ~15/15=1~ s.");
ask("Predict the landing direction","A level-ground projectile from the origin has slope ~-1/2~ at ~(25,18.75)~ m. Find its tangent slope immediately before landing.",
  e,start(16,0,1),-2,"Opposite points at the same height have opposite tangent slopes.",
  "~q=18.75/25=3/4~. The initial slope is ~2q-(-1/2)=2~.",
  "At launch level again the horizontal component is unchanged and the vertical component has reversed. The slope is −2.");

section("Exit · direction is local",undefined,7,[28,29,30],
  "Decide whether a question asks about a chord, a tangent or the magnitude of velocity. Determine the current components at the correct time. State the side of the horizontal and the sign convention. A direction condition alone does not prove a collision with a line.",
  ["A right angle outside the flight","A ground launch starts at ~(12,6)~ m/s. Perpendicularity to a line of slope 1 would require ~v_y=-12~ m/s, reached algebraically at 1.8 s. The ball reaches the ground after ~2(6)/10=1.2~ s. The proposed direction is impossible during the flight."]);
ask("Exit · a signed ratio","A ball leaves the origin with components ~(10,20)~ m/s. With ~g=10~, give the tangent of the signed direction at ~x=25~ m.",
  a,start(10,0,1),"-1/2","Compute time and then the signed vertical velocity.",
  "~t=25/10=2.5~ s, so ~v_y=20-25=-5~ m/s.",
  "The gradient is ~-5/10=-1/2~.");
ask("Exit · test a right angle","A ball is moving with velocity components ~(10,-5)~ m/s. What is the gradient of a line perpendicular to its velocity?",
  d,start(12,1,1),2,"Invert the signed velocity gradient and reverse the sign.",
  "The velocity gradient is ~-5/10=-1/2~.",
  "The perpendicular line has slope ~-1/(-1/2)=2~.");
ask("Exit · a launch from one image","A projectile from the origin passes through ~(20,10)~ m with tangent slope ~-1/2~. Take ~g=10~. Give the horizontal and vertical launch components in m/s.",
  e,start(14,0,0),[10,15],"The chord slope is ~1/2~.",
  "~A=2(1/2)+1/2=3/2~ and ~C=(1/2+1/2)/20=1/20~.",
  "Hence ~u_x=10~ and ~u_y=15~ m/s. At 2 s the vertical component is −5 m/s, confirming the slope.","ordered");

export const fmTangentFlightDeck=assemble(advancedLessons.find(l=>l.id==="fmTangentFlight")!,groups,cards,{model:a,seed:start(0,0,0)},{
  hook:"A ball is still above its launch point. Can its velocity already point below the horizontal?",
  objective:"Find signed direction and speed, use parallel and perpendicular conditions and recover a launch from one position and its tangent.",
  success:"I can distinguish a chord from a tangent and reject a direction that would occur only after impact.",
  codes:"9231 Further Mechanics · Motion of a projectile · 3.1",
  homework:"A ground launch passes through (16, 12.8) m with tangent slope 0.4. Take g = 10 metres per second squared. Recover its trajectory and both initial velocity components. Find the speed and signed direction at the measured point. Find the time at which the velocity is perpendicular to a line of gradient 2 and check that the projectile is still above ground.",
  examples,notes:[
    ["Velocity","The signed slope is vertical velocity divided by horizontal velocity."],
    ["Chord","A line from release gives the average gradient over the interval."],
    ["Parallel","Equal gradients mean parallel directions but do not establish a meeting."],
    ["Perpendicular","Use the negative reciprocal or set the sum of component products to zero."],
    ["Feasibility","Check the predicted time against the first landing."]
  ]
});
