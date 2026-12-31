import {advancedLessons} from "./public-advanced-lessons";
import type {FMSuccessiveModel} from "./public-fm-successive-impacts-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<FMSuccessiveModel>();
const a="fmSuccessiveCatch",b="fmSuccessiveRace",c="fmSuccessiveReturn",d="fmSuccessiveRadii",e="fmSuccessiveLimit";
const start=(...v:number[])=>[...v,0];

section("Predict a meeting from a gap",undefined,10,[1,2,4],
  "Mark right as positive. Let A be to the left of B on a smooth horizontal line. Write g for the clear gap, the distance between the nearest surfaces. While velocities are constant the gap after t seconds is ~g+(v_B-v_A)t~. A positive gap can close only if ~v_A>v_B~. The delay is then ~g/(v_A-v_B)~. A delay is measured from the current state.",
  ["An overtaking collision","At time 3 s, particles A and B are at 1 and 13 m, moving right at 7 and 3 m/s. Their closing speed is 4 m/s, so the delay is ~12/4=3~ s. They meet at clock time 6 s. From A the position is ~1+7(3)=22~ m. From B it is ~13+3(3)=22~ m. A fixed wall could interrupt this prediction, so always check the other possible events."]);
ask("Time the catch","A and B start 15 m apart, A on the left. Their constant signed velocities are 8 and 3 m/s respectively, right positive. How many seconds pass before contact as particles?",
  a,start(0,0,0),3,"Write the gap after t seconds.",
  "The gap is ~15+(3-8)t=15-5t~ m.",
  "It reaches zero when ~t=15/5=3~ s.");
ask("Use signed approach speeds","Two particles A and B occupy positions ~-3~ m and 11 m. They move at 5 and ~-2~ m/s respectively. Find the time to impact in seconds and the coordinate of impact in metres.",
  a,start(3,0,1),[2,7],"The two particles approach in opposite directions.",
  "The gap is 14 m and closes at ~5-(-2)=7~ m/s. They meet after 2 s.",
  "The common position is ~-3+5(2)=7~ m, also ~11-2(2)=7~ m.","ordered");
ask("Decide if a gap closes","A lies left of B with positive clear gap. Both move freely. Which pair of right-positive velocities ~(v_A,v_B)~ in m/s gives a future impact?",
  a,start(4,1,0),"~(-4,-6)~","Look for positive ~v_A-v_B~.",
  "The closing speeds in the three cases are ~-2,2,0~ m/s.",
  "Only the second is positive. B travels left faster and reaches A.",["~(-6,-4)~","~(-4,-6)~","~(5,5)~"]);
ask("Read an absolute clock","At time 5 s two particles have a clear gap of 18 m closing at 6 m/s. At what clock time in seconds do they collide if undisturbed?",
  a,start(7,0,0),8,"Add the delay to the current reading.",
  "They need ~18/6=3~ s to meet.",
  "The clock then reads ~5+3=8~ s.");
ask("Update before predicting","Two particles start 20 m apart and move towards each other at 3 and 2 m/s. What is the gap in metres 1.5 s later?",
  a,start(11,1,1),"25/2","Calculate the distance closed by both particles.",
  "The closing speed is ~3+2=5~ m/s. In 1.5 s the separation decreases by 7.5 m.",
  "The gap is ~20-7.5=12.5=25/2~ m.");

section("Compare candidate events",undefined,10,[6,7,9,10],
  "Compute the waiting time for every possible pair contact and wall contact. Choose the earliest positive time and move every body to that instant. Update only the velocities affected by that impact. All previous forecasts then need checking. A tie involving three bodies would require extra information about simultaneous contact.",
  ["The wall intervenes","Particles A and B start at 0 and 6 m with velocities 6 and 2 m/s. A wall at 8 m has coefficient ~1/2~. Without the wall the catch takes ~6/4=1.5~ s. B reaches the wall in ~2/2=1~ s. A is then at 6 m and B rebounds at ~-1~ m/s. The new gap of 2 m closes at 7 m/s. They meet at time ~1+2/7=9/7~ s and position ~6+6(2/7)=54/7~ m."]);
