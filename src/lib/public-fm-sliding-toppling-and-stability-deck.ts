import {advancedLessons} from "./public-advanced-lessons";
import type {FMStabilityModel} from "./public-fm-sliding-toppling-and-stability-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<FMStabilityModel>();
const a="fmStabilityOffset",b="fmStabilityPush",c="fmStabilitySlope",d="fmStabilityAngle",e="fmStabilityDesign";
const start=(...v:number[])=>[...v,0];

section("Where does the support act?",undefined,10,[1,2,4],
  "Model a flat base by a line segment in a vertical cross-section. Replace the distributed normal forces by a single normal N at distance x from the left edge. A rightward force P applied horizontally at height h to a body of weight W with centre a metres from that edge gives ~N=W~ and ~Nx=Wa+Ph~. The base can provide this support only for ~0\\le x\\le B~, where B is its full width. Friction must also be sufficient.",
  ["A contact that moves","A 150 N stand is 3 m wide. The weight line is 1 m from the left. A horizontal 60 N push right at height 2 m gives ~150x=150(1)+60(2)~. The required reaction is 1.8 m from the left. If ~\\mu=0.5~, the floor can supply 75 N of friction, so 60 N is available. Both conditions hold."]);
ask("Interpret an impossible position","A rigid base extends from ~x=0~ to ~x=4~ m. The moment equation gives ~x=-0.2~ m for the required normal. What follows?",
  a,start(0,0,0),"The left edge is passed","Distinguish a force from its position.",
  "A negative coordinate places the required upward force to the left of the base.",
  "No pressure distribution over this base alone can supply that moment.",["The normal is negative","The left edge is passed","The right edge is passed"]);
ask("Track a rightward push","A 120 N stand has its centre 1 m from the left edge of a 4 m base. A horizontal 40 N push acts right 3 m above the floor. Find x in metres from the left.",
  a,start(12,0,0),2,"Take moments about the left edge.",
  "~120x=120(1)+40(3)=240~.",
  "Thus ~x=2~ m, at the midpoint.");
ask("Reverse the sign","A 120 N stand has a 4 m base. Its centre is 3 m from the left edge. A 20 N horizontal pull acts left at height 6 m. Find the required x in metres from the left.",
  a,start(6,1,1),2,"The pull gives an anticlockwise moment about the left corner.",
  "~120x+20(6)=120(3)~.",
  "The support point moves 1 m left to ~x=2~ m.");
ask("What remains at the edge?","A 120 N stand is just about to topple under a horizontal push on a level surface. No other applied forces act. What is the normal force in N?",
  a,start(10,1,1),120,"Resolve vertically.",
  "As contact shifts to the edge, the only vertical forces remain the weight and the normal.",
  "They must balance at the limit, so ~N=120~ N.");
ask("Identify the nearer edge","A 120 N stand has its weight line 1 m from the left of a 4 m base. A horizontal pull acts left at height 3 m. The coefficient is 0.75. Find the pull in N for incipient toppling.",
  a,start(4,0,0),40,"Take moments about the left edge, then check friction.",
  "At the edge ~3P=120(1)~, giving 40 N.",
  "The friction limit is 90 N, so the edge can indeed be reached first.");

section("Which limit comes first?",undefined,10,[6,7,9,10],
  "Increase a horizontal push P slowly from zero. For a symmetric body with half-width b and a push at height h, the sliding threshold is ~P_s=\\mu W~. At the far edge the tipping threshold is ~P_t=Wb/h~. The smaller value is reached first. The larger value is a comparison under the assumption of maintained contact and equilibrium, not a prediction of subsequent motion.",
  ["A high handle on a crate","A 180 N crate has half-width 0.5 m. At a handle height of 1.5 m, ~P_t=180(0.5)/1.5=60~ N. With ~\\mu=0.4~, ~P_s=72~ N. The crate reaches the tipping limit first. The friction is then 60 N, still below its maximum."]);
ask("Select the governing limit","A symmetric 100 N cabinet has a 4 m base and a horizontal push at height 2 m. The coefficient is 0.4. What happens first as the push increases slowly?",
  b,start(0,0,0),"Sliding","Use half the base width for the weight arm.",
  "The sliding threshold is 40 N. The tip threshold is ~100(2)/2=100~ N.",
  "Sliding is reached at the smaller force.",["Sliding","Toppling","Both together"]);
ask("Compare numerical thresholds","A symmetric 100 N cabinet is 4 m wide. A horizontal force acts at height 4 m. With coefficient 0.8, give the slide and tip thresholds in N, in that order.",
  b,start(5,1,1),[80,50],"Compute each limit independently.",
  "The slide threshold is ~0.8(100)=80~ N.",
  "The tip threshold is ~100(2)/4=50~ N, so the edge is reached first.","ordered");
