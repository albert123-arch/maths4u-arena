import {assemble,type Model} from "./public-lesson";
import {lowerLessons} from "./public-lower-lessons";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<Model>();
const reader="lower-0862-s9-surface-symmetry";

const volume="lower-0862-s9-units-volume",bench="s9Pendant";
const brief=" Draw a labelled net. Enter volume (mm³), painted area (mm²), then the number of mirror planes. Test the planes in the model.";
section("From logo to solid",volume,24,[1,2,3],
  "Make plain solid pendants, with no hole, pattern or string. Each flat drawing is twice the finished width and height. Halve the lengths on the drawing, then give the cut piece a thickness of 2 mm. Paint every face once. Sketch each strip and its two ends. A partner should be able to recover the piece from your net.",
  ["A rectangular sample","A 14 mm by 8 mm drawing becomes a 7 mm by 4 mm face. The volume is ~7\\times4\\times2=56~ mm³. Paint ~2(28)+(7+4+7+4)2=100~ mm². Two centre lines of the rectangle give two planes through the thickness. A third lies halfway between the two large faces."]);
ask("A · Station sign","The drawing is a 16 mm by 12 mm rectangle. Halve both lengths and use 2 mm thickness. Show why a diagonal mirror fails."+brief,bench,[1,1,2,30,3,0,0,0],[96,152,3],
  "Sketch two 8 by 6 rectangles. Place four side panels between them in a continuous strip.","The cut face has area 48 mm² and perimeter 28 mm. Volume is ~48\\times2=96~ mm³. Area is ~2(48)+28(2)=152~ mm².","Two perpendicular centre lines give two planes. A diagonal cannot swap unequal sides. The plane midway through the thickness makes three.","ordered");
ask("B · Sail","A right triangle on the drawing has legs 12 mm and 16 mm. Halve both and make the pendant 2 mm thick. Decide whether a solid can have a mirror plane even if its triangular face has no mirror line."+brief,bench,[2,1,2,34,1,0,0,0],[48,96,1],
  "Calculate the third edge before drawing the strip.","The three finished sides are 6, 8 and 10 mm by Pythagoras. The area is 24 mm² and perimeter 24 mm. Volume is 48 mm³. Paint ~2(24)+24(2)=96~ mm².","The three different edges prevent any line symmetry on the triangle. One plane still swaps the matching triangular faces.","ordered");
ask("C · Mountain","An isosceles triangle is drawn 20 mm wide and 24 mm high. Halve the width and height. Use 2 mm thickness. Mark the reflection line on one end of the net."+brief,bench,[3,1,2,48,1,0,0,0],[120,192,2],
  "In the finished triangle, the vertical height bisects a 10 mm base.","Each slant is ~\\sqrt{5^2+12^2}=13~ mm. The end has area 60 mm² and perimeter 36 mm. Volume is 120 mm³. Paint ~120+36(2)=192~ mm².","The central line from apex to base gives one mirror plane through the thickness. The plane between the faces gives the second.","ordered");

section("Compare the paint bill",reader,24,[4,5,6],
  "Use finished lengths from here on. Split the paint area into two ends and a strip. Compare B with E, then D with F. For each pair state what is equal, what changes and why. Use a rejected mirror plane as evidence. All pendants are plain right prisms.",
  ["Same face area, different strip","A 4 by 9 rectangle and a 3 by 12 rectangle each enclose 36 square units. Their perimeters are 26 and 30 units. At thickness 2 units the second strip uses ~2(30-26)=8~ more square units. The end pieces cost the same to paint."]);
ask("D · Window","The cut piece is a square of side 6 mm with thickness 2 mm. Try a diagonal plane and compare its result with A."+brief,bench,[4,1,2,25,3,0,0,0],[72,120,5],
  "Look for mirror lines through opposite corners as well as through opposite edge midpoints.","The square has area 36 mm² and perimeter 24 mm. Volume is ~36(2)=72~ mm³. Surface area is ~2(36)+24(2)=120~ mm².","Four lines in the square give four planes. Add the halfway plane for five. With thickness 2 mm this is a square prism with unequal length and thickness.","ordered");
