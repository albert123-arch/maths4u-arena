import {advancedLessons} from "./public-advanced-lessons";
import type {FMConicalModel} from "./public-fm-conical-pendulums-and-smooth-surfaces-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<FMConicalModel>();
const a="fmConicalRadius",b="fmConicalResolve",c="fmConicalInverse",d="fmConicalBowl",e="fmConicalCone";
const start=(...v:number[])=>[...v,0];

section("Which radius turns?",undefined,10,[1,2,4],
  "A light taut string of length L carries a particle in a steady horizontal circle. The string makes an acute angle ~\\theta~ with the downward vertical. A section through the axis and the particle gives a right triangle. Its horizontal leg is the orbit radius ~r=L\\sin\\theta~. Its vertical leg is the drop ~d=L\\cos\\theta~. The string is the hypotenuse. Use ~g=10~ metres per second squared throughout this lesson.",
  ["A string and its shadow","A 2.5 m string has its bob 2 m below the pivot. The orbit radius is ~\\sqrt{2.5^2-2^2}=1.5~ m. The horizontal distance travelled in one turn is ~2\\pi(1.5)=3\\pi~ m. The string angle to the vertical has tangent ~1.5/2=3/4~."]);
ask("Choose the correct length","In a conical pendulum the string has length L and makes angle ~\\theta~ with the vertical. Which length is the radius for the radial acceleration?",
  a,start(0,0,0),"The horizontal projection of the string","Identify the centre of the horizontal circle.",
  "The centre lies on the axis at the height of the moving particle.",
  "Its distance from the particle is the horizontal projection ~L\\sin\\theta~.",["The string length","The horizontal projection of the string","The vertical drop"]);
ask("Reconstruct the path","A bob travels at constant height 4 m below a pivot on a 5 m string. Find the radius of its horizontal orbit in metres.",
  a,start(4,0,0),3,"Use the axial section.",
  "~r^2+4^2=5^2~ gives ~r^2=9~.",
  "The positive radius is 3 m.");
ask("Measure from the vertical","A 5 m string sweeps out a cone. Its bob has horizontal orbit radius 4 m. Find the tangent of the string angle to the vertical.",
  a,start(8,1,0),"4/3","First find the drop.",
  "~d=\\sqrt{25-16}=3~ m.",
  "The opposite side is 4 m and the adjacent side is 3 m, giving ~\\tan\\theta=4/3~.");
ask("Convert a turn to distance","A 10 m string carries a bob 6 m below its fixed end. One full turn has length ~k\\pi~ m. Find k.",
  a,start(12,1,1),16,"Compute the horizontal orbit radius before using circumference.",
  "~r=\\sqrt{10^2-6^2}=8~ m.",
  "The circumference is ~16\\pi~ m, so ~k=16~.");
ask("Detect the missing orbit","A proposed conical pendulum has a taut 10 m string and its bob exactly 10 m below the support. What does this imply?",
  a,start(16,0,1),"No non-zero circular orbit","Test the right triangle.",
  "~r^2=10^2-10^2=0~.",
  "The string is vertical. Cancelling r in a rotating model would lose this separate case.",["Orbit radius 10 m","A circle of diameter 10 m","No non-zero circular orbit"]);

section("Split the tension",undefined,10,[6,7,9,10],
  "At constant height ~T\\cos\\theta=mg~. The inward component gives ~T\\sin\\theta=mr\\omega^2~. Dividing yields ~r\\omega^2=g\\tan\\theta~. Since ~\\tan\\theta=r/d~ and ~r>0~, ~\\omega^2=g/d~. Also ~T=mgL/d=mL\\omega^2~. The larger tension in a heavier bob supplies a proportionately larger resultant at the same geometry.",
  ["A 3 kg bob","Let ~r=1.5~ m and ~d=2~ m. The vertical component is 30 N. The inward component is ~30(1.5/2)=22.5~ N. Therefore ~T=\\sqrt{30^2+22.5^2}=37.5~ N. Checking the radial equation gives ~\\omega^2=22.5/(3\\times1.5)=5~."]);
ask("Resolve before using speed","A 2 kg bob on a 5 m string follows a horizontal orbit of radius 3 m and drop 4 m. Use ~g=10~. Give the upward and inward components of tension in N, in that order.",
  b,start(0,0,0),[20,15],"Match the two components to the vertical drop and the radius.",
  "Vertical balance requires 20 N upwards.",
  "The ratio inward to upward is ~3/4~, so the inward component is 15 N.","ordered");