ask("Distance still available","A symmetric 100 N cabinet has a 4 m base. A push of 40 N acts right at height 4 m. With coefficient 0.4, how far is the normal from the right edge, in metres?",
  b,start(4,1,0),"2/5","Find the displacement from the middle before measuring the margin.",
  "The displacement is ~40(4)/100=1.6~ m.",
  "There is ~2-1.6=0.4~ m to the edge, even though friction is limiting.");
ask("A simultaneous limit","A uniform cabinet stands on a 4 m base. A horizontal push is applied 4 m high. Find the coefficient giving simultaneous limiting friction and imminent toppling.",
  b,start(5,1,0),"1/2","Equate the two expressions for P.",
  "~\\mu W=W(2)/4~.",
  "Since W is positive, ~\\mu=1/2~.");
ask("Move a handle","A symmetric cabinet has half-width 0.6 m on a floor with coefficient 0.3. What handle height in metres gives simultaneous limits under a horizontal push?",
  b,start(3,0,1),2,"At coincidence ~\\mu=b/h~.",
  "Rearrangement gives ~h=b/\\mu~.",
  "Substitution gives ~h=0.6/0.3=2~ m. A higher handle would lower the tipping threshold.");

section("Slowly tilt the plane",undefined,11,[11,12,14,15],
  "Let the base run uphill from the downhill edge. The centre of mass is H metres perpendicular to the plane, above the midpoint of the base of half-width b. With weight and contact alone, the contact resultant must lie on the vertical through the centre. It meets the base at ~x=b-H\\tan\\alpha~. Friction requires ~\\tan\\alpha\\le\\mu~, and support requires ~\\tan\\alpha\\le b/H~. Compare gradients before finding angles.",
  ["A block at a known gradient","A 130 N block has ~b=0.6~ m and ~H=1.2~ m. At gradient ~5/12~, the normal is 120 N and friction is 50 N uphill. The contact position is ~0.6-1.2(5/12)=0.1~ m uphill of the lower edge. With coefficient 0.45, the limit is 54 N. Both tests pass, but sliding will occur before the tipping gradient 0.5."]);
ask("Follow the weight line","A symmetric block has half-width 2 m. Its centre is 2 m above the plane measured normally. At gradient 1/4, how far uphill of the downhill edge does the vertical through the centre meet the base, in metres?",
  c,start(0,0,0),"3/2","The shift downhill is height times gradient.",
  "The shift is ~2(1/4)=1/2~ m.",
  "Hence ~x=2-1/2=3/2~ m.");
ask("Tipping gradient","A symmetric block of full width 4 m has its centre 4 m normally above its base. With coefficient 0.75, find the gradient at impending toppling.",
  c,start(8,1,1),"1/2","Set the downhill margin to zero.",
  "~2-4\\tan\\alpha=0~ gives ~\\tan\\alpha=1/2~.",
  "This is below the sliding threshold 0.75, so toppling is reached.");
ask("Separate two tests","A symmetric block has ~b=2~ m and ~H=2~ m. The gradient is 5/8 and the coefficient is 1/2. Which test fails for rest under gravity and contact alone?",
  c,start(10,0,0),"Only the friction bound","Compare the gradient with two bounds.",
  "~x=2-2(5/8)=3/4~ m is inside the base.",
  "The required friction ratio ~5/8~ exceeds ~1/2~. Only friction fails.",["Only the support interval","Both tests","Only the friction bound"]);
ask("A common threshold","A symmetric block has half-width 2 m and centre height 4 m normal to its base. The surface coefficient is 0.5. How many of the sliding and tipping limits are reached at gradient 0.5?",
  c,start(8,1,0),2,"Check the two equalities separately.",
  "The friction ratio is 0.5, exactly the coefficient.",
  "The edge margin is ~2-4(0.5)=0~. Both limits are reached.");
ask("Recover a centre height","At gradient 3/8 the vertical through a centre meets the base 0.8 m from the downhill edge. The perpendicular projection of the centre is 2 m from that edge. Find the normal height in metres.",
  c,start(6,0,1),"16/5","The two projections are 1.2 m apart.",
  "~0.8=2-H(3/8)~.",
  "Thus ~H=1.2(8/3)=16/5~ m.");

