import {assemble,type Model} from "./public-lesson";
import {lowerLessons} from "./public-lower-lessons";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<Model>();
const reader="lower-0862-s9-bearings-construction";

const steps="s9CompassSteps",ring="s9Inscribe",sweep="s9JoinAngles",line="bisectorBuilder",centre="chordCentre",half="s8ArcSplit";
section("Construct 60° and 30°",reader,10,[1,2,4,5],
  "Work with a pencil, straightedge and compasses. A compass arc records points at a fixed distance from its centre. Draw lightly and keep the arcs visible. Use a protractor for checking only. The model is a guide to the steps, so set the lengths on paper.",
  ["Construct a ray without measuring the angle","Draw OA = 42 mm. From O and A draw arcs of radius 42 mm meeting at B. Joining OB and AB makes all three sides equal. Each angle of OAB is 180° ÷ 3 = 60°."]);
ask("Keep the opening","Draw OA = 36 mm. With the compasses centred at O and then A, make an equilateral triangle OAB. What compass opening in millimetres should you keep for both arcs?",steps,[1,36,1],36,
  "The distances from B to O and A must both equal OA.","The same radius of 36 mm marks OB and AB.","The triangle therefore has three equal sides. Do not reset the opening between the arcs.");
ask("Explain the construction","Join the upper crossing B of two equal arcs of radius OA to O and A. Find angle AOB in degrees and justify it.",steps,[1,36,2],60,
  "Which three sides are equal?","The arcs give OB = AB = OA, so the three angles are equal.","The angles total 180°. Each is 60°.");
ask("A second crossing","Using equal arcs of radius OA above and below OA, mark both crossings. How many different equilateral triangles can be constructed on the fixed side OA in the plane?",steps,[1,40,3],2,
  "Consider the reflection in line OA.","The two circles have one crossing on each side of the line.","There are two triangles. Their corresponding lengths and angles agree.");
ask("Construct the half-angle","Start with the equilateral triangle OAB. Use the same opening OA to draw arcs from A and B that intersect at P away from O. Draw OP. What is angle AOP in degrees?",steps,[1,40,3],30,
  "Compare triangles OAP and OBP.","OA = OB and AP = BP by construction. OP is shared, so the triangles are congruent by three equal sides.","OP bisects the 60° angle, giving 30° on each side.");
ask("Halve again","Construct 60°, then bisect twice. What is the smallest angle produced in degrees?",steps,[1,38,4],15,
  "Use the first half-angle as the whole angle for the next construction.","The first bisection gives 30°. Mark equal distances along these two new rays and draw matching arcs from the marks.","Join their crossing to the vertex to get 30° ÷ 2 = 15°.");

section("Build a perpendicular and 45°",reader,10,[6,8,9],
  "Mark two points A and C on opposite sides of O with OA = OC. Arcs centred at A and C with equal radii greater than OA meet on both sides of the line. The line through their crossings is the perpendicular bisector of AC, so it passes through O.",
  ["Choose a workable opening","For AC = 84 mm, an opening of 50 mm gives two crossings. An opening of 42 mm gives just one contact. Two crossings give a line without estimating its direction."]);
ask("Which opening works?","AC is 76 mm long. Which opening in millimetres produces two crossings for arcs of equal radius from A and C?",line,[76,38,2],44,
  "Compare each option with half the length AC.","The arcs must each reach beyond the midpoint, 38 mm from either end.","44 mm is greater than 38 mm. At 38 mm the circles only touch.",["32","38","44"]);
ask("Find the midpoint","Draw a perpendicular bisector of an 86 mm segment AC using a 55 mm opening. Its intersection with AC is O. Find AO in millimetres.",line,[86,55,2],43,
  "The 55 mm opening locates two arc crossings. Use AC to find the midpoint.","Every point of the perpendicular bisector is equally far from A and C.","AO = OC = 86 ÷ 2 = 43 mm.");
ask("Build the right angle","Set OA = OC = 34 mm on a straight line. Draw matching arcs of radius greater than 34 mm from A and C. Join the two crossings. What angle in degrees does this line make with OA?",steps,[2,34,1],90,
  "The joining line bisects AC at right angles.","Both arc crossings are equidistant from A and C. Their line is the perpendicular bisector.","The angle is 90°. Use the model to check where this line meets AC.");