ask("Find the actual tension","A 4 kg particle moves as a conical pendulum with horizontal radius 3 m and vertical drop 4 m. Use ~g=10~. Find the string tension in N.",
  b,start(4,1,0),50,"The upward component is four fifths of T.",
  "~4T/5=40~.",
  "Hence ~T=50~ N. The remaining component of 30 N is radial.");
ask("Change radius only","A bob has horizontal radius 6 m and fixed vertical drop 4 m. Find the squared angular speed using ~g=10~.",
  b,start(8,0,1),"5/2","Divide the radial and vertical equations.",
  "~6\\omega^2=10(6/4)~.",
  "Cancelling 6 gives ~\\omega^2=5/2~. The greater radius changes the linear speed.");
ask("A longer string","A 4 kg bob moves in a horizontal circle of radius 6 m with drop 4 m. With ~g=10~, find the inward component of the tension in N.",
  b,start(12,1,1),60,"The inward to upward ratio is radius over drop.",
  "The upward component is 40 N and ~r/d=6/4~.",
  "The inward force is ~40(6/4)=60~ N.");
ask("Compare periods","Two conical pendulums have the same positive vertical drop but different masses and positive orbit radii. Give the ratio of the first period to the second.",
  b,start(16,1,0),1,"Express the period using the vertical drop.",
  "Each has ~\\omega^2=g/d~.",
  "The period ~2\\pi\\sqrt{d/g}~ is the same, giving ratio 1.");

section("Work backwards from a measurement",undefined,11,[11,12,14,15],
  "A measured period P gives ~\\omega=2\\pi/P~ and ~d=gP^2/(4\\pi^2)~. For a known string length, require ~0<d<L~ for a non-zero horizontal circle. For a measured radius, calculate ~L=\\sqrt{d^2+r^2}~. If the tension is measured instead, combine ~T=mL\\omega^2~ with the original force equations.",
  ["Period and radius known","The period is ~\\pi~ s and the orbit radius is 6 m. Then ~\\omega=2~ rad per second and ~d=10/4=2.5~ m. The string length is ~\\sqrt{6^2+2.5^2}=6.5~ m. For a 0.5 kg bob the tension is ~0.5(6.5)(4)=13~ N, giving the required 5 N vertically."]);
ask("Infer the drop","The squared angular speed of a non-zero conical pendulum orbit is 2. Use ~g=10~. Find the vertical drop in metres.",
  c,start(0,0,0),5,"Rearrange ~\\omega^2=g/d~.",
  "~d=10/2~.",
  "The centre of the orbit lies 5 m below the pivot.");
ask("Period to depth","A conical pendulum has period ~\\pi~ seconds. With ~g=10~, find its drop in metres.",
  c,start(4,1,0),"5/2","Convert the period to angular speed.",
  "~\\omega=2\\pi/\\pi=2~ rad per second.",
  "The drop is ~10/2^2=5/2~ m.");
ask("A period fixes the string","A bob has period ~\\pi\\sqrt2~ seconds and orbit radius 12 m. With ~g=10~, find the string length in metres.",
  c,start(8,0,0),13,"Find d, then combine it with the measured orbit radius.",
  "~\\omega^2=4\\pi^2/(2\\pi^2)=2~ and ~d=5~ m.",
  "~L=\\sqrt{5^2+12^2}=13~ m.");
ask("Eliminate an impossible trial","A string is 2 m long. A non-zero conical pendulum orbit is claimed at squared angular speed 4. Take ~g=10~. Which statement tests that claim correctly?",
  c,start(12,1,1),"The required drop exceeds the length","The given length bounds any vertical drop.",
  "~d=10/4=2.5~ m.",
  "Since 2.5 exceeds 2, no horizontal circle can have these data for any bob mass.",["The required drop exceeds the length","The radius must be 2 m","The bob must have mass 4 kg"]);
ask("Use a tension reading","A 1.5 kg bob on a 4 m string gives a steady tension of 24 N. With ~g=10~, give the squared angular speed and vertical drop in metres, in that order.",
  c,start(16,1,0),[4,"5/2"],"For a non-zero orbit ~T=mL\\omega^2~.",
  "~\\omega^2=24/(1.5\\times4)=4~.",
  "The drop is ~10/4=5/2~ m. It is less than 4 m, so the geometry is possible.","ordered");

