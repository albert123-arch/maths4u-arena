import {advancedLessons} from "./public-advanced-lessons";
import type {FMFlightEventsModel} from "./public-fm-time-of-flight-range-and-maximum-height-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<FMFlightEventsModel>();
const a="fmFlightEventsReturn",b="fmFlightEventsRise",c="fmFlightEventsExchange",d="fmFlightEventsFloor",e="fmFlightEventsCross";
const start=(...v:number[])=>[...v,0];

section("A second crossing of the launch level",undefined,10,[1,2,4],
  "Launch with horizontal component ~u_x>0~ and upward component ~u_y>0~. Measure displacement from release. Neglect air resistance and use ~g=10~ metres per second squared unless stated otherwise. For a return to the same level, ~0=u_yt-gt^2/2=t(u_y-gt/2)~. The root zero marks launch. The later root gives ~T=2u_y/g~ and the horizontal range is ~R=u_xT~.",
  ["A throw across a level pitch","A ball leaves the ground at 14 m/s horizontally and 9 m/s upwards. It returns to ground when ~9t-5t^2=0~. Discard the launch time and use ~t=9/5~ s. The range is ~14(9/5)=126/5~ m. Substituting ~9/5~ into the height equation gives zero."]);
ask("Interpret a factored equation","For a shot from level ground the height is ~y=t(10-5t)~. Which event is represented by the factor t being zero?",
  a,start(0,0,0),"Release","Compare the two roots with the direction of motion.",
  "The roots are 0 and 2 s. At zero the initial upward component is 10 m/s.",
  "That is the instant of release. The positive root gives the landing.",["Release","The highest point","The first landing after launch"]);
ask("Time from a vertical component","A ball leaves level ground at 12 m/s horizontally and 10 m/s upwards. Take ~g=10~. After how many seconds is it first back on the ground?",
  a,start(4,0,0),2,"Use the non-zero root of the vertical equation.",
  "~0=10t-5t^2=5t(2-t)~.",
  "The later root gives ~T=2~ s.");
ask("Range after a horizontal change","A ball is launched over level ground at 18 m/s horizontally and 10 m/s upwards. Take ~g=10~. Find its horizontal range in metres.",
  a,start(7,1,0),36,"The vertical component controls the flight time.",
  "~T=2(10)/10=2~ s.",
  "~R=18(2)=36~ m.");
ask("Infer the launch component","A ground-to-ground flight lasts exactly 3 s. For ~g=10~, determine its initial upward component in m/s.",
  a,start(12,0,1),15,"Set the vertical displacement at 3 s to zero.",
  "~0=3u_y-5(3^2)~ gives ~3u_y=45~.",
  "Hence ~u_y=15~ m/s.");
ask("Compare two clocks","A shot travels 54 m horizontally over flat ground at constant horizontal speed 18 m/s. Give its total flight time and time to the apex in seconds, in that order.",
  a,start(16,1,1),[3,"3/2"],"On level ground the apex is halfway through the flight.",
  "~T=54/18=3~ s.",
  "At the apex ~v_y=0~, so ~t=u_y/g=T/2=3/2~ s.","ordered");

section("Rise above release and height above ground",undefined,10,[6,7,9,10],
  "For an upward launch the apex satisfies ~0=u_y-gt~. Substituting ~t_p=u_y/g~ into the height equation gives ~H=h+u_y^2/(2g)~ where h is the starting height. The rise is ~H-h~. For a horizontal or downward launch the greatest height during free flight is the initial height.",
  ["Compare two launch platforms","Two balls start at 6 m/s upwards from heights 1 m and 4 m. Each peaks at ~t=6/10=0.6~ s after its own release and rises ~36/20=1.8~ m. The two peak heights above ground are 2.8 and 5.8 m. The higher platform adds no extra rise."]);
ask("Peak time without a landing time","A particle is launched from the ground at 10 m/s upwards and 10 m/s horizontally. With ~g=10~, when in seconds does it reach its greatest height?",
  b,start(0,0,0),1,"Set the vertical velocity to zero.",
  "~10-10t=0~ gives ~t=1~ s.",
  "Gravity then makes the vertical velocity negative, confirming a maximum.");
ask("Raised starting point","A projectile starts 10 m above the ground with upward component 10 m/s. Take ~g=10~. What is its greatest height above the ground in metres?",
  b,start(4,1,0),15,"Add the initial height to the rise.",
  "The rise is ~10^2/(2\\times10)=5~ m.",
  "The peak height is ~10+5=15~ m.");
