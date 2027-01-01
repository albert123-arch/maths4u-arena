import {advancedLessons} from "./public-advanced-lessons";
import type {FMVerticalModel} from "./public-fm-vertical-circles-energy-and-signed-radial-forces-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<FMVerticalModel>();
const a="fmVerticalEnergy",b="fmVerticalString",c="fmVerticalRod",d="fmVerticalStart",e="fmVerticalGauge";
const start=(...v:number[])=>[...v,0];

section("Height before speed",undefined,10,[1,2,4],
  "Work in a vertical circle of radius r with angle ~\\theta~ measured from the downward vertical. On the right-hand arc a particle has coordinates ~(r\\sin\\theta,-r\\cos\\theta)~ relative to the centre. Its height above the bottom is ~h=r(1-\\cos\\theta)~. For motion without energy loss from the bottom with speed u, ~v^2=u^2-2gh~. Use ~g=10~ metres per second squared throughout.",
  ["A point above the centre","A threaded bead starts at 12 m/s at the bottom of a smooth circle of radius 2 m. At ~\\theta=120^\\circ~, ~h=2(1+1/2)=3~ m. Hence ~v^2=144-60=84~ and ~v=2\\sqrt{21}~ m/s. Using the height above the centre would miss the first 2 m of the rise."]);
ask("Set the zero level","A bead on a vertical hoop has radius of motion 2 m. The angle from the downward vertical is zero. What is its height in metres above the lowest point?",
  a,start(0,0,0),0,"Use the downward vertical as the starting radius.",
  "The bead is 2 m below the centre.",
  "Its height above the bottom is ~2(1-\\cos0)=0~ m.");
ask("Locate the bead","A particle is at ~60^\\circ~ from the downward vertical on the rising side of a 2 m radius circle. Find its height in metres above the bottom.",
  a,start(4,0,0),1,"Subtract the vertical projection from r.",
  "~h=2(1-\\cos60^\\circ)~.",
  "As ~\\cos60^\\circ=1/2~, the rise is 1 m.");
ask("At the side","A bead threaded on a smooth vertical hoop of radius 3 m starts at 13 m/s at the bottom. Find its squared speed at centre height, using ~g=10~.",
  a,start(8,1,0),109,"The rise to the side is one radius.",
  "Conservation of energy gives ~v^2=13^2-2(10)(3)~.",
  "The squared speed is 109 square metres per second squared.");
ask("Across a diameter","A threaded bead goes from the bottom to the top of a 3 m radius vertical circle. It starts at 14 m/s and loses no energy. With ~g=10~ find the squared speed at the top.",
  a,start(16,1,1),76,"The total rise is 6 m.",
  "~v^2=14^2-2(10)(6)~.",
  "Hence ~v^2=76~. The positive value is consistent with reaching the top.");
ask("Infer the angle from speed","A smooth vertical hoop has radius 2 m. The squared speed falls from 169 at the bottom to 109 on the ascent. Take ~g=10~. Find ~\\cos\\theta~ for the angle from the downward vertical.",
  a,start(12,0,0),"-1/2","Find the rise from the change in squared speed.",
  "~h=(169-109)/20=3~ m.",
  "~2(1-\\cos\\theta)=3~ gives ~\\cos\\theta=-1/2~, above the centre.");

section("Resolve towards the centre",undefined,10,[6,7,9,10],
  "Let Q be the signed radial force exerted by the constraint, positive inwards. The inward component of weight is ~-mg\\cos\\theta~. Therefore ~Q-mg\\cos\\theta=mv^2/r~. At the bottom gravity opposes inward acceleration. At the side gravity has no radial component. At the top gravity helps. A string can pull but cannot push, so its Q must be non-negative.",
  ["Compare the endpoints","A 0.5 kg particle on a 1.5 m string passes the bottom at 10 m/s. The bottom tension is ~0.5(100/1.5+10)=115/3~ N. At the top ~v^2=100-60=40~. The tension there is ~0.5(40/1.5-10)=25/3~ N. Both tensions are positive and the difference is 30 N."]);
ask("Choose the bottom equation","A particle on a taut string passes the lowest point at speed v. Let T be tension. Which expression equals ~mv^2/r~ there?",
  b,start(0,0,0),"Tension minus weight","At the bottom the centre lies above the particle.",
  "The tension acts towards the centre, while the weight acts downwards.",
  "The inward resultant is ~T-mg~.",["Tension minus weight","Weight minus tension","Tension plus weight"]);
