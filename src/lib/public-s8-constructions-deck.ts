import {assemble,type Model} from "./public-lesson";
import {lowerLessons} from "./public-lower-lessons";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<Model>();
const reader="lower-0862-s8-constructions-midpoints";

const methods=["SSS","SAS","ASA","RHS"];
section("Choose a construction",reader,10,[1,2,4,6],"Use a sharp pencil, ruler, protractor and compasses. Keep the light construction marks. Work in millimetres and degrees unless the question says otherwise.",
  ["Plan before drawing","AB = 62 mm, AC = 47 mm and A = 68°. Both sides meet at A, so the angle is included. Use SAS. Draw AB, draw the 68° ray at A, mark C 47 mm from A and join BC. Verify all three measurements."]);
ask("Two compass openings","Construct ABC with AB = 74 mm, AC = 52 mm and BC = 65 mm. Draw AB first. Which compass openings should you use at A and at B, in order?","sssBuilder",[74,52,65,1],[52,65],
  "Each arc records a distance from its centre.","From A use radius AC = 52 mm. From B use radius BC = 65 mm.","Join the upper crossing C to both endpoints. The radii give the two required sides.","ordered");
ask("A ray and a length","Draw AB = 68 mm. The angle BAC is 52° and AC = 41 mm. Give the protractor reading from AB and then the compass opening at A in millimetres.","s8SAS",[68,41,52,1],[52,41],
  "The first measurement sets a direction. The second marks a distance.","Draw a 52° ray from A using the zero on AB.","Mark C on the ray with radius 41 mm. Join BC and check the included angle.","ordered");
ask("Which information is included?","A survey gives side AB and angles CAB and ABC. Which construction uses exactly those data?","s8ASA",[73,48,76,1],"ASA",
  "Circle the vertices of the two known angles.","A and B are the endpoints of the known side.","The side lies between the given angles, so use angle–side–angle (ASA).",methods);
ask("A right-angled support","The angle at A is 90°, BC is 85 mm and AB is 51 mm. Choose the method that uses the hypotenuse and one other side.","s8RHS",[51,85,1],"RHS",
  "Find the side opposite the square corner.","BC lies across from the right angle, so it is the hypotenuse.","Use right angle–hypotenuse–side (RHS). Draw the perpendicular at A and mark C with an arc centred at B.",methods);
ask("Turn the protractor around","Construct ABC with AB = 64 mm, A = 58° and B = 77°. Give the angle measured from BA at B and the third angle in order.","s8ASA",[64,58,77,2],[77,45],
  "At B the protractor starts on the ray pointing towards A.","Draw the 77° ray on the same side of AB as the first ray.","Mark their meeting point C. Check ~180°-58°-77°=45°~ there.","ordered");
ask("Will the arcs meet?","Two circles have radii 38 mm and 46 mm. Count their intersections first when the centres are 84 mm apart, then when they are 80 mm apart.","sssBuilder",[84,38,46,3],[1,2],
  "Compare the centre distance with both the sum and the difference of the radii.","At ~38+46=84~ mm the circles just touch. There is one contact and no triangle.","At 80 mm the distance is between 8 mm and 84 mm. The circles cross twice, giving mirror-image choices for C.","ordered");

section("Equal arcs, equal parts",reader,8,[7,8,10],"Construct a perpendicular bisector and an angle bisector. Explain what the arcs guarantee.",
  ["Bisect a segment","For AB = 70 mm, open the compasses to 45 mm. Draw arcs above and below AB from A, then from B without changing the radius. Join the two crossings. The line meets AB at 90° and divides it into two 35 mm parts."]);
ask("Find the midpoint","Draw AB = 86 mm. Use equal 53 mm arcs from its ends above and below the line. Join the arc crossings to meet AB at M. Give AM in millimetres and the smaller angle between the two lines.","bisectorBuilder",[86,53,1],[43,90],
  "The arc crossings are each equally far from A and B.","Their line is the perpendicular bisector of AB. Thus ~AM=86/2=43~ mm.","Perpendicular lines meet at 90°. Leave both pairs of arcs on the drawing.","ordered");
ask("No scale needed","Draw an angle of 86° at A. Use a single arc centred at A to mark X and Y on its rays. With equal openings from X and Y mark P away from A. Draw AP. Find angle XAP.","s8ArcSplit",[86,1],43,
  "Compare triangles AXP and AYP.","AX = AY, XP = YP and AP is shared. The two triangles match by SSS.","AP bisects the angle, giving ~86°/2=43°~ on each side.");