ask("Recover the upward speed","A ball gains exactly 20 m in height after release. With ~g=10~, find its initial upward speed in m/s.",
  b,start(8,0,1),20,"At the top the vertical component vanishes.",
  "~u_y^2=2(10)(20)=400~.",
  "The initial component is upwards, so ~u_y=20~ m/s.");
ask("Coordinates of the highest point","A ball starts at height 10 m with initial velocity ~(10,20)~ m/s. Take ~g=10~ and measure x horizontally from the launch vertical. Give the x coordinate and height of its highest point in metres.",
  b,start(10,1,1),[20,30],"Find the time of zero vertical velocity before using either coordinate.",
  "The peak time is ~20/10=2~ s. Thus ~x=10(2)=20~ m.",
  "~H=10+20^2/20=30~ m.","ordered");
ask("A peak before release?","A ball is fired from 13 m above the ground at 4 m/s downwards with a horizontal component. What is its maximum height above the ground in metres during the flight, including release?",
  b,start(14,0,0),13,"Consider the sign of the vertical velocity for all non-negative times.",
  "~v_y=-4-10t~ is negative throughout the flight.",
  "The ball descends immediately. Its maximum height is its initial height of 13 m.");

section("Equal ranges with different paths",undefined,11,[11,12,14,15],
  "For speed u at angle ~\\theta~ above the horizontal, the range on level ground is ~R=2u^2\\sin\\theta\\cos\\theta/g=u^2\\sin(2\\theta)/g~. Swapping the two positive components preserves their product and the range. The larger vertical component gives the greater height. At fixed speed the largest range occurs when ~\\sin(2\\theta)=1~, so ~\\theta=45^\\circ~.",
  ["One speed and two angles","A 25 m/s launch has either ~(24,7)~ or ~(7,24)~ m/s as its components. On level ground both give ~R=2(24)(7)/10=33.6~ m. The flight times are 1.4 and 4.8 s and the rises are 2.45 and 28.8 m. The steeper path spends longer in the air."]);
ask("Baseline range","A projectile leaves the ground with velocity ~(16,12)~ m/s. Using ~g=10~, find its range on level ground in metres.",
  c,start(0,0,0),"192/5","Use the product of the two components.",
  "~T=24/10=12/5~ s.",
  "~R=16(12/5)=192/5~ m.");
ask("What survives a swap?","A player exchanges the two unequal positive velocity components of a throw and keeps the launch and landing at the same height. Which quantity is unchanged?",
  c,start(4,1,0),"Horizontal range","Compare a sum, a product and a single component.",
  "The product ~u_xu_y~ stays fixed, so ~2u_xu_y/g~ stays fixed.",
  "The flight time and rise depend on the upward component alone and both change.",["Flight time","Horizontal range","Maximum rise"]);
ask("Find the extra flight time","Two ground launches have components ~(16,12)~ and ~(12,16)~ m/s. Use ~g=10~. By how many seconds does the second flight last longer?",
  c,start(8,1,0),"4/5","Subtract the two return times.",
  "The times are ~24/10~ and ~32/10~ s.",
  "The difference is ~8/10=4/5~ s.");
ask("Double both components","A level-ground throw has both initial velocity components doubled. Give the factor by which its range is multiplied, with gravity unchanged.",
  c,start(12,0,1),4,"Express range in terms of horizontal and upward components.",
  "The horizontal speed doubles. The flight time also doubles because it is proportional to the upward component.",
  "The range factor is ~2\\times2=4~.");
ask("Best range for a fixed speed","A ball leaves level ground at 40 m/s and lands back on it. Take ~g=10~. Give the maximum possible range in metres and the angle above horizontal in degrees that achieves it.",
  c,start(16,1,1),[160,45],"Maximise ~\\sin(2\\theta)~ over upward forward launches.",
  "The sine attains 1 at ~2\\theta=90^\\circ~.",
  "The best range is ~40^2/10=160~ m, at ~45^\\circ~.","ordered");

section("Landing below the launch",undefined,10,[16,17,19],
  "With ground as the zero of height, impact occurs when ~0=h+u_yt-gt^2/2~. For ~h>0~ one root is negative. The positive time is ~T=(u_y+\\sqrt{u_y^2+2gh})/g~. Keep the sign of the initial vertical component. The apex generally does not occur halfway through this flight.",
  ["A ramp directed downwards","A ramp ends 15 m above a yard. A ball leaves at 8 m/s horizontally and 10 m/s downwards. Solve ~15-10t-5t^2=0~ to get ~t=1~ or ~t=-3~ s. The positive root gives a horizontal distance of 8 m. The negative root belongs to a backward extension before release."]);