ask("Bisect a perpendicular","Mark B on the perpendicular at O with OB = OA. Use equal arcs from A and B to construct P inside angle AOB. Join OP. Give angle POB in degrees.",steps,[2,37,3],45,
  "Identify the two congruent triangles sharing OP.","OA = OB and AP = BP. The shared side OP completes the equality of three side pairs.","The equal angles sum to 90°, so each is 45°.");
ask("A faulty shortcut","A student joins the midpoint of AC to a point chosen by eye above the segment. Which extra condition would guarantee a perpendicular?",line,[70,50,3],"The point is equally distant from A and C",
  "A midpoint alone does not fix the direction of a line.","Every point equidistant from A and C lies on their perpendicular bisector.","The known midpoint and a second such point above AC determine this line.",["The point is close to A","The point is equally distant from A and C","The line looks vertical"]);

section("Inscribe four regular polygons",reader,13,[11,13,14,15,18],
  "Inscribed polygons have every vertex on a circle. Equal steps around the centre give equal chords and equal vertex angles. For a regular polygon both side lengths and interior angles must be equal. Describe the properties that each construction guarantees.",
  ["Why radius steps close","Two radii and a chord of the same length form an equilateral triangle. Each step moves round by 60°. Six such steps total a full turn. Joining every second point uses 120° steps instead."]);
ask("Six steps","Draw a circle of radius 38 mm and step this radius round its circumference without changing the opening. How many equal chords complete the circuit?",ring,[3,38,1],6,
  "A chord equal to the radius gives a 60° central angle.","Divide a full 360° turn by 60°.","Six equal chords close the regular hexagon. A gap on paper indicates drawing error.");
ask("Measure the boundary","A regular hexagon is constructed by stepping the radius round a circle of radius 31 mm. Find its perimeter in millimetres.",ring,[3,31,2],186,
  "What is the length of one chord?","Each side equals the 31 mm radius.","Six sides have total length 6 × 31 = 186 mm.");
ask("Use alternate marks","Mark six radius steps. Join marks 1, 3, 5 and back to 1. What is the central angle in degrees between neighbouring vertices of the new triangle?",ring,[1,36,2],120,
  "Count how many radius steps each new side spans.","Each selected pair spans two of the six equal angles.","2 × 60° = 120°. The three equal chords form an equilateral triangle.");
ask("Four ends of diameters","Construct a diameter of a circle and its perpendicular bisector. Join the four ends on the circle in order. What regular polygon is formed?",ring,[2,41,1],"Square",
  "Compare the central angles made by the two diameters.","The four central angles are 90°, so the four chords agree in length. The angles at the circumference are also equal.","These four equal interior angles are right angles. The polygon is a square.",["Square","Regular hexagon","Equilateral triangle"]);
ask("From four to eight","Inscribe a square, then bisect each central angle. Use the old and new points in circular order. Find the angle in degrees between consecutive radii.",ring,[4,40,2],45,
  "Each original central angle is a right angle.","Bisecting all four right angles creates eight equal sectors.","Each sector measures 90° ÷ 2 = 45°, giving a regular octagon.");
ask("Describe the octagon","A regular octagon has central angle 45° between neighbouring vertices. Find one interior angle in degrees by using the triangles from the centre.",ring,[4,42,4],135,
  "The two radii in each triangle are equal.","Each base angle is (180° − 45°)/2 = 67.5°.","Two adjacent base angles make one interior angle, so it is 135°.");
ask("Characterise the shape","What extra fact, together with equal side lengths, establishes that a simple convex polygon is regular?",ring,[2,39,4],"All interior angles are equal",
  "Think of a rhombus that can change its angles.","All sides can remain equal while some angles open and others close.","Equal interior angles as well as equal sides are required. The equal central steps in this construction guarantee both.",["All interior angles are equal","Its sides are straight","It has an even number of sides"]);
