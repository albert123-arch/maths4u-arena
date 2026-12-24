import {assemble,type Model} from "./public-lesson";
import {lowerLessons} from "./public-lower-lessons";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<Model>();
const reader="lower-0862-s8-angles-bearings",second="lower-0862-s8-constructions-midpoints";

const crossing="AB is parallel to CD. A and C are on the left. AD and BC cross at O between the lines. ";
section("Follow two crossing lines",reader,12,[1,2,4,5],"Write down the reason for each angle. Give angle sizes in degrees.",
  ["Which endpoint matches?","With AB above CD and diagonals AD and BC crossing at O, the angle at A matches the one at D by alternate angles. Similarly B matches C. If A = 38° and B = 51°, angle AOB is ~180°-38°-51°=91°~. Its vertically opposite partner COD is also 91°."]);
ask("Follow each diagonal",crossing+"Angle BAO = 46° and angle ABO = 69°. Find OCD and CDO, in that order.","s8TwoRails",[46,69,65,0],[69,46],
  "The matching corners are at opposite ends of a diagonal.","BC is a transversal, so OCD matches ABO and measures 69°.","AD is another transversal. CDO matches BAO and measures 46°.","ordered");
ask("Across the crossing",crossing+"Angles BAO and ABO are 53° and 61°. Find angles AOB and BOD in order.","s8TwoRails",[53,61,98,1],[66,114],
  "First look above O. Then use the straight line AOD.","The angle sum in AOB gives ~180°-53°-61°=66°~ at O.","BOD is its neighbour, so ~180°-66°=114°~.","ordered");
ask("Work from below",crossing+"Angle COD measures 83° and OCD measures 54°. Find ODC and OAB in order.","s8TwoRails",[43,54,75,1],[43,43],
  "Finish the lower triangle before following AD.","At D the angle is ~180°-83°-54°=43°~.","Alternate angles on AD make OAB equal to ODC, so both are 43°.","ordered");
ask("A shortcut around O",crossing+"Angle BOD is 121° and BAO is 55°. Find ABO without finding AOB first.","s8TwoRails",[55,66,62,0],66,
  "AOD is a straight line. Treat BOD as an exterior angle.","The exterior of AOB equals the sum of angles BAO and ABO.","Subtract ~121°-55°=66°~ to get ABO.");
ask("What survives?",crossing+"Now rotate CD slightly about C while keeping AD, BC and AB fixed. D moves along AD. Which equality is guaranteed to remain true?","s8TwoRails",[49,60,90,1],"AOB = COD",
  "Sketch the tilted line on paper. Which pair needs only the intersection at O?","AOB and COD are vertically opposite angles formed by the two fixed transversals.","They always agree. The alternate-angle matches need the parallel condition.",["OAB = ODC","ABO = OCD","AOB = COD"]);

section("Look outside the triangle",reader,9,[6,7,9],"Combine straight-line sums with the exterior-angle rule and facts about equal sides.",
  ["One outside angle in two roles","In a triangle the exterior at C is 132°. It gives the adjacent angle as 48°. If A = 71°, it also gives B by subtracting the other remote angle, so B = 61°."]);
ask("Two outside corners",crossing+"Angle BAO measures 64° and ABO measures 73°. Extend CD past C and past D. Find the exterior angles beside OCD and CDO in order.","s8TwoRails",[64,73,79,1],[107,116],
  "Trace BC to C and AD to D.","Alternate angles give 73° at C and 64° at D.","Subtract each from 180°. The exterior angles are 107° and 116°.","ordered");
ask("Use the exterior twice","BC extends past C to D. In triangle ABC, angle ACD = 139° and angle A = 64°. Find the angles inside the triangle at C and B in order.","s8Exterior",[64,75,0,1],[41,75],
  "The same exterior gives a supplement and a sum.","The interior at C is ~180°-139°=41°~.","The remote angle B is ~139°-64°=75°~.","ordered");
ask("Read a difference","An exterior angle is 126°. The two remote angles differ by 18°. Find the larger remote angle and then the interior angle next to the exterior.","s8Exterior",[72,54,0,0],[72,54],
  "The two remote angles have a known sum and difference.","The larger remote angle is ~(126°+18°)/2=72°~.","The angle beside the exterior is ~180°-126°=54°~.","ordered");
ask("Name the equal sides","In ABC an exterior angle at C is 116° and A = 58°. Which two sides are equal?","s8Exterior",[58,58,1,1],"AC and BC",
  "First recover the other remote angle.","B is ~116°-58°=58°~, so A and B match. The angle at C is 64°.","The equal sides opposite A and B are BC and AC.",["AB and AC","AB and BC","AC and BC"]);

