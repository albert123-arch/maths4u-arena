import {advancedLessons} from "./public-advanced-lessons";
import type {FMSlackStagesModel} from "./public-fm-slack-strings-and-multistage-motion-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<FMSlackStagesModel>();
const a="fmSlackStagesDrop",b="fmSlackStagesRise",c="fmSlackStagesThrough",d="fmSlackStagesAbove",e="fmSlackStagesTwin";
const start=(...v:number[])=>[...v,0];

section("Find the first boundary",undefined,10,[1,2,4],
  "Use ~g=10~ metres per second squared throughout. A light elastic string of natural length l has extension ~x=\\max(0,L-l)~ for end separation L. While slack, its tension and elastic energy vanish. At the instant it first straightens the tension is still zero. In the absence of an impulse the velocity continues smoothly into the next stage.",
  ["Drop before the pull begins","A 1 kg load starts at rest 1 m below a peg on a 2 m cord of stiffness 20 N/m. It falls freely through 1 m, so the boundary speed squared is 20. At extension x the energy gives ~v^2=20+20x-20x^2~. The next stop has ~x=(1+\\sqrt5)/2~ m. The negative root is outside this stage."]);
ask("What passes through the boundary?","An ideal elastic cord just becomes straight as a particle falls. No impact occurs. Which condition connects the two stages?",
  a,start(0,0,0),"The velocity is continuous","Think about the pull at zero extension.",
  "Hooke’s law gives zero pull at the boundary and there is no impulse.",
  "The second stage begins with the velocity reached in the first.",["The velocity is continuous","The particle must stop","The tension jumps to the weight"]);
ask("Identify the free distance","A load is released 0.5 m below the peg of a 2 m cord. Find the distance it falls before the cord first straightens in m.",
  a,start(4,1,0),"3/2","Work with the separation from the peg.",
  "The starting separation is 0.5 m and the boundary separation is 2 m.",
  "The free descent is ~2-0.5=1.5~ m.");
ask("Boundary kinetic energy","A 1 kg load starts at rest 0.5 m below its anchor on a cord of natural length 2 m and stiffness 40 N/m. Find its kinetic energy in J when the cord first straightens.",
  a,start(8,1,1),15,"No energy is stored at the first boundary.",
  "The loss of gravitational potential is ~10(2-0.5)=15~ J.",
  "It has all become kinetic energy at this point.");
ask("Just past the boundary","A 1 kg particle reaches the natural length moving down with squared speed 20. Its cord has stiffness 20 N/m. Find its squared speed in SI units after another 0.5 m descent.",
  a,start(12,0,0),25,"Keep the kinetic energy carried into this stage.",
  "Initially there are 10 J of kinetic energy. Gravity adds 5 J while the string stores 2.5 J.",
  "The kinetic energy is 12.5 J, so ~v^2=25~.");
ask("Find a loaded turning position","A mass of 1 kg is released 1 m below its peg. Natural length is 2 m and stiffness 40 N/m. Give the maximum extension and greatest separation from the peg in m.",
  a,start(16,0,1),[1,3],"Include the original free fall in the gravitational drop.",
  "The turning equation is ~10(1+x)=20x^2~, so ~(2x+1)(x-1)=0~.",
  "The physical root is ~x=1~ m, giving total separation 3 m.","ordered");

section("Return to a slack phase",undefined,10,[6,7,9,10],
  "A mass released below equilibrium may move upwards far enough for tension to vanish. At the natural length compare its original elastic energy with the work against gravity. If kinetic energy remains, the next part is free upward motion. Check whether the mass stops before reaching the peg.",
  ["A short free rise","A 1 kg load on a 2 m cord of stiffness 20 N/m is released at extension 1.2 m. Tension 24 N exceeds weight 10 N. By zero extension it has gained 12 J of gravitational potential from 14.4 J stored. The remaining 2.4 J takes it a further 0.24 m upwards, to 1.76 m below the peg."]);
ask("Start upwards","A 1 kg load is released at extension 1.2 m on a hanging 20 N/m cord. Find its initial acceleration upwards in metres per second squared.",
  b,start(0,0,0),14,"Compare the pull with weight.",
  "Tension is ~20(1.2)=24~ N and weight is 10 N.",
  "The upwards acceleration is ~(24-10)/1=14~.");
ask("Energy left at zero extension","A 1 kg particle starts from rest at extension 1.4 m on a vertical 20 N/m string. What kinetic energy in J remains at natural length?",
  b,start(4,1,0),"28/5","Subtract the rise in gravitational potential.",
  "Elastic energy released is ~10(1.4)^2=19.6~ J.",
  "The rise costs 14 J, leaving ~19.6-14=5.6~ J.");
