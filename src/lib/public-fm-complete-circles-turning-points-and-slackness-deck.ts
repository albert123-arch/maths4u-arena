import {advancedLessons} from "./public-advanced-lessons";
import type {FMSlackModel} from "./public-fm-complete-circles-turning-points-and-slackness-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<FMSlackModel>();
const a="fmSlackTurn",b="fmSlackRelease",c="fmSlackLimit",d="fmSlackRigid",e="fmSlackBorder";
const start=(...v:number[])=>[...v,0];

section("Test the speed and the constraint",undefined,10,[1,2,4],
  "A particle is projected from the bottom of a vertical circle with speed u. Write ~k=u^2/(gr)~, take ~g=10~ metres per second squared and measure ~\\theta~ from the downward vertical. On the rising arc ~V=v^2/(gr)=k-2+2\\cos\\theta~ and ~C=Q/(mg)=k-2+3\\cos\\theta~, with Q positive inwards. A real speed needs ~V\\ge0~. A taut string or an inside track also needs ~C\\ge0~. On the way up, cosine decreases from 1 to −1.",
  ["Two candidate zeros","Take ~k=1.2~ on a string. The speed test reaches zero at ~\\cos\\theta=0.4~. The tension test reaches zero at ~\\cos\\theta=0.8/3~. Since 0.4 is larger, the speed reaches zero first. At that instant ~C=0.4>0~. The particle turns back under tension and never reaches the second candidate."]);
ask("Order the roots","During the rising half of a circle, a calculation suggests events at ~\\cos\\theta=0.5~ and ~\\cos\\theta=0.2~. Which would be encountered first?",
  a,start(0,0,0),"The value 0.5","Begin at the bottom, where cosine is 1.",
  "Cosine decreases as the angle increases towards 180 degrees.",
  "The larger candidate value 0.5 is reached first.",["The value 0.5","The value 0.2","They occur together"]);
ask("A low launch","A particle on a string has ~k=1~. Find the cosine of the angle at which its speed becomes zero, measured from the downward vertical.",
  a,start(4,0,0),"1/2","Set the speed test equal to zero.",
  "~1-2+2\\cos\\theta=0~.",
  "Thus ~\\cos\\theta=1/2~. The tension test there is positive.");
ask("Tension at a turn","A 1 kg particle on a string has ~k=1~. At its highest position ~v=0~ and ~\\cos\\theta=1/2~. Find the tension in N using ~g=10~.",
  a,start(16,0,0),5,"No radial acceleration is needed at the turning instant.",
  "~T-mg\\cos\\theta=0~.",
  "Hence ~T=10(1/2)=5~ N. The particle can turn while the string is taut.");
ask("Two simultaneous zeros","At what value of k do both the speed and tension first vanish at the horizontal radius?",
  a,start(16,1,0),2,"Use ~\\cos90^\\circ=0~.",
  "At this position both tests reduce to ~k-2~.",
  "Both vanish when ~k=2~. Gravity acts tangentially and the particle starts to return.");
ask("A measured turning height","A particle moves inside a smooth vertical track of radius 2 m. It starts at the bottom and turns after gaining 0.6 m in height. With ~g=10~, find k.",
  a,start(10,0,1),"3/5","Obtain the bottom speed squared by energy.",
  "~u^2=2(10)(0.6)=12~.",
  "~k=12/(10\\times2)=3/5~. The particle is still below the centre at its turn.");

section("Identify a release above the side",undefined,10,[6,7,9,10],
  "For a string with ~2<k<5~, the tension reaches zero when ~\\cos\\theta=(2-k)/3~. At that position ~V=(k-2)/3>0~. A further increase of the angle would require a negative tension. The particle leaves the circular path with a non-zero tangential velocity. A one-sided smooth inner track gives the same release condition.",
  ["An inaccessible speed root","With ~k=3.2~, tension vanishes at cosine −0.4 and speed would vanish at cosine −0.6. The particle reaches −0.4 first with ~V=0.4~. On a radius of 3 m this gives ~v^2=12~. The speed root belongs to an extension of the circular equations past release."]);
ask("Which test fails?","A particle on a string has ~k=3.5~. Which event occurs first on the way up?",
  b,start(0,0,0),"Tension reaches zero with positive speed","Compare both cosine candidates.",
  "For speed the root is −0.75. For tension the root is −0.5.",
  "The particle reaches −0.5 first with ~V=0.5~. It loses tension while moving.",["Speed reaches zero","Tension reaches zero with positive speed","The particle reaches the top"]);
