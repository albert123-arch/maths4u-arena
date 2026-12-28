import {advancedLessons} from "./public-advanced-lessons";
import type {M1SmoothEquilibriumModel} from "./public-m1-smooth-equilibrium-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<M1SmoothEquilibriumModel>();
const level="m1LevelPull",slope="m1SmoothSlope",side="m1SidePull",rope="m1TiltedRope",knot="m1Knot";
const start=(...v:number[])=>[...v,0];

section("Balance a smooth horizontal support",undefined,9,[1,3,5],
  "A smooth surface supplies a normal reaction R and no friction. For equilibrium, resolve all forces along two perpendicular directions. Suppose P acts at angle ~\\theta~ above the rightward horizontal and a second force Q acts to the left. Then ~Q=P\\cos\\theta~ and ~R+P\\sin\\theta=W~. A supporting surface can push only, so ~R\\ge0~.",
  ["Reduce the load on a table","A 65 N parcel is pulled by 26 N at angle ~\\theta~ above the horizontal, where ~\\sin\\theta=\\frac5{13}~ and ~\\cos\\theta=\\frac{12}{13}~. A horizontal tether balances the pull. Its tension is ~26\\times\\frac{12}{13}=24\\,\\mathrm N~. The upward part of the pull is 10 N, so ~R=65-10=55\\,\\mathrm N~."]);
ask("Share the upward support","A particle of weight 40 N rests on a smooth table. A force of 40 N pulls at ~30^\\circ~ above the horizontal. A horizontal tether holds it still. Find R in newtons.",
  level,start(4,0,0),20,"The horizontal tether supplies no vertical component.",
  "Resolve vertically to give ~R+40\\sin30^\\circ=40~.",
  "The pull supports 20 N of the weight. The table provides the remaining ~R=20\\,\\mathrm N~.");
ask("Set the opposing force","A particle of weight 48 N is in equilibrium on a smooth table under a 24 N pull ~60^\\circ~ above the horizontal and a horizontal force Q in the opposite horizontal direction. Find the magnitude of Q in newtons.",
  level,start(2,1,0),12,"The reaction and weight are vertical.",
  "Resolve horizontally. The pull contributes ~24\\cos60^\\circ~.",
  "Horizontal balance requires ~Q=24\\times\\frac12=12\\,\\mathrm N~.");
ask("Push into the table","A 55 N parcel on a smooth horizontal surface is pushed by 28 N at ~30^\\circ~ below the horizontal. A horizontal cord keeps it still. Find the reaction in newtons.",
  level,start(3,0,1),69,"A downward component increases the force on the support.",
  "The downward part of the push is ~28\\sin30^\\circ=14\\,\\mathrm N~.",
  "The upward reaction balances both downward forces. Thus ~R=55+14=69\\,\\mathrm N~.");
ask("Infer the rope angle","A 50 N pull acts upwards at an acute angle above a smooth horizontal table. It reduces the reaction on an 80 N weight to 50 N. The other applied force is horizontal and keeps the weight in equilibrium. Give the rope angle in degrees to two decimal places.",
  level,start(5,0,0),"36.87","The lost reaction equals the upward part of the pull.",
  "Vertical equilibrium gives ~50\\sin\\theta=80-50=30~.",
  "Thus ~\\theta=\\sin^{-1}\\left(\\frac35\\right)=36.8698\\ldots^\\circ~, giving ~36.87^\\circ~.","precision");
ask("Just lose contact","A particle weighs 60 N. A rope pulls at ~30^\\circ~ above a smooth horizontal table while a second horizontal rope prevents sideways motion. Find the tension in newtons in the inclined rope when the reaction first reaches zero.",
  level,start(8,0,0),120,"At the limit the inclined rope carries the whole weight vertically.",
  "Set ~R=0~ in ~R+T\\sin30^\\circ=60~.",
  "Then ~\\frac12T=60~ and ~T=120\\,\\mathrm N~. Any larger tension would require a downward contact force.");

section("Resolve along a smooth incline",undefined,11,[6,7,8,10],
  "Let a plane rise at angle ~\\alpha~ to the horizontal. The downward weight makes angle ~\\alpha~ with the inward normal. Its downhill component is ~W\\sin\\alpha~ and its component into the slope is ~W\\cos\\alpha~. If the only other forces are the normal reaction and an uphill tension parallel to the plane, ~T=W\\sin\\alpha~ and ~R=W\\cos\\alpha~.",
  ["Use a gradient","A smooth ramp rises 5 m for every 12 m horizontally. A string parallel to it holds a particle of weight 78 N. A right triangle has sides 5, 12 and 13. Thus ~T=78\\times\\frac5{13}=30\\,\\mathrm N~ and ~R=78\\times\\frac{12}{13}=72\\,\\mathrm N~."]);