ask("Two roots, one landing","A ball starts 10 m above level ground with components ~(9,5)~ m/s. Take ~g=10~. Find the time in seconds to ground contact.",
  d,start(0,0,0),2,"Factor the equation for zero height.",
  "~10+5t-5t^2=-5(t-2)(t+1)~.",
  "The roots are −1 and 2. Only ~t=2~ s follows release.");
ask("Compare return and impact","A ball leaves a 10 m platform with velocity ~(9,5)~ m/s. Taking ~g=10~, give the later time at launch height and the time at ground level in seconds, in that order.",
  d,start(5,0,0),[1,2],"The first event requires zero displacement and the second requires zero height.",
  "~5t-5t^2=0~ has later root ~t=1~ s.",
  "~10+5t-5t^2=0~ has positive root ~t=2~ s. The ball continues after crossing the launch level.","ordered");
ask("A raised range","A ball leaves a 15 m platform with horizontal component 9 m/s and upward component 10 m/s. With ~g=10~, find the horizontal distance to impact on level ground in metres.",
  d,start(9,1,1),27,"Do not double the peak time for a lower landing.",
  "~15+10t-5t^2=-5(t-3)(t+1)~. Thus the physical time is 3 s.",
  "The range is ~9(3)=27~ m.");
ask("A missing initial height","A ball travels 18 m horizontally at 9 m/s before it reaches the floor. Its upward component at release was 6 m/s. Take ~g=10~. How high above the floor was it launched, in metres?",
  d,start(12,0,1),8,"Recover the time from the horizontal distance.",
  "The flight lasts ~18/9=2~ s.",
  "The floor condition is ~0=h+6(2)-5(2)^2~, so ~h=8~ m.");
ask("Solve a downward launch","A particle leaves a ledge 10 m above level ground at 9 m/s horizontally and 5 m/s downwards. With ~g=10~, find the horizontal distance in metres before the first landing.",
  d,start(16,1,0),9,"Use a negative upward component.",
  "~10-5t-5t^2=0~ gives ~t=1~ or ~t=-2~ s.",
  "The positive time gives ~9(1)=9~ m of horizontal travel.");

section("A sensor can trigger twice",undefined,12,[21,22,24,26],
  "At a chosen level solve ~h+u_yt-gt^2/2=Y~. Count only times between release and landing. For a level strictly between launch and peak on an upward flight there are two crossings, symmetric about the apex time. At the peak there is one repeated root. Above it there is no real crossing. A level below a raised release can have one valid descending crossing and a negative algebraic root.",
  ["Duration above a safety line","A ball leaves the ground with components ~(6,15)~ m/s. At height 10 m, ~5t^2-15t+10=0~ gives ~t=1~ and ~t=2~ s. It is strictly above that line for ~1<t<2~. This lasts 1 s and covers 6 m horizontally. The vertical velocities at the crossings are 5 and −5 m/s."]);
ask("Find both sensor times","A ground launch has upward component 20 m/s. With ~g=10~, give the first and second times in seconds at height 15 m.",
  e,start(0,0,0),[1,3],"Solve one quadratic and keep both valid roots.",
  "~20t-5t^2=15~ gives ~(t-1)(t-3)=0~.",
  "The flight lasts 4 s, so both 1 s and 3 s are valid.","ordered");
ask("Two gates at the same level","A projectile has initial components ~(20,20)~ m/s from the ground. With ~g=10~, give the two horizontal positions in metres where its height is 15 m, in increasing order.",
  e,start(4,0,1),[20,60],"Convert the two crossing times to distances.",
  "The equation ~20t-5t^2=15~ gives 1 and 3 s.",
  "Using ~x=20t~, the positions are 20 and 60 m.","ordered");
ask("Count distinct events","A ground launch has upward speed 20 m/s and ~g=10~. How many distinct instants during free flight have height 20 m?",
  e,start(8,1,0),1,"Compare this height with the maximum rise.",
  "~20t-5t^2=20~ simplifies to ~(t-2)^2=0~.",
  "A repeated root represents one instant, at the apex.");
ask("A sensor out of reach","A ball is projected from the ground with components ~(20,20)~ m/s. Take ~g=10~. By how many metres does its highest point fall short of a line 23 m above ground?",
  e,start(10,1,1),3,"Find the apex before solving any crossing equation.",
  "The greatest rise is ~20^2/20=20~ m.",
  "The shortfall is ~23-20=3~ m, so the line is never reached.");
