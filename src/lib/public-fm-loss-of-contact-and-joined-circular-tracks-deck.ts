import {advancedLessons} from "./public-advanced-lessons";
import type {FMTrackContactModel} from "./public-fm-loss-of-contact-and-joined-circular-tracks-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<FMTrackContactModel>();
const a="fmTrackContactCrest",b="fmTrackContactRelease",c="fmTrackContactEnd",d="fmTrackContactJoin",e="fmTrackContactBounds";
const start=(...v:number[])=>[...v,0];

section("Outside a convex arc",undefined,10,[1,2,4],
  "A particle moves on the outside of a smooth convex circular surface of radius a. Measure ~\\phi~ from the upward vertical. The normal N points away from the centre. Resolving inwards gives ~mg\\cos\\phi-N=mv^2/a~. At the highest point a horizontal launch of speed u requires ~N=m(g-u^2/a)~. Take ~g=10~ metres per second squared throughout. The surface can push but cannot pull the particle back.",
  ["A light load on a crest","A 0.6 kg cart passes the crest of a 5 m radius arc at 6 m/s. It needs ~0.6(36)/5=4.32~ N inwards. Weight supplies 6 N, so the road pushes up with ~6-4.32=1.68~ N. A trial at 8 m/s gives a negative required normal, ruling out that contact."]);
ask("Choose the outward force","At the top of a convex circular road, in which direction does the normal on a particle act?",
  a,start(0,0,0),"Up away from the centre","The particle rests on the outer side of the surface.",
  "The road pushes perpendicular to its upper face.",
  "At the highest point the centre is below the particle and the normal points upwards.",["Down towards the centre","Up away from the centre","Horizontally along the tangent"]);
ask("A positive contact reading","A 1 kg particle travels across the top of a 2 m radius convex arc with squared speed 10. Use ~g=10~. Find the normal force in N.",
  a,start(5,0,0),5,"Weight minus normal supplies the inward resultant.",
  "~10-N=10/2=5~.",
  "Hence ~N=5~ N. The road still supports the particle.");
ask("Zero normal at the start","A particle is projected horizontally from the top of a smooth dome of radius 4 m. What squared speed gives zero initial reaction for ~g=10~?",
  a,start(10,1,0),40,"Set the normal to zero at the top.",
  "~mg=mu^2/a~ simplifies to ~u^2=ga~.",
  "The value is ~10(4)=40~. On the descending dome the particle loses contact immediately.");
ask("Reject the trial","A 2 kg model is assigned a squared speed of 48 at the crest of radius 4 m. With ~g=10~, what signed value in N does the equation give for the required outward normal?",
  a,start(12,1,1),-4,"Report the algebraic value before interpreting it.",
  "~N=20-2(48)/4=20-24~.",
  "The required value is −4 N. An ordinary outer surface cannot provide this pull.");
ask("Infer the crest radius","A 2 kg particle passes the top of a convex arc at 4 m/s. A sensor reads 4 N of upward support. Use ~g=10~. Find the radius in metres.",
  a,start(8,0,1),2,"The radial force is the difference of weight and normal.",
  "~20-4=2(16)/a~ gives ~16a=32~.",
  "Thus ~a=2~ m, with positive reaction as required.");

section("Release on the way down",undefined,10,[6,7,9,10],
  "From the top to angle ~\\phi~, the drop is ~a(1-\\cos\\phi)~. Energy gives ~v^2=u^2+2ga(1-\\cos\\phi)~. Write ~q=u^2/(ga)~. Substitution yields ~N/(mg)=3\\cos\\phi-2-q~. For ~0<q<1~ this decreases to zero at ~\\cos\\phi=(2+q)/3~. There ~v^2=ga\\cos\\phi~. The decreasing sign shows why the particle cannot remain on the descending surface.",
  ["A controlled release","Let ~a=6~ m and ~u^2=12~. Then ~q=1/5~ and the release cosine is ~11/15~. The particle has dropped ~6(4/15)=1.6~ m. Energy gives ~v^2=12+32=44~, agreeing with ~60(11/15)=44~ from radial balance."]);
ask("Which energy sign?","A particle starts with speed u on top of a smooth dome. It drops by a positive height h while in contact. What is the change in speed squared, final minus initial, if ~g=10~ and h is in metres? Give the coefficient multiplying h.",
  b,start(0,0,0),20,"Loss of gravitational energy increases kinetic energy.",
  "~m(v^2-u^2)/2=mgh~.",
  "Hence ~v^2-u^2=20h~. The coefficient is positive 20.");
ask("Release cosine","A particle starts at the top of a dome with ~q=u^2/(ga)=1/4~. Find the cosine of its release angle from the upward vertical.",
  b,start(16,0,0),"3/4","Use both energy and zero normal.",
  "~3\\cos\\phi=2+1/4=9/4~.",
  "Thus ~\\cos\\phi=3/4~. This is below 1 and above the equator.");