ask("Balance along the slope","A particle weighing 30 N rests on a smooth ~30^\\circ~ incline held by a parallel uphill string. Find the tension in newtons.",
  slope,start(4,0,0),15,"The reaction has no component parallel to the plane.",
  "The downhill weight component is ~30\\sin30^\\circ~.",
  "Balance along the slope to get ~T=30\\times\\frac12=15\\,\\mathrm N~.");
ask("Resolve perpendicular to the slope","A string along a smooth plane inclined at ~60^\\circ~ holds a particle of weight 70 N in equilibrium. Find R in newtons.",
  slope,start(8,1,1),35,"The tension is perpendicular to the reaction.",
  "The inward component of the weight is ~70\\cos60^\\circ~.",
  "The reaction balances this component, so ~R=35\\,\\mathrm N~.");
ask("Use a length ratio","A smooth ramp rises 3 m over a horizontal distance of 4 m. A parallel rope holds a 120 N crate in equilibrium. Give the tension and then the reaction in newtons.",
  slope,start(5,1,1),[72,96],"The length along the ramp is the hypotenuse.",
  "The slope triangle gives ~\\sin\\alpha=\\frac35~ and ~\\cos\\alpha=\\frac45~.",
  "Thus ~T=120\\times\\frac35=72\\,\\mathrm N~ and ~R=120\\times\\frac45=96\\,\\mathrm N~.","ordered");
ask("Recover the mass","On a smooth slope the parallel uphill tension is 25 N and the normal reaction is 60 N. They balance the weight. Find the mass in kilograms using ~g=10\\,\\mathrm{m\\,s^{-2}}~.",
  slope,start(3,1,1),"13/2","The tension and normal reaction are perpendicular.",
  "The weight balances their resultant, so ~W=\\sqrt{25^2+60^2}=65\\,\\mathrm N~.",
  "The mass is ~m=\\frac{65}{10}=6.5\\,\\mathrm{kg}~.");
ask("Equal supporting forces","A parallel uphill rope and a smooth plane support a particle. Their non-zero forces have equal magnitude. Find the acute slope angle in degrees.",
  slope,start(7,0,1),45,"Divide the along-plane equation by the normal equation.",
  "Equal forces require ~W\\sin\\alpha=W\\cos\\alpha~.",
  "Divide by ~W\\cos\\alpha~ to get ~\\tan\\alpha=1~, giving ~\\alpha=45^\\circ~.");

section("Turn the tension horizontal",undefined,10,[11,13,14],
  "An uphill horizontal pull on a slope rising to the right has an inward component. Resolve along the plane to obtain ~T\\cos\\alpha=W\\sin\\alpha~. Resolve perpendicular to it to obtain ~R=W\\cos\\alpha+T\\sin\\alpha~. Equivalently, vertical balance in horizontal and vertical axes gives ~R\\cos\\alpha=W~.",
  ["Compare the two reactions","Let ~W=32\\,\\mathrm N~ and ~\\tan\\alpha=\\frac34~. With horizontal tension, ~T=32\\times\\frac34=24\\,\\mathrm N~ and ~R=\\frac{32}{\\frac45}=40\\,\\mathrm N~. A parallel rope would give ~R=32\\times\\frac45=25.6\\,\\mathrm N~. The horizontal rope presses into the plane."]);
ask("Hold with a horizontal string","A smooth plane rises ~45^\\circ~ to the right. A horizontal string pulls a 30 N particle to the right and keeps it at rest. Find its tension in newtons.",
  side,start(7,0,0),30,"Only the component of the tension along the plane prevents sliding.",
  "Resolve uphill to get ~T\\cos45^\\circ=30\\sin45^\\circ~.",
  "Hence ~T=30\\tan45^\\circ=30\\,\\mathrm N~.");
ask("Let the reaction support the weight","A horizontal force holds a 48 N particle on a smooth plane inclined at ~60^\\circ~. Find the magnitude in newtons of the normal reaction.",
  side,start(8,1,0),96,"The horizontal force has no vertical part.",
  "The reaction is tilted ~60^\\circ~ from the vertical. Hence ~R\\cos60^\\circ=48~.",
  "It follows that ~R=96\\,\\mathrm N~. The reaction exceeds the weight because only half of R acts upwards.");