section("Drawing one · an angle bisector",second,10,[10,11,12],"Draw the figure on paper. Keep the construction arcs and check each calculated angle with a protractor.",
  ["Record the evidence","Draw a 56 mm base and construct 62° and 48° at its ends. Label the intersection. The remaining angle is 70°. Mark equal distances along its arms, cross equal arcs from the marks and join the vertex to their crossing to make two 35° angles."]);
const drawing="Construct ABC with AB = 72 mm, angle A = 76° and angle B = 58°. ";
ask("Start with AB",drawing+"Which method matches the given information?","s8ASA",[72,76,58,1],"ASA",
  "Identify the two endpoints of the given side.","The side AB lies between the two specified angles.","Draw 72 mm, then construct the rays at 76° and 58° on the same side. This is ASA.",["SAS","ASA","SSS","RHS"]);
ask("Make equal arcs",drawing+"Bisect angle BAC with compasses. The bisector meets BC at P. Find BAP.","s8ArcSplit",[76,1],38,
  "First draw an arc from A to mark both arms at the same distance.","From those two marks use equal radii for a second pair of arcs. Join A to their crossing inside the angle.","The new ray divides 76° into equal parts. BAP measures 38°.");
ask("Check the two new triangles",drawing+"AP bisects BAC and meets BC at P. Find APB and APC in order.","s8ASA",[72,38,58,4],[84,96],
  "The first smaller triangle has angles 38° and 58° at A and B.","Angle APB is ~180°-38°-58°=84°~.","On the straight line BPC the other angle is ~180°-84°=96°~. The bisector of A need not meet BC at 90°.","ordered");

section("Drawing two · a perpendicular bisector",second,10,[13,14,15],"Use two circles and a straightedge. Compare a location fixed by distances with one fixed by angles.",
  ["Two pieces of information","A point is 45 mm from both ends of a 60 mm segment. Use two radii of 45 mm to find it. Join the two possible points. Their line meets the segment at its midpoint, 30 mm from either end."]);
ask("The second figure","Draw AB = 80 mm. Use a compass opening of 50 mm from each end. How many different points in the plane are 50 mm from both A and B?","sssBuilder",[80,50,50,3],2,
  "Use the arcs above and below the segment.","The two openings add to 100 mm, greater than the separation of 80 mm. The two radii agree.","The circles cross twice, once on each side of AB.");
ask("Recover a distance","With AB = 80 mm, C is the upper crossing of equal 50 mm arcs from A and B. Draw the perpendicular bisector of AB through C to meet AB at M. Find AM in millimetres.","bisectorBuilder",[80,50,4],40,
  "Which segment is being divided into equal halves?","The perpendicular bisector passes through the midpoint of AB.","AM is half of 80 mm, so AM = 40 mm. The construction radius is a different measurement.");
ask("Both crossings matter","Two circles of radius 50 mm centred at the ends of AB = 80 mm meet at C and D. Their common line meets AB at M. Give the length BD in millimetres and the angle BMD in degrees.","rhombusBuilder",[80,50,4],[50,90],
  "D is on the circle centred at B. CD joins the two arc crossings.","BD is a radius of 50 mm.","CD is the perpendicular bisector, so the angle at M between MB and MD measures 90°.","ordered");

section("Explain and challenge",reader,8,[16,17,18],"Reverse an angle calculation and use a counterexample to check a conclusion.",
  ["Compare two crossings","Equal angles at a single crossing might just be vertically opposite. To test parallelism, compare corresponding angles or alternate angles at different crossings, or check whether same-side interior angles total 180°."]);
ask("Repair a track","A transversal makes same-side interior angles of 108° and 70° with two tracks. Leave the first track fixed. Give the adjusted second angle for parallel tracks and the required increase.","s8Rails",[72,70,0,2],[72,2],
  "Find the target angle before the change.","The second angle must measure ~180°-108°=72°~.","An increase of 2° makes the sum 180° and ensures parallelism.","ordered");
ask("Where does the proof fail?","A student claims an exterior angle must be larger than every interior angle. At C an exterior angle measures 74°. Find the angle next to it inside the triangle and decide whether the example defeats the claim.","s8Exterior",[33,41,1,0],106,
  "The rule says the exterior is the sum of the two remote angles.","The angle beside the exterior measures ~180°-74°=106°~.","This is larger than 74°. Only the two remote interior angles must be smaller than the exterior.");