ask("Just wide enough","For a 92 mm line segment, give the smallest whole-millimetre compass opening that produces two crossings from its ends, then the distance from either end to the midpoint.","bisectorBuilder",[92,46,3],[47,46],
  "Exactly half the length gives only one contact.","Half of 92 mm is 46 mm. The opening must exceed that, so choose 47 mm.","The opening can change but the midpoint is fixed 46 mm from both ends.","ordered");
ask("Bisect a second time","Construct a 126° angle. Bisect it once, then bisect just one half. Give the first half and one quarter in degrees.","s8ArcSplit",[126,3],[63,31.5],
  "Reset the arc centre to the original vertex for the second construction.","The first bisector gives ~126°/2=63°~.","Use the same method on 63° to obtain ~63°/2=31.5°~.","ordered");

section("Included side or included angle?",reader,12,[11,14,15,18,20],"Read the vertex names carefully. Construct triangles and check the results independently.",
  ["Start at the right end","With AB = 58 mm, A = 49° and B = 63°, construct both rays above AB. Read B from BA, which points back towards A. Check C by calculating ~180°-49°-63°=68°~."]);
ask("Label the hinge","A drawing specifies AB = 72 mm, AC = 58 mm and angle BAC = 74°. Choose the construction method.","s8SAS",[72,58,74,2],"SAS",
  "Which two sides make angle BAC?","BA and AC meet at A, the vertex of the specified angle.","The angle is included between the two sides, so the method is SAS.",methods);
ask("Copy a small plan","A plan requires AB = 7.8 cm and AC = 4.6 cm with angle A = 115°. Give the baseline length and the opening at A in millimetres. Draw the triangle.","s8SAS",[78,46,115,1],[78,46],
  "Convert each length separately before using the protractor.","Draw AB = 78 mm and an obtuse 115° angle at A.","Set the compasses to 46 mm, mark C on the ray and join BC.","ordered");
ask("Design with equal sides","Construct ABC with AB = AC = 56 mm and A = 74°. What angle should the protractor show at B?","s8SAS",[56,56,74,2],53,
  "B and C lie opposite equal sides.","Mark C on the 74° ray with the same opening as AB. The base angles match.","Each base angle is ~(180°-74°)/2=53°~.");
ask("Use the other zero","In an ASA construction, A = 42° and the ray at B should make 69° with BA. A student uses the opposite scale at B. Give the incorrect angle at B and the resulting angle at C.","s8ASA",[62,42,111,3],[111,27],
  "The two protractor readings on a ray add to 180°.","The incorrect reading gives ~180°-69°=111°~ from BA.","The rays then meet with angle C equal to ~180°-42°-111°=27°~. Correct the direction at B.","ordered");
ask("Rays that do not meet","A student draws AB = 70 mm and tries to construct angles 82° at A and 98° at B above AB. What happens?","s8ASA",[70,82,98,3],"The rays are parallel",
  "Check how much angle remains for C.","The two angles already total 180°. The rays point in the same direction on parallel lines.","There is no intersection and no positive third angle.",["The rays are parallel","A right triangle forms","An equilateral triangle forms"]);
ask("Set the missing ray","Draw a triangle with AB = 82 mm, A = 51° and C = 72°. First find B. Give the angles to draw from AB at A and from BA at B, in order.","s8ASA",[82,51,57,1],[51,57],
  "Turn the information into ASA.","Subtract 51° and 72° from 180° to get B = 57°.","Use 51° at A and 57° at B. Check 72° at the intersection.","ordered");
ask("Compare two hinge positions","Keep AB = 60 mm and AC = 45 mm fixed. Change A from 48° to 96°. What happens to BC?","s8SAS",[60,45,48,4],"It gets longer",
  "Open the hinge at A and compare the unconnected ends.","The endpoints B and C are farther apart as the included angle increases towards 180°.","BC gets longer. Check both positions with the same ruler.",["It gets shorter","It gets longer","It stays fixed"]);
ask("A scaled copy","In triangle ABC, AB and AC are each 35 mm and A is 60°. Draw the triangle at twice the original size. Give the new length BC in millimetres and the new angle A.","s8SAS",[70,70,60,2],[70,60],
  "Identify the original triangle before enlarging it.","The other two angles are equal and share 120°, so all three angles are 60°. The original BC is 35 mm.","Doubling every length gives BC = 70 mm. The angle stays at 60°.","ordered");