ask("Drop to separation","A particle starts across a dome of radius 5 m with ~q=0.7~. Find its vertical drop in metres at natural separation.",
  b,start(16,1,1),"1/2","Convert the zero-reaction cosine to a drop.",
  "~\\cos\\phi=(2+0.7)/3=0.9~.",
  "The drop is ~5(1-0.9)=0.5~ m.");
ask("Release speed squared","A particle on a smooth dome of radius 5 m has launch ratio ~q=1/4~. Use ~g=10~. Find its squared speed at separation.",
  b,start(16,0,1),"75/2","At zero normal, gravity alone gives the radial force.",
  "The release cosine is ~3/4~.",
  "~v^2=ga\\cos\\phi=50(3/4)=75/2~.");
ask("Work back from a gauge","A particle first loses contact with a smooth dome when ~\\cos\\phi=4/5~. The radius is 2 m. Find its squared horizontal launch speed at the top, using ~g=10~.",
  b,start(9,1,0),8,"Invert the release equation to find q.",
  "~q=3(4/5)-2=2/5~.",
  "Hence ~u^2=gaq=20(2/5)=8~. The initial reaction is positive.");

section("The physical track may end first",undefined,11,[11,12,14,15],
  "For a finite arc the rim can interrupt contact before the normal vanishes. Compare the rim cosine with the natural release cosine. During descent the cosine decreases. The larger value is encountered first. At a sharp end with no impact or further support the particle leaves tangentially even if the reaction immediately before the edge is positive.",
  ["A short cap","On a dome of radius 4 m, launch with ~q=0.4~. The natural release cosine would be 0.8. A rim with cosine 0.9 is reached earlier. There ~v^2=16+80(0.1)=24~ and ~N/(mg)=2.7-2-0.4=0.3~. The positive normal just before the rim is consistent with leaving at the edge."]);
ask("Which event comes first?","A finite dome ends at cosine 0.8. The launch ratio is 0.25. Identify the first event on the descent.",
  c,start(0,0,0),"Arrival at the rim","Compare the two cosine values before inverting them.",
  "Natural release would occur at ~\\cos\\phi=0.75~.",
  "The rim cosine 0.8 is larger, so the rim is reached first.",["Arrival at the rim","A natural zero of the normal","Arrival at the equator"]);
ask("Read the last force","A 1 kg particle crosses a dome with launch ratio 0.25. The surface ends at cosine 0.8. Take ~g=10~. Find the reaction in N immediately before the edge.",
  c,start(16,0,0),"3/2","Evaluate the normal expression at the rim.",
  "~N/(mg)=3(0.8)-2-0.25=0.15~.",
  "Hence ~N=1.5~ N just before the end. It vanishes once the surface ends.");
ask("An unreachable edge","A dome ends at cosine 0.8 but the launch ratio is 0.7. Give the cosine where circular motion actually ends.",
  c,start(16,1,0),"9/10","A faster launch can cause earlier separation.",
  "Natural separation occurs at ~(2+0.7)/3=0.9~.",
  "This precedes the rim because ~0.9>0.8~. The actual release cosine is ~9/10~.");
ask("Simultaneous events","A finite arc ends at cosine 0.9. Find the initial ratio q for the normal to vanish exactly at the rim.",
  c,start(16,1,1),"7/10","Set the two candidate cosines equal.",
  "~0.9=(2+q)/3~.",
  "This gives ~q=2.7-2=0.7~, an admissible launch ratio below 1.");
ask("Energy at an early rim","A dome of radius 5 m ends at cosine 0.9. A particle starts at the top with ~q=1/4~. Use ~g=10~. Find the squared speed as it leaves.",
  c,start(16,0,1),"45/2","Check that the rim comes first.",
  "Natural release would occur at 0.75. The rim at 0.9 comes first, after a drop of 0.5 m.",
  "~v^2=50(1/4)+20(0.5)=22.5~.");

section("Cross a change of curvature",undefined,10,[16,17,19],
  "A circular valley of radius R climbs from its bottom to a smooth join J. A convex arc of radius S then rises to a horizontal crest. The common tangent at J makes angle ~\\alpha~ with the horizontal. Write ~c=\\cos\\alpha~. The rises are ~R(1-c)~ and ~S(1-c)~. The speed at J is continuous. The normal changes from ~N_-=m(gc+v_J^2/R)~ to ~N_+=m(gc-v_J^2/S)~ as the centre of curvature changes sides.",
  ["The two readings differ","A 2 kg particle has ~v_J^2=15~ at a join with ~c=0.8~, ~R=3~ m and ~S=5~ m. Then ~N_-=2(8+15/3)=26~ N and ~N_+=2(8-15/5)=10~ N. The velocity is unchanged across the join. The change in force changes the acceleration."]);