ask("Design a right crossing",crossing+"Set BAO to 37°. What should ABO be to make the transversals perpendicular? Explain whether the height of O matters.","s8TwoRails",[37,48,85,1],53,
  "AOB must have a 90° angle at O.","The other two angles must sum to 90°, so ABO must be 53°.","Moving O while keeping both slopes fixed preserves the angles. Test it in the model.");

section("Choose a reliable check",second,6,[19,21],"Use a limiting case or a second construction to check the design.",
  ["Reject an impossible design","With a 65 mm leg, a 59 mm hypotenuse cannot reach the perpendicular at the opposite end. Increase the hypotenuse to more than 65 mm, or shorten the leg below 59 mm."]);
ask("A failed right triangle","In a right triangle A is 90° and AB is 79 mm. A designer gives BC as 76 mm. Give the smallest whole number of millimetres by which BC must increase for a triangle to be possible.","s8RHS",[79,76,1],4,
  "The hypotenuse has to exceed 79 mm.","The smallest possible whole-millimetre length of BC is 80 mm.","It must increase by ~80-76=4~ mm. An increase of 3 mm would give a single contact at A.");
ask("A circle to touch the edges","A pattern cutter needs a circle tangent to all three sides of a triangle. Which pair of lines should meet at its centre?","s8Centres",[5,8,1,1],"Two interior angle bisectors",
  "The distances to sides must agree.","Points on an interior angle bisector are equally distant from the two sides of the angle.","The intersection of two such bisectors gives the same perpendicular distance to all three sides.",["Two perpendicular bisectors","Two interior angle bisectors","Two sides of the triangle"]);
ask("Give a counterexample","A student says that the centre of a circle through the vertices must always be inside the triangle. Move C in the model. Which triangle puts this centre strictly outside?","s8Centres",[6,4,0,1],"An obtuse triangle",
  "Try C above the midpoint of AB at heights 9, 6 and 4.","At height 6 the right triangle has its centre on AB. At height 4 the angle at C is obtuse.","The perpendicular bisectors then meet below AB. That example disproves the claim.",["An acute triangle","A right triangle","An obtuse triangle"]);

section("Exit · justify each result",reader,5,[22,23,24],"Finish with a parallel-line argument, an exterior angle and an angle bisector.");
ask("Exit · follow AD",crossing+"Angles BAO and ABO are 71° and 43°. Find the angle at D in triangle COD.","s8TwoRails",[71,43,60,1],71,
  "Match the angles on transversal AD.","The ray DO follows DA and the ray DC lies along the lower parallel.","ODC and BAO are alternate interior angles. Both measure 71°.");
ask("Exit · reverse the exterior","An exterior angle of a triangle is 122°. One remote angle is 47°. Find the other remote angle.","s8Exterior",[47,75,0,0],75,
  "Use the sum of the remote angles.","Write ~47°+x=122°~.","The missing angle measures 75°.");
ask("Exit · check a bisector","The angle between BA and BC is 113°. Draw the interior angle bisector at B. How large should the angle between the bisector and BC be?","s8ArcSplit",[113,1],56.5,
  "Use B for the compass centre where the model uses A.","An angle bisector gives two equal angles at the original vertex.","Each measures ~113°/2=56.5°~. Check their sum on the drawing.");

export const angleReview8Deck=assemble(lowerLessons[113],groups,cards,{model:"s8TwoRails",seed:[54,50,75,0]},{
  hook:"Move the crossing between two parallel lines. Which angles can you trust even when the two triangles look very different in size?",
  objective:"Justify missing angles, use exterior angles in both directions and carry out two constructions with visible evidence.",
  success:"I can give a reason at each vertex, show why my construction works and use a counterexample to challenge a false claim.",
  codes:"8Gg.11 · 8Gg.10 · 8Gg.12",
  homework:"Draw two different triangles with a 116° exterior angle. Make just one isosceles. Label all the angles, then construct the bisector of the angle next to the extension in each. Explain which measurements match.",
  examples,notes:[
    ["Trace","Follow one transversal at a time. Give the vertex and name the matching pair."],
    ["Crossing","Opposite angles at a crossing are equal even without any parallel lines."],
    ["Extension","The exterior angle is the sum of the remote angles and the supplement of its neighbour."],
    ["Bisectors","An angle bisector makes equal angles. A perpendicular bisector meets a segment halfway and at 90°."],
    ["Test","A counterexample needs to satisfy all of the given conditions and break the conclusion."]
  ]
});