ask("Same angles, longer base","Draw A = 63° and B = 48° first on a 45 mm base and then on a 90 mm base. What is C in the larger drawing?","s8ASA",[45,63,48,4],69,
  "Use an angle sum that does not depend on AB.","In either drawing ~A+B=111°~.","Both third angles measure 69°. Doubling the base changes lengths only.");
ask("Describe the missing step","Draw AB = 54 mm and a 110° ray at A. The design also gives AC = 39 mm. Which step fixes C?","s8SAS",[54,39,110,2],"Use a 39 mm arc centred at A",
  "A length has two endpoints. One of them is already drawn.","Every point on an arc of radius 39 mm centred at A is 39 mm from A.","Its crossing with the given ray fixes C. An arc from B would control BC instead.",["Use a 39 mm arc centred at B","Bisect AB","Use a 39 mm arc centred at A"]);

section("Find the hypotenuse",reader,9,[21,23,25,28],"Look opposite the right angle. Test whether a proposed arc can reach the perpendicular.",
  ["A right-triangle test","For A = 90°, AB = 36 mm and BC = 60 mm, draw a perpendicular at A. An arc centred at B with radius 60 mm cuts it above AB at C. The radius must exceed AB because BC is the hypotenuse."]);
ask("Choose the longest side","A triangular sign has angle BAC = 90°. Which side must be the hypotenuse?","s8RHS",[48,80,2],"BC",
  "Ignore the way up the picture is held.","The right angle is between BA and AC.","The side opposite A is BC. It is longer than either of the other sides.",["AB","BC","AC"]);
ask("One side is fixed","A right triangle has A = 90°, AB = 54 mm and a hypotenuse measuring 90 mm. Give the length to draw first and the compass radius at B, in millimetres.","s8RHS",[54,90,1],[54,90],
  "Start with the leg, then draw the perpendicular at A.","Draw AB = 54 mm. Construct a right angle from A.","With radius 90 mm at B, mark C where the arc crosses the perpendicular above AB.","ordered");
ask("Choose two possible radii","AB = 68 mm and the right angle is at A. Possible compass openings at B are 57, 68, 74 and 89 mm. Enter the two openings that give a triangle, smaller first.","s8RHS",[68,74,3],[74,89],
  "The perpendicular is at least 68 mm from B.","A radius of 57 mm falls short. At 68 mm the arc just touches A.","Only 74 mm and 89 mm reach a point above A.","ordered");
ask("One contact only","Draw AB = 63 mm and the perpendicular at A. Use B as centre and radius 63 mm. How many triangles of positive area can you make?","s8RHS",[63,63,3],0,
  "Compare the radius with the shortest distance to the perpendicular.","The only contact is A, so C would have to coincide with A.","The area would be zero. No triangle of positive area exists.");
ask("A quarter-turn cut","A frame has an 80 mm side AB and a right angle at A. The 100 mm side lies opposite A. Give the angle to draw at A and the arc opening in millimetres at B.","s8RHS",[80,100,2],[90,100],
  "Read the given right angle before identifying the radius.","Construct a 90° angle at A.","The opposite side BC is the hypotenuse. Use radius 100 mm centred at B.","ordered");
ask("Place the compass point","A right angle is marked at A and AB is drawn. The required distance from B to C is 97 mm. Where should the compass point be for the arc locating C?","s8RHS",[72,97,2],"At B",
  "Keep the endpoint of the known distance fixed.","C must be 97 mm from B and on the perpendicular at A.","Centre at B with radius 97 mm. The intersection fixes C on the chosen side.",["At A","At B","At the midpoint of AB"]);
ask("A misleading side label","A diagram shows A = 90°, AB = 89 mm and BC = 78 mm. Which single change makes these instructions possible?","s8RHS",[89,78,1],"Increase BC to 94 mm",
  "Try each proposed radius at B.","The hypotenuse BC must be strictly longer than AB.","Of the options only 94 mm exceeds 89 mm, so its arc crosses the perpendicular above A.",["Increase BC to 89 mm","Increase BC to 94 mm","Increase AB to 94 mm"]);
ask("Above and below","With A = 90°, AB = 45 mm and BC = 75 mm, allow C on either side of AB. How many positions can C occupy?","s8RHS",[45,75,4],2,
  "Continue the perpendicular through A below the baseline as well.","The circle centred at B has radius greater than AB. It cuts the perpendicular twice.","One position lies above and one below AB. The two drawings are reflections.");