ask("Calculate both unknowns","A 100 N weight is kept at rest on a smooth plane by a horizontal pull towards the higher end. The slope has ~\\tan\\alpha=\\frac34~. Give the pull and then R in newtons.",
  side,start(5,1,0),[75,125],"Resolve uphill for the pull and vertically for R.",
  "The horizontal pull is ~T=100\\tan\\alpha=75\\,\\mathrm N~.",
  "Using ~\\cos\\alpha=\\frac45~, vertical balance gives ~R=\\frac{100}{\\frac45}=125\\,\\mathrm N~.","ordered");
ask("Measure the change in contact","A weight of 80 N is held on a smooth ramp with ~\\cos\\alpha=\\frac45~. The supporting string changes from parallel to horizontal, maintaining equilibrium. By how many newtons does the reaction increase?",
  side,start(5,0,1),36,"Write a separate reaction equation for each setup.",
  "For the parallel string, ~R_1=80\\cos\\alpha=64\\,\\mathrm N~. For the horizontal one, ~R_2=\\frac{80}{\\cos\\alpha}=100\\,\\mathrm N~.",
  "The increase is ~100-64=36\\,\\mathrm N~.");
ask("Find the ramp angle","A horizontal tension of 35 N holds a 70 N weight on a smooth inclined plane. Find the acute slope angle in degrees to one decimal place.",
  side,start(3,1,0),"26.6","Form a ratio from the components along the slope.",
  "The equation ~35\\cos\\alpha=70\\sin\\alpha~ gives ~\\tan\\alpha=\\frac12~.",
  "So ~\\alpha=\\tan^{-1}\\left(\\frac12\\right)=26.565\\ldots^\\circ~, or ~26.6^\\circ~.","precision");

section("Check a rope above the plane",undefined,11,[16,17,18,19],
  "Let a rope make angle ~\\beta~ above the smooth plane. For balance, ~T\\cos\\beta=W\\sin\\alpha~ and ~R+T\\sin\\beta=W\\cos\\alpha~. First calculate T. Then check the sign of the required R. A negative value means the assumed contact equilibrium is impossible.",
  ["An oblique pull","A 50 N load is on a ramp with ~\\sin\\alpha=\\frac35~ and ~\\cos\\alpha=\\frac45~. The rope angle above the ramp satisfies ~\\sin\\beta=\\frac5{13}~ and ~\\cos\\beta=\\frac{12}{13}~. Then ~T=30\\div\\frac{12}{13}=32.5\\,\\mathrm N~. Hence ~R=40-32.5\\times\\frac5{13}=27.5\\,\\mathrm N~, which permits contact."]);
ask("Allow for an oblique rope","A 40 N particle rests on a smooth ~30^\\circ~ plane. Its rope rises ~30^\\circ~ above the plane. Find the tension in newtons to two decimal places.",
  rope,start(3,0,0),"23.09","The component pulling uphill is smaller than the tension.",
  "Along the slope, ~T\\cos30^\\circ=40\\sin30^\\circ=20~.",
  "Thus ~T=\\frac{40}{\\sqrt3}=23.0940\\ldots\\,\\mathrm N~, giving 23.09 N.","precision");
ask("Recover the contact force","A smooth ramp rises at an acute angle ~\\alpha~ with ~\\tan\\alpha=\\frac34~. A 60 N load is held by a rope at the same angle ~\\alpha~ above the ramp. Give T and then R in newtons.",
  rope,start(4,1,0),[45,21],"The rope supplies an outward component as well as an uphill one.",
  "Along the ramp, ~T\\times\\frac45=60\\times\\frac35~, so ~T=45\\,\\mathrm N~.",
  "Perpendicular to the ramp, ~R=60\\times\\frac45-45\\times\\frac35=48-27=21\\,\\mathrm N~.","ordered");
ask("Identify the limiting angle","A particle rests on a smooth plane inclined at ~40^\\circ~. The rope angle above the plane is increased and tension adjusted for equilibrium. Find the rope angle above the plane in degrees when R reaches zero.",
  rope,start(5,1,0),50,"With the reaction zero only two forces remain.",
  "Tension must act vertically upwards to balance the weight on its own.",
  "The angle above the ramp is ~90^\\circ-40^\\circ=50^\\circ~.");
