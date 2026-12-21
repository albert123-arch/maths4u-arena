import {assemble,course} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";
import type {ConstructionModel} from "./public-construction-tools";

const {groups,cards,examples,section,ask}=lessonCards<ConstructionModel>();
const build="geometry-geometrical-constructions",chords="geometry-circle-chords-tangents";

// 1–3
section("Measure and transfer",build,8,[1,3],"Measure to the nearest millimetre, then copy a distance with a fixed compass opening.",
  ["A damaged ruler","If the zero end is missing, put one endpoint at 12 mm. If the other reads 69 mm, the length is ~69-12=57~ mm. Set the compasses to that distance and transfer it without changing the opening."]);
ask("Read between the marks","A lies at the 17 mm mark and B at the 84 mm mark. Give the length AB in cm. Draw a segment of that length on paper and ask a partner to check it.","rulerMark",[17,84],6.7,
  "Count the intervals between the endpoints.","The segment is ~84-17=67~ mm long.","Since 10 mm make 1 cm, the length is 6.7 cm. A second measurement should be 67 mm to the nearest millimetre.");
ask("Find a slipped setting","AB measures 63 mm. A copied segment PQ ends at the 59 mm mark from P. How many millimetres must you increase the compass opening to make an accurate copy?","compassCopy",[63,59,3],4,
  "Compare the original and copied distances.","The copy is too short by ~63-59=4~ mm.","Open the compasses 4 mm further and sweep the arc again from P.");
ask("Copy onto a new ray","Draw AB = 7.2 cm and a ray starting at P. Set the compass point at A and the pencil at B. Move the point to P and mark Q on the ray. What must stay fixed during the transfer?","compassCopy",[72,72,1],"The distance between the tips",
  "Decide which part of the compass represents AB.","The distance between the two tips is 72 mm. Lift both tips without adjusting the hinge.","With the sharp point at P, swing an arc across the ray. It marks Q with PQ = AB. Keep the arc visible and measure PQ to check.",["The position of the sharp point","The distance between the tips","The direction of the new ray","The angle of the ruler to the page"]);

// 4–7
section("Construct a triangle from three sides",build,14,[4,6],"Use a ruler and compasses only. Leave the construction arcs, label the crossing and check all three sides.",
  ["Locate C by two distances","For AB = 8 cm, AC = 6 cm and BC = 5 cm, first draw AB. Draw an arc of radius 6 cm from A and an arc of radius 5 cm from B. Label the upper crossing C, then draw AC and BC."]);
ask("Choose the correct centre","On paper construct triangle ABC with AB = 72 mm, AC = 48 mm and BC = 61 mm. Begin with AB. What opening in mm must you use with the compass point at A?","sssBuilder",[72,48,61,1],48,
  "The arc from A fixes the distance from A to C.","With the point at A set 48 mm, the required AC. Draw an arc above AB. With the point at B draw an arc of radius 61 mm across the first arc.","Join their intersection C to A and B. Check AC = 48 mm and BC = 61 mm with your ruler. Leave the crossing visible.");
ask("Keep the two openings distinct","A pupil has drawn AB = 6.8 cm. The target lengths are AC = 4.2 cm and BC = 5.7 cm. Give the two compass openings in mm, first at A and then at B.","sssBuilder",[68,42,57,1],[42,57],
  "Convert both centimetre measurements to millimetres first.","AC fixes the opening from A. Multiplying 4.2 by 10 gives 42 mm.","BC fixes the opening from B. Use 57 mm, then join the intersection to A and B.","ordered");
ask("Check both crossings","Construct AB = 7 cm. With centre A use an opening of 5 cm, and with centre B use 6 cm. Continue both arcs on the other side of AB. How many different positions of C satisfy both lengths?","sssBuilder",[70,50,60,1],2,
  "A crossing has to lie on both arcs. Look above and below AB.","The two circles meet once above and once below the base. Mark C and C′ and join each point to A and B.","Both triangles have sides 5 cm, 6 cm and 7 cm. They are congruent reflections, so there are two positions of the vertex.");
ask("Verify the perimeter","Construct a triangle with base 84 mm and openings of 59 mm from A and 67 mm from B. Find its perimeter in cm.","sssBuilder",[84,59,67,2],21,
  "Which three distances have you fixed?","The two arcs fix the sides to C at 59 mm and 67 mm. The base is 84 mm.","The perimeter is ~84+59+67=210~ mm or 21 cm. Check all three lengths before adding.");

// 8–10
section("Troubleshoot the arcs",build,7,[9],"Tell a short arc from a set of lengths that cannot form a triangle.",
  ["Look beyond the sketch","If AB = 9 cm and the two openings are 4 cm and 7 cm, the circles should cross because ~7-4<9<7+4~. If short pencil strokes miss, continue both arcs with the same openings."]);
