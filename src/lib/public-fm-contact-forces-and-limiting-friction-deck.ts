import {advancedLessons} from "./public-advanced-lessons";
import type {FMContactsModel} from "./public-fm-contact-forces-and-limiting-friction-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<FMContactsModel>();
const a="fmContactsLevel",b="fmContactsTilt",c="fmContactsSlope",d="fmContactsLadder",e="fmContactsWall";
const start=(...v:number[])=>[...v,0];

section("How much friction is needed?",undefined,10,[1,2,4],
  "At a rough surface the contact force has a normal component ~N\\ge0~ and a tangential component F. Choose a positive direction for F. First solve the equilibrium equations, then check ~\\lvert F\\rvert\\le\\mu N~. Equality at positive normal load means limiting friction. On a smooth surface F is zero. In the slider models assume no tipping and no other resistance. The dot shows the friction required for rest, even if that force is unavailable.",
  ["A brake that does less than it could","A 72 N slider on a level surface has horizontal pulls of 33 N right and 18 N left. With right positive, ~F+33-18=0~ gives ~F=-15~ N. The friction acts left. For ~\\mu=1/4~, the normal is 72 N and the limit is 18 N. The slider can rest with 3 N of friction capacity unused."]);
ask("Read the sign","At a contact, positive friction points east. A static calculation gives ~F=-7~ N and a friction limit of 11 N. Which description fits?",
  a,start(0,0,0),"7 N west","Compare the magnitude with the limit.",
  "The required 7 N lies inside the allowed band from −11 N to 11 N.",
  "The negative sign means west. No increase to 11 N is required.",["11 N west","7 N west","7 N east"]);
ask("Opposed winches","Two cords pull a 60 N slider with forces 20 N left and 12 N right on a level floor. Take right as positive and ~\\mu=1/4~. Find the signed friction in N at rest.",
  a,start(4,0,0),8,"Resolve along the floor.",
  "~F+12-20=0~ gives ~F=8~ N.",
  "The bound is ~60/4=15~ N, so this rightward force is available.");
ask("Reserve at a pad","A pad with normal force 60 N has coefficient 0.5. A 39 N pull right and a 30 N pull left act along it. How much more rightward pull in N can it withstand before slipping?",
  a,start(13,1,1),21,"Find the present friction magnitude.",
  "The excess rightward pull is 9 N. The opposing friction can reach ~0.5(60)=30~ N.",
  "The extra pull to reach the limit is ~30-9=21~ N.");
ask("Minimum coefficient","A 60 N sled on level ground has two horizontal forces, 48 N to the right and 30 N to the left. Find the least coefficient for rest.",
  a,start(16,1,0),"3/10","Start with the required friction, then divide by N.",
  "Rest needs 18 N leftwards and the normal is 60 N.",
  "~18\\le60\\mu~ gives ~\\mu\\ge3/10~. Equality is attainable.");
ask("A smooth replacement","A slider on smooth level ice has forces 30 N left and P N right, with no other horizontal forces. Find P for equilibrium.",
  a,start(10,1,1),30,"A smooth contact supplies no tangential force.",
  "Horizontal balance reduces to ~P-30=0~.",
  "The unique balancing pull is 30 N.");

section("An angled force changes the limit",undefined,10,[6,7,9,10],
  "A force T directed to the right can also lift or press down. An upward component reduces the normal reaction and hence the available friction. A downward component increases both. Check the sign of the normal before dividing by it. A contact cannot pull a body towards the surface.",
  ["Pull a handle above the horizontal","A 90 N slider is pulled with components ~3T/5~ right and ~4T/5~ up. With ~\\mu=1/2~, balance requires ~3T/5\\le(90-4T/5)/2~. Hence ~0\\le T\\le45~ N. At the top end ~N=54~ N and friction is 27 N left. The slider reaches limiting friction before the normal vanishes."]);
ask("Resolve the handle","A 100 N slider is pulled right and up by 35 N. The direction has horizontal and vertical components in the ratio 3 to 4. With right positive, give the normal and signed friction needed in N, in that order.",
  b,start(0,0,0),[72,-21],"Split 35 in the directions of a 3–4–5 triangle.",
  "The applied components are 21 N right and 28 N up.",
  "Vertical balance requires ~N=100-28=72~. Horizontal balance requires ~F=-21~.","ordered");
ask("Press into the surface","A 60 N slider is pushed with 15 N right and 20 N down. Find the least coefficient for equilibrium.",
  b,start(5,1,1),"3/16","The normal now exceeds the weight.",
  "~N=60+20=80~ N and the needed friction is 15 N left.",
  "The least coefficient is ~15/80=3/16~.");