ask("E · Diamond","The cut rhombus has perpendicular diagonals 6 mm and 8 mm. Its thickness is 2 mm. B had volume 48 mm³ and area 96 mm². Decide whether E matches both figures."+brief,bench,[5,1,2,37,2,0,0,0],[48,88,3],
  "The diagonals bisect one another. Use the four right triangles.","Each quarter has legs 3 and 4 mm, so each side is 5 mm. End area is 24 mm². Volume is 48 mm³. The 20 mm perimeter gives area ~48+20(2)=88~ mm², saving 8 mm² against B.","Both diagonals give mirror planes. Together with the halfway plane that makes three. A plane swapping the unequal diagonals fails.","ordered");
ask("F · Rescue cross","Join five 2 mm squares edge to edge, one central square with one on each edge. Give this cross thickness 2 mm. Trace the outline in one circuit. Compare the side strip with D, whose perimeter was 24 mm."+brief,bench,[6,1,2,32,4,0,0,0],[40,88,5],
  "Five separate squares have 20 edge segments. Each join hides two of them.","Four joins leave twelve 2 mm segments. The net has fourteen faces. The end area is 20 mm² and volume is 40 mm³. The strip is the same as D’s. Paint ~2(20)+24(2)=88~ mm².","Two central and two diagonal lines give four planes through the thickness. Add the middle plane to get five. No reflection can turn a cross face into a rectangular side.","ordered");

section("Exit check",reader,12,[7,8,9],
  "Check a near miss, vary thickness and challenge a scaling claim. Write one sentence justifying each result before testing.");
ask("Exit · A false diagonal","A plain rhombus pendant has diagonals of 8 mm horizontally and 6 mm vertically, with thickness 2 mm. Which proposed plane fails? Choose the one that sends the tip at the right to a point above the top tip.",bench,[5,1,2,38,3,0,0,0],"Rising 45° trace",
  "The right tip lies 4 mm from the centre.","A reflection in the rising 45° line takes (4, 0) to (0, 4). The top tip is (0, 3).","The rising diagonal fails. Both centre axes and the plane midway between the ends work.",["Vertical centre trace","Rising 45° trace","Halfway through the thickness","Horizontal centre trace"]);
ask("Exit · A thicker cross","An order changes the cross with end area 20 mm² and perimeter 24 mm from 2 mm to 3 mm thick. Find the increases in volume in mm³ and painted area in mm², in that order.",bench,[6,1,3,41,0,0,0,0],[20,24],
  "Which pieces of the net are unchanged?","The extra 1 mm layer adds ~20(1)=20~ mm³.","Both ends keep their size. Only the perimeter strip grows, adding ~24(1)=24~ mm².","ordered");
ask("Exit · Double the face","A square pendant has end side 6 mm and thickness 2 mm. Double each end length while keeping the thickness fixed. A maker predicts four times the original paint area of 120 mm². Find the actual area in mm² and explain the difference.",bench,[4,2,2,28,0,0,0,0],384,
  "The two ends and the strip grow by different factors.","Each new end measures ~12\\times12=144~ mm². The perimeter is 48 mm.","The painted area is ~2(144)+48(2)=384~ mm². The ends quadruple but the strip only doubles.");

export const pendants9Deck=assemble(lowerLessons[193],groups,cards,{model:bench,seed:[1,1,2,30,3,0,0,0]},{
  hook:"A maker offers six small pendants. Can two take exactly the same paint but use different amounts of metal?",
  objective:"Scale a polygon, construct a prism net and use it to compare painted area, volume and reflective symmetry.",
  success:"I can label each face, reject a mirror using a displaced vertex and explain how a change in perimeter affects the paint bill.",
  codes:"9Gg.04 · 9Gg.05 · 9Gg.06",
  homework:"Investigate E and F at thicknesses 1, 2, 3 and 4 mm. Tabulate volumes and paint areas. Decide when the designs use the same paint, then explain why it happens only once. Draw both nets for that thickness and mark every mirror plane on separate sketches of the solids.",
  examples,notes:[
    ["Scale","Halving every length in a face halves its perimeter and quarters its area."],
    ["Net","Draw two identical ends and one side panel for each boundary segment."],
    ["Volume","Multiply end area by thickness. Measure in cubic units."],
    ["Paint","Add both end areas and the product of perimeter and thickness. Measure in square units."],
    ["Mirror test","A plane must reflect the whole solid onto itself. Check the plane halfway between the ends as well as the planes through their mirror lines."]
  ]
});