ask("Upward boundary speed","A 1 kg mass rises from rest at extension 1.2 m on a cord of stiffness 25 N/m. Find the squared speed in SI units when the cord slackens.",
  b,start(8,0,1),12,"Use zero stored energy at the boundary.",
  "The kinetic energy there is ~25(1.2)^2/2-10(1.2)=6~ J.",
  "Thus ~v^2=2(6)=12~.");
ask("Check the highest point","A 1 kg mass starts from rest 3.4 m below a peg. The cord has length 2 m when unstretched and stiffness 25 N/m. Give its rise beyond natural length and nearest distance to the peg in m.",
  b,start(16,1,1),["21/20","19/20"],"Change the force law when the separation reaches 2 m.",
  "The remaining kinetic energy is ~25(1.4)^2/2-14=10.5~ J. Gravity alone removes this over ~10.5/10=1.05~ m.",
  "The nearest distance is ~2-1.05=0.95~ m. The peg is never reached.","ordered");
ask("A limiting release","A 1 kg load on a 20 N/m vertical string starts from rest at positive extension a. Find the value of a in m for which it just reaches natural length with zero speed.",
  b,start(16,0,0),1,"This is the boundary between a taut turn and a slack rise.",
  "The energy equation gives ~10a^2=10a~.",
  "As ~a>0~, the limiting extension is 1 m.");

section("Pass the anchor",undefined,11,[11,12,14,15],
  "On an unobstructed straight guide, put the fixed point at coordinate zero. The separation is ~L=\\lvert y\\rvert~. The force on the bead points towards zero whenever the string is taut. It vanishes throughout ~-l\\le y\\le l~. On a smooth horizontal track speed stays constant over this whole interval, including the crossing of the anchor.",
  ["Travel through the central gap","A 1 kg bead starts at rest at ~y=-2.75~ m on a smooth rail. Its cord has natural length 2 m and stiffness 16 N/m. The first 0.75 m contraction releases 4.5 J, giving speed 3 m/s. Between −2 and 2 m it travels at that speed for ~4/3~ s. The first right turn is at 2.75 m by symmetry."]);
ask("Sign and length","A particle at signed coordinate −2.75 m is joined to the origin by a cord of natural length 2 m. Give separation and extension in m.",
  c,start(0,0,0),["11/4","3/4"],"Distance to the origin is nonnegative.",
  "The separation is ~\\lvert-2.75\\rvert=2.75~ m.",
  "Hence the extension is ~2.75-2=0.75~ m.","ordered");
ask("Pull on the left","A bead at ~y=-3~ m on a line is tied to zero by a 2 m string of stiffness 16 N/m. Find the signed elastic force in N, right positive.",
  c,start(2,1,0),16,"Tension points towards zero.",
  "The extension is 1 m, giving magnitude 16 N.",
  "Zero lies to the right of the bead, so the signed force is positive 16 N.");
ask("Enter the central interval","A 1 kg bead on a horizontal rail is released at ~y=-3~ m. Its cord fixed at zero has natural length 2 m and stiffness 36 N/m. Find the speed in m/s at ~y=-2~ m.",
  c,start(4,1,1),6,"Use energy from one metre of extension.",
  "The stored energy falls from 18 J to zero.",
  "Thus ~v^2=36~ and the speed is 6 m/s.");
ask("Time with no pull","A bead crosses from −2 m to 2 m on an unobstructed smooth horizontal track at 6 m/s. The string attached to zero is slack throughout the interior. Find the travel time in s.",
  c,start(8,1,1),"2/3","Use the full distance between the two natural positions.",
  "With zero horizontal force the speed is constant over a distance of 4 m.",
  "The time is ~4/6=2/3~ s.");
ask("Pull on the right","A 2 m cord fixed at zero has stiffness 16 N/m. Find the elastic force in N, right positive, on a bead at ~y=2.5~ m.",
  c,start(14,1,0),-8,"The active side has changed.",
  "The extension is 0.5 m and the tension magnitude is 8 N.",
  "The bead now lies right of the fixed point, so the force is ~-8~ N.");

section("Begin above the peg",undefined,10,[16,17,19],
  "On a vertical guide take y positive downwards. A start above the peg has negative coordinate. If the initial separation is less than the natural length, the particle can pass zero unobstructed and continue freely until ~y=l~. The total fall is the difference of coordinates. The extension is still calculated from separation.",
  ["Include both parts of the fall","A 1 kg load starts at ~y=-1~ m, with natural length 2 m and stiffness 20 N/m. By ~y=2~ m it has fallen 3 m and gained 30 J. At extension 1 m the total fall is 4 m. Kinetic energy is ~40-10=30~ J. Tension acts upwards from this side of the peg."]);