ask("Lose contact","A body weighs 60 N. A proposed 80 N force has upward component four fifths of its magnitude. What prevents static balance on a level floor, even with a large coefficient?",
  b,start(16,0,0),"The floor would have to pull down","Resolve vertically before testing friction.",
  "~N+64-60=0~ would give ~N=-4~ N.",
  "A floor can only push upwards. The assumed contact is impossible.",["Friction must be zero","The normal must be 124 N","The floor would have to pull down"]);
ask("Largest upward pull","A 60 N slider is pulled right and up with components ~3T/5~ and ~4T/5~. The floor coefficient is 0.5. Find the largest possible T in N for rest.",
  b,start(6,0,1),30,"Use the reduced normal in the friction bound.",
  "~3T/5\\le(60-4T/5)/2~ gives ~T\\le30~.",
  "At 30 N the normal is 36 N and the required 18 N equals its limit.");
ask("Largest downward push","A 60 N slider is pushed right and down with components ~3T/5~ and ~4T/5~. The floor coefficient is one third. Find the largest T in N for rest.",
  b,start(12,1,0),60,"Include the downward component in the normal.",
  "~3T/5\\le(60+4T/5)/3~ gives ~9T\\le300+4T~.",
  "Therefore ~T\\le60~ and the normal at the limit is 108 N.");

section("Find both ends of a load interval",undefined,11,[11,12,14,15],
  "For a slider on a rough incline at angle ~\\alpha~ to the horizontal, choose uphill positive. With a parallel uphill pull P and weight W, ~N=W\\cos\\alpha~ and ~F=W\\sin\\alpha-P~. Solve the two inequalities together and enforce ~P\\ge0~. At the smaller friction boundary the threatened slip is downhill. At the larger boundary it is uphill.",
  ["A non-negative pull","A 40 N slider on a slope with ~\\sin\\alpha=3/5~ has ~N=32~ N. With ~\\mu=1~, ~-32\\le24-P\\le32~ gives ~-8\\le P\\le56~. A cord cannot push, so the actual interval is ~0\\le P\\le56~ N. At zero pull friction is 24 N uphill, below its limit."]);
ask("Which way at the lower limit?","An uphill pull is just sufficient to stop a slider slipping downhill on a rough slope. Which way does friction act?",
  c,start(0,0,0),"Uphill","Consider the relative motion about to start.",
  "Without sufficient support the slider would move down the slope.",
  "Friction opposes that threatened slip and acts uphill.",["Uphill","Downhill","Normal to the slope"]);
ask("Locate the reversal","A 50 N slider rests on a slope rising 3 m per 4 m horizontal run. What uphill pull in N makes the friction vanish?",
  c,start(6,0,0),30,"Use the component of weight along the slope.",
  "The slope triangle has hypotenuse 5 m. The downslope weight component is ~50(3/5)=30~ N.",
  "The pull must balance all 30 N without help from friction.");
ask("Uphill positive","A 50 N slider on a slope of gradient 3/4 is pulled uphill by 45 N parallel to the surface. The coefficient is 0.5. Find the signed friction in N, uphill positive.",
  c,start(9,0,1),-15,"Compare the pull with the downslope weight component.",
  "~F=50(3/5)-45=-15~ N, so friction points downhill.",
  "~N=40~ N and the 20 N limit is sufficient.");
ask("Close the interval","A slider weighs 75 N. The slope has sine 3/5 and the coefficient is 1/4. Give the smallest and largest uphill pulls in N that permit rest.",
  c,start(9,1,0),[30,60],"Centre the interval on the friction-free pull.",
  "The downslope component is 45 N. The normal is 60 N and friction can reach 15 N.",
  "~-15\\le45-P\\le15~ gives ~30\\le P\\le60~.","ordered");
ask("Infer the surface","A 75 N slider on a slope with sine 3/5 is just about to slip down when pulled uphill by 15 N. Find the coefficient.",
  c,start(3,1,1),"1/2","At the lower friction boundary use uphill limiting friction.",
  "The deficit along the slope is ~45-15=30~ N.",
  "With normal 60 N the coefficient is ~30/60=1/2~.");

section("A rough floor and a smooth wall",undefined,10,[16,17,19],
  "The foot A of a uniform ladder is on a rough horizontal floor. Its top B touches a smooth vertical wall on the right. The wall pushes horizontally left with force H, so floor friction points towards the wall. If the horizontal span is b and the rise is h, a vertical load L at fraction k along the ladder from A gives ~hH=b(W/2+kL)~. The normal at A is ~W+L~.",
  ["A load at three quarters","A uniform 100 N ladder reaches 6 m up a smooth wall with its foot 2 m out. An 80 N load acts three quarters of the way up. Taking moments about the foot gives ~6H=100(1)+80(1.5)=220~. Thus ~H=110/3~ N and the floor normal is 180 N. The minimum floor coefficient is ~110/(3\\times180)=11/54~."]);
