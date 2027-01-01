import {advancedLessons} from "./public-advanced-lessons";
import type {FMLaunchInverseModel} from "./public-fm-unknown-angles-and-initial-speed-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<FMLaunchInverseModel>();
const a="fmLaunchInverseLevel",b="fmLaunchInverseRaised",c="fmLaunchInverseSigned",d="fmLaunchInverseAngle",e="fmLaunchInverseTime";
const start=(...v:number[])=>[...v,0];

section("One target, two directions",undefined,10,[1,2,4],
  "Take the launch point as origin, with right and up positive. A projectile starts at speed u and signed angle ~\\theta~ from the positive horizontal. Ignore air resistance and take ~g=10~ metres per second squared throughout. For a target ~(D,H)~ with ~D>0~, put ~k=\\tan\\theta~ and ~a=gD^2/(2u^2)~. The trajectory gives ~H=Dk-a(1+k^2)~, so ~ak^2-Dk+H+a=0~. Solve for k, then use ~\\theta=\\tan^{-1}k~ for forward motion.",
  ["A level marker 32 m away","At speed 20 m/s, ~D=32~, ~H=0~ and ~a=12.8~. The equation reduces to ~2k^2-5k+2=0~. Thus ~k=1/2~ or ~2~. The angles are approximately ~26.57^\\circ~ and ~63.43^\\circ~. Both paths reach the marker. The smaller angle gives the greater horizontal speed and the earlier arrival."]);
ask("Why use the tangent?","The target condition contains both ~\\tan\\theta~ and ~1/\\cos^2\\theta~. Which identity turns it into a quadratic in ~k=\\tan\\theta~?",
  a,start(0,0,0),"~1/\\cos^2\\theta=1+k^2~","Divide the Pythagorean identity by cosine squared.",
  "~\\sin^2\\theta+\\cos^2\\theta=1~ implies ~\\tan^2\\theta+1=1/\\cos^2\\theta~.",
  "Replacing the tangent by k gives ~1+k^2~.",["~1/\\cos^2\\theta=1-k^2~","~1/\\cos^2\\theta=1+k^2~","~1/\\cos^2\\theta=k^2~"]);
ask("Form the coefficient","At speed 20 m/s a projectile is aimed at a marker 24 m horizontally from launch. With ~g=10~, calculate ~a=gD^2/(2u^2)~ in metres.",
  a,start(4,1,0),"36/5","Square the distance and the speed separately.",
  "~a=10(24^2)/(2\\times20^2)=5760/800~.",
  "Hence ~a=36/5~ m.");
ask("Two possible slopes","A shot at 20 m/s reaches a marker at the same level 24 m away. For ~g=10~, give the two tangents of elevation in increasing order.",
  a,start(7,1,0),["1/3",3],"Substitute ~a=36/5~ into the target equation.",
  "~3k^2-10k+3=0~ gives ~(3k-1)(k-3)=0~.",
  "The two positive solutions are ~1/3~ and 3.","ordered");
ask("Compare arrival times","At speed 20 m/s the two paths to the same level marker have slopes ~1/2~ and 2. Find the flight time on the steeper path divided by the flight time on the shallower path.",
  a,start(10,0,1),2,"Use ~T=D\\sqrt{1+k^2}/u~.",
  "The common factor ~D/u~ cancels.",
  "The ratio is ~\\sqrt{5}/\\sqrt{5/4}=2~.");
ask("A level target at the limit","A projectile starts at speed 20 m/s and must reach a point 40 m away at launch height. Use ~g=10~. Find the unique elevation angle in degrees.",
  a,start(16,0,0),45,"Check whether the quadratic has a repeated root.",
  "~a=20~ gives ~20k^2-40k+20=0~, hence ~(k-1)^2=0~.",
  "The only forward elevation is ~\\tan^{-1}(1)=45^\\circ~.");