section("A circle inside a smooth spherical bowl",undefined,10,[16,17,19],
  "In a smooth spherical bowl the normal points towards the sphere centre. Let R be the sphere radius and d the depth of the orbit below that centre. The horizontal orbit radius is ~r=\\sqrt{R^2-d^2}~. The normal has upward component ~Nd/R~ and inward component ~Nr/R~. These produce ~N=mgR/d~ and ~\\omega^2=g/d~ for ~0<d<R~.",
  ["A bead below the rim","A 0.8 kg bead circles inside a hemisphere of radius 2.5 m. Its orbit lies 1.5 m below the sphere centre. Then ~r=\\sqrt{6.25-2.25}=2~ m. With ~g=10~, ~N=8(2.5)/1.5=40/3~ N. Its inward component is ~32/3~ N and ~v^2=10(4)/1.5=80/3~."]);
ask("Identify the normal line","A bead moves inside a smooth spherical bowl in a horizontal circle below the sphere centre. Where does the normal force point?",
  d,start(0,0,0),"Towards the centre of the sphere","The tangent plane is perpendicular to the sphere radius.",
  "A smooth surface supplies only a normal reaction.",
  "For inside contact the reaction acts along the radius towards the sphere centre, with both upward and inward components.",["Vertically upwards","Horizontally to the orbit centre","Towards the centre of the sphere"]);
ask("Bowl or orbit?","A smooth hemisphere has radius 5 m. The particle travels on a horizontal circle 4 m below its rim plane through the sphere centre. Find the orbit radius in metres.",
  d,start(4,0,0),3,"Draw a vertical section through the particle and axis.",
  "~r^2=5^2-4^2=9~.",
  "The orbit radius is 3 m, smaller than the spherical radius.");
ask("A heavier particle","A 3 kg particle circles inside a smooth bowl of spherical radius 5 m at depth 3 m below the sphere centre. With ~g=10~, find the normal force in N.",
  d,start(8,1,1),50,"The vertical component is three fifths of the normal.",
  "~3N/5=30~.",
  "Thus ~N=50~ N. Its 40 N horizontal component points inwards.");
ask("Recover speed squared","A 1 kg bead travels inside a smooth sphere of radius 5 m, at depth 3 m below the centre. With ~g=10~, find ~v^2~ in square metres per second squared.",
  d,start(12,1,0),"160/3","The radius appearing in v is the horizontal one.",
  "~r^2=25-9=16~ and ~\\omega^2=10/3~.",
  "Hence ~v^2=r^2\\omega^2=160/3~.");
ask("Height measured from the bottom","A particle circles smoothly inside a hemisphere of radius 9 m at a height of 5 m above its lowest point. With ~g=10~, find ~\\omega^2~.",
  d,start(16,0,1),"5/2","Convert the given height to a depth below the sphere centre.",
  "The depth is ~9-5=4~ m.",
  "~\\omega^2=10/4=5/2~. Using 5 m as the depth would measure from the wrong reference.");

section("Inside a smooth upright cone",undefined,12,[21,22,24,26],
  "Put the vertex at the bottom. At height h above it, the path has horizontal radius r. In a vertical section the wall rises h in a horizontal run r. The normal is perpendicular to the wall, so its inward to upward component ratio is ~h/r~. With ~N_{\\rm up}=mg~ and ~N_{\\rm in}=mv^2/r~, division gives ~v^2=gh~ and ~\\omega^2=gh/r^2~.",
  ["Resolve perpendicular to the wall","At a height of 2.4 m a smooth cone has radius 1.8 m. A 0.5 kg bead needs 5 N vertically and ~5(2.4/1.8)=20/3~ N inward. The total normal is ~25/3~ N. Also ~v^2=10(2.4)=24~. The sloping distance of 3 m is not the path radius."]);
ask("Read the wall slope","An upright smooth cone has radius 3 m at height 4 m above its vertex. Give the ratio of the normal's inward component to its upward component.",
  e,start(0,0,0),"4/3","Use the perpendicular to a wall direction with components (3, 4).",
  "The inward and upward components can have magnitudes 4 and 3, since ~3(-4)+4(3)=0~.",
  "The required ratio is ~4/3~.");
ask("Resolve a cone normal","A 2 kg particle circles at height 2.25 m and radius 3 m inside a smooth cone. With ~g=10~, give the upward and inward components of the normal in N.",
  e,start(4,1,0),[20,15],"Use height divided by radius for the component ratio.",
  "Vertical balance requires an upward component of 20 N.",
  "The inward component is ~20(2.25/3)=15~ N.","ordered");
ask("Total contact force","A 2 kg bead travels at height 4.5 m and radius 6 m on the smooth inside of an upright cone. With ~g=10~, find the total normal force in N.",
  e,start(8,1,1),25,"Combine perpendicular components by Pythagoras.",
  "The upward component is 20 N and the inward component is ~20(4.5/6)=15~ N.",
  "The normal has magnitude ~\\sqrt{20^2+15^2}=25~ N.");