section("Locate a point and check an angle",reader,9,[29,31,32,34],"Combine a distance condition with a line or ray. Use a right angle as a reference before measuring.",
  ["Meet two conditions","A point P is equally far from A and B, and 40 mm from A. Draw the perpendicular bisector of AB and a circle of radius 40 mm centred at A. If AB = 56 mm, there are two crossings. Choose the one on the specified side."]);
ask("A flag between posts","Two posts A and B are 76 mm apart on a map. A flag lies on the perpendicular bisector of AB and is 52 mm from A. How far is it from B in millimetres?","bisectorBuilder",[76,52,4],52,
  "The flag can be at either arc crossing.","Every point of the perpendicular bisector has equal distances to A and B.","Its distance from B is therefore 52 mm.");
ask("A path and a boundary","A and B are 66 mm apart. Draw a straight path through A at 60° to AB. It meets the perpendicular bisector at P. If AP = 66 mm, what is the perimeter of triangle APB in millimetres?","sssBuilder",[66,66,66,3],198,
  "The bisector gives one more distance.","AP = BP because P is on the perpendicular bisector. Both measure 66 mm.","Add AB to get ~66+66+66=198~ mm.");
ask("A coordinate check","On a square grid A = (2, 1) and B = (8, 1). The line y = 6 meets the perpendicular bisector of AB at P. Give the coordinates of P in order.","lnBisect",[2,1,8,1],[5,6],
  "Find the midpoint of the horizontal segment.","The midpoint has horizontal coordinate ~(2+8)/2=5~. The perpendicular bisector is vertical through that point.","The crossing with y = 6 is (5, 6).","ordered");
ask("Open the angle at R","In triangle PQR the angles at P and Q are 36° and 42°. Find the angle at R and the amount by which it exceeds a right angle.","s8ASA",[64,36,42,3],[102,12],
  "Use P, Q and R in place of A, B and C in the model.","The angle at R measures ~180°-36°-42°=102°~.","It is obtuse by ~102°-90°=12°~.","ordered");
ask("Can R be obtuse?","The angle at P is 47°. Which angle at Q would make angle R obtuse?","s8ASA",[80,47,43,2],"39°",
  "The two other angles must total less than 90°.","With P fixed at 47°, Q must be less than 43°.","Only 39° works. It gives R = 94°. At 43° the angle at R would be exactly right.",["39°","43°","49°"]);
ask("Check a three-side drawing","Construct ABC with AB = 78 mm, AC = 64 mm and BC = 32 mm. Which vertex is opposite the longest side? Measure that angle and compare it with 90°.","sssBuilder",[78,64,32,1],"C",
  "Place C at the crossing of arcs centred at A and B.","The longest side is AB and the angle opposite AB is at C.","The protractor should show about 104° at C. It is obtuse. Keep the arcs so a partner can check the construction.",["A","B","C"]);
ask("A bisected vertex","Construct a triangle with angles B = 37° and C = 51°. Bisect angle A. Find the angle between the bisector and AB.","s8ArcSplit",[92,2],46,
  "Find the complete angle at A first.","The angle at A is ~180°-37°-51°=92°~.","Equal arcs split 92° into two angles of 46°.");
ask("A second split at A","In angle BAC of size 112°, AP bisects BAC and AQ bisects BAP. Give angles BAQ and QAC in order.","s8ArcSplit",[112,4],[28,84],
  "The second cut is on the B side of AP.","The first split gives 56° on each side. Bisecting BAP makes BAQ = 28°.","The remaining angle QAC is ~112°-28°=84°~.","ordered");

section("Two centres and a scale test",reader,8,[37,38,39,41],"Compare lines that bisect sides at right angles with lines that bisect angles. Test which data fix a triangle’s size.",
  ["The centre depends on the job","Perpendicular bisectors meet at O, equally far from the vertices. The circle centred at O passes through the three vertices. Angle bisectors meet at I, equally far from the sides. The circle centred at I touches the three sides."]);
ask("A circle through three pegs","You want a circle to pass through three pegs A, B and C that do not lie in a straight line. Which lines locate its centre?","s8Centres",[4,9,0,0],"Perpendicular bisectors of two sides",
  "The radius must be the same for A, B and C.","The perpendicular bisector of AB gives all points equally far from A and B. Repeat for BC.","Their intersection is equally far from all three pegs and is the required centre.",["Two sides of ABC","Perpendicular bisectors of two sides","Two angle bisectors"]);