section("An elevated target",undefined,10,[6,7,9,10],
  "For a fixed point, the discriminant ~D^2-4a(H+a)~ determines the number of real slopes. A positive value gives two distinct candidates. A zero value gives one repeated candidate. A negative value rules out a real launch angle at that speed. Check any stated angular restrictions and that the path is clear before accepting a candidate.",
  ["A raised ring","Launch at 20 m/s towards ~(20,10)~ m. Here ~a=5~, so ~5k^2-20k+15=0~. Factoring gives ~k=1~ or ~k=3~, with angles ~45^\\circ~ and approximately ~71.57^\\circ~. If the launcher can tilt at most ~60^\\circ~, only the first solution remains."]);
ask("Write the missing constant","A shot at speed 20 m/s must pass through ~(20,10)~ m. Take ~g=10~. In the equation ~5k^2-20k+B=0~, find B.",
  b,start(0,0,0),15,"Include both the height and the constant part of the gravity drop.",
  "~a=10(20^2)/(2\\times20^2)=5~.",
  "~B=H+a=10+5=15~.");
ask("Enforce the elevation setting","A launcher aimed at a raised marker has possible tangents 1 and 3. It must be tilted strictly above ~60^\\circ~ and below ~80^\\circ~. Which tangent should be chosen?",
  b,start(3,0,1),3,"Compare the recovered angles with the setting limits.",
  "The angles are ~45^\\circ~ and approximately ~71.57^\\circ~.",
  "Only the second lies inside the interval, so choose ~k=3~.");
ask("A lower ring","A shot at speed 20 m/s reaches ~(20,5)~ m when ~g=10~. What is the product of the two possible launch slopes?",
  b,start(8,1,0),2,"Compare the constant and leading coefficients.",
  "The equation is ~5k^2-20k+10=0~, or ~k^2-4k+2=0~.",
  "Its roots are ~2\\pm\\sqrt2~, with product ~4-2=2~.");
ask("Which slope takes longer?","A forward shot to a fixed raised target at a known speed has two distinct positive slopes. Which statement about arrival time is true?",
  b,start(10,1,1),"The larger slope takes longer","Write the horizontal speed in terms of k.",
  "~u_x=u/\\sqrt{1+k^2}~ decreases as a positive k increases.",
  "The horizontal distance is fixed. Thus ~T=D/u_x~ is larger on the steeper path.",["The larger slope takes longer","The smaller slope takes longer","Both times must agree"]);
ask("Test an optimistic claim","A shot at 20 m/s is meant to reach ~(20,16)~ m. For ~g=10~, calculate the discriminant of the equation ~5k^2-20k+21=0~ without rescaling it.",
  b,start(16,0,0),-20,"Use the coefficients exactly as given.",
  "~\\Delta=(-20)^2-4(5)(21)=400-420~.",
  "The result is −20, so that target cannot be reached at this speed.");

section("Signed angles and lower targets",undefined,11,[11,12,14,15],
  "A negative slope means a downward initial direction for a forward shot. It can be admissible when a target lies below launch. Do not reject it on sign alone. Use the given angle restrictions, a positive time and a clear path. The slope of the line joining the endpoints is ~H/D~. Gravity makes the launch slope greater than that line slope.",
  ["Use a downward solution","A shot at 20 m/s travels 20 m horizontally to a target 30 m below launch. Thus ~5k^2-20k-25=0~, or ~(k-5)(k+1)=0~. The downward solution has ~k=-1~, angle ~-45^\\circ~ and time ~\\sqrt2~ s. Its vertical displacement is ~-20-5(2)=-30~ m. The steep upward path is also possible if there is no obstruction."]);
ask("Use the vertical displacement","A launcher is 16.25 m above a target. Coordinates are measured from launch with up positive. What value of H in metres belongs in the target equation?",
  c,start(0,0,0),"-65/4","Subtract the starting height from the target height.",
  "The target is below the origin.",
  "Hence ~H=-16.25=-65/4~ m.");