ask("Keep a load at the foot","A uniform 40 N ladder spans 3 m horizontally and 4 m vertically to a smooth wall. A 40 N load rests at its foot. Find the horizontal wall force in N.",
  d,start(0,0,0),15,"The load has zero arm about the foot.",
  "The ladder weight acts 1.5 m horizontally from the foot.",
  "~4H=40(1.5)=60~ gives ~H=15~ N.");
ask("Two floor components","A uniform 80 N ladder spans 3 m across and 4 m up to a smooth wall. A 40 N load acts at the midpoint. Give the normal and friction magnitudes at the foot in N, in that order.",
  d,start(8,1,0),[120,45],"Combine the two weights at their common point.",
  "The normal is ~80+40=120~ N. Moments give ~4H=120(1.5)~.",
  "The wall force is 45 N, so the foot needs 45 N of friction towards the wall.","ordered");
ask("A load at the top","A uniform 40 N ladder spans 3 m across and 4 m up to a smooth wall. Another 40 N acts vertically down at the top. Find the minimum floor coefficient.",
  d,start(16,0,1),"9/16","Use the full horizontal span for the extra load.",
  "~4H=40(1.5)+40(3)=180~, so the foot friction is 45 N.",
  "The normal is 80 N. The coefficient must be at least ~45/80=9/16~.");
ask("How far can the load move?","An 80 N uniform ladder reaches 4 m up a smooth wall from 3 m away. Its floor coefficient is 0.4. Find the greatest fraction of its length from the foot at which a vertical 40 N load can act.",
  d,start(9,1,0),"3/5","Use the limiting floor friction as an upper bound for H.",
  "The floor normal is 120 N, so ~H\\le48~ N. Moments give ~4H=120+120k~.",
  "~120+120k\\le192~ gives ~k\\le3/5~. This lies on the ladder.");
ask("Change the geometry","An unloaded uniform ladder reaches a smooth wall with a horizontal span of 2 m. The floor coefficient is 1/4. Find the smallest possible rise in metres for equilibrium if ladder length can be chosen freely.",
  d,start(12,0,0),4,"Express H as a multiple of the weight.",
  "If the rise is h metres, ~hH=2W/2=W~ and ~N=W~.",
  "~W/h\\le W/4~ for positive W gives ~h\\ge4~ m.");

section("Two rough contacts",undefined,12,[21,22,24,26],
  "At a rough wall an upward friction Y is possible as well as the normal H. The floor has normal N and friction F towards the wall. Four components with three equilibrium equations can allow a range of values. Test both friction bounds and both normal signs. Do not assume both contacts are limiting unless the situation warrants it.",
  ["A feasible choice without simultaneous limits","A uniform 100 N ladder spans 3 m across and 4 m up. Try ~Y=8~ N upwards. Moments give ~4H+3(8)=150~, hence ~H=31.5~ N. Also ~F=31.5~ N and ~N=92~ N. A floor coefficient 0.35 allows 32.2 N. A wall coefficient 0.3 allows 9.45 N. Both forces are possible and neither contact is limiting."]);
ask("Count the unknowns","With a rough floor and rough wall, how many scalar contact components are initially unknown for a ladder in a vertical plane?",
  e,start(0,0,0),4,"At each contact split the reaction into two perpendicular components.",
  "The floor has a normal force and a friction force.",
  "The wall has the same two types of component, giving four in total.");
ask("Check the moment arm","A uniform 100 N ladder spans 3 m across and 4 m up. Upward wall friction is 8 N. Find the required horizontal wall force in N.",
  e,start(4,0,0),"63/2","The horizontal arm of the upward friction is 3 m.",
  "Moments about the foot give ~4H+3(8)=100(1.5)~.",
  "Both wall components oppose the weight moment, so ~H=126/4=63/2~ N.");
ask("Recover both normals","A uniform 100 N ladder has horizontal span 3 m and rise 4 m. The wall supplies 10 N upward friction. Give the floor and wall normals in N, in that order.",
  e,start(5,0,1),[90,30],"Resolve vertically, then take moments about the foot.",
  "The floor supplies ~100-10=90~ N vertically.",
  "~4H=150-30=120~ gives ~H=30~ N.","ordered");
ask("Which site fails?","Required friction is 30 N at the foot and 10 N at the wall. The normals are 90 N and 30 N respectively. With coefficients 0.45 at the floor and 0.25 at the wall, which contact fails?",
  e,start(5,1,0),"Only the wall","Compute each capacity using its own normal.",
  "The floor can supply ~0.45(90)=40.5~ N, sufficient for 30 N.",
  "The wall can supply only ~0.25(30)=7.5~ N, short of 10 N.",["Only the floor","Only the wall","Both contacts"]);
