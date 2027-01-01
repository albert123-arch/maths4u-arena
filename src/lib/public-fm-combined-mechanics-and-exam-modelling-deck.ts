import {advancedLessons} from "./public-advanced-lessons";
import type {FMReleaseStagesModel} from "./public-fm-combined-mechanics-and-exam-modelling-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<FMReleaseStagesModel>();
const a="fmReleaseStagesRamp",b="fmReleaseStagesArc",c="fmReleaseStagesString",d="fmReleaseStagesStrike",e="fmReleaseStagesChute";
const start=(...v:number[])=>[...v,0];

section("Find the launch data before starting the clock",undefined,10,[1,2,4],
  "A smooth guide can exert a force before release. After release, model the particle under gravity alone until the next contact. Use ~g=10~ metres per second squared, with right and up positive. For a smooth descent through a vertical drop d from rest, ~mgd=mu^2/2~. At the edge, resolve the tangent velocity. Start a fresh clock t and include the release coordinates in both flight equations.",
  ["A ramp ends above a yard","A particle slides down a smooth ramp from rest through 5 m to an edge 5 m above ground. The tangent points down to the right with cosine ~4/5~ to the horizontal. Energy gives ~u=10~ m/s. The edge velocity is ~(8,-6)~ m/s. Measured from directly below the edge, ~x=8t~ and ~y=5-6t-5t^2~. At 0.5 s it is at ~(4,0.75)~ m, still in flight."]);
ask("Label the change of model","A bead slides on a smooth ramp and leaves its end. When should its motion first be treated as free flight?",
  a,start(0,0,0),"At the edge where the guide ends","Identify the forces before and after the edge.",
  "The guide exerts a normal force during contact. That force disappears at the edge.",
  "From the edge until the next contact only gravity acts in the ideal model.",["At release from rest on the ramp","At the edge where the guide ends","Only when the velocity is horizontal"]);
ask("Energy at the end of the ramp","A bead drops 5 m vertically from rest while travelling down a smooth straight ramp. With ~g=10~, find its speed at the edge in m/s.",
  a,start(4,0,0),10,"Use vertical drop in the potential energy term.",
  "Cancelling mass from ~mgd=mu^2/2~ gives ~u^2=2(10)(5)=100~.",
  "The speed is 10 m/s. The ramp length is not the height lost.");
ask("Transfer a descending tangent","A bead leaves a ramp at 10 m/s. The angle below horizontal has cosine ~3/5~. Give the horizontal and signed vertical velocity components in m/s for motion to the right.",
  a,start(8,1,0),[6,-8],"The sine of the acute angle is positive, but the tangent points down.",
  "~u_x=10(3/5)=6~ m/s.",
  "The sine is ~4/5~, so ~u_y=-10(4/5)=-8~ m/s.","ordered");
ask("Position after leaving the guide","A ball starts its flight 10 m above the floor at ~(6,-8)~ m/s. With ~g=10~, give its horizontal displacement and height above the floor in metres after 0.5 s.",
  a,start(11,1,1),[3,"19/4"],"The flight starts at the edge, with x set to zero.",
  "~x=6(0.5)=3~ m.",
  "~y=10-8(0.5)-5(0.5)^2=19/4~ m. The height is positive, confirming the time is valid.","ordered");
ask("A whole descent in two stages","A particle drops 5 m on a smooth guide and then falls a further 10 m in free flight. It started from rest. With ~g=10~, find the squared speed just before landing.",
  a,start(16,0,1),300,"The normal reaction does no work on a smooth stationary guide.",
  "The total height loss is 15 m.",
  "By energy ~v^2=2(10)(15)=300~. This check does not depend on the tangent direction.");

section("Leave a rising circular track",undefined,10,[6,7,9,10],
  "On the right side of a vertical circle measure ~\\theta~ from the downward vertical and take the centre as origin. The release position is ~(r\\sin\\theta,-r\\cos\\theta)~. The rising tangent velocity is ~(v\\cos\\theta,v\\sin\\theta)~. Use energy from the bottom, then check that the inward reaction is possible before assuming the particle reaches an open rim. Its reaction need not vanish at a physical edge.",
  ["Over a short curved lip","A smooth inside arc of radius 5 m ends at cosine ~4/5~. The squared bottom speed is 120. The rise is 1 m, giving ~v^2=120-20=100~. The normal per kg is ~100/5+8=28~ N/kg, positive at the rim and larger earlier. From ~(3,-4)~ m the launch velocity is ~(8,6)~ m/s. The highest y coordinate in flight is ~-4+36/20=-2.2~ m."]);