ask("Pair a downward shot with a high arc","A shot at 20 m/s reaches ~(20,-16.25)~ m with ~g=10~. Give the two signed launch tangents in increasing order.",
  c,start(4,0,0),["-1/2","9/2"],"Use ~5k^2-20k-11.25=0~.",
  "Multiplying by ~4/5~ gives ~4k^2-16k-9=0~.",
  "Factoring as ~(2k+1)(2k-9)=0~ gives ~-1/2~ and ~9/2~.","ordered");
ask("Interpret a negative angle","The launch slope is −1 for a shot towards the right. Give the signed angle from the horizontal in degrees, anticlockwise positive.",
  c,start(7,1,0),-45,"The horizontal component must be positive.",
  "Use the angle between ~-90^\\circ~ and ~90^\\circ~ whose tangent is −1.",
  "This is ~-45^\\circ~, a downward launch.");
ask("The high arc to a lower point","A projectile leaves at speed 20 m/s with slope 5. It arrives at a lower target 20 m away horizontally. Find the square of the flight time in seconds squared.",
  c,start(12,1,1),26,"Use the horizontal speed squared.",
  "~u_x^2=20^2/(1+5^2)=400/26~.",
  "Hence ~T^2=20^2/(400/26)=26~.");
ask("Check the sight line","A projectile reaches a point 20 m horizontally away and 30 m lower. The launch slope is −1. By how much does this launch slope exceed the slope of the line from release to the target?",
  c,start(16,1,0),"1/2","Compute the signed slope of the joining line.",
  "The line has slope ~-30/20=-3/2~.",
  "The difference is ~-1-(-3/2)=1/2~. Gravity accounts for the extra drop.");

section("Known angle, missing speed",undefined,10,[16,17,19],
  "With k fixed, rearrange the trajectory to obtain ~u^2=gD^2(1+k^2)/(2(Dk-H))~. A finite real speed requires ~Dk>H~ because gravity must produce a positive drop from the initial ray. A convenient alternative is to find ~T=\\sqrt{2(Dk-H)/g}~, then ~u_x=D/T~ and ~u_y=ku_x~.",
  ["Rebuild a shot from the drop","A shot with initial slope ~3/2~ reaches ~(20,10)~ m. The line predicts a gain of 30 m. The gravity drop is 20 m, so ~5T^2=20~ gives ~T=2~ s. The components are ~(10,15)~ m/s, giving speed ~5\\sqrt{13}~ m/s. Substitution gives ~15(2)-5(2)^2=10~ m."]);
ask("Recover a squared speed","A projectile is aimed at ~45^\\circ~ and must pass through ~(20,5)~ m. For ~g=10~, find the square of the required initial speed.",
  d,start(0,0,0),"800/3","The launch slope is 1, so the drop below the initial ray is 15 m.",
  "~5T^2=15~ gives ~T^2=3~. Then ~u_x^2=400/3~.",
  "The components are equal, giving ~u^2=2(400/3)=800/3~.");
ask("A speed with equal components","A shot with slope 1 reaches a marker 20 m to the right and 10 m above release. Take ~g=10~. Find its initial speed in m/s.",
  d,start(4,1,0),20,"Express the gravitational drop as ~5T^2~.",
  "~5T^2=20-10=10~ gives ~T^2=2~.",
  "Each component has square ~400/2=200~, so ~u=\\sqrt{400}=20~ m/s.");
ask("Select the correct time","A forward shot with slope ~3/2~ reaches ~(20,5)~ m. Take ~g=10~. Find its flight time squared.",
  d,start(7,0,1),5,"The initial ray rises 30 m over the given horizontal distance.",
  "Gravity must account for ~30-5=25~ m.",
  "~5T^2=25~ gives ~T^2=5~.");