ask("Lower bound from the floor","A uniform 100 N ladder spans 3 m across and 4 m up. Upward wall friction Y gives ~H=(150-3Y)/4~ and ~N=100-Y~ at the floor. For ~0\\le Y\\le50~, find the smallest Y in N satisfying the floor coefficient 0.35 alone.",
  e,start(3,0,0),"25/4","The floor friction is H.",
  "~37.5-0.75Y\\le35-0.35Y~ reduces to ~2.5\\le0.4Y~.",
  "Hence ~Y\\ge25/4~ N and the lower endpoint has positive normals.");
ask("Intersect the bounds","For a ladder with ~0\\le Y\\le50~ N, the floor needs ~Y\\ge25/4~ N. The wall has normal ~H=(150-3Y)/4~ N and coefficient 1/4. Give the smallest and largest feasible Y in N.",
  e,start(4,0,0),["25/4","150/19"],"Apply the wall bound to upward Y, then intersect.",
  "~Y\\le H/4=(150-3Y)/16~ gives ~19Y\\le150~.",
  "Both normals are positive throughout ~25/4\\le Y\\le150/19~. The endpoints correspond to different limiting contacts.","ordered");
ask("Diagnose a proposed limit","A ladder needs floor friction 28.5 N with normal 88 N and wall friction 12 N with normal 28.5 N. The respective coefficients are 0.45 and 0.5. How many contacts are limiting?",
  e,start(6,1,1),0,"Compare each required magnitude with its own maximum.",
  "The floor capacity is 39.6 N and the wall capacity is 14.25 N.",
  "Both demands are strictly smaller. Neither contact is limiting.");

section("Exit · decide if rest is possible",undefined,7,[28,29,30],
  "Sketch the body, mark every contact and choose signs. Resolve and take moments. Check the resulting forces against each unilateral contact condition and each friction bound. Reject an empty intersection even when the force equations can be solved.",
  ["A rejected load","A 65 N slider rests on a slope with ~\\sin\\alpha=5/13~. A proposed uphill pull of 50 N requires ~F=25-50=-25~ N. The normal is 60 N. With ~\\mu=0.4~ only 24 N is available, so rest is impossible. The maximum uphill pull is 49 N."]);
ask("Exit · resolve before dividing","A 110 N slider has a force of 30 N right and 40 N upwards. Find the minimum floor coefficient for equilibrium.",
  b,start(8,0,1),"3/7","The upward component reduces the normal.",
  "The normal is ~110-40=70~ N and friction must be 30 N left.",
  "Hence ~\\mu_{\\min}=30/70=3/7~.");
ask("Exit · reversible friction","A 65 N slider is on an incline with ~\\sin\\alpha=5/13~. The coefficient is 0.3. Give the two limiting uphill pulls in N, smaller first.",
  c,start(7,0,1),[7,43],"Use both signs of the limiting friction.",
  "The downslope component is 25 N and the normal is 60 N. The limit is 18 N.",
  "~-18\\le25-P\\le18~ gives ~7\\le P\\le43~.","ordered");
ask("Exit · load position","A uniform 90 N ladder spans 4 m across and 6 m up to a smooth wall. A 60 N load acts halfway up it. Find the least floor coefficient for rest.",
  d,start(8,1,1),"1/3","Both downward forces act at the midpoint.",
  "Moments give ~6H=150(2)~ and hence ~H=50~ N.",
  "The floor must supply 150 N vertically and 50 N horizontally, so the coefficient must be at least ~1/3~.");

export const fmContactsDeck=assemble(advancedLessons.find(l=>l.id==="fmContacts")!,groups,cards,{model:a,seed:start(0,0,0)},{
  hook:"If friction can supply 30 N, what would make it supply only 8 N or even reverse direction?",
  objective:"Resolve signed contact forces and determine the range of loads compatible with static equilibrium.",
  success:"I can explain the direction of friction, find the least coefficient and check both contacts of a ladder.",
  codes:"9231 Further Mechanics · Equilibrium of a rigid body · 3.2",
  homework:"A uniform 120 N ladder spans 3 m across and 4 m up to a smooth wall. A 60 N load acts one third of the way up. Find both floor components. Find the minimum floor coefficient. For a floor coefficient of 0.4, find the greatest fraction of the length from the foot where the load can be placed.",
  examples,notes:[
    ["Sign","Friction opposes impending relative slip."],
    ["Capacity","Compare the magnitude of the required force with the available friction."],
    ["Normal","Recalculate the normal when a force tilts or another contact supports weight."],
    ["Range","Intersect both friction inequalities with physical bounds on the parameter."],
    ["Ladder","Use horizontal arms for vertical forces and vertical arms for horizontal forces."]
  ]
});