ask("Locate the release","A particle on a string is projected from the bottom with ~k=3.5~. Find the release angle in degrees from the downward vertical.",
  b,start(16,0,0),120,"Set ~C=0~.",
  "~\\cos\\theta=(2-3.5)/3=-1/2~.",
  "On the rising arc the corresponding angle is 120 degrees.");
ask("Find the speed at loss of contact","A particle moves on the inside of a smooth 2 m radius track with ~k=4.4~. Use ~g=10~. Find the speed in m/s at separation.",
  b,start(16,1,1),4,"Substitute the reaction root into the speed expression.",
  "At ~C=0~, ~\\cos\\theta=-0.8~ and ~V=2.4-1.6=0.8~.",
  "~v^2=0.8(20)=16~ gives ~v=4~ m/s.");
ask("Height at slackening","A 2 m string goes slack on the ascent when ~\\cos\\theta=-4/5~. Find the height above the bottom in metres.",
  b,start(14,1,0),"18/5","The angle is measured from the downward vertical.",
  "~h=r(1-\\cos\\theta)=2(1+4/5)~.",
  "Hence ~h=18/5~ m, still below the top at 4 m.");
ask("Invert a release observation","Contact with the inside of a smooth circle is first lost at ~\\cos\\theta=-1/3~ with positive speed. Find the bottom parameter k.",
  b,start(12,0,1),3,"The normal reaction is zero there.",
  "~0=k-2+3(-1/3)~.",
  "Thus ~k=3~. The speed test gives ~V=1/3>0~, consistent with release.");

section("The limiting complete circle",undefined,11,[11,12,14,15],
  "At the top, ~V=k-4~ and ~C=k-5~. For a light string or a particle pressing on the inside of a track the stronger requirement is ~k\\ge5~. At equality ~v^2=gr~ and the contact force vanishes only at the top. Immediately to either side the force is positive. Zero at this single point permits the limiting complete circle. Strictly positive tension everywhere requires ~k>5~.",
  ["The lowest qualifying speed","For a string of length 1.8 m the minimum bottom speed is ~\\sqrt{5(10)(1.8)}=3\\sqrt{10}~ m/s. Then ~v_{\\rm top}^2=18~ and weight alone supplies the top resultant. For mass 0.4 kg, the bottom tension is ~6mg=24~ N."]);
ask("Choose the stronger test","A particle on a light string has enough energy to have positive speed at the top if it remained constrained. What else is necessary for the full circle?",
  c,start(0,0,0),"Non-negative tension around the circle","Energy does not specify the sign of the force.",
  "The string cannot push outwards. Its tension is smallest at the top.",
  "A non-negative top tension ensures non-negative tension throughout the circle.",["Zero tension at the bottom","A constant speed","Non-negative tension around the circle"]);
ask("Minimum launch speed","A particle on a 2 m string is launched from the bottom. With ~g=10~, find the least speed in m/s for a complete circle, allowing the limiting case.",
  c,start(4,0,0),10,"Use the worst tension at the top.",
  "~u^2\\ge5gr=5(10)(2)=100~.",
  "The least positive speed is 10 m/s.");
ask("Moving at zero reaction","At the limiting complete circle on an inside track of radius 2 m, find the top speed squared using ~g=10~.",
  c,start(16,0,1),20,"At the top the weight alone provides the radial force.",
  "~mg=mv^2/r~.",
  "Hence ~v^2=gr=20~. Zero reaction here does not mean zero velocity.");
ask("Above the threshold","A 1 kg particle moves inside a smooth circular track with ~k=6~. Take ~g=10~. Find the smallest normal reaction in N during the circle.",
  c,start(16,1,1),10,"The smallest cosine is −1.",
  "At the top ~C=k-5=1~.",
  "The normal is ~mgC=10~ N there and larger elsewhere.");
ask("A strict requirement","A test demands strictly positive tension at every point of a vertical circle, including its top. The dimensionless k must be a whole number. Find its smallest permitted value.",
  c,start(8,0,0),6,"Check whether equality is allowed.",
  "The top tension is ~mg(k-5)~.",
  "Strict positivity requires ~k>5~. The least integer is 6.");