ask("Find the bottom pull","A 1 kg particle on a 2 m string passes the bottom at 10 m/s. With ~g=10~, find the tension in N.",
  b,start(5,0,0),60,"Resolve upwards.",
  "~T-10=100/2=50~.",
  "The string must pull with 60 N.");
ask("At centre height","A 2 kg particle on a string of length 2 m passes the bottom at 10 m/s. With ~g=10~, find the tension in N when it reaches the side of the vertical circle.",
  b,start(8,1,0),60,"Use energy first and then resolve horizontally.",
  "~v^2=100-2(10)(2)=60~. Gravity has no horizontal component.",
  "~T=2(60)/2=60~ N.");
ask("A zero top reading","A 1 kg particle on a 2 m string passes the bottom at 10 m/s. With ~g=10~, find the tension in N at the top.",
  b,start(16,0,0),0,"The top speed is positive, but gravity may provide the entire radial force.",
  "At the top ~v^2=100-80=20~.",
  "~T+10=20/2~ gives ~T=0~. This is a limiting case.");
ask("Above the limit","A 2 kg particle on a 2 m string passes the bottom at 12 m/s. Find the top tension in N, taking ~g=10~.",
  b,start(16,1,1),44,"The gain in height is 4 m.",
  "~v^2=144-80=64~. At the top the required inward force is ~2(64)/2=64~ N.",
  "Weight supplies 20 N, leaving 44 N for the tension.");

section("What does a negative radial force mean?",undefined,11,[11,12,14,15],
  "A light rigid rod can push outwards as well as pull inwards. A smooth wire threaded through a bead can also supply either radial sign. With bottom speed u, substitute energy into the inward equation to get ~Q=m(u^2/r-2g+3g\\cos\\theta)~. A negative Q means the constraint acts away from the centre. On a string or a one-sided inner track, the same calculation signals a breakdown of the circular model.",
  ["A wire pushes near the top","A 2 kg bead on a smooth vertical ring of radius 1 m starts at the bottom with ~u^2=46~. At the top ~v^2=6~. Thus ~Q=2(6-10)=-8~ N. The wire pushes outwards with magnitude 8 N. Weight supplies 20 N inward and the resultant is 12 N inward."]);
ask("Read a negative sign","For a bead threaded on a smooth wire the force towards the centre is calculated as ~Q=-5~ N. Which interpretation is valid?",
  c,start(0,0,0),"The wire exerts 5 N outwards","Decide whether the constraint can act in either direction.",
  "A threaded bead can receive a force on either side of the wire.",
  "The negative sign means the actual reaction points away from the centre.",["The bead leaves the wire","The wire exerts 5 N outwards","The speed is negative"]);
ask("A rod in compression","A 1 kg particle rotates on a 2 m rigid rod with bottom speed squared 90. Take ~g=10~ and inward positive. Find Q in N at the top.",
  c,start(16,0,0),-5,"Compute the squared top speed by energy.",
  "~v^2=90-80=10~.",
  "~Q+10=10/2~ gives ~Q=-5~ N. The rod pushes outwards.");
ask("Force reversal","A 1 kg bead is threaded on a smooth vertical hoop of radius 2 m. The squared bottom speed is 90. Use ~g=10~. Find ~\\cos\\theta~ when the wire force first vanishes on the ascent.",
  c,start(12,1,0),"-5/6","Set the combined expression for Q to zero.",
  "~Q=90/2-20+30\\cos\\theta=25+30\\cos\\theta~.",
  "~Q=0~ gives ~\\cos\\theta=-5/6~. At this angle the squared speed is ~50/3>0~.");
ask("A larger launch speed","A 1 kg threaded bead on a hoop of radius 2 m has squared bottom speed 110. Find the signed top reaction in N, taking ~g=10~ and inward positive.",
  c,start(16,1,1),5,"Check the change in speed before resolving.",
  "At the top ~v^2=110-80=30~.",
  "~Q=30/2-10=5~ N. The wire now pushes inwards.");
ask("Replace a rod by a string","A rod calculation gives ~Q=0~ at an angle above the horizontal and ~Q<0~ for every larger angle up to the top. Speed stays positive. Could a light string sustain that entire arc?",
  c,start(11,0,0),"No, it would need to push","Check the physical meaning of a string tension.",
  "At the zero of Q the string no longer needs to pull.",
  "Beyond it a push would be required. A light string cannot provide this, so it goes slack.",["Yes, positive speed suffices","Yes, tension reverses","No, it would need to push"]);