ask("Rise before the edge","A particle follows a rising circular guide of radius 5 m. At the edge the radius makes an angle with the downward vertical whose cosine is 0.8. Find the vertical rise from the bottom in metres.",
  b,start(0,0,0),1,"Subtract the depth of the edge below the centre from the radius.",
  "The edge lies ~5(0.8)=4~ m below the centre.",
  "The bottom lies 5 m below it, so the rise is 1 m.");
ask("Check energy on the longer track","A rising inside arc of radius 10 m ends at cosine 0.6 from the downward vertical. With squared bottom speed 180 and ~g=10~, find the squared rim speed.",
  b,start(4,1,1),100,"The rise is ~r(1-\\cos\\theta)~.",
  "The edge is 4 m above the bottom.",
  "~v^2=180-2(10)(4)=100~.");
ask("Check the supported stage","A 2 kg particle moves up the inside of a circular track of radius 10 m. Just before the edge its speed is 10 m/s and the radius makes an angle of cosine 0.6 with the downward vertical. Use ~g=10~. Find the normal force in N.",
  b,start(7,1,1),32,"Resolve towards the centre. The radial weight component is outwards here.",
  "~N-2(10)(0.6)=2(100)/10~.",
  "Thus ~N=20+12=32~ N. The track is still exerting a force immediately before the edge.");
ask("Release relative to the centre","A rising inside arc on the right has radius 10 m and ends at cosine ~3/5~ from the downward vertical. Give the release coordinates in metres relative to the centre.",
  b,start(10,1,1),[8,-6],"The point is in the lower right part of the circle.",
  "The sine is ~4/5~, so ~x_0=10(4/5)=8~.",
  "~y_0=-10(3/5)=-6~ m.","ordered");
ask("Land at the bottom level","A particle leaves a guide at ~(8,-6)~ m with velocity ~(6,8)~ m/s. With ~g=10~, find its x coordinate in metres when it reaches the clear landing level ~y=-10~ m.",
  b,start(16,1,1),20,"Solve the vertical equation with the actual landing coordinate.",
  "~-6+8t-5t^2=-10~ gives ~t=2~ or ~t=-2/5~ s. Only 2 s is after release.",
  "The horizontal displacement is 12 m. Add the initial 8 m to obtain ~x=20~ m.");

section("Stop when the string reaches full length",undefined,11,[11,12,14,15],
  "A particle rises on a string until the tension first becomes zero above the centre. In this model ~v^2=-gr\\cos\\theta=gy_0~ at slackening. While the string is slack the motion is a projectile. Let ~u_y~ be the upward velocity at release. Using tangency ~x_0u_x+y_0u_y=0~ and expanding the squared distance gives ~x^2+y^2-r^2=gt^3(gt/4-u_y)~. Use the later root as the end of the free interval.",
  ["A free interval above the peg","A 5 m string goes slack at ~(4,3)~ m relative to the peg. The squared speed is 30. The upward component is ~4\\sqrt{30}/5~ m/s and the horizontal component is ~-3\\sqrt{30}/5~ m/s. The string next reaches full length after ~4u_y/g=8\\sqrt{30}/25~ s. The vertical velocity then is ~-3u_y~ just before any impulse."]);
ask("Identify a different release event","A ball attached to a string loses tension naturally while rising above the peg. Which condition supplies the release speed for the subsequent flight?",
  c,start(0,0,0),"The radial equation with zero tension","The string can cease pulling while the particle is still moving.",
  "At slackening gravity provides the entire required inward component.",
  "The zero-tension radial equation gives ~v^2=-gr\\cos\\theta~. A turning point would require a separate speed test.",["The radial equation with zero tension","A stationary ball at the highest point","The horizontal range formula"]);