ask("Arcs that stop early","The base is 76 mm and both compass openings are 52 mm. A pupil draws two very short arcs and sees no crossing. What should the pupil try first after checking the settings?","sssBuilder",[76,52,52,2],"Extend both arcs without changing the openings",
  "Compare 76 mm with twice 52 mm.","The base is less than 104 mm and greater than zero. The two full circles must intersect.","Keep both centres and openings. Extend the arcs until the intersection appears.",["Move A towards B","Extend both arcs without changing the openings","Increase one opening","Join the nearest arc ends"]);
ask("A single meeting point","Draw AB = 80 mm and set the arcs at A and B to 35 mm and 45 mm. What happens when both arcs are drawn?","sssBuilder",[80,35,45,1],"They touch on AB",
  "Compare the sum of the two openings with the base.","The openings total ~35+45=80~ mm, exactly the length of AB.","The only meeting point lies on AB. The three points are collinear, so no triangle of positive area is possible.",["They cross twice","They touch on AB","They never meet"]);
ask("One circle encloses the other","A base of 31 mm has openings of 85 mm and 40 mm. How many crossings do the two complete circles have?","sssBuilder",[31,85,40,3],0,
  "Check the difference as well as the sum of the radii.","The farthest point of the smaller circle from A is ~31+40=71~ mm away.","Even this distance is less than 85 mm. The smaller circle is inside the larger one, so there are no crossings.");

// 11–14
section("Construct a perpendicular bisector",build,12,[11,13],"Choose a common opening, mark two intersections and explain why their joining line is the perpendicular bisector.",
  ["Why more than half?","For a base of 60 mm, equal openings of 30 mm touch at only one point. A larger opening, for example 42 mm, creates two distinct crossings. Both crossings are equally far from the endpoints."]);
ask("Set the compasses","Draw AB = 76 mm. To construct its perpendicular bisector using equal arcs, select every opening from the list that gives two crossings.","bisectorBuilder",[76,38,1],"39 mm|55 mm|76 mm",
  "Find half the length of the base. Equality allows only one meeting point.","Half of 76 mm is 38 mm. The opening must be strictly greater than this.","Both arcs reach beyond the midpoint with an opening of 39 mm, 55 mm or 76 mm. Use one setting at both ends.",["32 mm","38 mm","39 mm","55 mm","76 mm"]);
ask("A midpoint between marks","Use an opening of 60 mm at both ends of an 87 mm segment AB. Draw arcs on both sides. Join the crossings P and Q. Where PQ cuts AB, label M. Find AM in mm.","bisectorBuilder",[87,60,3],43.5,
  "The bisector divides the base into equal parts even if the ruler has no half-millimetre marks.","PA = PB and QA = QB, so PQ is the perpendicular bisector of AB.","M is the midpoint and ~AM=87\\div2=43.5~ mm.");
ask("Justify the line","Draw AB = 8 cm. Use a fixed opening of 5.5 cm from each end and mark the crossings P and Q. Join PQ. Which pair of equalities explains why PQ is the perpendicular bisector of AB?","bisectorBuilder",[80,55,1],"PA = PB and QA = QB",
  "For each crossing separately, compare its distance from A with its distance from B.","P is on both arcs, so PA = PB. The same argument gives QA = QB.","Two different points equidistant from A and B determine the perpendicular bisector. Check that it meets AB at 90° and divides it into two 4 cm parts.",["PA = PB and QA = QB","PA = AB and QA = AB","PQ = AB and PA = QA"]);
ask("A changed opening","A pupil draws arcs of radius 51 mm at A and 57 mm at B on a base of length 72 mm. The arcs cross twice. What must change before their joining line can bisect AB?","sssBuilder",[72,51,57,3],"Use the same opening at both ends",
  "Compare the two distances from a crossing to A and B.","Each crossing is 51 mm from A and 57 mm from B. Neither lies on the perpendicular bisector.","Use equal openings greater than 36 mm from both endpoints, then redraw the arcs.",["Use the same opening at both ends","Use only the upper crossing","Extend AB at one end","Make each pencil stroke shorter"]);

// 15–16
section("Build a rhombus",build,10,[15],"Use the two crossings on opposite sides of the same base.",
  ["Four equal distances","With AB as a diagonal, mark both intersections C and D of circles of radius 6 cm centred at A and B. AC, CB, BD and DA are all 6 cm. Join the points in the order A, C, B, D, A."]);
ask("From two triangles to a rhombus","Construct a rhombus ACBD with diagonal AB = 8 cm and side 5 cm. Label both arc crossings, join the four sides and measure the second diagonal CD to the nearest millimetre. Give CD in mm.","rhombusBuilder",[80,50,1],60,
  "Use the same 50 mm opening from A and B above and below AB. The crossings are C and D.","Join A to C, C to B, B to D and D to A. The diagonal CD bisects AB at M. Check that AM = 40 mm.","Measure CM and MD. Each is 30 mm, consistent with the 30–40–50 right triangle. Therefore CD measures 60 mm.");