ask("Scaling the circle","Construct a regular hexagon on a circle of radius 24 mm and repeat on a circle of radius 48 mm. By what factor does one central angle change?",ring,[3,24,4],1,
  "Both polygons have six equal steps.","The 360° total is split into six equal angles on both circles.","Their ratio is 60/60 = 1. The side lengths double, while the angles stay the same.");

section("Locate a vertex and repair a bisector",reader,12,[19,20,22,24],
  "A vertex may be fixed by two rays. Check the required side of a line and keep the working arcs. To locate the centre of a circle, construct the perpendicular bisectors of two non-parallel chords. The centre is equidistant from both ends of every chord.",
  ["Two independent lines","A single chord narrows the possible centre to a line. A second non-parallel chord gives a second line. Their crossing is the centre because both equal-distance conditions hold there."]);
ask("Locate C","Draw AB = 72 mm. Above AB draw a 45° ray at A from AB and a 45° ray at B from BA. Mark their crossing C. Find angle ACB in degrees.",steps,[2,36,4],90,
  "Construct the two 45° angles by bisecting perpendiculars.","Both base angles measure 45°. Their sum is 90°.","The remaining angle is 180° − 90° = 90°. Equal base angles also give AC = BC.");
ask("Diagnose the first arc","To bisect angle XOY, a pupil marks U on OX at 28 mm and V on OY at 35 mm from O. What should be repaired before drawing matching arcs from U and V?",half,[74,1],"Put both marks the same distance from O",
  "The first arc should be centred at the vertex O.","One compass sweep from O gives OU = OV. Unequal lengths remove that guarantee.","Put both marks at one radius before constructing the two further arcs.",["Increase only OU by 2 mm","Put both marks the same distance from O","Move the vertex to U"]);
ask("Diagnose the second arcs","A single arc marks U and V on the rays at equal distances from O. Two further arcs are drawn from U and V. Which settings ensure their second crossing lies on the angle bisector?",half,[84,2],"Equal radii large enough to cross away from O",
  "The new point P must satisfy PU = PV.","Use equal openings greater than half of UV and take the crossing on the inside ray away from O.","OU = OV, PU = PV and OP is shared. The two halves of the angle agree.",["Openings in the ratio 2 to 1","Equal radii large enough to cross away from O","Any two openings that meet"]);
ask("A chord of a lost circle","A circular template has a chord AB of length 64 mm. Its perpendicular bisector meets AB at M. Find AM in millimetres.",line,[64,46,2],32,
  "Bisecting the chord means dividing it into equal parts.","The two parts have total length 64 mm.","AM = 64/2 = 32 mm.");
ask("Where is the centre?","You have constructed the perpendicular bisector of one chord. Where must the circle centre lie?",centre,[40,1],"On the perpendicular bisector",
  "Compare the radii from the centre to the two ends.","Both radii have the same length.","All points equidistant from the ends lie on the perpendicular bisector, including the centre.",["At the chord midpoint in every case","Anywhere on the chord","On the perpendicular bisector"]);
ask("Complete the recovery","What is the minimum number of non-parallel chords needed to recover a missing centre using their perpendicular bisectors?",centre,[52,2],2,
  "Determine how many distinct lines are needed to fix one crossing.","One bisector gives a line of candidates. The bisector of a non-parallel chord intersects that line once.","Two such chords are enough. Check by drawing a circle through their endpoints.");
ask("A final check","A third chord is added after locating the centre. Which observation would reveal a construction error?",centre,[65,3],"Its perpendicular bisector misses the proposed centre",
  "The same equal-distance property holds for every chord.","The true centre lies on every chord’s perpendicular bisector.","A miss shows the proposed centre or a construction line needs to be checked.",["The chord is shorter than the others","Its perpendicular bisector misses the proposed centre","The chord is sloping"]);

section("Join angles and nest polygons",reader,9,[26,27,29],
  "Keep one vertex fixed. To add constructed angles, copy the next angle starting from the last ray and turn in the same direction. To subtract, turn back. For a nested polygon use a perpendicular bisector to mark the midpoint of each outer side.",
  ["Construct 75° in two ways","Place a 30° angle next to a 45° angle. A second method is to draw a perpendicular and subtract a constructed 15°. The final rays should agree when the first ray and turning direction are the same."]);