ask("Infer the release speed squared","A string 5 m long goes slack as the particle rises with radius cosine ~-4/5~ measured from the downward vertical. Use ~g=10~. Find the squared release speed.",
  c,start(4,1,0),40,"At release the height above the peg determines the speed squared.",
  "~y_0=-5(-4/5)=4~ m.",
  "~v^2=gy_0=10(4)=40~.");
ask("A component without a square root","A rising particle on a 10 m string goes slack at cosine ~-3/5~ from the downward vertical. Take ~g=10~. Find the square of the initial vertical velocity of free flight.",
  c,start(8,0,1),"192/5","Multiply the squared release speed by the squared sine.",
  "The squared speed is ~-100(-3/5)=60~ and ~\\sin^2\\theta=16/25~.",
  "Hence ~u_y^2=60(16/25)=192/5~.");
ask("Compare two times in flight","After natural slackening the upward component is positive. Give the time to full string length again divided by the time to the apex of free flight.",
  c,start(12,1,1),4,"Use the squared-distance condition and the vertical velocity condition.",
  "The times are ~4u_y/g~ and ~u_y/g~ respectively.",
  "Their ratio is 4, so the apex occurs while the string is still slack.");
ask("A new horizontal position","A 10 m string slackens at ~(6,8)~ m. Velocity components are ~(-4v/5,3v/5)~ with ~v^2=80~. Use ~g=10~ and the next full-length time ~4u_y/g~. Find the x coordinate in metres then.",
  c,start(16,1,1),"-234/25","The product of velocity components removes the square root.",
  "~x=6+4u_xu_y/10=6-(4/10)(12/25)(80)~.",
  "Hence ~x=6-384/25=-234/25~ m, to the left of the peg.");

section("A direct hit starts a flight",undefined,10,[16,17,19],
  "A slider of mass M and speed U hits a stationary ball of mass m at the edge of a horizontal shelf. Assume a direct horizontal impact, no external horizontal impulse and no further contact. With outgoing speeds represented by signed components w and v, use ~MU=Mw+mv~ and ~v-w=eU~. Then ~v=(1+e)MU/(M+m)~. The ball leaves horizontally, so the fall time depends on shelf height alone.",
  ["A ball at a platform edge","A 1 kg slider travelling at 12 m/s hits a stationary 1 kg ball with ~e=1/2~. Then ~w+v=12~ and ~v-w=6~. The ball leaves at 9 m/s and the slider at 3 m/s. From a height of 5 m, ~5t^2=5~ gives ~t=1~ s. The ball lands 9 m from the foot of the platform."]);
ask("Identify the conserved quantity","A slider hits a stationary ball directly at the edge of a smooth table with restitution 0.5. Which quantity is conserved during the short horizontal collision?",
  d,start(0,0,0),"The total horizontal momentum","Look for the direction in which external impulse is negligible.",
  "The support impulse is vertical, so the total horizontal impulse from outside is zero.",
  "Total horizontal momentum is conserved, even though the impact dissipates energy.",["The kinetic energy of the pair","Each separate horizontal momentum","The total horizontal momentum"]);
ask("The heavier slider","A 2 kg slider moving at 12 m/s strikes a stationary 1 kg ball directly with ~e=1/2~. Find the speed in m/s with which the ball leaves the shelf.",
  d,start(4,1,0),12,"Use horizontal momentum and relative speed of separation.",
  "~2w+v=24~ and ~v-w=6~.",
  "Substitution gives ~3v=36~, so ~v=12~ m/s.");
ask("An elastic launch","A 2 kg slider moving at 12 m/s strikes a stationary 1 kg ball directly at a shelf edge with ~e=1~. The shelf is 5 m high. Take ~g=10~. Find the ball’s horizontal displacement in metres before landing.",
  d,start(8,1,1),16,"Calculate its outgoing speed, then the time to fall.",
  "~v=2(2)(12)/3=16~ m/s. The ball leaves horizontally.",
  "The fall time is ~\\sqrt{2(5)/10}=1~ s. Thus ~x=16~ m.");