ask("Compare two delays","A and B start at 0 and 9 m, moving right at 8 and 2 m/s. A wall is at 13 m. Ignoring any intervening impact, give the A–B delay then the B–wall delay in seconds.",
  b,start(0,0,0),["3/2",2],"Use a relative speed for one delay and B’s own speed for the other.",
  "The gap between particles closes at 6 m/s, giving ~9/6=3/2~ s.",
  "B alone would reach the wall in ~(13-9)/2=2~ s. The pair contact occurs first.","ordered");
ask("Identify the event to process","A and B start at 2 and 14 m, moving right at 7 and 3 m/s. A wall stands at 20 m. What happens first?",
  b,start(3,1,0),"B hits the wall","Compare the two positive candidate times.",
  "A would catch B in ~12/(7-3)=3~ s. B reaches the wall in ~6/3=2~ s.",
  "The wall impact is earlier. At that time A has only reached 16 m.",["B hits the wall","A catches B","Both contacts occur together"]);
ask("Move the unaffected particle","Particle B strikes a wall at coordinate 25 m at time 3 s. Particle A started at 4 m with velocity 5 m/s and has not yet collided. Find A’s position and the current gap between the particles in metres, in that order.",
  b,start(4,0,1),[19,6],"Update A for the same elapsed time.",
  "A reaches ~4+5(3)=19~ m. The wall impulse does not move A.",
  "At this instant the particle gap is ~25-19=6~ m.","ordered");
ask("Replace the old prediction","Immediately after a wall rebound B is at 18 m and moves at ~-3~ m/s. A is at 10 m with velocity 7 m/s. Find their meeting delay in seconds and meeting coordinate in metres.",
  b,start(8,1,1),["4/5","78/5"],"Use the post-rebound velocity.",
  "The gap of 8 m closes at ~7-(-3)=10~ m/s. The delay is ~4/5~ s.",
  "A reaches ~10+7(4/5)=78/5~ m, equal to ~18-3(4/5)~.","ordered");
ask("Find the boundary wall position","Particles A and B start at 0 and 8 m, travelling right at 7 and 3 m/s. At what wall coordinate in metres would B reach the wall exactly as A reaches B?",
  b,start(12,0,1),14,"Find the common position if the wall is absent.",
  "The free meeting delay is ~8/(7-3)=2~ s.",
  "B would then be at ~8+3(2)=14~ m. A wall there gives simultaneous contact, outside the separate-impact calculation.");

section("Carry one collision into the next",undefined,11,[11,12,14,15],
  "Neglect external impulses during a pair collision. Use the current signed incoming velocities in momentum and restitution. For the wall impulse on B alone use ~v_B=-e_w u_B~ with right positive. Keep A’s velocity unchanged during the wall impact. Include A’s displacement on both outward and return legs.",
  ["A moving target on the return leg","Equal particles A and B meet at coordinate 0. Before this contact their velocities are 8 and 0 m/s and pair restitution is ~1/2~. The sum of their exit velocities is 8 and the difference B minus A is 4. Thus A leaves at 2 and B at 6 m/s. B reaches a wall at 12 m after 2 s, while A reaches 4 m. Wall restitution ~1/3~ gives B velocity ~-2~ m/s. The gap is 8 m, closing at 4 m/s. They meet again after another 2 s at coordinate 8 m, 4 s after the first collision."]);
ask("Determine the first outgoing pair","Two equal particles collide. A, on the left, arrives at 10 m/s and B is stationary. Pair restitution is ~3/5~. Give the signed velocities of A and B immediately afterwards in m/s.",
  c,start(0,0,0),[2,8],"Write their sum and their separating difference.",
  "Momentum gives ~v_A+v_B=10~ and restitution gives ~v_B-v_A=6~.",
  "Adding yields ~2v_B=16~, so ~v_B=8,v_A=2~ m/s.","ordered");