section("Rods and threaded beads",undefined,10,[16,17,19],
  "A rigid rod can push and a bead threaded on a smooth wire stays constrained when Q changes sign. For these two-sided constraints a zero of Q alone is no reason to leave. With ~0<k<4~ speed reaches zero before the top. With ~k>4~ the particle passes the top with positive speed. For ~4<k<5~ the constraint acts outwards near the top.",
  ["A rod passes the force zero","A rod of length 2 m has ~k=3~. Then ~C=0~ at ~\\cos\\theta=-1/3~ where ~V=1/3~. The rod can push after this point. At ~\\cos\\theta=-1/2~ the speed is zero and ~C=-1/2~. The particle turns there. A string would have gone slack earlier."]);
ask("Select a two-sided constraint","Which of these can maintain the circular path while supplying a force away from the centre?",
  d,start(0,0,0),"A smooth wire through a bead","Ask whether the contact is one-sided.",
  "The wire passes through the bead and can exert a reaction from either side.",
  "It can supply a negative signed inward force.",["A smooth wire through a bead","A light string tied to the centre","An inside surface pushing towards the centre"]);
ask("A turn above the horizontal","A rigid rod carries a particle with ~k=3~ from the bottom. Find its turning angle in degrees from the downward vertical.",
  d,start(16,0,0),120,"For a rod use the speed root even after the force has reversed.",
  "~0=3-2+2\\cos\\theta~ gives ~\\cos\\theta=-1/2~.",
  "The angle is 120 degrees, above the side.");
ask("Quantify the push","A 1 kg particle on a rigid rod has ~k=4.5~. Take ~g=10~. Give the signed rod force at the top in N, inward positive.",
  d,start(16,1,0),-5,"Evaluate C at the crest.",
  "~C=4.5-5=-0.5~.",
  "~Q=10(-0.5)=-5~ N. The force acts outwards.");
ask("Threaded bead at the crest","A bead is threaded on a smooth vertical ring of radius 2 m. For ~k=4.5~ and ~g=10~, find the squared speed at the top.",
  d,start(16,1,1),10,"A negative signed reaction is possible.",
  "~V=k-4=0.5~.",
  "~v^2=0.5gr=10~. The bead passes the top.");
ask("Maximum angle back to k","A threaded bead turns when ~\\cos\\theta=-3/4~. Find its launch parameter k.",
  d,start(12,0,1),"7/2","Use ~V=0~ at a turn.",
  "~0=k-2+2(-3/4)~.",
  "Hence ~k=7/2~. The negative value of C there is allowed.");

section("Borderline motion",undefined,12,[21,22,24,26],
  "At ~k=4~ for a rod or threaded bead, ~v^2=2gr(1+\\cos\\theta)~. The speed approaches zero as the crest is approached. If the small remaining angle in radians is ~\\delta=\\pi-\\theta~, then ~v=2\\sqrt{gr}\\sin(\\delta/2)\\approx\\sqrt{gr}\\,\\delta~. The time for the last part grows without bound as the target tends to the crest. There is no finite-time passage. A string with the same k loses tension earlier.",
  ["Two systems with the same energy","For ~k=4~, a rod approaches the crest indefinitely. A string first has ~C=0~ at ~\\cos\\theta=-2/3~ with ~V=2/3~. On a circle of radius 1.5 m the string releases its particle with ~v^2=10~. The same launch data give different physical outcomes."]);
ask("Interpret the limiting rod","A rigid rod has ~k=4~ exactly. Which description fits the ideal motion from the bottom?",
  e,start(0,0,0),"Approaches the top without passing it in finite time","Consider the speed as the remaining angle tends to zero.",
  "The speed tends to zero in proportion to the remaining angle.",
  "The time required to reach zero remaining angle diverges. The rod cannot carry the particle past the crest in finite time at this energy.",["Passes the top with positive speed","Approaches the top without passing it in finite time","Releases the particle at zero force"]);
ask("Replace the rod","A string has ~k=4~. Give the cosine of the angle from the downward vertical at the first loss of tension.",
  e,start(16,0,1),"-2/3","Test the string force before testing the top speed.",
  "~0=4-2+3\\cos\\theta~ gives ~\\cos\\theta=-2/3~.",
  "~V=2-4/3=2/3>0~ there. Release precedes the crest.");
ask("Speed near the top","A rod has ~k=4~ and radius 2 m. Take ~g=10~. At ~\\cos\\theta=-0.99~, find the squared speed.",
  e,start(12,0,0),"2/5","Use the small difference ~1+\\cos\\theta~.",
  "~V=2(1-0.99)=0.02~.",
  "~v^2=20(0.02)=0.4~. The speed is still positive.");