section("Change the starting point",undefined,10,[16,17,19],
  "If the initial speed is u at angle ~\\theta_0~, use the actual change in height. Then ~v^2=u^2+2gr(\\cos\\theta-\\cos\\theta_0)~. Substitution gives ~Q=m(u^2/r-2g\\cos\\theta_0+3g\\cos\\theta)~. The start angle and the current angle are measured from the same downward radius.",
  ["Start above the centre","A 1 kg threaded bead is sent upwards from ~120^\\circ~ on a 3 m hoop at 8 m/s. From that point the top is only 1.5 m higher. Then ~v_{\\rm top}^2=64-30=34~ and ~Q_{\\rm top}=34/3-10=4/3~ N. Subtracting the energy for a full diameter would falsely rule out the motion."]);
ask("Start on the rising arc","A bead on a hoop of radius 2 m begins at ~60^\\circ~ from the downward vertical. How many metres does it still have to rise to reach the top?",
  d,start(0,0,0),3,"Subtract its current height from the diameter.",
  "The start is ~2(1-1/2)=1~ m above the bottom.",
  "The top is 4 m above the bottom, leaving a rise of 3 m.");
ask("Reach the side from a raised start","A bead begins with squared speed 90 at ~60^\\circ~ on a 2 m hoop. Use ~g=10~. Find the squared speed at ~90^\\circ~.",
  d,start(6,0,0),70,"The cosine at the side is zero.",
  "~v^2=90+40(0-1/2)~.",
  "The squared speed is 70. Only 1 m of height has been gained.");
ask("Force from an elevated launch","A 2 kg threaded bead starts with squared speed 90 at ~60^\\circ~ from the downward vertical on a 2 m ring. With ~g=10~, find its signed top force in N, inward positive.",
  d,start(16,0,0),10,"Use the 3 m rise to the top.",
  "~v_{\\rm top}^2=90-60=30~.",
  "~Q_{\\rm top}=2(30/2-10)=10~ N.");
ask("Launch at the side","A 2 kg threaded bead starts at the side of a 2 m ring with squared speed 110. Use ~g=10~. Give the squared top speed and the inward wire force in N.",
  d,start(16,1,1),[70,50],"The height change from the side to the top is one radius.",
  "~v^2=110-2(10)(2)=70~.",
  "~Q=2(70/2-10)=50~ N.","ordered");
ask("Reconstruct a start","A bead starts on the rising side of a 2 m ring with squared speed 90. It arrives at the top with squared speed 40. With ~g=10~, find the cosine of its starting angle from the downward vertical.",
  d,start(4,1,0),"1/4","Solve the energy relation backwards.",
  "~40=90+40(-1-\\cos\\theta_0)~.",
  "Thus ~1+\\cos\\theta_0=5/4~ and ~\\cos\\theta_0=1/4~.");

section("Work backwards from a force reading",undefined,12,[21,22,24,26],
  "A force gauge can give speed through ~v^2=r(Q/m-g\\cos\\theta)~. Recover a second speed by energy. From bottom to top, ~Q_b=m(u^2/r+g)~ and ~Q_t=m(u^2/r-5g)~. Their difference is ~6mg~. This shortcut compares signed constraint forces for the same uninterrupted motion.",
  ["A ratio at the endpoints","A 2 kg particle on a string of length 1.5 m has bottom tension four times its top tension. Since ~Q_b-Q_t=120~ N, ~3Q_t=120~ gives ~Q_t=40~ N and ~Q_b=160~ N. The squared bottom speed is ~1.5(160/2-10)=105~. The top tension is positive, consistent with a taut string."]);
ask("Use the gauge difference","A 1 kg particle makes a complete vertical circle on a light string. With ~g=10~, by how many newtons does the bottom tension exceed the top tension?",
  e,start(0,0,0),60,"Subtract the two expressions involving the same bottom speed.",
  "The speed terms cancel and the remaining difference is ~6mg~.",
  "For a 1 kg particle this gives 60 N.");
ask("Recover the bottom speed squared","A 1 kg particle on a 2 m string has top tension 10 N. With ~g=10~, find its squared bottom speed.",
  e,start(16,0,0),120,"Find the top speed before adding the lost energy.",
  "~v_t^2=2(10+10)=40~.",
  "Descending 4 m adds 80 to speed squared, so ~u^2=120~.");
ask("Compare two readings","A 2 kg particle on a 2 m string has top tension 20 N. Find the bottom and side tensions in N, in that order, taking ~g=10~.",
  e,start(16,1,1),[140,80],"The side lies halfway in height and its cosine is zero.",
  "The bottom tension exceeds the top by 120 N, giving 140 N.",
  "At the side the force exceeds the top reading by ~3mg=60~ N, giving 80 N.","ordered");
