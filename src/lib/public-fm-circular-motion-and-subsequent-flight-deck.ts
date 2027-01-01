import {advancedLessons} from "./public-advanced-lessons";
import type {FMFlightModel} from "./public-fm-circular-motion-and-subsequent-flight-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<FMFlightModel>();
const a="fmFlightRim",b="fmFlightLoose",c="fmFlightDome",d="fmFlightCap",e="fmFlightCut";
const start=(...v:number[])=>[...v,0];

section("Keep the tangent at release",undefined,10,[1,2,4],
  "Take the circle centre as origin, right and up positive. On the rising right-hand arc let ~\\theta~ be the angle from the downward vertical. Position is ~(r\\sin\\theta,-r\\cos\\theta)~ and the velocity is ~(v\\cos\\theta,v\\sin\\theta)~. When a smooth constraint ends without an impulse, both position and velocity are continuous. Set flight time t to zero there. Ignore air resistance and take ~g=10~ metres per second squared throughout.",
  ["Rise from an open track","A particle leaves a rising arc of radius 10 m at ~\\cos\\theta=4/5~ with speed 5 m/s. The release position is ~(6,-8)~ m and velocity is ~(4,3)~ m/s. Their dot product ~24-24=0~ confirms tangency. During free flight ~x=6+4t~ and ~y=-8+3t-5t^2~. At ~t=0.4~ s it is at ~(7.6,-7.6)~ m."]);
ask("Choose the new initial condition","A smooth circular guide ends abruptly. No impulse acts on the particle as it leaves. Which direction is its initial velocity in flight?",
  a,start(0,0,0),"Along the tangent in the direction of travel","Think about what would be required for an instantaneous change of velocity.",
  "With no impulse the velocity stays continuous.",
  "It is tangent immediately before release and remains tangent at the first instant of flight.",["Radially outwards","Along the tangent in the direction of travel","Vertically downwards"]);
ask("Position on the rising side","A 5 m radius guide ends on the rising right side where the cosine of the angle from the downward vertical is 3/5. Give the release coordinates in metres from the centre, right and up positive.",
  a,start(3,0,0),[4,-3],"Use the sine for the horizontal displacement.",
  "The sine is ~4/5~ so ~x_0=5(4/5)=4~.",
  "The point lies below the centre, giving ~y_0=-5(3/5)=-3~.","ordered");
ask("Turn a radius into a tangent","A particle moves upwards on the right of a circle through the point ~(4,-3)~ m relative to the centre. At that point it leaves with speed 5 m/s. Give the horizontal and vertical velocity components in m/s.",
  a,start(6,0,0),[3,4],"Rotate the radius anticlockwise through a right angle.",
  "The tangent direction is ~(3,4)~ because ~4(3)-3(4)=0~ and it points up.",
  "This vector already has magnitude 5, so the velocity is ~(3,4)~ m/s.","ordered");
ask("Follow the free flight","A particle leaves an inside rim from ~(3,-4)~ m with velocity ~(8,6)~ m/s. Use ~g=10~. Give its coordinates in metres after half a second, assuming a clear path.",
  a,start(4,1,1),[7,"-9/4"],"Use the release point as the initial position.",
  "~x=3+8(0.5)=7~.",
  "~y=-4+6(0.5)-5(0.5)^2=-9/4~.","ordered");
ask("Return to the launch height","A rising track launches a particle with components ~(3,4)~ m/s. With ~g=10~, find the horizontal displacement in metres before it returns to the release height.",
  a,start(12,0,0),"12/5","Discard the root corresponding to launch.",
  "Equal heights give ~4t-5t^2=0~, so the later time is ~4/5~ s.",
  "Horizontal travel is ~3(4/5)=12/5~ m.");