section("Forces at a corner",undefined,10,[16,17,19],
  "A force at the top left of a rectangular body acts right with horizontal component X and signed upward component Y. With width B, height h, weight W through the middle and x measured from the left, ~N=W-Y~ and ~Nx=WB/2+hX~. About the right edge, both a rightward force and an upward force at the left tend to tip the body clockwise. For rest check ~hX+BY\\le WB/2~ and ~X\\le\\mu(W-Y)~.",
  ["A pull that unloads the base","A symmetric 200 N body is 3 m wide and 2 m tall. A force at its top left pulls 60 N right and 40 N up. Then ~N=160~ N and ~160x=300+120~ gives ~x=21/8~ m. The support lies inside the base. The least coefficient is ~60/160=3/8~."]);
ask("Check the vertical arm","A rectangular block is 4 m wide. At the top left a vertical force of 18 N acts upwards. Give its clockwise moment magnitude in N m about the bottom right.",
  d,start(0,0,0),72,"Measure the perpendicular distance from the corner to the force line.",
  "The perpendicular distance to the vertical line is horizontal, 4 m.",
  "The moment is ~18(4)=72~ N m clockwise.");
ask("Locate the normal under an angled pull","A symmetric 120 N block has a square section of side 4 m. At the top left a 40 N force acts 32 N right and 24 N up. Find x in metres from the left.",
  d,start(4,0,0),"23/6","Take moments about the bottom left.",
  "~N=120-24=96~ N and ~96x=240+4(32)=368~.",
  "Thus ~x=368/96=23/6~ m, inside the base.");
ask("First possible edge force","A symmetric 120 N square section is 4 m wide. A force T at the top left acts ~4T/5~ right and ~3T/5~ up. With coefficient 0.8, find T in N when the right edge is first reached.",
  d,start(4,0,1),"300/7","Take moments about the bottom right and check friction.",
  "~4(4T/5)+4(3T/5)=240~ gives ~T=300/7~ N.",
  "~N=660/7~ N and ~X=240/7~ N, so ~X/N=4/11<0.8~. Friction suffices.");
ask("Press down at the corner","A symmetric 120 N block is 4 m wide and 4 m high. At the top left a 50 N push acts 40 N right and 30 N down. Find the required x in metres from the left.",
  d,start(5,1,1),"8/3","The vertical component increases the normal.",
  "~N=150~ N and ~150x=240+4(40)=400~.",
  "~x=8/3~ m, short of the right edge.");
ask("A downward push and slip","A symmetric 120 N square section has side 4 m. A top-left push T acts ~4T/5~ right and ~3T/5~ down. With coefficient 0.4, find T in N at first slip.",
  d,start(7,1,0),"600/7","Include the downward component in the friction limit.",
  "~4T/5=0.4(120+3T/5)~ gives ~T=600/7~ N.",
  "The right-edge moment of the push is ~4T/5~ N m, below the 240 N m restoring moment. The edge is still supported.");

section("Design for a chosen failure mode",undefined,12,[21,22,24,26],
  "A symmetric display of half-width b and weight W is pushed horizontally at height h. At the sliding threshold the required support moves ~\\mu h~ from the centre. A base with ~b>\\mu h~ reaches sliding first. A narrower one with ~b<\\mu h~ reaches the edge first. Keep strict and inclusive conditions distinct. The width in a specification is often twice b.",
  ["A width available only in steps","A display is pushed at height 1.6 m on a floor with coefficient 0.375. To slide strictly before tipping it needs ~b>0.375(1.6)=0.6~ m, so full width must exceed 1.2 m. In multiples of 0.1 m the smallest acceptable full width is 1.3 m."]);
ask("Width at coincidence","A horizontal push acts at height 4 m. The coefficient is 0.5. Give the full base width in metres for a symmetric stand to meet both limits together.",
  e,start(0,0,0),4,"Begin with the half-width.",
  "At coincidence ~b=\\mu h=2~ m.",
  "The full width is ~2b=4~ m.");
ask("Shortfall on one side","A symmetric stand has half-width 2.25 m. A force acts horizontally at height 6 m. With coefficient 0.75, how much extra half-width in metres is required for simultaneous limits?",
  e,start(5,1,1),"9/4","Compare the present half-width with the displacement at limiting friction.",
  "The required half-width is ~0.75(6)=4.5~ m.",
  "The increase is ~4.5-2.25=2.25=9/4~ m.");
ask("Change only the weight","A symmetric 100 N stand slides and tips together when pushed horizontally at height 6 m on a floor with coefficient 0.5. If its weight is doubled without changing the geometry or coefficient, find the new common threshold in N.",
  e,start(8,1,0),100,"Both thresholds are proportional to W.",
  "The ratio ~b/h=\\mu~ is unchanged, so the two limits still coincide.",
  "~P_s=P_t=0.5(200)=100~ N.");