ask("A forbidden line","A launcher points exactly along the line from the origin to a point 20 m across and 10 m up. Under gravity alone can a projectile fired at a finite speed along this line hit that point?",
  d,start(11,1,1),"No, the initial ray needs to pass above it","Test the sign of ~Dk-H~.",
  "Here ~k=1/2~, so ~Dk-H=20(1/2)-10=0~.",
  "A positive time requires a strictly positive gravitational drop. The projectile passes below the line.",["Yes, at every speed","Yes, at one special speed","No, the initial ray needs to pass above it"]);
ask("Recover the components together","A shot with slope 1.5 arrives at ~(20,10)~ m. For ~g=10~, give the initial horizontal and vertical components in m/s.",
  d,start(16,1,1),[10,15],"First find the time from the drop below the initial direction.",
  "~5T^2=20(1.5)-10=20~ yields ~T=2~ s.",
  "Thus ~u_x=20/2=10~ and ~u_y=1.5(10)=15~ m/s.","ordered");

section("Use two independent observations",undefined,12,[21,22,24,26],
  "One position alone usually allows many choices of speed and angle. If time T is also known, solve ~D=u_xT~ and ~H=u_yT-gT^2/2~. Two observed points at distinct positive horizontal distances can also determine both components. If a target time is missing, check whether the given information supplies a second independent equation.",
  ["An arrival recorded on film","A ball reaches ~(24,5)~ m after 2 s. Then ~u_x=24/2=12~ and ~u_y=(5+20)/2=12.5~ m/s. The initial slope is ~25/24~ and the squared speed is ~144+156.25=300.25~. The vertical component at the marker is ~12.5-20=-7.5~ m/s. The ball is descending."]);
ask("A one-second observation","A ball reaches ~(24,5)~ m from launch in 1 s. Use ~g=10~. Give its initial velocity components in m/s, horizontal first.",
  e,start(0,0,0),[24,10],"Add back the gravitational drop in the vertical equation.",
  "The horizontal velocity is ~24/1=24~.",
  "~5=u_y-5~ gives ~u_y=10~ m/s.","ordered");
ask("Direction at launch from timing","A ball reaches ~(32,5)~ m after 1 s. With ~g=10~, find the tangent of its launch angle.",
  e,start(3,1,0),"5/16","Compute both initial components before taking their ratio.",
  "~u_x=32~ and ~u_y=5+5=10~ m/s.",
  "The tangent is ~10/32=5/16~.");
ask("Distinguish initial and final vertical velocity","A ball passes through ~(24,5)~ m at 2 s. Take ~g=10~. Give the initial vertical component and its value at the marker in m/s.",
  e,start(6,0,1),["25/2","-15/2"],"The vertical velocity changes by −20 m/s in two seconds.",
  "From ~5=2u_y-20~, ~u_y=25/2~ m/s.",
  "The later component is ~25/2-20=-15/2~ m/s.","ordered");
ask("Square the reconstructed speed","A flight from the origin reaches ~(32,5)~ m at 2 s under ~g=10~. Find the square of the initial speed.",
  e,start(10,1,1),"1649/4","Recover the components from the same time.",
  "~u_x=16~ and ~u_y=(5+20)/2=25/2~ m/s.",
  "~u^2=256+625/4=1649/4~.");
ask("Replace timing by two positions","A shot from the origin passes through ~(5,3.75)~ m and ~(15,3.75)~ m. With ~g=10~, give the initial horizontal and vertical components in m/s.",
  e,start(12,0,0),[10,10],"Write ~y=Ax-Cx^2~ and divide each observation by x.",
  "~A-5C=0.75~ and ~A-15C=0.25~, so ~C=1/20~ and ~A=1~.",
  "Then ~u_x=\\sqrt{5/C}=10~ and ~u_y=Au_x=10~ m/s.","ordered");