ask("Find the angular rate","A bead circles at radius 3 m inside a smooth cone at height 4 m above the vertex. Use ~g=10~. Find the squared angular speed.",
  e,start(12,0,0),"40/9","Calculate the linear speed squared first.",
  "~v^2=gh=40~.",
  "~\\omega^2=v^2/r^2=40/9~.");
ask("Scale the same cone","A bead moves to a horizontal orbit at twice the previous height inside the same smooth cone. Compare two steady orbits. Give the ratio of the new squared angular speed to the old one.",
  e,start(16,0,1),"1/2","Both the height and the radius double.",
  "The new value is ~g(2h)/(2r)^2~.",
  "This is ~gh/(2r^2)~, half the original value.");
ask("Locate an orbit by speed","A bead travels inside a smooth cone at 6 m/s. The cone has slope 3/4, measured as rise divided by horizontal run. With ~g=10~, find the orbit radius in metres.",
  e,start(6,1,0),"24/5","First recover the height from the linear speed.",
  "~h=v^2/g=36/10=3.6~ m.",
  "Since ~h/r=3/4~, the radius is ~r=3.6(4/3)=24/5~ m.");
ask("Interpret a semi-vertical angle","A smooth cone has its side at an acute angle ~\\alpha~ to the vertical with ~\\tan\\alpha=3/4~. A particle inside needs upward force 12 N. Find the inward component of the normal in N.",
  e,start(10,0,0),16,"The given tangent is run divided by rise.",
  "~r/h=3/4~, so the normal has inward to upward ratio ~h/r=4/3~.",
  "The inward component is ~12(4/3)=16~ N.");

section("Exit · match the geometry to the force",undefined,7,[28,29,30],
  "First identify the axis and the centre of the horizontal path. Then draw the real force supplied by the constraint. A string pulls along itself, a spherical normal passes through the sphere centre and a cone normal is perpendicular to a sloping side. Only after resolving should you substitute numbers.",
  ["Two orbits of equal radius","An orbit has radius 3 m. A string with drop 4 m gives ~v^2=10(9)/4=22.5~. A smooth cone at height 4 m gives ~v^2=10(4)=40~. Equal horizontal radius and equal vertical dimensions do not guarantee equal speeds because the support directions differ."]);
ask("Exit · one string","A bob on a 5 m string follows a horizontal circle of radius 4 m. Take ~g=10~. Give the vertical drop in metres and squared angular speed.",
  a,start(8,1,0),[3,"10/3"],"Use the right triangle before the force equation.",
  "~d=\\sqrt{25-16}=3~ m.",
  "~\\omega^2=g/d=10/3~.","ordered");
ask("Exit · one bowl","A smooth bowl of spherical radius 10 m carries a 2 kg particle in a horizontal circle below the sphere centre. The orbit radius is 6 m. With ~g=10~, find the normal force in N.",
  d,start(4,0,1),25,"Locate the depth of the circle.",
  "~d=\\sqrt{100-36}=8~ m.",
  "~N=mgR/d=20(10)/8=25~ N.");
ask("Exit · one cone","Inside a smooth cone a particle follows a horizontal circle with ~\\omega^2=5~ at radius 2 m. Take ~g=10~. Find the height in metres above the vertex.",
  e,start(12,1,0),2,"Use ~r^2\\omega^2=gh~.",
  "The squared linear speed is ~4(5)=20~.",
  "Thus ~h=20/10=2~ m.");

export const fmConicalDeck=assemble(advancedLessons.find(l=>l.id==="fmConical")!,groups,cards,{model:a,seed:start(0,0,0)},{
  hook:"How can two particles at the same horizontal radius need different angular speeds on a string and inside a smooth cone?",
  objective:"Build the axial section of a horizontal orbit and use it to resolve tension or reaction and recover unknown dimensions.",
  success:"I can identify the actual orbit radius, distinguish a normal from a string force and test whether the geometry permits a steady orbit.",
  codes:"9231 Further Mechanics · Circular motion · 3.3",
  homework:"A 0.6 kg bob on a 2.5 m string travels in a horizontal circle of radius 2 m. Use g = 10 metres per second squared. Find the vertical drop and tension. Find the squared angular speed and squared linear speed. Find the height above the vertex of a smooth cone where a bead can have that same radius and linear speed.",
  examples,notes:[
    ["Section","The horizontal projection gives the orbit radius."],
    ["Balance","Vertical components balance the weight."],
    ["Radial","Only the inward component produces the radial acceleration."],
    ["Depth","For a sphere or string the vertical drop fixes the period."],
    ["Cone","The normal is perpendicular to the sloping side."]
  ]
});