ask("Use two different base angles","Construct a triangle on base AB by drawing a 60° ray from A and a 45° ray from B towards the same side of AB. What is the third angle in degrees?",sweep,[4,3,0,0],75,
  "The two chosen angles are interior angles at the base.","The base angles total 60° + 45° = 105°.","The remaining angle is 180° − 105° = 75°.");
ask("An obtuse angle","Construct two adjacent 60° angles on the same side of a starting ray, turning the same way each time. Find the angle between the first and last rays in degrees.",sweep,[4,4,0,0],120,
  "Step the radius twice around a circle centred at the vertex.","Each step gives the central angle of an equilateral triangle.","Two steps give 60° + 60° = 120°.");
ask("An angle from a straight line","Construct 45° at a point on a line. Find the adjacent angle in degrees that completes a straight angle.",sweep,[6,3,0,0],135,
  "A straight angle is 180°.","Subtract the constructed acute angle from a straight angle.","180° − 45° = 135°. Constructing 90° and then 45° in the same direction is an independent check.");
ask("A square inside a square","Join the side midpoints of an inscribed square in order. What fraction of the outer square’s area belongs to the inner square?",ring,[2,43,4],"1/2",
  "For convenience take the outer side to be 2 units. Compare the four corners.","The outer square has area 4. Each corner triangle has legs 1 and 1, so their total area is 2.","The inner square has area 4 − 2 = 2. Its fraction is 2/4 = 1/2 for every size by similarity.","reduced");
ask("Make a new ray","Place 45° inside a constructed 60° angle with a shared first ray. Find the smaller angle between the other rays in degrees.",sweep,[4,3,1,0],15,
  "The two angles overlap.","The smaller angle is their difference, 60° − 45°.","This gives 15°. The ray can also be found by bisecting 30°.");

section("Exit check",reader,6,[31,32,33],
  "Check a construction by its defining properties. Point out the equal lengths or the equal angles that force the result.");
ask("Exit · Exact bisection","A constructed right angle is bisected, and then one of its two halves is bisected again. Give the smallest angle in degrees.",steps,[2,29,5],22.5,
  "Halve the right angle twice.","90° ÷ 2 = 45°.","45° ÷ 2 = 22.5°.");
ask("Exit · Choose the construction","Which construction gives the vertices of an inscribed regular octagon?",ring,[4,32,2],"Bisect the four right angles between perpendicular diameters",
  "Eight equal central angles must all be 45°.","Perpendicular diameters give four right angles. Each bisection gives two equal sectors.","Use the four diameter ends and four new intersections in circular order.",["Join every other vertex of a regular hexagon","Bisect the four right angles between perpendicular diameters","Step a radius eight times"]);
ask("Exit · A turn through 150°","A first ray turns 90° anticlockwise. Construct a second turn in the same direction to make a total of 150°. What is the second angle in degrees?",sweep,[6,2,0,0],60,
  "Find how much of the required turn is missing.","The extra turn is 150° − 90° = 60°.","Build an equilateral triangle on the second ray, choosing the crossing in the intended direction.");
export const arcs9Deck=assemble(lowerLessons[214],groups,cards,{model:steps,seed:[1,40,1]},{
  hook:"Put the protractor aside. How can an unchanged compass opening guarantee an exact angle?",
  objective:"Construct 60°, 30° and 45°, combine these angles and inscribe four regular polygons.",
  success:"I can reproduce the construction on paper, preserve working arcs and justify the properties that make my result exact.",
  codes:"9Gg.11 · TWM.05",
  homework:"Draw two circles of radius 45 mm. In one construct a regular hexagon and an equilateral triangle. In the other construct a square and an octagon. Keep the arcs visible. Explain the equal central angles and give two constructions for 105°.",
  examples,notes:[
    ["Equilateral","Two arcs with radius equal to the base give a 60° angle."],
    ["Bisect","Use equal distances on the rays and equal arcs from the two marks."],
    ["Perpendicular","Use matching radii greater than half the segment and join both crossings."],
    ["Regular","Equal central steps give equal chords and equal interior angles."],
    ["Recover","The perpendicular bisectors of two non-parallel chords meet at the centre."]
  ]
});