ask("Recover the impact law","A 1 kg slider moving at 12 m/s hits a stationary 1 kg ball. The ball leaves horizontally from a 5 m shelf and travels 10 m before landing. Take ~g=10~. Find the coefficient of restitution.",
  d,start(12,0,1),"2/3","Use the range to infer the ball speed.",
  "The fall lasts 1 s so ~v=10~ m/s. Momentum gives ~w=12-10=2~ m/s.",
  "~e=(10-2)/12=2/3~.");
ask("Use the actual flight speed","A horizontal direct impact sends a ball off a shelf at 9 m/s. The shelf is 5 m high. Find the squared speed on landing with ~g=10~.",
  d,start(16,0,0),181,"The initial vertical component is zero.",
  "The vertical speed squared at landing is ~2(10)(5)=100~.",
  "The horizontal contribution is ~9^2=81~, so the total squared speed is 181.");

section("A chute, a flight and a bounce",undefined,12,[21,22,24,26],
  "For a smooth chute ending horizontally use energy to find the edge speed. During the fall this horizontal component stays constant. At a smooth horizontal floor the vertical component reverses with magnitude multiplied by e. Start the rebound clock at the floor. For the whole horizontal distance add both flight times before multiplying by the unchanged horizontal speed.",
  ["A two-landing measurement","A ball drops 3.2 m from rest on a smooth chute. The horizontal edge speed is ~\\sqrt{20(3.2)}=8~ m/s. It falls 5 m in 1 s and reaches the floor at ~(8,-10)~ m/s in velocity components. With ~e=1/2~ the rebound lasts a further 1 s. The second landing is 16 m horizontally from the edge and the peak after the bounce is 1.25 m high."]);
ask("Transfer energy from a chute","A particle slides from rest down a smooth chute with a 3.2 m drop to a horizontal exit. Taking ~g=10~, find the horizontal launch speed of a sliding particle in m/s.",
  e,start(0,0,0),8,"The guide does no work and the exit tangent is horizontal.",
  "~u^2=2(10)(3.2)=64~.",
  "Hence the horizontal launch speed is 8 m/s.");
ask("Impact velocity after a higher drop","A ball starts from rest, drops 5 m on a smooth chute, then leaves horizontally 5 m above the floor. With ~g=10~, give the horizontal and vertical components in m/s just before floor contact.",
  e,start(4,1,0),[10,-10],"Use a separate energy or motion equation for each stage.",
  "The chute supplies an exit speed ~\\sqrt{100}=10~ m/s.",
  "The flight lasts 1 s, giving ~v_y=-10~ m/s and unchanged ~v_x=10~ m/s.","ordered");
ask("A rebound peak","A ball falls 5 m after a horizontal launch, then rebounds from a smooth floor with ~e=1/2~. Find the peak height above the floor in metres on the next arc.",
  e,start(6,0,0),"5/4","The vertical speed is multiplied by e at impact.",
  "The ratio of heights is ~e^2=1/4~.",
  "The new peak height is ~5/4~ m.");
ask("Separate the two clocks","A ball leaves the chute horizontally at 8 m/s from height 5 m. Its impact with the smooth floor is perfectly elastic. For ~g=10~, give the first fall time and the duration of the subsequent rebound arc in seconds.",
  e,start(10,0,1),[1,2],"The rebound is an upward launch from ground level.",
  "The first fall takes ~\\sqrt{2(5)/10}=1~ s. The rebound starts at 10 m/s upwards.",
  "The rebound time is ~2(10)/10=2~ s, giving three seconds from the edge in total.","ordered");
ask("The second horizontal distance","A smooth chute descends 5 m to a horizontal exit 5 m above the floor. A particle starts from rest and bounces once with ~e=1~ at the smooth floor. With ~g=10~, find the horizontal distance from the exit to the second landing in metres.",
  e,start(12,1,1),30,"Horizontal velocity is unchanged during the floor impact.",
  "The exit speed is 10 m/s. The initial fall takes 1 s and the rebound flight takes 2 s.",
  "Total horizontal distance is ~10(1+2)=30~ m.");
ask("Infer e from a tape measure","A horizontal exit speed of 8 m/s and height 5 m produce a second floor impact 18 m horizontally from the exit. Use ~g=10~ and a smooth floor. Find e.",
  e,start(14,0,0),"5/8","The first fall takes one second. The second arc lasts ~2e~ seconds.",
  "The total flight time is ~18/8=9/4~ s.",
  "From ~1+2e=9/4~, obtain ~e=5/8~.");