ask("Height at the join","A circular valley has radius 5 m and ends at a rising tangent whose angle has cosine 0.8. Find the vertical rise in metres from the lowest point to the join.",
  d,start(0,0,0),1,"The upward projection of the radius changes from R to ~Rc~ in magnitude.",
  "The height change is ~R-Rc~.",
  "~5(1-0.8)=1~ m.");
ask("Rise to the crest","A 5 m radius valley joins a 10 m radius convex arc with common tangent cosine 0.8. Find the total rise in metres between horizontal tangents.",
  d,start(4,1,0),3,"Both arcs contribute a rise.",
  "The valley gains ~5(0.2)=1~ m and the crest arc gains ~10(0.2)=2~ m.",
  "Total rise is 3 m.");
ask("Speed at the junction","A vehicle leaves a valley bottom with squared speed 45 and climbs to a smooth join 1 m higher. Take ~g=10~. Find the squared speed immediately after the join, assuming contact.",
  d,start(8,0,0),25,"No impulse removes energy at a common tangent.",
  "At J the gain in potential energy reduces speed squared by ~2(10)(1)=20~.",
  "~v_J^2=45-20=25~ on both sides of the join.");
ask("Evaluate both normals","A 1 kg model passes from a valley to a crest, both of radius 5 m, with ~v_J^2=25~ and tangent cosine 0.8. Take ~g=10~. Give the normals in N immediately before and after J.",
  d,start(8,0,0),[13,3],"The two centres are on opposite sides of the tangent.",
  "Valley exit requires ~8+25/5=13~ N.",
  "Crest entry requires ~8-25/5=3~ N. Both are positive.","ordered");
ask("Limiting entry","A model reaches a convex arc of radius 10 m at a join with tangent cosine 0.8. With ~g=10~, find the largest squared speed at J for non-negative contact on entry.",
  d,start(8,1,1),80,"Set the entry normal to zero.",
  "~v_J^2/10\\le10(0.8)=8~.",
  "Hence ~v_J^2\\le80~. On the following uphill arc the normal increases.");

section("Intersect the speed conditions",undefined,12,[21,22,24,26],
  "Let u be the speed at the valley bottom and ~H=(R+S)(1-c)~. To pass the crest with positive speed requires ~u^2>2gH~. At entry to the convex arc the normal must be non-negative, giving ~u^2\\le2gR(1-c)+gSc~. This is sufficient for the uphill convex arc because its speed decreases while the inward projection of gravity increases. Keep the strict lower and inclusive upper endpoints distinct.",
  ["A feasible window","With ~R=4~ m, ~S=8~ m and ~c=3/4~, the height is 3 m. The energy condition is ~u^2>60~. The entry condition is ~u^2\\le20+60=80~. A launch at 8 m/s has ~u^2=64~, so it maintains contact and passes the crest with squared speed 4."]);
ask("Which speed is excluded?","To pass a crest a particle must rise 3 m from the launch point with positive speed remaining. Take ~g=10~. Give the excluded lower endpoint for the squared launch speed.",
  e,start(0,0,0),60,"At equality there is no speed left at the crest.",
  "Positive final speed requires ~u^2-2gH>0~.",
  "Thus ~u^2>60~. The value 60 is excluded.");
ask("Both endpoints","A valley of radius 5 m leads into a crest of radius 10 m with join cosine 0.8. Use ~g=10~. Give the lower and upper endpoints for squared bottom speed, in order, if the particle must pass the crest in contact.",
  e,start(10,0,0),[60,100],"Combine energy over the whole rise with the reaction just after J.",
  "The total rise is 3 m, so ~u^2>60~. At J the loss in speed squared is 20 and ~v_J^2\\le80~.",
  "Therefore ~60<u^2\\le100~. Only the lower endpoint is excluded.","ordered");
ask("Keep the upper endpoint","A model starts at 10 m/s where a 5 m valley leads to a 10 m crest with ~c=0.8~. Take ~g=10~. What is the reaction in N on a 1 kg particle just after the join?",
  e,start(12,0,0),0,"Use the speed at J after the rise.",
  "~v_J^2=100-20=80~.",
  "~N_+=8-80/10=0~. The subsequent rise reduces the speed, so positive contact becomes possible immediately afterwards.");