ask("Locate A when B turns","Two particles leave a common point at speeds 2 and 8 m/s to the right. B, the faster particle, hits a wall 24 m from the common point. How far apart are they then in metres?",
  c,start(3,1,0),18,"A also moves while B travels out.",
  "The outward time is ~24/8=3~ s. A travels ~2(3)=6~ m.",
  "The remaining gap is ~24-6=18~ m.");
ask("Return with a different coefficient","At a wall B arrives at 8 m/s and rebounds with coefficient ~1/4~. A is 18 m to its left, moving right at 2 m/s. Find the new signed velocity of B in m/s and the delay to the next pair collision in seconds.",
  c,start(5,0,1),[-2,"9/2"],"Reverse B’s velocity and scale its magnitude.",
  "The wall gives ~v_B=-(1/4)8=-2~ m/s. A continues at 2 m/s.",
  "The closing speed is 4 m/s, giving ~18/4=9/2~ s.","ordered");
ask("Apply restitution again","Just before a second collision equal particles A and B have velocities 2 and ~-2~ m/s, A on the left. Pair restitution is ~3/5~. Give both outgoing velocities in m/s, A first.",
  c,start(8,0,0),["-6/5","6/5"],"Start afresh using the latest velocities.",
  "The momentum sum is zero. The outgoing difference is ~(3/5)(2+2)=12/5~ m/s.",
  "The exit velocities are ~-6/5~ and ~6/5~ m/s. The positive velocity of B could lead to another wall impact.","ordered");
ask("Include the external impulse","A 3 kg particle B has velocity 6 m/s and rebounds from a fixed wall at ~-4~ m/s. A second particle A is untouched. Find the signed change in total momentum of A and B in kg m/s.",
  c,start(13,1,1),-30,"The wall impulse is external to the two particles.",
  "A contributes zero change. For B the momentum change is ~3(-4-6)=-30~ kg m/s.",
  "This is the signed change for the pair. Momentum of the pair is not conserved across a wall impulse.");

section("Use clearances for spheres",undefined,10,[16,17,19],
  "With centres at ~x_A<x_B~ and radii ~r_A,r_B~, the clear gap is ~x_B-x_A-r_A-r_B~. A sphere moving right towards a vertical wall at X makes contact when ~x_B=X-r_B~. Track centre positions throughout, then subtract radii only when finding a clear gap.",
  ["The centres never coincide","Two equal spheres of radius 0.5 m have centres at 0 and 5 m. A travels right at 4 m/s, B is still. At unit pair restitution the initial contact after ~(5-1)/4=1~ s swaps velocities. The centres are at 4 and 5 m. B reaches a wall at 11.5 m when its centre is at 11 m, after ~6/4=1.5~ more seconds. With wall coefficient ~1/2~ it returns at 2 m/s. To reach A its centre must get back to 5 m. This takes 3 s, giving clock time 5.5 s."]);
ask("Measure a surface gap","The centres of two spheres are 7 m apart on one line. Their radii are 0.4 and 0.6 m. Give the clear gap in metres.",
  d,start(0,0,0),6,"Subtract each radius once.",
  "Contact requires centre distance ~0.4+0.6=1~ m.",
  "The space between their surfaces is ~7-1=6~ m.");
ask("Adjust the time to first contact","Two spheres of radius 0.3 m each have centres 6.6 m apart. Their centres move towards each other at 4 and 1 m/s. Find the delay to contact in seconds.",
  d,start(2,1,0),"6/5","Close only the clear gap.",
  "The clear gap is ~6.6-0.6=6~ m. Its closing speed is ~4+1=5~ m/s.",
  "The delay is ~6/5~ s. Using 6.6 m would make the spheres overlap.");
ask("Find the wall arrival coordinate","A sphere of radius 0.25 m moves right. Its centre starts at coordinate 5 m and a wall is at 14 m. How far in metres will the centre travel before contact?",
  d,start(6,0,1),"35/4","The centre remains one radius short of the wall.",
  "Its final coordinate is ~14-0.25=13.75~ m.",
  "The displacement is ~13.75-5=8.75=35/4~ m.");
