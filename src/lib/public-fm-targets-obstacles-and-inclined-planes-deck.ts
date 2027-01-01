import {advancedLessons} from "./public-advanced-lessons";
import type {FMFlightTargetsModel} from "./public-fm-targets-obstacles-and-inclined-planes-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<FMFlightTargetsModel>();
const a="fmFlightTargetsWall",b="fmFlightTargetsRoof",c="fmFlightTargetsSpeed",d="fmFlightTargetsPlane",e="fmFlightTargetsAngles";
const start=(...v:number[])=>[...v,0];

section("Decide what counts as clearance",undefined,10,[1,2,4],
  "Use a horizontal x axis and measure y upwards from level ground. Treat the projectile as a particle, ignore air resistance and use ~g=10~ metres per second squared. For height h at release and positive horizontal speed ~u_x~, write ~y=h+(u_y/u_x)x-5x^2/u_x^2~. At a wall at ~x=d~ of height W, test ~G=y(d)-W~. A positive gap means clearance, zero means contact at the top, and a negative gap predicts a collision if the wall is reached in flight.",
  ["A ball at a garden screen","A ball leaves a platform 2 m high with components ~(10,15)~ m/s. At ~x=10~ m, ~t=1~ s, so ~y=2+15-5=12~ m. The ball clears an 11 m screen by 1 m. If the screen is raised to 12 m the ball touches the top. Beyond that contact the original flight equations alone cannot predict the motion."]);
ask("A boundary case","A particle passes the vertical line of a wall at exactly the height of its top edge. Which statement applies if the edge belongs to the wall?",
  a,start(0,0,0),"It touches the edge","Compare the signed gap with zero.",
  "The gap equals zero at the edge.",
  "The path meets the wall at the top. Strict clearance would require a positive gap.",["It passes strictly above the edge","It touches the edge","It passes below the edge"]);
ask("Compare a shot with a narrow screen","A ball starts at height 2 m with launch components ~(10,15)~ m/s. With ~g=10~, how many metres above an 11 m screen is the ball at ~x=10~ m?",
  a,start(4,0,0),1,"Use the time to the screen.",
  "The time is ~10/10=1~ s, so the height is ~2+15-5=12~ m.",
  "Subtract the top height to obtain a gap of 1 m.");
ask("Move the wall","A projectile follows ~y=2+1.5x-x^2/20~ above ground. A wall at ~x=16~ m is 12 m high. Find the signed gap in metres, taking above as positive.",
  a,start(7,1,1),"6/5","Evaluate the path at the wall before subtracting the wall height.",
  "~y(16)=2+24-256/20=13.2~ m.",
  "Thus ~G=13.2-12=1.2=6/5~ m.");
ask("The plotted curve continues","A ball follows ~y=2+1.5x-x^2/20~ before striking a solid screen at ~x=10~ m whose top is 13 m high. At what height in metres does the first impact occur?",
  a,start(10,0,1),12,"The impact point can be below the top of a vertical screen.",
  "The path gives ~y(10)=2+15-5=12~ m.",
  "Since ~0<12<13~, the ball meets the face at height 12 m. The free parabola beyond this point is only a prediction without the screen.");
ask("The floor comes first","In a hall a ball follows ~y=3+x-x^2/4~ above a solid floor. A wall is 8 m from release. Find the horizontal distance in metres to the first contact with either boundary.",
  a,start(16,1,0),6,"Compare the positive ground root with the wall position.",
  "~12+4x-x^2=0~ gives ~x=6~ or ~x=-2~ m.",
  "The ball reaches the floor at 6 m before it can reach the wall. The negative root is before release.");