ask("Coordinates of the circle centre","Take A = (0, 0), B = (12, 0) and C = (6, 6). The midpoint of AB is equally far from all three vertices. Give the centre coordinates in order.","s8Centres",[6,6,0,1],[6,0],
  "The horizontal segment AB has length 12.","Its midpoint is (6, 0). The distances along AB to A and B are both 6.","C is 6 units directly above that midpoint, so all three radii are equal.","ordered");
ask("A circular pond","A circular pond must just touch each side of a triangular garden. Which construction locates its centre?","s8Centres",[8,8,1,0],"Intersect the interior angle bisectors",
  "The perpendicular distances to the three sides must agree.","Each angle bisector consists of points between the rays that are equally far from its two arms.","Two interior angle bisectors locate the incentre. The third passes through it too.",["Intersect the interior angle bisectors","Join the midpoints of two sides","Intersect two perpendicular bisectors"]);
ask("A centre outside","Use A = (0, 0), B = (12, 0), C = (6, 3). The centre through the vertices is O = (6, −4.5). Give OC and the perpendicular distance from O to AB.","s8Centres",[6,3,0,1],[7.5,4.5],
  "O is below the horizontal base and directly below C.","The vertical distance OC is ~3-(-4.5)=7.5~.","O is 4.5 units from AB. The centre through the vertices can lie outside an obtuse triangle.","ordered");
ask("What fixes the size?","A drawing gives only angles of 45°, 60° and 75°. Which extra measurement would fix the size of a labelled triangle with these angles?","s8ASA",[42,45,60,4],"The length AB",
  "Change AB while holding both end angles fixed.","Three angles determine a shape but leave its scale free.","Giving AB fixes the scale and supplies an ASA construction.",["One exterior angle","The length AB","The sum of the angles"]);
ask("Compare the centres","A = (0, 0), B = (12, 0) and C = (6, 8). The circle through the vertices has centre (6, 1.75). The circle touching all sides has centre (6, 3). Give their radii in that order.","s8Centres",[6,8,1,1],[6.25,3],
  "For the first use the distance to C. For the second use the distance to the line AB.","The distance to C is ~8-1.75=6.25~ units.","The inside circle reaches y = 0 from y = 3, so its radius is 3 units.","ordered");

section("Exit · defend your method",reader,4,[43,44,45],"Choose a method, check a compass setting and describe the purpose of a bisector.");
ask("Exit · an included side","A diagram gives angles A and B and the segment AB between them. Choose the method to draw triangle ABC.","s8ASA",[58,55,78,1],"ASA",
  "Read the measurements in order along the segment.","A given angle is followed by the given side and another given angle.","Draw AB first, then both rays. This is ASA.",methods);
ask("Exit · the compass limit","A segment measures 74 mm. What is the smallest whole-millimetre opening for equal arcs from both ends to cross twice?","bisectorBuilder",[74,37,3],38,
  "A single contact does not give two points to join.","Half the segment is 37 mm. The opening must be greater than that.","The first possible whole-millimetre opening is 38 mm.");
ask("Exit · an odd angle","A compass construction bisects a 97° angle. Find the size in degrees of each smaller angle.","s8ArcSplit",[97,1],48.5,
  "A bisector makes two angles of the same size.","Two equal angles total 97°.","Each is ~97°/2=48.5°~. Keep the half degree.");

export const draftTrianglesDeck=assemble(lowerLessons[112],groups,cards,{model:"s8SAS",seed:[68,54,65,1]},{
  hook:"Two arcs can locate a corner. How can you predict whether they will cross, touch or miss before opening the compasses?",
  objective:"Construct triangles from SSS, SAS, ASA and RHS data. Use equal arcs to locate midpoints, perpendicular bisectors and angle bisectors.",
  success:"I can choose a construction, keep its working marks, check whether it is possible and explain the difference between two triangle centres.",
  codes:"8Gg.12",
  homework:"Draw a 72 mm base with angles 53° and 66° at its ends. Write the construction steps. Use two perpendicular bisectors for a circle through the vertices and two angle bisectors for a circle touching the sides. Check with your compasses.",
  examples,notes:[
    ["SSS","Draw a side. Use the other two lengths as radii from its endpoints. You need a crossing off the line."],
    ["SAS and ASA","Check which angle or side lies between the other given measurements."],
    ["RHS","The hypotenuse is opposite the right angle and must be longer than the given leg."],
    ["Segment","Equal arcs wider than half the segment give two crossings. Their line bisects the segment at 90°."],
    ["Angle","Mark equal distances along both rays. From the marks draw equal arcs and join their crossing to the vertex."]
  ]
});