section("A string goes slack",undefined,10,[6,7,9,10],
  "At a natural loss of tension on the ascent, ~v^2=-gr\\cos\\theta~. The particle is above the centre. Its horizontal velocity is negative while it is still rising. Let ~y_0=-r\\cos\\theta~. Then ~v^2=gy_0~. The free path is valid only while the distance to the fixed point is less than r. With initial vertical component ~u_y~, expanding the squared distance gives ~x^2+y^2-r^2=gt^3(gt/4-u_y)~. The length is reached again at ~t=4u_y/g~.",
  ["An interval of slackness","A 7.5 m string goes slack when the cosine from the downward vertical is ~-1/3~. Release height relative to the centre is 2.5 m, so the speed is 5 m/s. The upward component is ~10\\sqrt2/3~ m/s. The apex is reached after ~\\sqrt2/3~ s. The first later return to full string length occurs after ~4\\sqrt2/3~ s. Beyond that event a fresh constraint analysis is needed."]);
ask("Which way after slackening?","A particle rises on the right of a circle and its string goes slack above centre height, before the top. What are the signs of the initial horizontal and vertical velocities in flight?",
  b,start(0,0,0),"Left and up","Consider the direction of the rising tangent above the horizontal radius.",
  "Here ~\\cos\\theta<0~ and ~\\sin\\theta>0~.",
  "The velocity components ~v\\cos\\theta~ and ~v\\sin\\theta~ are negative and positive respectively.",["Left and up","Right and down","Right and up"]);
ask("Zero pull fixes speed","A 5 m string goes slack at ~\\cos\\theta=-3/5~ on the rising arc. Take ~g=10~. Find the squared release speed.",
  b,start(5,0,0),30,"Set the inward string force to zero.",
  "~v^2=-gr\\cos\\theta~.",
  "Substituting gives ~v^2=10(5)(3/5)=30~.");
ask("Extra rise after release","A string goes slack on the rising arc with squared speed 30 and ~\\sin\\theta=4/5~. Use ~g=10~. Find the extra height in metres gained before the apex.",
  b,start(8,0,0),"24/25","Only the vertical component determines the additional rise.",
  "The squared upward component is ~30(16/25)=96/5~.",
  "The extra rise is ~u_y^2/(2g)=(96/5)/20=24/25~ m. The string is still slack at the apex.");
ask("First later contact","A string becomes slack above its fixed point with upward velocity component 3 m/s. At natural slackening the squared distance excess is ~10t^3(2.5t-3)~. When in seconds is full length first reached again?",
  b,start(10,1,0),"6/5","Seek the positive root after release.",
  "The root at zero is the launch instant. The other root satisfies ~2.5t=3~.",
  "~t=6/5~ s. The expression is negative between the two roots, so the string is slack throughout that interval.");
ask("Velocity just before the string tightens","At natural slackening the upward velocity component is 4 m/s. With ~g=10~, the string next reaches its full length at ~t=4u_y/g~. Find the signed vertical velocity in m/s just before this event.",
  b,start(16,1,1),-12,"Use the velocity in free flight on the interval before the event.",
  "The flight time is ~4(4)/10=1.6~ s.",
  "~v_y=4-10(1.6)=-12~ m/s. This is the value before any new impulse.");

section("Separate from the outside of a dome",undefined,11,[11,12,14,15],
  "Measure ~\\phi~ from the upward vertical on a descent to the right. The release point is ~(r\\sin\\phi,r\\cos\\phi)~. The outgoing velocity is ~(v\\cos\\phi,-v\\sin\\phi)~. The vertical component is now negative. At natural separation ~v^2=gr\\cos\\phi~. When finding a landing coordinate, include the horizontal displacement already made along the circular arc.",
  ["A downward tangent","A particle leaves a smooth dome of radius 8 m at ~\\cos\\phi=4/5~. The release speed is ~\\sqrt{10(8)(4/5)}=8~ m/s. Position and velocity are ~(4.8,6.4)~ m and ~(6.4,-4.8)~ m/s. At ~t=0.5~ s the particle has reached ~x=8~ m and ~y=6.4-2.4-1.25=2.75~ m."]);