ask("Count the isolated zeros","A string with ~k=5~ completes one revolution from the bottom. At how many distinct points on the circle is the tension zero?",
  e,start(16,1,1),1,"Write the force test as a multiple of ~1+\\cos\\theta~.",
  "~C=3(1+\\cos\\theta)~ vanishes only when cosine is −1.",
  "This is the single top point. Everywhere else tension is positive.");
ask("A strict integer speed","A 2 m rigid rod moves in a vertical circle. Use ~g=10~. The launch speed in m/s must be an integer. Find the smallest speed that carries the particle past the crest.",
  e,start(8,0,0),9,"A complete rod circle needs strict inequality.",
  "~u^2>4gr=80~.",
  "Since ~8^2=64~ and ~9^2=81~, the least integral speed is 9 m/s.");
ask("A measured force maximum","A 0.5 kg particle on a string just completes a vertical circle with zero top tension. Find the greatest tension in N, using ~g=10~.",
  e,start(8,1,0),30,"At the bottom ~C=k+1~.",
  "The limiting circle has ~k=5~. The largest cosine is 1, at the bottom.",
  "The maximum tension is ~6mg=30~ N.");
ask("Allow an interval of radii","A particle is projected at 12 m/s at the bottom of a string circle. Use ~g=10~. Find the largest string length in metres for a complete circle including the limiting case.",
  e,start(16,1,0),"72/25","Hold speed fixed in ~u^2\\ge5gr~.",
  "~144\\ge50r~.",
  "Hence ~r\\le144/50=72/25~ m. Equality is allowed for a limiting string circle.");

section("Exit · state which equation stops applying",undefined,7,[28,29,30],
  "Identify the constraint and compare the first reachable zeros. For a release with positive speed, further motion requires a new model. At a turning point the velocity reverses along the path. For a limiting full circle, examine the nearby force sign before declaring release.",
  ["Check a claim","A string of length 2 m is launched with ~u^2=84~. Then ~k=4.2~. Energy alone predicts a positive top speed, but the tension test at the top gives ~C=-0.8~. The first loss is actually at ~\\cos\\theta=-11/15~ and ~v^2=44/3~. Continuing the string equations above that angle would give an impossible pull."]);
ask("Exit · stop or release?","A 1 kg particle on a 2 m string starts with ~u^2=30~. Use ~g=10~. Find the tension in N at its first turning point.",
  a,start(14,0,0),"5/2","Compute k and the speed root.",
  "~k=30/20=1.5~. At the turn ~\\cos\\theta=1-k/2=1/4~.",
  "The tension is ~mg\\cos\\theta=5/2~ N, still positive.");
ask("Exit · reconstruct the launch","A string goes slack on the ascent at ~\\cos\\theta=-0.6~. Use ~g=10~ and radius 2 m. Find the squared launch speed at the bottom.",
  b,start(14,0,0),76,"Solve ~C=0~ for k.",
  "~k=2-3(-0.6)=3.8~.",
  "Hence ~u^2=3.8(20)=76~. The release speed squared is positive.");
ask("Exit · choose the constraint","At ~k=4.6~, how many of a string, an inside track, a rigid rod and a smooth wire through a bead permit a complete circle?",
  d,start(16,1,1),2,"Compare with both critical values.",
  "~4.6>4~ gives positive top speed. Both rod and threaded bead permit negative Q.",
  "~4.6<5~ would require the other two constraints to push outwards. Exactly two permit the circle.");

export const fmSlackDeck=assemble(advancedLessons.find(l=>l.id==="fmSlack")!,groups,cards,{model:a,seed:start(0,0,0)},{
  hook:"A force gauge touches zero. Has the particle left its circle, turned around or continued over the top?",
  objective:"Compare speed and force zeros to classify turning, release, asymptotic approach and complete circles.",
  success:"I can justify which root is reached first, including cases where a zero constraint force is physically allowed.",
  codes:"9231 Further Mechanics · Circular motion · 3.3",
  homework:"A 1 kg particle starts at the bottom of a 2 m vertical circle with speed 9 m/s. Take g = 10 metres per second squared. For a string find the cosine at first release and the squared speed there. Replace the string by a light rigid rod and find the squared top speed and signed force at the crest.",
  examples,notes:[
    ["Order","On ascent from the bottom the larger cosine occurs first."],
    ["String","Required tension cannot be negative."],
    ["Track","A smooth inner surface can only push towards the centre."],
    ["Rod","The force can reverse, but speed squared must remain non-negative."],
    ["Boundary","A stationary limiting crest and a moving point of zero tension have different outcomes."]
  ]
});