ask("A ratio rather than a reading","On a taut string the bottom tension is seven times the top tension. The particle has mass 2 kg. Use ~g=10~. Find the top tension in N.",
  e,start(10,0,1),20,"Subtract one copy of the top tension from seven copies.",
  "~7T_t-T_t=6mg=120~.",
  "Thus ~6T_t=120~ and ~T_t=20~ N.");
ask("A side sensor","A 1 kg particle on a 2 m string has tension 40 N at centre height. Use ~g=10~. Find the squared speed at the bottom.",
  e,start(8,0,0),120,"At the side the tension is the whole inward force.",
  "~v_s^2=40(2)=80~.",
  "The bottom is 2 m lower, so ~u^2=80+40=120~.");
ask("Recover a mass","A vertical circle gives bottom and top tension readings of 175 N and 25 N. Use ~g=10~. Find the particle mass in kg.",
  e,start(12,1,0),"5/2","Use the difference of the readings.",
  "~175-25=6m(10)~.",
  "Hence ~m=150/60=5/2~ kg.");
ask("An intermediate force","A particle of mass 2 kg has top tension 20 N in a complete vertical circle. With ~g=10~, find its tension in N at ~120^\\circ~ from the downward vertical.",
  e,start(9,1,1),50,"Relative to the top, only the cosine term changes.",
  "~Q-Q_t=3mg(\\cos120^\\circ+1)=60(1/2)=30~ N.",
  "Thus ~Q=20+30=50~ N.");

section("Exit · verify energy and radial signs",undefined,7,[28,29,30],
  "Use the same height reference throughout. First test the squared speed, then check the direction of the constraint force. If the assumed constraint cannot supply the sign obtained, stop applying the circular equations beyond the first failure.",
  ["A complete wire calculation","A 0.5 kg bead moves from the bottom with ~u^2=50~ on a smooth 1 m ring. At ~120^\\circ~ it has risen 1.5 m and ~v^2=20~. Then ~Q=0.5(20-5)=7.5~ N inward. At the top the same bead has ~v^2=10~ and ~Q=0~, consistent with a threaded bead."]);
ask("Exit · recover the height","A lossless vertical ascent reduces a particle's speed from 11 m/s to 7 m/s. With ~g=10~, find the gain in height in metres.",
  a,start(10,0,0),"18/5","Use the difference of the squares.",
  "~2gh=121-49=72~.",
  "Thus ~h=72/20=18/5~ m.");
ask("Exit · a signed reading","A 2 kg bead on a smooth wire of radius 1 m reaches the top with speed 2 m/s. Find the signed wire force in N, inward positive, using ~g=10~.",
  c,start(16,1,0),-12,"At the top weight is already inward.",
  "~Q+20=2(4)/1=8~.",
  "~Q=-12~ N. The wire pushes away from the centre.");
ask("Exit · infer an endpoint","A 1.5 kg particle on a taut string has bottom tension 126 N. With ~g=10~, find the top tension in N.",
  e,start(16,0,1),36,"The difference between the readings is six times the weight.",
  "~Q_b-Q_t=6(1.5)(10)=90~ N.",
  "The top reading is ~126-90=36~ N.");

export const fmVerticalDeck=assemble(advancedLessons.find(l=>l.id==="fmVertical")!,groups,cards,{model:a,seed:start(0,0,0)},{
  hook:"The weight of a bead does not change. Why can its support pull towards the centre at one point and push away at another?",
  objective:"Use conservation of energy and inward resolution to find speed and signed constraint force at any accessible point on a vertical circle.",
  success:"I can use an elevated start, check the sign against the constraint and recover speed or mass from a force reading.",
  codes:"9231 Further Mechanics · Circular motion · 3.3",
  homework:"A 1.5 kg bead threaded on a smooth vertical hoop of radius 2 m starts upwards at 60 degrees from the downward vertical with speed 9 m/s. Take g = 10 metres per second squared. Find the squared speed at the side and at the top. Calculate the signed wire force at both points. Find the bottom speed squared for a launch from the lowest point that would give the same top reading.",
  examples,notes:[
    ["Angle","Measure every angle from the downward vertical."],
    ["Energy","Use the actual change in height from the launch point."],
    ["Radial","The inward component of weight changes sign at centre height."],
    ["Constraint","A rod can push. A light string can only pull."],
    ["Inverse","Reconstruct the speed from a force using the radial equation before using energy."]
  ]
});