ask("Check the vertical sign","A particle descends to the right on the outside of a dome. At separation its speed is 10 m/s and the sine of the angle from the upward vertical is 3/5. Give the signed vertical velocity in m/s, up positive.",
  c,start(0,0,0),-6,"The downward component has magnitude ~v\\sin\\phi~.",
  "The magnitude is ~10(3/5)=6~ m/s.",
  "Its direction is down, giving −6 m/s.");
ask("Recover the release point","A particle naturally separates from a dome of radius 5 m at cosine 4/5 from the upward vertical. Give the release coordinates in metres relative to the centre, on the right side.",
  c,start(4,0,0),[3,4],"The point is above centre height.",
  "The sine is ~3/5~. Thus ~x_0=5(3/5)=3~ m.",
  "~y_0=5(4/5)=4~ m.","ordered");
ask("Recover the launch ratio","A particle leaves the outside of a dome naturally when the cosine from the upward vertical is 0.9. Find the initial squared speed at the top divided by ~gr~.",
  c,start(9,1,1),"7/10","The normal is zero at natural release.",
  "Energy and the inward equation give ~3\\cos\\phi=2+q~.",
  "Hence ~q=3(0.9)-2=0.7~.");
ask("Invert a tangent","A particle leaves a convex arc with velocity ~(12,-5)~ m/s. The radius at release makes angle ~\\phi~ with the upward vertical. Find ~\\cos\\phi~.",
  c,start(11,1,0),"12/13","First find the velocity magnitude.",
  "~v=\\sqrt{12^2+5^2}=13~ m/s.",
  "The horizontal component is ~v\\cos\\phi=12~, so ~\\cos\\phi=12/13~.");
ask("Horizontal position before landing","A descending tangent launch starts at ~(7.5,10)~ m with velocity ~(8,-6)~ m/s. Take ~g=10~. At what x coordinate in metres does the particle first reach the line ~y=43/16~ m?",
  c,start(16,0,1),"27/2","Solve the vertical equation first.",
  "~10-6t-5t^2=43/16~ gives ~t=3/4~ s or ~t=-39/20~ s.",
  "Only the positive time applies, so ~x=7.5+8(3/4)=13.5~ m.");

section("A finite cap ends early",undefined,10,[16,17,19],
  "Natural separation and a physical edge are different events. On a smooth outside cap check the required normal at the rim. If it is positive there, the particle can reach the rim under contact. Use energy for the speed and the rim geometry for the direction. The zero-reaction formula cannot be imposed at an early edge.",
  ["A cap with a positive final reaction","A cap of radius 5 m ends at cosine 0.8. The top squared speed is 5. The drop is 1 m so ~v^2=5+20=25~. The normal just before the end for a 1 kg mass is ~8-25/5=3~ N. At the rim the particle leaves with components ~(4,-3)~ m/s from ~(3,4)~ m."]);
ask("Select the release rule","A particle reaches the physical end of a smooth cap while its calculated normal is positive. Which condition supplies the launch speed?",
  d,start(0,0,0),"Energy up to the rim","Decide whether the surface ends before the natural loss of contact.",
  "The surface still pushes immediately before the end. Setting that force to zero would change the event.",
  "Use conservation of mechanical energy up to the rim. The launch direction is tangent there.",["Zero reaction at the rim","Zero velocity at the rim","Energy up to the rim"]);
ask("Energy before an edge","A smooth dome has radius 5 m and ends at cosine 0.8. The squared speed at the top is 7.5. Take ~g=10~. Find the squared speed at the rim.",
  d,start(4,0,0),"55/2","The vertical fall is one metre.",
  "~v^2=7.5+2(10)(1)=27.5~.",
  "The natural release cosine would be ~(2+0.15)/3<0.8~, so the rim is reached first.");