section("Look across the whole obstacle",undefined,10,[6,7,9,10],
  "A flat roof occupies an interval ~a\\le x\\le b~ at height W. Over that interval the gap is a downward-opening quadratic. Its minimum is at one of the endpoints, so test both. A positive gap at the near edge alone is insufficient. If the path first meets the roof between its edges, stop at the earliest admissible root of ~y=W~.",
  ["A wide storage shed","The path is ~y=2+1.5x-x^2/20~ and the shed roof is 10 m high from 8 to 24 m. The predicted heights are 10.8 and 9.2 m. The ball clears the front but must hit the roof. Solving ~x^2-30x+160=0~ gives ~x=15\\pm\\sqrt{65}~. The smaller root lies before 8 m. Contact is at ~15+\\sqrt{65}~ m."]);
ask("Which two checks suffice?","A particle follows a downward-opening parabolic path over a horizontal rectangular roof. The entire roof interval is inside the predicted flight. Which heights suffice to prove strict clearance?",
  b,start(0,0,0),"The heights at both edges","Locate the minimum of a concave quadratic on a closed interval.",
  "A concave quadratic can have an interior maximum. Its minimum is at an endpoint.",
  "Strictly positive gaps at both edges imply a strictly positive gap throughout.",["Only the height at the apex","Only the height at the front edge","The heights at both edges"]);
ask("Near and far gaps","A roof 10 m high occupies ~8\\le x\\le24~ m. For ~y=2+1.5x-x^2/20~, give the predicted signed gaps in metres at the near and far edges in that order, ignoring any collision.",
  b,start(4,0,0),["4/5","-4/5"],"Evaluate both endpoints using the same reference level.",
  "The heights are ~2+12-64/20=10.8~ and ~2+36-576/20=9.2~ m.",
  "Subtracting 10 gives ~4/5~ and ~-4/5~ m. The far value is hypothetical because contact has already occurred.","ordered");
ask("Shorten the roof","A flat roof from ~x=8~ to ~x=20~ m is 10 m high. The trajectory is ~y=2+1.5x-x^2/20~. Find the minimum vertical gap over the roof in metres.",
  b,start(7,1,0),"4/5","Compare the heights at 8 and 20 m.",
  "~y(8)=10.8~ and ~y(20)=12~ m. The lesser value is 10.8 m.",
  "The minimum gap is ~10.8-10=4/5~ m, at the front.");
ask("Lower the longer roof","A roof 9 m high extends from 8 to 24 m along the horizontal axis. A ball has path ~y=2+1.5x-x^2/20~. How far in metres can the roof be raised before first touching the path?",
  b,start(12,0,1),"1/5","Use the smaller endpoint height.",
  "The predicted heights are 10.8 m and 9.2 m.",
  "The limiting roof height is 9.2 m, hence the permitted rise up to contact is ~9.2-9=1/5~ m.");
ask("Which root lies on the roof?","A roof 7.5 m high starts at ~x=12~ m and ends at ~x=36~ m. A shot follows ~y=x-x^2/40~. Find the horizontal coordinate in metres of its first contact with the roof.",
  b,start(16,1,1),30,"Keep only a root on the roof interval.",
  "The path exceeds 7.5 m at 12 m. Solving ~x^2-40x+300=0~ gives ~x=10~ or ~30~ m.",
  "The lower root is below 12 m. The first contact on the roof is at 30 m.");

section("A fixed launch angle",undefined,11,[11,12,14,15],
  "Put ~k=\\tan\\theta~ and write ~y(d)=h+dk-gd^2(1+k^2)/(2u^2)~. To reach at least height W, the initial ray must satisfy ~h+dk>W~. Then ~u^2\\ge gd^2(1+k^2)/(2(h+dk-W))~. If contact is forbidden, use a strict inequality. The equality speed is then a lower bound that cannot itself be used.",
  ["Find the limiting squared speed","Launch at ~45^\\circ~ from height 2 m towards a wall at 24 m of height 8 m. The ray height is 26 m. The permitted drop is 18 m. Thus ~u^2\\ge10(24^2)/18=320~ to reach the top or higher. The threshold speed is ~8\\sqrt5~ m/s. To clear without touching requires ~u>8\\sqrt5~."]);