ask("Locate the first event","A bead starts from rest 1 m above a fixed point on a clear vertical guide. The string has natural length 2 m. When does a downward fall first lead to stretching?",
  d,start(0,0,0),"At 2 m below the fixed point","Follow the separation on both sides of zero.",
  "The initial 1 m separation decreases to zero, then starts increasing.",
  "It first reaches 2 m on the lower side of the anchor.",["At the fixed point","At 2 m below the fixed point","After exactly 1 m of travel"]);
ask("Free-fall distance","A 1 kg bead starts 1.5 m above its anchor. Its string has natural length 2 m. Find the free descent to the lower natural position in m.",
  d,start(4,1,0),"7/2","Use a signed start coordinate.",
  "The start coordinate is −1.5 m and the end is 2 m.",
  "The drop is ~2-(-1.5)=3.5~ m.");
ask("Velocity at the second side","A bead is released from rest at ~y=-1.5~ m on a vertical guide. The 2 m cord tied to zero later straightens below the peg. Find the squared speed there in SI units.",
  d,start(8,1,1),70,"Gravity acts for the full free drop.",
  "Before stretching no energy is stored and the fall is 3.5 m.",
  "Thus ~v^2=2(10)(3.5)=70~.");
ask("After passing the peg","A 1 kg load is released from rest 1 m above the peg of a 2 m string with stiffness 40 N/m. Find kinetic energy in J when the load is 3 m below the peg.",
  d,start(12,0,1),20,"Keep total fall and extension separate.",
  "The fall is 4 m, giving 40 J. Extension is 1 m, storing 20 J.",
  "The kinetic energy is ~40-20=20~ J.");
ask("Infer a cord from an observed stop","A 1 kg bead starts at rest 1 m above an ideal anchor and turns 4 m below it. The cord’s natural length is 2 m. Find the stiffness in N/m.",
  d,start(16,0,0),25,"Use the whole vertical distance between rest positions.",
  "The drop of 5 m releases 50 J. The final extension is 2 m.",
  "Solve ~k(2)^2/2=50~ to obtain ~k=25~ N/m.");

section("Change the active string",undefined,12,[21,22,24,26],
  "Put anchors at 0 and 6 m on a smooth horizontal guide. Both strings have natural length 4 m. At position y between the anchors their extensions are ~\\max(0,y-4)~ on the left and ~\\max(0,2-y)~ on the right. The bead coasts from 2 to 4 m. Keep the kinetic energy at the second boundary as the initial energy for the new stretch.",
  ["Different stiffnesses at the two ends","A 1 kg bead starts at rest at 1 m. Right stiffness is 25 N/m and left stiffness 16 N/m. The right extension is 1 m, so speed reaches 5 m/s. It stays 5 m/s for 2 m. The left string then stores 12.5 J. Its extension is ~\\sqrt{25/16}=1.25~ m at the turn, giving ~y=5.25~ m before the right anchor."]);
ask("Test both lengths","A bead at 1 m lies between anchors at 0 and 6 m. Both cords are naturally 4 m long. Give the left and right extensions in metres.",
  e,start(0,0,0),[0,1],"Compare each gap separately with 4 m.",
  "The left gap is only 1 m. The right gap is 5 m.",
  "The left cord is slack and the right extends by ~5-4=1~ m.","ordered");
ask("An earlier release point","A 1 kg bead is released at 0.75 m between anchors at 0 and 6 m. Both natural lengths are 4 m. Right stiffness is 25 N/m. Find the speed in m/s when the right cord ceases pulling.",
  e,start(4,1,0),"25/4","Use only the initially active cord.",
  "Right extension is ~6-0.75-4=1.25~ m. The left cord stays slack.",
  "Thus ~v=\\sqrt{25(1.25)^2}=6.25~ m/s.");
ask("Travel with both strings loose","Two strings each of natural length 4 m join a bead to anchors 6 m apart. On a horizontal smooth track the bead enters the interval where neither pulls at 5 m/s. How long in s does it spend crossing that interval?",
  e,start(8,0,0),"2/5","Find where the right pull ends and the left begins.",
  "The boundaries are ~6-4=2~ m and 4 m. Travel at constant speed covers 2 m.",
  "The time is ~2/5=0.4~ s.");
ask("A new stiffness","A 1 kg bead enters a new stretch on a smooth horizontal rail at 5 m/s. The newly active cord has stiffness 16 N/m. No other string pulls. Find the greatest extension in m.",
  e,start(12,0,0),"5/4","Equate kinetic energy to final elastic energy.",
  "Solve ~25/2=16x^2/2~.",
  "Extension is positive, so ~x=5/4~ m.");