ask("Last supported force","A 1 kg particle reaches a rim at cosine 0.8 from the upward vertical. The radius is 5 m and the squared rim speed is 35. With ~g=10~, find the normal in N just before the rim.",
  d,start(8,1,0),1,"Use the inward component of weight minus the support force.",
  "~8-N=35/5=7~.",
  "Hence ~N=1~ N, positive just before the surface ends.");
ask("Target below the rim","A particle leaves a cap from ~(3,4)~ m with velocity ~(4,-3)~ m/s. Find the x coordinate in metres at which it first reaches ~y=1.25~ m. Take ~g=10~.",
  d,start(12,0,1),5,"Solve ~4-3t-5t^2=1.25~.",
  "The roots are ~t=0.5~ s and ~t=-1.1~ s. Only 0.5 s belongs to the flight.",
  "Then ~x=3+4(0.5)=5~ m.");
ask("Find impact speed squared","A particle leaves a cap at height 8 m above the landing level with squared speed 70. Use ~g=10~. Find its squared speed at that level.",
  d,start(16,1,1),230,"Only gravity does work after the edge.",
  "A fall of 8 m adds ~2(10)(8)=160~ to speed squared.",
  "The squared impact speed is ~70+160=230~.");

section("Cut the string at the top",undefined,12,[21,22,24,26],
  "A particle rises round the right side of a vertical circle and passes the top moving to the left. If its string is cut there, the initial vertical speed for flight is zero. With the origin still at the centre, ~x=-vt~ and ~y=r-gt^2/2~. For landing at bottom level the fall is a full diameter. Check the original string could carry the particle to the cut point.",
  ["Cross a marked line","A particle on a 4 m string has squared speed 200 at the bottom. At the top its squared speed is ~200-160=40~ and the limiting tension is zero. If released there, it crosses centre height after ~\\sqrt{8/10}~ s. Its horizontal displacement is ~-\\sqrt{40}\\sqrt{8/10}=-4\\sqrt2~ m."]);
ask("Choose the tangent at the top","A particle moving anticlockwise from the bottom along the right side of a circle is released at the top. Which direction is the velocity at release?",
  e,start(0,0,0),"Horizontal to the left","At the top the radius points up.",
  "The tangent is horizontal. Anticlockwise motion there is towards decreasing x.",
  "Thus the velocity is horizontal to the left.",["Horizontal to the left","Horizontal to the right","Straight down"]);
ask("Reach the planned cut","A string of length 5 m carries a particle with squared speed 250 at the bottom. Use ~g=10~. Find its squared speed at the top.",
  e,start(4,0,0),50,"The rise is 10 m.",
  "~v^2=250-2(10)(10)=50~.",
  "This equals ~gr~, so the top is just attainable with non-negative tension.");
ask("Time to the bottom level","A string of length 10 m is cut at the top of a vertical circle. Take ~g=10~ and assume horizontal release. After how many seconds does the particle reach the level of the original lowest point?",
  e,start(10,1,1),2,"Use a fall of 20 m.",
  "~5t^2=20~.",
  "The positive root is ~t=2~ s.");
ask("Keep the horizontal sign","At the top of a 5 m circle the string is cut. Velocity is 10 m/s to the left. With ~g=10~, give the coordinates in metres relative to the centre after 1 s.",
  e,start(12,1,0),[-10,0],"The initial position is ~(0,5)~ m.",
  "~x=-10(1)=-10~ and ~y=5-5(1)^2=0~.",
  "The particle crosses centre height 10 m to the left of the centre.","ordered");
ask("A limiting launch distance","A particle is cut free at the top of a 5 m circle with squared speed 50. Find the horizontal distance in metres to the point where it reaches bottom level, taking ~g=10~.",
  e,start(16,0,0),10,"Combine the horizontal speed with the positive fall time.",
  "The fall is 10 m, so ~t=\\sqrt2~ s.",
  "Distance is ~\\sqrt{50}\\sqrt2=10~ m. The signed displacement would be negative.");