ask("Interpret a forbidden value","For a 30-degree smooth slope, a rope is raised to 70 degrees above the plane. Balancing along the slope would require a negative normal reaction for full equilibrium. What follows?",
  rope,start(7,0,0),"The assumed contact equilibrium is impossible","Consider whether a smooth support can attract the particle.",
  "The direction of the rope is now ~100^\\circ~ from the right. If the uphill components balance, the rope pulls outwards more strongly than the weight presses inwards.",
  "Keeping contact in equilibrium would require the plane to pull. The model allows only a push, so this equilibrium is impossible.",
  ["Reverse the reaction and keep contact","The assumed contact equilibrium is impossible","Friction will hold the particle on the smooth plane"]);
ask("Check a calculated tension","A 90 N load rests on a smooth ramp inclined at ~30^\\circ~. The rope tension is 75 N and its angle above the ramp is acute. Find the cosine of that angle.",
  rope,start(4,0,1),"3/5","Use the component of tension along the ramp.",
  "The required uphill component is ~90\\sin30^\\circ=45\\,\\mathrm N~.",
  "Thus ~75\\cos\\beta=45~, so ~\\cos\\beta=\\frac35~. The reaction is positive since ~90\\cos30^\\circ>75\\times\\frac45~.");

section("Support a suspended junction",undefined,12,[21,23,25,27],
  "At a small junction let the left and right strings make angles ~\\alpha~ and ~\\beta~ above the horizontal. Their tensions L and T pull away from the junction. For a downward load W, horizontal balance gives ~L\\cos\\alpha=T\\cos\\beta~. Vertical balance gives ~L\\sin\\alpha+T\\sin\\beta=W~. Symmetry gives equal tensions only when the geometry supports it.",
  ["Use unequal angles","A load of 80 N is suspended between strings at ~30^\\circ~ on the left and ~60^\\circ~ on the right. Horizontal balance gives ~T=\\sqrt3L~. Vertically, ~\\frac12L+\\frac{\\sqrt3}{2}T=80~. Hence ~2L=80~, so ~L=40\\,\\mathrm N~ and ~T=40\\sqrt3\\,\\mathrm N~."]);
ask("A symmetric support","Two strings each make ~30^\\circ~ above the horizontal on opposite sides of a knot. They support a downward force of 30 N. Find the tension in each string in newtons.",
  knot,start(3,0,1),30,"Symmetry makes the tensions equal.",
  "If each tension is T, the sum of the upward components is ~2T\\sin30^\\circ~.",
  "Setting this equal to 30 gives ~T=30\\,\\mathrm N~. Each string contributes 15 N vertically.");
ask("Infer a hanging load","Two cords of tension 46 N each slope upwards at ~30^\\circ~ to the horizontal on opposite sides of a ring. Find the weight in newtons they can balance.",
  knot,start(3,1,1),46,"Add the upward components.",
  "The equal horizontal components cancel. Each vertical component is ~46\\times\\frac12=23\\,\\mathrm N~.",
  "The supported weight is ~2\\times23=46\\,\\mathrm N~.");
ask("Use two slope triangles","At a knot, the left string rises 3 units for 4 across and the right rises 4 units for 3 across. A downward load of 100 N is balanced. Give the left and then right tensions in newtons.",
  knot,start(4,1,0),[60,80],"Resolve using the two different 3–4–5 triangles.",
  "Horizontal balance gives ~4L=3T~, so ~T=\\frac43L~. Vertical balance gives ~3L+4T=500~.",
  "Substitution gives ~\\frac{25}{3}L=500~, so ~L=60\\,\\mathrm N~ and ~T=80\\,\\mathrm N~.","ordered");
ask("Attach one string horizontally","A horizontal string to the left and an inclined string at ~30^\\circ~ above the rightward horizontal support a 24 N load. Find the inclined tension in newtons.",
  knot,start(0,0,0),48,"Only one string supplies an upward component.",
  "The right-hand string must supply 24 N vertically, giving ~T\\sin30^\\circ=24~.",
  "Therefore ~T=48\\,\\mathrm N~. The horizontal string balances the horizontal part of T.");
ask("Recover a symmetric angle","Two strings on opposite sides each have tension 75 N and make equal acute angles with the horizontal. A downward load of 90 N is balanced. Find the sine of either angle.",
  knot,start(4,0,1),"3/5","Each string supports exactly half of the load vertically.",
  "Each upward component is ~\\frac{90}{2}=45\\,\\mathrm N~.",
  "Thus ~75\\sin\\alpha=45~ and ~\\sin\\alpha=\\frac35~.");