ask("Available vertical drop","A projectile starts at height 2 m at ~45^\\circ~. The top of a wall 24 m away is 8 m above ground. What vertical drop in metres from the initial ray brings the particle exactly to the top?",
  c,start(0,0,0),18,"Use the height of the straight ray at the wall.",
  "Its height there is ~2+24\\tan45^\\circ=26~ m.",
  "The drop is ~26-8=18~ m.");
ask("A taller barrier at the threshold","At ~45^\\circ~ launch from a height of 2 m, the squared speed is 320. For ~g=10~, find the signed gap in metres at a 9 m wall 24 m away.",
  c,start(4,0,1),-1,"Use ~y=2+x-10x^2/u^2~.",
  "At 24 m the height is ~26-5760/320=8~ m.",
  "The signed gap is ~8-9=-1~ m. The wall intercepts the ball below the top.");
ask("Increase the available speed","A ball leaves a 2 m platform at 20 m/s and ~45^\\circ~. With ~g=10~, calculate its clearance in metres over a 9 m wall at 24 m.",
  c,start(8,1,1),"13/5","The squared speed is 400.",
  "~y=26-5760/400=11.6~ m.",
  "The gap is ~11.6-9=2.6=13/5~ m.");
ask("Equality is forbidden","At a fixed angle a wall is touched when ~u^2=320~ and cleared for ~u^2>320~. Which statement holds if speed can take any positive real value and touching is forbidden?",
  c,start(11,0,0),"There is a lower bound but no least allowed speed","Decide whether equality is included.",
  "Allowed speeds satisfy ~u>\\sqrt{320}~.",
  "Any permitted speed can be reduced towards the bound while remaining above it. The bound itself is excluded.",["There is a lower bound but no least allowed speed","The touching speed is permitted","Every positive speed works"]);
ask("Work backwards from a safety margin","At ~45^\\circ~ from a 2 m platform a ball must pass at least 2 m above an 8 m wall 24 m away. Use ~g=10~. Find the least squared speed.",
  c,start(16,1,0),360,"Use 10 m as the required height at the wall.",
  "~26-5760/u^2\\ge10~ requires ~5760/u^2\\le16~.",
  "Thus ~u^2\\ge360~. Equality gives the specified margin and is allowed.");

section("Meet an inclined plane",undefined,10,[16,17,19],
  "A plane through release has equation ~y=mx~. For launch components ~u_x,u_y~, the vertical gap is ~y-mx=t(u_y-mu_x-gt/2)~. First require ~u_y>mu_x~ for the particle to rise clear of the plane. The later intersection is at ~T=2(u_y-mu_x)/g~. Horizontal travel is ~u_xT~. Distance measured along the plane is ~u_xT\\sqrt{1+m^2}~.",
  ["A landing above release","For components ~(10,15)~ m/s and plane ~y=x/4~, the gap is ~t(12.5-5t)~. It is positive for ~0<t<2.5~. At landing, ~x=25~ and ~y=25/4~ m. The distance up the incline is ~\\sqrt{25^2+(25/4)^2}=25\\sqrt{17}/4~ m."]);
ask("Reject the starting root","A ball leaves a plane ~y=x/4~ at the origin with components ~(10,15)~ m/s. With ~g=10~, find the time in seconds of the next intersection.",
  d,start(0,0,0),"5/2","Subtract the plane height at the same x.",
  "~15t-5t^2=10t/4~ gives ~t(12.5-5t)=0~.",
  "The root zero is release. The other root is ~5/2~ s.");
ask("A steeper landing","A shot from the origin has components ~(10,15)~ m/s. With ~g=10~, give the horizontal coordinate and height in metres of landing on ~y=x/2~.",
  d,start(5,1,0),[20,10],"Look for the later root of the gap equation.",
  "~15t-5t^2=5t~ gives ~t=2~ s after release.",
  "Thus ~x=10(2)=20~ and ~y=x/2=10~ m.","ordered");
ask("What is the initial separation rate?","A ball leaves an incline of gradient ~1/4~ at velocity ~(10,20)~ m/s. Find the initial rate of increase of its vertical gap above the incline in m/s.",
  d,start(8,0,1),"35/2","Account for the height gained by the plane as x increases.",
  "The vertical gap is ~y-x/4~.",
  "Its initial rate is ~20-10/4=35/2~ m/s.");