ask("A cut before the top","A particle is cut free while rising at the rightmost point of a vertical circle. Its speed there is 8 m/s. Use ~g=10~. Find the additional height in metres before it stops rising.",
  e,start(3,1,0),"16/5","At that point the velocity is vertical.",
  "~0=8^2-2(10)h~.",
  "Thus ~h=64/20=16/5~ m.");
ask("Reconstruct the top speed","A particle is released horizontally to the left at the top of a 10 m circle and lands at bottom level 24 m left of the centre. Take ~g=10~. Find the release speed in m/s.",
  e,start(8,0,1),12,"The vertical fall determines the flight time independently.",
  "From ~20=5t^2~, the positive time is 2 s.",
  "The speed is ~24/2=12~ m/s. Its square exceeds ~gr=100~, so the original string could be taut at the top.");

section("Exit · hand over the state",undefined,7,[28,29,30],
  "Name the event that ends circular motion. Determine the position and tangent velocity at that instant. Set a new clock and solve only until the first later boundary. Keep axes and the height reference unchanged unless you explicitly translate the coordinates.",
  ["Rule out an earlier landing","A particle leaves ~(2,3)~ m with velocity ~(6,2)~ m/s. With ~g=10~, solving ~0=3+2t-5t^2~ gives ~t=1~ or ~t=-3/5~. Only 1 s follows release. The landing abscissa is ~2+6=8~ m. The horizontal travel after release is 6 m."]);
ask("Exit · release components","A particle moves upwards through ~(3,-4)~ m on a circle centred at the origin. It leaves with speed 10 m/s. Give its horizontal and vertical velocity components in m/s.",
  a,start(4,1,1),[8,6],"Rotate the radius anticlockwise to find the tangent.",
  "The unit tangent is ~(4/5,3/5)~.",
  "Multiplication by 10 gives ~(8,6)~ m/s.","ordered");
ask("Exit · time to the apex","A string goes slack on the ascent when the particle has upward velocity 6 m/s. Take ~g=10~. Find the time in seconds to the highest point of free flight.",
  b,start(10,0,0),"3/5","Set the vertical velocity to zero.",
  "~0=6-10t~ gives ~t=3/5~ s.",
  "This comes before full length returns at ~4(6)/10~ s.");
ask("Exit · distinguish distance and position","A particle starts partway down a short circular track and leaves its outer rim from ~(4,3)~ m with velocity ~(3,-4)~ m/s. Use ~g=10~. Give its horizontal displacement and its x coordinate in metres after 0.4 s.",
  d,start(14,0,0),["6/5","26/5"],"Horizontal velocity remains constant.",
  "The displacement is ~3(0.4)=1.2~ m.",
  "The coordinate is ~4+1.2=5.2~ m. The height is still positive, so the landing has not yet occurred.","ordered");

export const fmFlightDeck=assemble(advancedLessons.find(l=>l.id==="fmFlight")!,groups,cards,{model:a,seed:start(0,0,0)},{
  hook:"A particle loses contact with a curved guide. Which parts of its motion change at that instant and which stay continuous?",
  objective:"Transfer a position and tangent velocity from a circular path to free flight and calculate a physically valid later event.",
  success:"I can distinguish a cut, an edge and a natural loss of contact, then use the correct clock and coordinate origin.",
  codes:"9231 Further Mechanics · Circular motion · 3.3",
  homework:"A particle moving on the outside of a smooth dome of radius 5 m reaches a rim at cosine 0.8 from the upward vertical. Its speed at the top was 3 m/s. Take g = 10 metres per second squared. Verify that the rim is reached before natural release. Find the release position and velocity relative to the centre. Find the first time and horizontal coordinate at centre height after release.",
  examples,notes:[
    ["Continuity","With no impulse the position and tangent velocity are unchanged at release."],
    ["Clock","Start flight time at the release event."],
    ["Signs","Check the direction of travel before choosing tangent components."],
    ["Coordinates","Add the release position to the displacement during flight."],
    ["Validity","Stop the free-flight model at the first new constraint."]
  ]
});