ask("Detect an unbalanced junction","A ring is pulled up and left with 50 N at an angle whose cosine is ~\\frac45~. A second cord pulls up and right with 60 N at an angle whose cosine is ~\\frac35~. Both angles are measured from the horizontal. With only a vertical load added, find the signed horizontal resultant in newtons, right positive.",
  knot,start(6,1,0),-4,"The downward load cannot change horizontal balance.",
  "The first cord contributes ~-50\\times\\frac45=-40~ and the second ~60\\times\\frac35=36~ in newtons.",
  "The total is ~36-40=-4\\,\\mathrm N~. No vertical load alone can make this ring balance.");
ask("Explain the shallow-string limit","Two equal tensions support a fixed positive load. As the two strings approach the horizontal symmetrically, what happens to the required tension?",
  knot,start(0,1,1),"It increases without bound","Write the vertical balance in terms of the angle above the horizontal.",
  "The equation ~2T\\sin\\alpha=W~ gives ~T=\\frac{W}{2\\sin\\alpha}~.",
  "As the angle tends to zero from above, the denominator tends to zero while W stays positive. No finite horizontal tension could support the load.",
  ["It approaches zero","It approaches half the weight","It increases without bound"]);

section("Check the physical model",undefined,7,[28,29,30],
  "Decide which forces are present before resolving. Check both equilibrium equations, the angle reference and whether all tensions and normal reactions are physically possible. State any loss of contact.",
  ["One check in each direction","A 50 N weight on a smooth slope with ~\\sin\\alpha=\\frac35~ is held by a parallel string. Proposed values ~T=30\\,\\mathrm N~ and ~R=40\\,\\mathrm N~ give ~30-50\\times\\frac35=0~ along the slope and ~40-50\\times\\frac45=0~ normally. Both forces are positive."]);
ask("Exit · support a parallel pull","A 65 N load rests on a smooth plane held by a parallel string. The rise and horizontal distance are in the ratio ~5:12~. Give T and then R in newtons.",
  slope,start(2,1,1),[25,60],"Use the 5–12–13 slope triangle.",
  "The weight components are ~65\\times\\frac5{13}~ downhill and ~65\\times\\frac{12}{13}~ inwards.",
  "The tension and reaction balance these components respectively, giving 25 N and 60 N.","ordered");
ask("Exit · change the direction of pull","A horizontal pull holds a particle of weight 72 N on a smooth plane where ~\\tan\\alpha=\\frac5{12}~. Find the horizontal pull in newtons.",
  side,start(2,1,0),30,"Only part of this pull acts uphill.",
  "The balance is ~T\\cos\\alpha=72\\sin\\alpha~.",
  "Thus ~T=72\\tan\\alpha=72\\times\\frac5{12}=30\\,\\mathrm N~.");
ask("Exit · test both strings","Two identical strings slope upwards on opposite sides at the same angle to the horizontal. Its sine is ~\\frac45~. A 96 N load hangs at their junction. Find the tension in each string in newtons.",
  knot,start(7,1,1),60,"Symmetry cancels the two horizontal components.",
  "Vertical equilibrium requires ~2T\\times\\frac45=96~.",
  "Solving gives ~T=96\\times\\frac58=60\\,\\mathrm N~. Each string supplies 48 N upwards.");

export const m1SmoothEquilibriumDeck=assemble(advancedLessons.find(l=>l.id==="m1SmoothEquilibrium")!,groups,cards,{model:side,seed:start(6,1,0)},{
  hook:"A rope turns from parallel to a smooth slope until it is horizontal. The load stays still. Why does the force on the slope change?",
  objective:"Resolve forces in equilibrium on smooth surfaces and at suspended junctions, including oblique tension and loss of contact.",
  success:"I can choose two axes, solve for tensions and reactions and reject an impossible support force.",
  codes:"9709 Mechanics · 4.1 Forces and equilibrium · Smooth contact and strings",
  homework:"For a 75 N load on a smooth slope with tangent three quarters, find T and R for a parallel rope and then for a horizontal rope. At what rope angle above a smooth 28-degree ramp is contact just lost? Find each tension when two symmetric strings at 45 degrees above the horizontal support a 70 N load.",
  examples,notes:[
    ["Smooth contact","Draw a normal force and no friction."],
    ["Slope","Split the weight into downhill and inward parts."],
    ["Rope","Measure its angle from the chosen reference axis."],
    ["Reaction","Test that the surface would push."],
    ["Junction","Balance both horizontal and vertical components."]
  ]
});