ask("Update the return clearance","Just after a rebound the centre of B is at 16 m, with A’s centre at 7 m. Both have radius 0.5 m. A travels right at 3 m/s and B left at 1 m/s. Find the delay in seconds to the next collision.",
  d,start(8,1,1),2,"Recalculate the gap at the rebound instant.",
  "The clear gap is ~16-7-1=8~ m. The two spheres approach at 4 m/s.",
  "The delay is 2 s. Their centres then lie at 13 and 14 m, exactly 1 m apart.");
ask("Find the radius from the timing","Two identical spheres start with centres 9 m apart. A moves towards stationary B at 4 m/s. They meet after 2 s. Find each radius in metres.",
  d,start(13,1,0),"1/2","Compare centre distance at contact with the diameter.",
  "After 2 s the first centre has moved 8 m. The centre separation is now 1 m.",
  "This equals twice the radius, giving ~r=1/2~ m.");

section("Decide whether another impact occurs",undefined,12,[21,22,24,26],
  "With A still left of B and a positive gap, another pair collision needs ~v_A>v_B~ if no earlier event intervenes. When both are moving left, compare their signed velocities. Equality gives a constant gap. In parameter questions intersect the strict condition with the physical interval for the coefficient.",
  ["A strict rebound threshold","A 1 kg particle moving right at 6 m/s hits stationary B of mass 2 kg elastically. Momentum and restitution give ~v_A+2v_B=6~ and ~v_B-v_A=6~, hence ~v_A=-2,v_B=4~ m/s. A fixed wall ahead sends B back at ~-4k~ m/s. The gap closes if ~-2>-4k~, so ~1/2<k\\le1~. At ~k=1/2~ both particles move left at 2 m/s and never meet again."]);
ask("Compare negative velocities","A is left of B with a gap of 9 m. They travel freely at ~-3~ and ~-6~ m/s respectively. How long in seconds until they meet?",
  e,start(0,0,0),3,"Find how fast B gains on A.",
  "The closing speed is ~-3-(-6)=3~ m/s.",
  "In ~9/3=3~ s the gap has closed. Both travelled left.");
ask("Find the threshold coefficient","After B rebounds, A and B travel at ~-3~ and ~-8k~ m/s respectively. A is to the left. Find the value of k that keeps a positive gap constant.",
  e,start(3,1,0),"3/8","At the boundary the signed velocities match.",
  "Equal velocities give ~-3=-8k~.",
  "Thus ~k=3/8~. Another collision requires k strictly above this value.");
ask("Choose the full interval","A is left of B. They move freely with signed velocities ~-4~ and ~-5k~ m/s. Which interval of wall coefficients gives a future pair collision from a positive gap?",
  e,start(5,0,1),"~4/5<k\\le1~","Solve the closing-speed inequality with signs.",
  "The gap closes when ~-4-(-5k)>0~, or ~k>4/5~.",
  "Since ~k\\le1~, the required interval is ~4/5<k\\le1~.",["~4/5<k\\le1~","~4/5\\le k\\le1~","~0\\le k<4/5~"]);
ask("Test the limiting case","Two particles are 4 m apart just after a wall rebound. Both then move left at 2 m/s without further forces. What happens?",
  e,start(6,1,1),"Their gap stays at 4 m","Evaluate the relative velocity.",
  "Their signed velocities are both ~-2~ m/s. The difference is zero.",
  "Translating both positions by the same amount keeps the gap at 4 m.",["They collide after 2 seconds","They collide after 4 seconds","Their gap stays at 4 m"]);
ask("Recover a wall coefficient from a delay","Right after a wall impact, B is 12 m to the right of A. A travels at ~-2~ and B at ~-6k~ m/s. They meet freely after 6 s. Find k.",
  e,start(9,0,0),"2/3","The observed gap and delay fix the closing speed.",
  "A speed of ~12/6=2~ m/s is needed, so ~-2+6k=2~.",
  "Hence ~6k=4~ and ~k=2/3~. B does move left faster than A.");