ask("An observation between contacts","A ball leaves a 5 m high horizontal edge at 10 m/s. It bounces on a smooth floor with ~e=1/2~. Use ~g=10~. Give its horizontal position and height in metres at 1.5 s after leaving the edge.",
  e,start(16,1,0),[15,"5/4"],"Use only half a second in the rebound height equation.",
  "The first contact occurs after 1 s. Rebound starts with vertical velocity 5 m/s.",
  "~x=10(1.5)=15~ and ~y=5(0.5)-5(0.5)^2=5/4~ m.","ordered");

section("Exit · check the handover",undefined,7,[28,29,30],
  "For each event record the position, velocity and reason the current equations end. At a smooth edge without impulse velocity is continuous. At a collision use the impact law. At each proposed answer check the elapsed time, signs, surface location and any earlier event that might end the model.",
  ["Test a landing prediction","From height 5 m a ball is projected horizontally at 12 m/s. A screen at 6 m is 4 m high. With ~g=10~, the vertical height at the screen is ~5-5(0.5)^2=3.75~ m. The ball hits the screen before the predicted floor landing at 12 m. Any calculation based on a floor bounce at 12 m would use an invalid starting point."]);
ask("Exit · check the rim velocity","A particle moving up the right side of a circular track leaves at cosine 0.8 from the downward vertical with speed 10 m/s. Give the outgoing components in m/s, horizontal first.",
  b,start(9,0,0),[8,6],"Use the upward tangent, perpendicular to the radius.",
  "The sine is 0.6. The unit tangent is ~(0.8,0.6)~.",
  "Multiplying by 10 gives ~(8,6)~ m/s.","ordered");
ask("Exit · recover the slider speed","A 2 kg slider strikes a stationary 1 kg ball directly at a horizontal edge with ~e=1/2~. The ball travels 15 m horizontally while falling 5 m. Take ~g=10~. Find the incoming slider speed in m/s.",
  d,start(12,1,0),15,"With these masses and e the outgoing ball speed equals the incoming slider speed.",
  "The fall time is 1 s. The ball speed is therefore 15 m/s.",
  "Since ~v=(1+1/2)2U/3=U~, the slider approached at 15 m/s.");
ask("Exit · two landing positions","A ball leaves a 5 m high shelf horizontally at 8 m/s. The floor is smooth and ~e=1~. With ~g=10~, give the x coordinates in metres of the first and second floor contacts, measured from the foot of the shelf.",
  e,start(16,0,1),[8,24],"The first and second flight times are different.",
  "The first fall takes 1 s, giving ~x_1=8~ m.",
  "The rebound takes 2 s, adding 16 m. Thus ~x_2=24~ m.","ordered");

export const fmReleaseStagesDeck=assemble(advancedLessons.find(l=>l.id==="fmReleaseStages")!,groups,cards,{model:a,seed:start(0,0,0)},{
  hook:"A guide ends, a ball is struck or a string goes slack. Which quantities can be carried into the next equation?",
  objective:"Construct a solution in stages, starting each flight with the correct velocity, position and clock.",
  success:"I can explain why a constraint ends, choose a valid transfer rule and verify the next event before extending the model.",
  codes:"9231 Further Mechanics · Motion of a projectile · 3.1",
  homework:"A ball starts from rest and slides down a smooth chute through 7.2 m to a horizontal exit 5 m above a smooth floor. Take g = 10 metres per second squared and restitution coefficient 0.75. Find the exit velocity and the velocity just before the first floor impact. Find the time and position at the second floor contact. A screen 2 m high is then placed 18 m horizontally from the exit. Decide if the second landing remains possible and justify the decision.",
  examples,notes:[
    ["Guide","Energy gives the speed and the tangent gives its direction."],
    ["Edge","Without an impulse the velocity is continuous at release."],
    ["Slackness","Check the distance from the peg before extending a free trajectory."],
    ["Impact","Resolve the velocity change in the correct directions."],
    ["Clock","Add elapsed times for the total duration and restart each local flight at its own origin."]
  ]
});