ask("Check an intermediate speed","At 4 m a 1 kg bead moving right at 5 m/s begins to stretch the left cord of stiffness 25 N/m. The right cord stays loose. Find the squared speed in SI units at 4.6 m on the smooth rail.",
  e,start(14,0,1),16,"Use the extra displacement after 4 m.",
  "Extension is 0.6 m. The energy equation gives ~v^2=25-25(0.6)^2~.",
  "Thus ~v^2=25-9=16~.");
ask("Predict the first return","A 1 kg bead starts at rest at 0.75 m between anchors 0 and 6 m. The cords have equal stiffness 25 N/m and natural length 4 m each. Find the coordinate in m at the next rest position.",
  e,start(16,1,1),"21/4","The final active cord must store the original energy.",
  "Initial right extension is ~6-0.75-4=1.25~ m. Equal stiffness requires final left extension 1.25 m.",
  "The coordinate is ~4+1.25=5.25~ m, short of the far anchor.");
ask("Require clearance","A 1 kg bead at 5 m/s starts stretching a cord from zero extension on a smooth horizontal track. A stop lies 2 m ahead. Find the stiffness in N/m that makes it arrive at the stop with zero speed.",
  e,start(16,0,0),"25/4","Treat the stop as a boundary and ask for zero residual kinetic energy.",
  "Initial energy is 12.5 J, so ~k(2)^2/2=12.5~.",
  "This gives ~k=25/4~ N/m. A smaller stiffness would allow arrival with positive speed.");

section("Exit check",undefined,7,[28,29,30],
  "At each new point record position, velocity and active links. Check energy and the sign of the next force. If a solid obstacle lies before the predicted turn, stop the current calculation there. Without an impact rule the later path is undetermined.",
  ["Test a shorter rail","A 1 kg bead enters the left stretch at 4 m travelling right at 5 m/s. Stiffness is 16 N/m. The free prediction is a turn at 5.25 m. A barrier at 5 m is reached first with ~v^2=25-16=9~. The arrival speed is 3 m/s. The turn at 5.25 m cannot occur on this rail."]);
ask("Exit · free rise","A 1 kg mass reaches natural length moving upwards with kinetic energy 2.4 J. The peg is still 2 m above. Find the additional rise in m before the first turn.",
  b,start(8,0,0),"6/25","Tension has fallen to zero.",
  "During the next part gravity alone removes the kinetic energy.",
  "The rise is ~2.4/10=0.24~ m, well short of the peg.");
ask("Exit · direction reversal","A 1 kg bead released from rest at −3 m on a smooth horizontal line passes unobstructed through the origin. A 2 m string fixed there has stiffness 16 N/m. Give the right turning coordinate in m and the signed force there in N.",
  c,start(16,1,0),[3,-16],"Restore the original elastic energy on the other side.",
  "The extension must again be 1 m, now at ~y=3~ m.",
  "The pull points back to zero, so ~F=-16~ N.","ordered");
ask("Exit · a barrier first","A bead of mass 1 kg begins stretching a 16 N/m horizontal cord at 4 m with speed 5 m/s. The rail ends at 4.75 m. Find the speed in m/s just before reaching the end.",
  e,start(14,0,0),4,"Check whether energy permits a 0.75 m extension.",
  "Here ~v^2=25-16(0.75)^2=16>0~.",
  "The rail ends before the turn and the arrival speed is 4 m/s.");

export const fmSlackStagesDeck=assemble(advancedLessons.find(l=>l.id==="fmSlackStages")!,groups,cards,{model:a,seed:start(0,0,0)},{
  hook:"A bead passes its anchor. At which two points does the string actually change the motion?",
  objective:"Transfer velocity across slack and taut intervals and select the first attainable event.",
  success:"I can track signed position while using a nonnegative length and I can test whether a predicted turn lies beyond an obstacle.",
  codes:"9231 Further Mechanics · Hooke’s law · 3.4",
  homework:"A 1 kg bead on a smooth horizontal rail has anchors at 0 and 7 m. The left and right cords have natural lengths 5 and 4 m and stiffnesses 36 and 16 N/m respectively. Release it from rest at 1.5 m. Find both slack boundaries and the speed between them. Find the first right turning position. If a barrier is installed at 5.8 m, determine which event happens first and give the arrival speed.",
  examples,notes:[
    ["Distance","Use the magnitude of the separation from the anchor."],
    ["Switch","Match velocity at a continuous elastic boundary."],
    ["Slack","Keep gravity if the track is vertical."],
    ["Two cords","Check each extension independently at each stage."],
    ["Events","Compare a turning point with any earlier obstacle."]
  ]
});