ask("Diagnose an empty interval","A joined track has ~R=5~ m, ~S=10~ m, ~c=0.6~ and ~g=10~. Which conclusion follows if the particle must maintain contact and pass the crest?",
  e,start(8,0,1),"No launch speed works","Compare the upper bound with the strict lower bound.",
  "The energy condition requires ~u^2>20(15)(0.4)=120~. The entry bound is ~u^2\\le40+60=100~.",
  "No value satisfies both. Adding launch energy would violate the contact condition.",["Any sufficiently large speed works","No launch speed works","Only a stationary launch works"]);
ask("Change the second radius","A valley of radius 5 m joins a crest of radius 8 m at cosine 0.8. Take ~g=10~. Find the upper endpoint for the squared speed at the bottom.",
  e,start(9,1,0),84,"The first arc still rises 1 m.",
  "The loss to J is 20 in squared speed. The upper bound at J is ~10(8)(0.8)=64~.",
  "The bottom bound is ~20+64=84~. This exceeds the lower endpoint 52.");
ask("Design a feasible join","For positive valley and crest radii, there is a non-empty interval of launch speeds for passing the crest in contact only when ~c>C~. Find C.",
  e,start(6,1,1),"2/3","The upper endpoint must exceed the lower one strictly.",
  "Subtracting the lower bound from the upper gives ~gS(c-2(1-c))=gS(3c-2)~.",
  "This is positive exactly when ~c>2/3~. Equality gives no permitted speed because the lower endpoint is strict.");
ask("Keep a margin","A joined track has ~R=5~ m, ~S=8~ m and ~c=0.8~. Take ~g=10~. A 1 kg model must have at least 1 N of reaction on entering the crest arc. Find the greatest permitted squared speed at the valley bottom.",
  e,start(11,1,0),76,"Tighten the entry inequality before adding the energy change.",
  "~8-v_J^2/8\\ge1~ gives ~v_J^2\\le56~.",
  "Add the loss of 20 to J. The upper bound is 76, still above the strict lower endpoint 52.");

section("Exit · decide where to stop",undefined,7,[28,29,30],
  "Use a fresh radial equation at each change of curvature. At a rim distinguish a reaction that has already fallen to zero from a contact which simply comes to an end. Keep the velocity tangent to the final arc immediately before flight.",
  ["A seemingly safe crest","A particle enters a convex arc of radius 6 m with squared speed 50 at tangent cosine 0.75. The inward weight component per unit mass is 7.5, but the required acceleration is ~50/6>7.5~. Contact fails immediately even though an energy calculation for the later crest would give positive speed. The later circular motion cannot be assumed."]);
ask("Exit · loss on a dome","A smooth dome has radius 2 m and launch speed 2 m/s at the top. Take ~g=10~. Find the cosine of the angle from the upward vertical when contact is lost.",
  b,start(16,1,0),"11/15","Form the ratio q using squared speed.",
  "~q=4/20=1/5~.",
  "~\\cos\\phi=(2+1/5)/3=11/15~.");
ask("Exit · subtract the readings","A 1 kg particle passes smoothly from a 5 m radius valley to a 10 m radius crest with squared speed 40 at the join. Find the decrease in normal reaction in N.",
  d,start(8,1,0),12,"Subtract the two equations at the same tangent.",
  "The common gravity component cancels.",
  "~N_--N_+=40(1/5+1/10)=12~ N.");
ask("Exit · choose an integer speed","Squared bottom speed must satisfy ~60<u^2\\le100~. How many positive integer speeds in m/s are possible?",
  e,start(9,0,0),3,"Take square roots while respecting the open endpoint.",
  "~7^2=49<60~ while ~8^2=64>60~. The inclusive upper limit is 10 m/s.",
  "The permitted integers are 8, 9 and 10.");

export const fmTrackContactDeck=assemble(advancedLessons.find(l=>l.id==="fmTrackContact")!,groups,cards,{model:a,seed:start(0,0,0)},{
  hook:"A particle reaches a join with the same speed and direction on both sides. Why can the normal force still change abruptly?",
  objective:"Calculate release from an outer surface and combine energy with contact conditions across a smooth join.",
  success:"I can compare natural release with a rim, change the radial sign at a join and justify an empty or bounded speed interval.",
  codes:"9231 Further Mechanics · Circular motion · 3.3",
  homework:"A valley of radius 6 m joins a convex crest of radius 9 m at tangent cosine 0.8. Use g = 10 metres per second squared. Find the rise and the interval of squared bottom speeds for passing the crest in contact. For a 2 kg model starting at 9 m/s, calculate both reactions at the join.",
  examples,notes:[
    ["Outside","The normal points away from the centre of curvature."],
    ["Release","Check whether the normal would change sign before the surface ends."],
    ["Join","A common tangent preserves velocity while the radial acceleration may change."],
    ["Crest","Check contact at entry and energy over the whole rise."],
    ["Interval","Passing the highest point requires a strictly positive speed there."]
  ]
});