ask("Decide which event remains","Particles A and B have just separated after their second collision. A is left of B. Their velocities are ~-5~ and 1 m/s respectively, and a fixed wall is still to their right. What happens next on an otherwise open line?",
  e,start(12,1,0),"B hits the wall","Consider each positive closing speed.",
  "The pair gap is increasing because ~1-(-5)>0~. B is moving right towards the wall.",
  "B reaches the wall next. The velocities after that rebound must be checked again.",["The pair meet immediately","B hits the wall","No further event"]);
ask("Check for a final separation","A lies to the left of B. There is a fixed wall on their right and no wall to their left. After their latest collision their velocities are ~-7~ and ~-2~ m/s. How many more impacts occur?",
  e,start(16,0,1),0,"Check possible contact with the wall as well as within the pair.",
  "Both move away from the right wall. The gap grows at ~-2-(-7)=5~ m/s.",
  "Neither a wall event nor a pair event can occur, so the number is zero.");

section("Audit the sequence",undefined,7,[28,29,30],
  "Keep a row for each event with the absolute time, positions and outgoing velocities. At a wall update only the incident particle. Finish by comparing all remaining gaps and signed closing speeds.",
  ["The final impact leaves B at rest","Equal particles collide at the origin at time 0. A enters at 6 m/s and B is still. The pair coefficient is 1 so A stops and B moves at 6 m/s. A wall at 9 m with coefficient ~2/3~ reverses B at time ~9/6=1.5~ s to ~-4~ m/s. It returns in ~9/4=2.25~ s. At time 3.75 s the equal masses exchange velocities again. A goes left at 4 m/s while B stops. The gap increases and B cannot reach the wall again."]);
ask("Exit · Recompute a delay","Just after a wall rebound two particles have a 14 m gap. A on the left moves at 3 m/s, B at ~-4~ m/s. Give the delay to contact in seconds.",
  a,start(5,0,0),2,"Subtract the current signed velocities.",
  "The positive closing speed is ~3-(-4)=7~ m/s.",
  "The delay is ~14/7=2~ s.");
ask("Exit · Use the correct distance","A sphere of radius 0.2 m has centre at 3 m. It travels right at 2 m/s to a wall at 10.2 m. Find the time until contact in seconds.",
  d,start(8,1,1),"7/2","Stop the centre a radius before the wall.",
  "The centre travels ~10.2-0.2-3=7~ m.",
  "At 2 m/s this takes ~7/2~ s.");
ask("Exit · Test for one more collision","A is left of B after B rebounds. Their velocities are ~-2~ and ~-5k~ m/s on an otherwise free line. Give the largest possible coefficient k for which they never meet again from a positive gap.",
  e,start(12,0,0),"2/5","Allow zero closing speed for no further contact.",
  "No contact requires ~-2+5k\\le0~.",
  "Hence ~k\\le2/5~. At equality the positive gap is constant, so the maximum is ~2/5~.");

export const fmSuccessiveDeck=assemble(advancedLessons.find(l=>l.id==="fmSuccessive")!,groups,cards,{model:a,seed:start(0,0,0)},{
  hook:"Two particles are moving left after a wall rebound. How can the one on the right catch the one on the left?",
  objective:"Use current gaps and signed velocities to put successive pair and wall impacts in time order.",
  success:"I can update every position, apply the correct restitution and prove whether a later impact occurs.",
  codes:"9231 Further Mechanics · Momentum · 3.6",
  homework:"Two equal spheres of radius 0.25 m have centres at 0 and 4.5 m. A moves right at 4 m/s and B is still. They collide elastically. A wall at 12.75 m has coefficient 0.5. Find the first pair and wall contact times. Locate both centres at the next pair contact and give its clock time. Find the velocities immediately afterwards and decide whether any further impact occurs.",
  examples,notes:[
    ["Delay","Divide the clear gap by a strictly positive closing speed."],
    ["Chronology","Choose the earliest event and recalculate every forecast."],
    ["Wall","Scale and reverse the incident velocity. Leave the other body alone."],
    ["Clearance","Use the sum of radii for pair contact and one radius at a wall."],
    ["Stopping test","Check every remaining gap and both signed velocities."]
  ]
});