ask("Split the time about the peak","A projectile is at the same height above its launch after 0.6 s and after 2.4 s. With constant downward acceleration, when in seconds does it reach the peak?",
  e,start(12,0,0),"3/2","The two roots for a fixed height are symmetric.",
  "The axis of symmetry is at their mean.",
  "~t_p=(0.6+2.4)/2=1.5~ s.");
ask("Infer two missing data","A ball launched from level ground crosses the same horizontal beam at 1 s and 4 s. For ~g=10~, give the initial upward speed in m/s and the beam height in metres.",
  e,start(14,0,1),[25,20],"The apex occurs halfway between the two triggers.",
  "The peak time is 2.5 s, so ~u_y=10(2.5)=25~ m/s.",
  "At 1 s the height is ~25-5=20~ m. At 4 s it is ~100-80=20~ m as required.","ordered");
ask("Count only the physical interval","A sensor is 5 m above the ground. A ball starts at height 15 m with upward component 5 m/s. For ~g=10~, when in seconds does it cross the sensor after launch?",
  e,start(16,0,0),2,"The sensor lies below the starting level.",
  "~15+5t-5t^2=5~ gives ~t=-1~ or ~t=2~ s.",
  "Only 2 s is in the actual flight. The vertical velocity then is negative.");

section("Exit · choose the correct level",undefined,7,[28,29,30],
  "Identify whether the event is a return, a landing, an apex or a crossing of another specified level. Choose the equation before substituting values. If there are two roots, explain the meaning of each. Keep time in seconds and range horizontal.",
  ["Recover the missing platform height","A ball with velocity ~(11,8)~ m/s travels 22 m horizontally before landing. This takes 2 s. The launch height satisfies ~0=h+8(2)-5(2)^2~, giving ~h=4~ m. Its apex is at 0.8 s and has height ~4+64/20=7.2~ m. Half the flight time would incorrectly give 1 s."]);
ask("Exit · range and rise","A projectile leaves level ground with components ~(12,15)~ m/s. Use ~g=10~. Give the range and greatest rise in metres, in that order.",
  a,start(12,0,1),[36,"45/4"],"Calculate the full flight time and the gain in height separately.",
  "~T=30/10=3~ s, so ~R=12(3)=36~ m.",
  "The rise is ~15^2/20=45/4~ m.","ordered");
ask("Exit · time after the apex","A ball leaves a platform 15 m high with upward speed 10 m/s. With ~g=10~, how many seconds elapse from its highest point until ground contact?",
  d,start(8,1,1),2,"Subtract the peak time from the total flight time.",
  "The peak occurs after 1 s. The equation ~15+10t-5t^2=0~ gives landing at 3 s.",
  "Hence the descent lasts ~3-1=2~ s.");
ask("Exit · width above a line","A launch from the ground has components ~(10,20)~ m/s. Take ~g=10~. How many metres of horizontal travel occur while the height is strictly above 15 m?",
  e,start(8,0,0),20,"Find the difference between the two crossing times.",
  "The crossings satisfy ~(t-1)(t-3)=0~, so the ball spends 2 s above the line.",
  "The horizontal distance is ~10(3-1)=20~ m.");

export const fmFlightEventsDeck=assemble(advancedLessons.find(l=>l.id==="fmFlightEvents")!,groups,cards,{model:a,seed:start(0,0,0)},{
  hook:"Can a lower shot land at exactly the same point as a higher one and arrive sooner?",
  objective:"Derive flight times, maximum height and horizontal range, then decide which roots represent physical events.",
  success:"I can distinguish a launch-level return from a landing and use two crossing times to recover unknown launch data.",
  codes:"9231 Further Mechanics · Motion of a projectile · 3.1",
  homework:"A ball starts 5 m above level ground with velocity components 14 m/s horizontally and 20 m/s upwards. Use g = 10 metres per second squared. Find the time and height of the peak. Find both times at height 20 m and the horizontal distance between those points. Find the exact time to ground contact and explain why doubling the peak time gives a different event.",
  examples,notes:[
    ["Peak","The vertical velocity is zero at the top of an upward flight."],
    ["Reference","Peak height includes the starting height. Rise counts only the gain."],
    ["Range","Multiply horizontal speed by the time to the specified landing level."],
    ["Symmetry","Exchanging positive components preserves range on equal levels."],
    ["Interval","Check every root against release time and first impact."]
  ]
});