ask("Squared distance along the plane","A ball with initial components ~(10,20)~ m/s leaves the origin on ~y=x/2~. With ~g=10~, find the square of the distance from launch to landing along the incline, in square metres.",
  d,start(12,1,1),1125,"Use both coordinates of the later intersection.",
  "The gap vanishes again at ~t=(20-5)/5=3~ s. The landing point is ~(30,15)~ m.",
  "Distance squared is ~30^2+15^2=1125~.");
ask("A launch tangent to the ground","The plane through launch is ~y=x/2~. The initial velocity is ~(10,5)~ m/s and ~g=10~. How many strictly positive times satisfy the free-flight intersection equation?",
  d,start(16,1,0),0,"Compare the launch slope with the plane slope.",
  "The vertical gap is ~5t-5t^2-10t/2=-5t^2~.",
  "Its only zero is release. The particle never rises clear and there is no later free-flight root.");

section("Change direction at fixed speed",undefined,12,[21,22,24,26],
  "A wall of height W stands a horizontal distance D from release at ground level. For fixed speed u, set ~a=gD^2/(2u^2)~ and ~k=\\tan\\theta~. The condition ~Dk-a(1+k^2)>W~ becomes ~ak^2-Dk+(W+a)<0~. For two distinct real roots the permitted slopes lie strictly between them. Check any additional launch restrictions.",
  ["A window of allowed angles","A 20 m/s shot must clear a 10 m barrier at 20 m. Then ~a=5~, so ~5k^2-20k+15<0~ gives ~(k-1)(k-3)<0~. Thus ~1<k<3~. The endpoints touch the barrier. At ~k=2~ the height is 15 m, safely above the top."]);
ask("Find the boundary slopes","A 20 m/s launch from the origin must clear a 10 m wall at 20 m. For ~g=10~, give the two limiting tangents of elevation in increasing order.",
  e,start(0,0,0),[1,3],"Set height equal to the wall height for the boundary.",
  "~20k-5(1+k^2)=10~ gives ~k^2-4k+3=0~.",
  "The limiting slopes are 1 and 3. Neither clears the wall strictly.","ordered");
ask("Select a safe slope","A wall requires ~1<\\tan\\theta<3~ for strict clearance. Which launch slope from the list is allowed?",
  e,start(4,1,0),"2","Check the endpoints carefully.",
  "A strict inequality excludes both 1 and 3.",
  "The slope 2 lies strictly inside the interval.",["1","2","3"]);
ask("Measure the spare height","A shot from the ground at 20 m/s has initial slope 2. A 12 m wall is 20 m away. With ~g=10~, how far in metres above the top does the projectile pass?",
  e,start(6,1,1),3,"Evaluate the slope form of the trajectory.",
  "~y=20(2)-5(1+4)=15~ m.",
  "The gap is ~15-12=3~ m.");
ask("A poor angle","From the ground a projectile starts at 20 m/s with initial slope 1. Use ~g=10~. How far below the top of a 12 m wall 20 m away does it strike, in metres?",
  e,start(10,0,1),2,"The question asks for a positive shortfall.",
  "The predicted height is ~20-5(1+1)=10~ m.",
  "The impact is ~12-10=2~ m below the top.");
ask("Best height at this one wall","At a particular wall the predicted height in metres is ~20k-5(1+k^2)~, where k is the positive launch slope. Find its maximum value in metres.",
  e,start(12,1,0),15,"Complete the square in k.",
  "The height is ~15-5(k-2)^2~.",
  "This is at most 15 m, with equality at ~k=2~.");
ask("Width of the admissible interval","Strict clearance at a barrier requires ~k^2-4k+3<0~. The equipment also imposes ~k\\le5/2~. Find the difference between the upper and lower bounds of the resulting slope interval.",
  e,start(14,1,1),"3/2","Intersect the two restrictions.",
  "The first condition gives ~1<k<3~. With the equipment limit this becomes ~1<k\\le5/2~.",
  "The width is ~5/2-1=3/2~. The lower endpoint is excluded.");