ask("Use range and peak together","A shot from level ground has range 48 m and maximum rise 5 m. Use ~g=10~. Give the two initial velocity components in m/s, horizontal first.",
  e,start(14,1,0),[24,10],"The rise fixes the vertical component.",
  "~u_y=\\sqrt{20(5)}=10~ m/s. The total time is ~2u_y/10=2~ s.",
  "~u_x=48/2=24~ m/s.","ordered");
ask("Check whether the data suffice","A ball passes through one given point above its launch level. Both speed and angle are unknown. Which extra measurement fixes both launch components directly for a forward flight under known gravity?",
  e,start(16,1,1),"Time from release to that point","Look for genuinely independent information.",
  "Changing units or calculating a slope from the same coordinates adds no independent constraint.",
  "With elapsed time known, divide the horizontal distance by time and solve the vertical equation for the other component.",["The same point in centimetres","Time from release to that point","The slope of the straight line joining the given endpoints"]);

section("Exit · verify each solution",undefined,7,[28,29,30],
  "For a known speed, solve the quadratic for slope and recover the signed angle in the forward interval. For a known angle, test the drop below the initial ray. With timing available, solve for the components directly. In every case check both coordinates at a common positive time.",
  ["Verify a proposed solution","A shot reaches ~(18,6)~ m at 1.2 s. The launch components are ~18/1.2=15~ and ~(6+5(1.2)^2)/1.2=11~ m/s. Substitution gives ~15(1.2)=18~ and ~11(1.2)-5(1.2)^2=6~. The initial slope is ~11/15~ and the speed is ~\\sqrt{346}~ m/s."]);
ask("Exit · retain both roots","A forward shot at speed 20 m/s reaches ~(20,10)~ m. For ~g=10~, give both tangents of elevation in increasing order.",
  b,start(8,0,0),[1,3],"Use the quadratic in the tangent.",
  "With ~a=5~, ~5k^2-20k+15=0~.",
  "Thus ~(k-1)(k-3)=0~, giving 1 and 3.","ordered");
ask("Exit · a downward setting","A ball travels 20 m to the right and 30 m down at initial speed 20 m/s. Take ~g=10~. The launcher points downwards. Find the signed tangent of its launch angle.",
  c,start(12,1,0),-1,"A downward angle has a negative tangent.",
  "~5k^2-20k-25=0~ gives slopes −1 and 5.",
  "Only ~k=-1~ satisfies the stated direction.");
ask("Exit · recover the actual speed","A sports camera records a projectile at ~(24,5)~ m exactly 1 s after launch. With ~g=10~, find the initial speed in m/s.",
  e,start(14,0,0),26,"Recover the two initial components.",
  "~u_x=24~ and ~u_y=5+5=10~ m/s.",
  "Therefore ~u=\\sqrt{24^2+10^2}=26~ m/s.");

export const fmLaunchInverseDeck=assemble(advancedLessons.find(l=>l.id==="fmLaunchInverse")!,groups,cards,{model:a,seed:start(0,0,0)},{
  hook:"Two balls launched at the same speed pass through one hoop. Must their arrival times be equal?",
  objective:"Determine possible angles or speeds from target data and test the solutions against time and direction restrictions.",
  success:"I can recover both slopes, justify each rejection and recognise when one more measurement is needed.",
  codes:"9231 Further Mechanics · Motion of a projectile · 3.1",
  homework:"A ball launched at 20 m/s reaches a point 20 m away horizontally and 5 m above launch. Take g = 10 metres per second squared. Derive the equation for the launch slope and solve it exactly. Identify the direction permitted by a launcher restricted to angles below 45 degrees. Find its exact arrival time and verify both coordinates.",
  examples,notes:[
    ["Slope","Use the tangent of the signed forward angle as the unknown."],
    ["Roots","A positive discriminant gives two candidate slopes for the specified point."],
    ["Direction","A lower target can admit a negative launch angle."],
    ["Drop","For a given angle the target must be below the initial ray."],
    ["Data","Time and position together determine both initial components."]
  ]
});