ask("Perimeter without measuring twice","A rhombus is made from equal 56 mm openings centred at the ends of a 91 mm diagonal. Give the perimeter in mm.","rhombusBuilder",[91,56,4],224,
  "Decide whether the 91 mm line belongs to the outside edge.","All four outer edges are radii of the construction circles and each is 56 mm.","The 91 mm diagonal is inside. The perimeter is ~4\\times56=224~ mm.");

// 17–18
section("Recover a centre",chords,4,[17],"Use perpendicular bisectors of chords to find a missing centre.",
  ["Equal radii","Choose two points X and Y on a circle. The centre O satisfies OX = OY because both are radii, so O lies on the perpendicular bisector of XY."]);
ask("Recover a lost centre","A circle is drawn but its centre is missing. Draw two non-parallel chords AB and CD. Which lines should you construct to locate the centre?","chordCentre",[48,1],"The perpendicular bisectors of AB and CD",
  "The centre is the same distance from every point on the circle.","For endpoints A and B, the centre must lie on the perpendicular bisector of AB. Repeat with CD.","The two bisectors are not parallel and meet at the centre. Check by comparing the four radii.",["The chords extended","Two lines parallel to AB","The perpendicular bisectors of AB and CD","The radii from A and B before locating the centre"]);
ask("A single chord","You have drawn just the perpendicular bisector of chord AB. Which conclusion follows from this construction alone?","chordCentre",[62,2],"The centre lies somewhere on this line",
  "All points equally distant from A and B lie on the perpendicular bisector.","The equal radii to A and B put the centre on the constructed line.","This one condition describes a line. Use the perpendicular bisector of a second non-parallel chord to locate the centre.",["The centre is always the midpoint of AB","The centre lies somewhere on this line","The centre must be on the circumference"]);

// 19–21
section("Exit check",build,5,[19,20,21],"Read a length, place a compass point and test an opening for bisection.");
ask("Exit · Offset reading","Segment AB starts at 24 mm and ends at 93 mm on a ruler. Give its length in millimetres.","rulerMark",[24,93],69,
  "Measure the interval, accounting for the starting mark.","Subtract the reading at A from the reading at B.","The length is ~93-24=69~ mm.");
ask("Exit · The second arc","To construct AB = 62 mm, AC = 47 mm and BC = 54 mm you have drawn AB and the arc at A. Where and how should you draw the second arc?","sssBuilder",[62,47,54,2],"Centre B, opening 54 mm",
  "The next arc constrains BC.","The pencil must stay 54 mm from B, so put the sharp point at B.","Use a 54 mm opening and swing an arc through the first. The crossing is C.",["Centre B, opening 47 mm","Centre B, opening 54 mm","Centre A, opening 62 mm"]);
ask("Exit · Two crossings","AB is 90 mm long. What is the smallest whole number of millimetres you can use as an equal opening at A and B to get two distinct crossings?","bisectorBuilder",[90,45,2],46,
  "The two circles must cross, not just touch.","Half the base is 45 mm. This setting creates only one meeting point.","The least integer greater than 45 is 46, so use 46 mm.");

export const constructionDeck=assemble(course[19],groups,cards,{model:"sssBuilder",seed:[75,52,60,1]},{
  hook:"A map records a point 52 mm from A and 60 mm from B. The two landmarks are 75 mm apart. Is one position possible, or more than one?",
  objective:"Measure and copy a length, construct a triangle from three sides, use equal arcs for a perpendicular bisector and use both intersections to construct a rhombus.",
  success:"I can choose the centre and opening of each arc, label the crossings, keep the construction lines and check the completed figure on paper.",
  codes:"C4.2 / E4.2 · E4.1 · E4.8",
  homework:"On paper construct a rhombus with side length 6.5 cm and one diagonal 10 cm. Leave the arcs and label both diagonal lengths to the nearest millimetre. Explain why the diagonals cross at right angles. Then locate the centre of an unmarked circle using two chords.",
  examples,
  notes:[
    ["Tools","Use a sharp pencil, ruler and compasses. The screen shows the method. Use the stated lengths with your own ruler on paper."],
    ["Measure","Subtract the first ruler reading from the second. Ten millimetres make one centimetre. Preserve the opening when transferring a length."],
    ["Three sides","Draw AB first. An arc centred at A has radius AC. An arc centred at B has radius BC. Join a crossing to both endpoints. Leave the arcs visible."],
    ["Test the settings","Two circles cross twice when the distance between centres is strictly between the difference and the sum of the radii."],
    ["Bisect","Take an opening greater than half AB. Keep this opening from both A and B. Join the two intersections to construct the perpendicular bisector."],
    ["Use both crossings","Join each crossing to both centres with equal openings to form a rhombus. The common base is a diagonal."],
    ["Find a centre","The centre lies on the perpendicular bisector of any chord. Two non-parallel chords determine two such lines that meet at the centre."]
  ]
});