ask("A fixed direction that cannot work","A wall is 12 m high at 20 m horizontally from a ground launch. The launcher has fixed slope ~3/5~. How many finite positive speeds allow the ball to reach at least the top height at this wall?",
  e,start(16,0,0),0,"Compare the initial straight ray with the top.",
  "The initial ray reaches height ~20(3/5)=12~ m at the wall.",
  "Every finite speed gives a positive flight time and a positive gravitational drop. No finite speed works.");

section("Exit · state the first event",undefined,7,[28,29,30],
  "Write the height of the obstacle in the same coordinates as the projectile. Solve for the gap and keep only physically valid roots. Check whether equality is allowed and whether a prior impact prevents you reaching the proposed point.",
  ["Stop at the first obstacle","For ~y=2x-x^2/10~, a roof of height 8 m occupies ~6\\le x\\le16~. At the near edge the height is 8.4 m. The roof equation gives ~x=10\\pm2\\sqrt5~ m. Only the larger root lies over the roof. The later ground root 20 m belongs to the uninterrupted parabola and is beyond the first impact."]);
ask("Exit · width matters","A roof of height 9 m spans ~8\\le x\\le20~. A ball has path ~y=2+1.5x-x^2/20~. Find the least vertical clearance in metres.",
  b,start(12,1,1),"9/5","A downward-opening quadratic has its minimum at an endpoint on this interval.",
  "The heights at the ends are 10.8 and 12 m.",
  "The smaller gap is ~10.8-9=9/5~ m.");
ask("Exit · threshold at a new distance","From a height of 2 m a projectile at ~45^\\circ~ must reach at least 7 m above the floor at ~x=20~ m. With ~g=10~, find the least squared speed.",
  c,start(9,0,0),"800/3","The initial straight line rises to 22 m at the target.",
  "The gravitational drop is at most ~22-7=15~ m.",
  "~4000/u^2\\le15~ gives ~u^2\\ge800/3~. Equality is included.");
ask("Exit · landing on an incline","A shot leaves the origin with components ~(10,20)~ m/s above the plane ~y=x/4~. Take ~g=10~. Give x and y in metres at the next intersection.",
  d,start(16,0,1),[35,"35/4"],"Remove the root for launch.",
  "~20t-5t^2=10t/4~ gives the later time ~t=7/2~ s.",
  "Hence ~x=35~ and ~y=35/4~ m.","ordered");

export const fmFlightTargetsDeck=assemble(advancedLessons.find(l=>l.id==="fmFlightTargets")!,groups,cards,{model:a,seed:start(0,0,0)},{
  hook:"A ball passes above the front of a roof. What else must be checked before it is safe to predict that it reaches the ground beyond?",
  objective:"Test strict and limiting clearance, find a speed or direction restriction and locate a first landing on an incline.",
  success:"I can identify the first contact, explain the role of equality and distinguish distance along a slope from horizontal travel.",
  codes:"9231 Further Mechanics · Motion of a projectile · 3.1",
  homework:"From height 3 m a ball starts with components 10 m/s horizontally and 15 m/s upwards. Take g = 10 metres per second squared. Check clearance over a 10 m flat roof spanning 6 to 24 m and find the least gap. With the roof removed, find the first positive intersection with the plane y = x/2. Determine the minimum speed at a fixed launch angle of 45 degrees to reach at least 11 m at x = 20 m from the same starting point.",
  examples,notes:[
    ["Gap","A positive vertical gap means the projectile is above the surface."],
    ["Edges","A flat roof needs checks at both ends of the horizontal interval."],
    ["Speed","An equality threshold can be excluded by a strict clearance condition."],
    ["Incline","Intersect the path and the plane at the same horizontal coordinate."],
    ["Domain","Stop at the earliest admissible contact."]
  ]
});