ask("Strict clearance","A symmetric stand is pushed horizontally at height 4 m and the coefficient is 0.75. The full width must be a whole number of metres. Find its smallest value for sliding strictly before toppling.",
  e,start(12,0,1),7,"Equality is not enough.",
  "The half-width must exceed ~4(0.75)=3~ m.",
  "The full width must exceed 6 m. The smallest integer width is 7 m.");
ask("Use a measured first load","A symmetric 240 N stand just begins to tip under a horizontal push of 90 N at height 2 m. Find its full width in metres.",
  e,start(10,0,0),"3/2","At the threshold the contact is at the far edge.",
  "~240b=90(2)~ gives ~b=3/4~ m.",
  "Doubling gives a full width of ~3/2~ m.");
ask("Allow a range of surfaces","A symmetric base has half-width 2.75 m. A horizontal push acts 6 m high. Which coefficient in the list leads to sliding strictly before tipping?",
  e,start(7,1,0),"0.45","Sliding first requires ~\\mu<b/h~.",
  "The critical ratio is ~2.75/6=11/24~.",
  "Of the three coefficients only 0.45 is below this value.",["0.50","0.45","0.60"]);
ask("Enforce a safety margin","A symmetric 100 N stand is pushed horizontally to the right at height 6 m. Its coefficient is 0.75. At a 50 N push the normal must remain at least 0.4 m from the right edge. Find the least half-width in metres.",
  e,start(14,1,1),"17/5","Calculate the displacement before adding the required clearance.",
  "The normal moves ~50(6)/100=3~ m right of centre. The friction bound is 75 N.",
  "The half-width must be at least ~3+0.4=3.4~ m.");

section("Exit · defend the limiting case",undefined,7,[28,29,30],
  "State where the resultant acts and which inequalities bind. If two limits coincide, report the simultaneous threshold. This static model does not determine the subsequent motion.",
  ["An offset centre","A 160 N body stands on a 2 m base with its centre 0.8 m from the left edge. A rightward push acts 3 m high. The tipping threshold is ~160(1.2)/3=64~ N. With coefficient 0.4 the slide threshold is also 64 N. At the common limit the full 160 N normal acts at the right edge."]);
ask("Exit · locate the resultant","A 200 N body stands on a 3 m base with its centre 1.1 m from the left edge. A horizontal 60 N force acts right at height 2 m. Find the required x in metres from the left.",
  a,start(12,1,0),"17/10","Add the moment-induced displacement to 1.1 m.",
  "~200x=200(1.1)+60(2)=340~.",
  "Hence ~x=1.7~ m, inside the base.");
ask("Exit · gradient at first failure","A symmetric block with half-width 0.8 m and centre height 2 m normal to its base stands on a plane with coefficient 0.55. From level, the plane tilts slowly. Find the gradient at the first limit.",
  c,start(9,1,0),"2/5","Compare the friction ratio and the geometric ratio.",
  "Sliding requires gradient 0.55. The vertical reaches the edge at ~0.8/2=0.4~.",
  "The smaller gradient is ~2/5~, so toppling is impending first.");
ask("Exit · simultaneous push","A 150 N symmetric body has a 2.4 m wide base on a floor with coefficient 0.6. A horizontal force acts 2 m above the floor. Find the first limiting force in N.",
  b,start(8,1,1),90,"Use the half-width for the tipping moment.",
  "~P_t=150(1.2)/2=90~ N and ~P_s=0.6(150)=90~ N.",
  "Both limits occur at 90 N.");

export const fmStabilityDeck=assemble(advancedLessons.find(l=>l.id==="fmStability")!,groups,cards,{model:a,seed:start(0,0,0)},{
  hook:"Can a stand topple while the floor still supplies its entire weight and has friction to spare?",
  objective:"Locate the contact resultant, compare the sliding and toppling limits and design a base for a stated condition.",
  success:"I can check the normal force, friction and support interval separately and identify simultaneous limiting cases.",
  codes:"9231 Further Mechanics · Equilibrium of a rigid body · 3.2",
  homework:"A symmetric 250 N cabinet has a 1.8 m base on a floor with coefficient 0.4. A horizontal push acts 2 m high. Find both limiting pushes and state which comes first. Locate the normal relative to the leading edge at the first threshold. Find the push height giving simultaneous limits.",
  examples,notes:[
    ["Support","The normal must act within the contact interval."],
    ["Edge","At incipient toppling the contact reaches an edge and can still carry full weight."],
    ["Friction","At impending slip the required tangential force reaches its bound."],
    ["Tilt","Use the vertical through the centre and compare the two critical gradients."],
    ["Design","Use half the width for a centred weight and distinguish strict from inclusive inequalities."]
  ]
});
