import {assemble,course,type Model} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<Model>();
const reflection="tv-reflections",rotation="tv-rotations",extra="tv-extended-constructions",combined="tv-combined-transformations";

section("Sloping mirrors",reflection,7,[1,3,5],"Use a perpendicular to the mirror, measure to the line and go the same distance beyond it. Coordinate checks should confirm the grid construction.",
  ["Swap and restore","To reflect (2, 7) in y = x + 1, subtract 1 from the height. Swap (2, 6) to (6, 2) and restore 1 to the height, giving (6, 3)."]);
ask("Across the rising diagonal","Reflect P(−4, 7) in ~y=x~. Give the image coordinates.",
  "fmMirror",[-4,7,1,0,1],[7,-4],"Swap the horizontal and vertical coordinates.",
  "The new point is (7, −4). The joining segment has slope −1.","Its midpoint (1.5, 1.5) is on the mirror. Both tests confirm the reflection.","ordered");
ask("Across the falling diagonal","Reflect Q(6, −2) in ~y=-x~. Give Q′.",
  "fmMirror",[6,-2,-1,0,1],[2,-6],"Swap the coordinates and change both signs.",
  "The point (6, −2) becomes (2, −6).","The midpoint (4, −4) is on the mirror and the join has slope 1.","ordered");
ask("A shifted mirror","Reflect A(5, 1) in ~y=x-4~. How many units does A move?",
  "fmMirror",[5,1,1,-4,1],0,"First test the point in the line equation.",
  "Here ~5-4=1~, exactly the height of A.","The point is fixed. Its displacement has length zero.");
ask("A reflected triangle","Reflect A(−1, 2), B(3, 2), C(−1, 4) in ~y=x+3~. Plot all three images and give the coordinates of B′.",
  "pmReflect",[-1,2,2,3,1,1],[-1,6],"Shift down by 3, swap, then shift up by 3.",
  "The rule is ~(x,y)\\mapsto(y-3,x+3)~. It fixes A.","B′ is (−1, 6) and C′ is (1, 2). The right angle at A is preserved.","ordered");
ask("A steep mirror","Reflect A(4, 3) in ~y=2x~. Use a grid or draw the perpendicular of gradient −0.5. Give A′.",
  "fmMirror",[4,3,2,0,0],[0,5],"The perpendicular through A has equation y = 5 − 0.5x.",
  "Solve ~2x=5-0.5x~ to find the midpoint (2, 4).","Go another 2 left and 1 up. The image is (0, 5).","ordered");

section("An external pivot",rotation,7,[6,8,10],"Translate the centre to the origin in your calculation, turn the relative position, then add the centre back.",
  ["Clockwise about a pivot","From (2, −1) to (6, 2) the offset is (4, 3). A clockwise quarter turn gives (3, −4). Add the pivot back to get (5, −5)."]);
ask("A pivot left of the point","Rotate A(4, 1) 90° anticlockwise about (−2, −1). Give A′.",
  "pmTurn",[4,1,-2,-1,1,0,1],[-4,5],"Measure from the pivot.",
  "The offset (6, 2) turns to (−2, 6).","Add (−2, −1) to obtain (−4, 5).","ordered");
ask("Undo a quarter turn","A 90° clockwise turn about (3, −2) gives A′(−1, −5). Find A.",
  "pmTurn",[-1,-5,3,-2,1,0,1],[6,-6],"Reverse by turning anticlockwise about the same centre.",
  "From the centre the image offset is (−4, −3). Rotate it back to (3, −4).","Restore the centre to find A(6, −6).","ordered");
ask("Turn a rectangle","Rotate the rectangle (1, 1), (4, 1), (4, 3), (1, 3) through 180° about (−1, 2). Give the new coordinates of the original top-right vertex.",
  "pmTurn",[1,1,-1,2,2,2,1],[-6,1],"Take the opposite offset from the centre.",
  "The top-right corner (4, 3) is 5 right and 1 up.","Its image is 5 left and 1 down from (−1, 2), giving (−6, 1).","ordered");
ask("Find the missing centre","A 180° rotation sends A(−3, 7) to A′(8, 0). Find its centre.",
  "pmTurn",[-3,7,2.5,3.5,2,0,1],[2.5,3.5],"The centre bisects AA′.",
  "Take the means of corresponding coordinates.","The centre is ~((-3+8)/2,(7+0)/2)=(2.5,3.5)~.","ordered");
ask("Recover the angle","About (−2, 1), A(1, 5) maps to A′(2, −2). Give the smallest positive anticlockwise rotation in degrees.",
  "pmTurn",[1,5,-2,1,1,0,1],270,"Compare the offsets from the pivot.",
  "The offset (3, 4) becomes (4, −3). That is 90° clockwise.","In the requested direction it is ~360-90=270~ degrees.");

section("Recover the mirror",reflection,6,[11,12,14],"Find the midpoint of a point and its image. The mirror goes through that midpoint perpendicular to the join.",
  ["Slope test","If the joining segment has gradient 1, the mirror has gradient −1. Put the midpoint in ~y=-x+c~ to find c."]);
ask("Identify a rising mirror","A reflection takes (1, 8) to (5, 4). Give m then c in ~y=mx+c~.",
  "fmMirror",[1,8,1,1,1],[1,3],"The joining segment has gradient −1.",
  "The mirror gradient is 1 and the midpoint is (3, 6).","Substitute ~6=3+c~ to obtain ~c=3~.","ordered");
ask("Identify a falling mirror","A reflection sends (−4, −1) to (3, 6). Give m then c in the mirror line ~y=mx+c~.",
  "fmMirror",[-4,-1,-1,1,1],[-1,2],"Join the two points and halve the displacement.",
  "The join has slope 1. Its midpoint is (−0.5, 2.5).","The mirror slope is −1. Thus ~2.5=0.5+c~, so ~c=2~.","ordered");
ask("A second point on the mirror","The segment between (1, 5) and its image (4, 2) is bisected by the mirror. Give the y-coordinate on the mirror when x = −3.",
  "fmMirror",[1,5,1,1,1],-2,"The mirror gradient is 1.",
  "Its midpoint is (2.5, 3.5) so the line is ~y=x+1~.","At x = −3 its height is −2.");
ask("Test a second vertex","Reflection sends A(−2, 3) to A′(1, 0). Find the image of B(2, 3) under the same reflection.",
  "pmReflect",[-2,3,2,2,1,1],[1,4],"Use A and A′ to find the mirror first.",
  "The gradient of the join is −1. Its midpoint (−0.5, 1.5) gives the mirror ~y=x+2~.","Hence B′ has coordinates ~(3-2,2+2)=(1,4)~.","ordered");

section("Two reflections",combined,7,[15,17,19],"Mark the first image before the second. Compare parallel mirrors with mirrors that meet.",
  ["Two parallel lines","Reflect across x = 0 and then x = 2. The new horizontal coordinate is ~4-(-x)=x+4~. This is a translation 4 units right."]);
ask("Parallel mirror lines","Reflect (−2, 3) first across x = 1 and then x = 4. Give the final point.",
  "fmTwo",[-2,3,0,0,0,0],[4,3],"Each reflection leaves the height unchanged.",
  "The first image is (4, 3). It is on the second line.","The second reflection fixes it. The final point is (4, 3).","ordered");
ask("Find the single equivalent move","A shape is reflected in x = 1 then in x = 4. Find the components of the equivalent translation, horizontal first.",
  "fmTwo",[2,1,0,0,1,1],[6,0],"Write the first image x-coordinate as 2 − x.",
  "The second image has horizontal coordinate ~8-(2-x)=x+6~.","The height was unchanged. The translation vector has entries 6 and 0.","ordered");
ask("Perpendicular mirrors","Reflect (5, −2) across the horizontal axis, then across the vertical axis. Give the final coordinates and the equivalent rotation angle in degrees about O.",
  "fmTwo",[5,-2,1,0,0,0],[-5,2,180],"Each axis changes one sign.",
  "First get (5, 2), then (−5, 2).","The rule ~(x,y)\\mapsto(-x,-y)~ is a 180° rotation about O.","ordered");
ask("Mirrors at 45°","Reflect (3, −1) in y = 0, then in y = x. Give its final position.",
  "fmTwo",[3,-1,2,0,0,0],[1,3],"Change the vertical sign first. Swap second.",
  "The first point is (3, 1).","Swapping gives (1, 3), equivalent here to a quarter turn anticlockwise about O.","ordered");
ask("Reverse the two mirrors","Reflect (3, −1) in y = x and then in y = 0. Give the final coordinates and the equivalent clockwise angle in degrees about O.",
  "fmTwo",[3,-1,2,1,0,0],[-1,-3,90],"Start with the coordinate swap.",
  "First (−1, 3), then (−1, −3).","The rule ~(x,y)\\mapsto(y,-x)~ is a clockwise 90° rotation about O.","ordered");

section("Negative enlargement",extra,7,[20,21,22],"A negative factor places the image on the opposite ray from the centre. Use the magnitude of the factor for the new distance.",
  ["Scale about the origin","A factor of −2 sends (3, −1) to (−6, 2). The distance from the origin doubles and the point goes to the opposite ray."]);
ask("Across the origin","Enlarge A(−4, 2) from O by factor −1.5. Give A′.",
  "fmSigned",[-4,2,0,0,1.5,1,0,1],[6,-3],"Multiply both signed coordinates by −1.5.",
  "The new horizontal coordinate is 6 and the new height is −3.","A′(6, −3) is on the opposite ray and 1.5 times as far from O.","ordered");
ask("Offset centre","Enlarge P(−1, 4) by factor −2 about C(2, 1). Find P′.",
  "fmSigned",[-1,4,2,1,2,1,0,1],[8,-5],"Subtract C before multiplying.",
  "The offset (−3, 3) becomes (6, −6).","Add C to obtain (8, −5).","ordered");
ask("Reduce on the far side","Enlarge A(2, 2), B(6, 2), C(2, 4) about (0, 2) by factor −0.5. Plot the image and give C′.",
  "fmSigned",[2,2,0,2,.5,1,1,1],[-1,1],"C begins 2 right and 2 up from the centre.",
  "The scaled offset is (−1, −1). Add the centre to get (−1, 1).","For a check, A′ is (−1, 2) and B′ is (−3, 2). The base has halved.","ordered");

section("Recover sign and centre",extra,7,[23,24,25],"Use the order of centre, point and image to choose the sign. Recover a centre by joining matching vertices.",
  ["Recover a centre","If A(−1, 2) maps to (5, 2) with factor −1 then the centre is their midpoint (2, 2). A factor of −1 acts as a half turn."]);
ask("The factor from two rays","A centre (1, 1) sends (4, 3) to (−8, −5). Give the signed enlargement factor.",
  "fmSigned",[4,3,1,1,2,1,0,1],-3,"Compare the two directed offsets.",
  "The first offset is (3, 2), the second is (−9, −6).","Dividing corresponding components gives −3 both ways.");
ask("Locate a negative centre","An enlargement with factor −2 maps A(−1, 1) to (5, 7). Find the centre.",
  "fmSigned",[-1,1,0,0,2,1,0,1],[1,3],"The centre lies between A and A′. Split their distance in the ratio 1 : 2.",
  "The full step is (6, 6). A to centre is one third of it, or (2, 2).","Add this to A to obtain (1, 3). Check the offsets (−2, −2) and (4, 4).","ordered");
ask("Invert a reduction","A factor of −0.5 about (2, −1) gives A′(0, 2). Find A and then give the signed factor for the inverse transformation.",
  "fmSigned",[0,2,2,-1,2,1,0,1],[6,-7,-2],"Use the reciprocal of the signed factor.",
  "The image offset (−2, 3) must be divided by −0.5, giving (4, −6).","Add the centre to get A(6, −7). The inverse factor is −2.","ordered");

section("Move the first image",combined,7,[26,27],"Follow the stated order. A second rotation or reflection acts on the already translated point.",
  ["First move, then turn","Translate (1, 2) by 4 right to (5, 2). A half turn about the origin now gives (−5, −2). Reversing the order would give (3, −2)."]);
ask("Move then turn","Translate (−2, 5) by 3 right and 2 down. Then rotate the image 90° anticlockwise about O. Give the final point.",
  "fmTwo",[-2,5,3,0,0,0],[-3,1],"Use a new pair of coordinates after each move.",
  "The translation gives (1, 3).","The turn takes (1, 3) to (−3, 1).","ordered");
ask("A whole triangle in two stages","Reflect A(−2, −1), B(2, −1), C(−2, 1) across y = x, then move 1 left and 4 up. Plot the result. Give the final coordinates of B then C.",
  "fmTwo",[-2,-1,4,0,1,0],[-2,6,0,2],"Swap the coordinates of each point before applying the translation.",
  "The first images of B and C are (−1, 2) and (1, −2).","Add (−1, 4). B″ is (−2, 6), C″ is (0, 2). The last vertex A″ is (−2, 2).","ordered");

section("Combine and verify",combined,7,[28,29],"Simplify two moves to a single rule if possible. Check the result on more than one starting point.",
  ["Two slides","A translation by (2, 3) followed by one by (−1, 4) has net movement (1, 7). Interchanging these two translations gives the same result."]);
ask("Mirror then negative enlargement","Reflect (2, −5) in y = −x. Then enlarge from O by factor −2. Give the final coordinates.",
  "fmTwo",[2,-5,5,0,0,0],[-10,4],"Swap and negate before scaling.",
  "The first point is (5, −2).","Multiplication by −2 gives (−10, 4). The net rule is ~(x,y)\\mapsto(2y,2x)~.","ordered");
ask("Combine two translations","Translate a shape by 4 right and 1 down, then 6 left and 5 up. Give the components of the single equivalent translation, top first.",
  "dvPath",[4,-1,-6,5,1,1,0],[-2,4],"Add signed components.",
  "The horizontal total is ~4-6=-2~. The vertical total is ~-1+5=4~.","Every point moves by ~\\begin{pmatrix}-2\\\\4\\end{pmatrix}~.","ordered");

section("Exit check",extra,5,[30,31,32],"Specify each transformation fully, keep a signed offset and check the order.");
ask("Exit · shifted diagonal","Reflect (−5, 1) in y = −x + 4. Give the image coordinates.",
  "fmMirror",[-5,1,-1,4,1],[3,9],"The rule is (x, y) to (4 − y, 4 − x).",
  "The image is (3, 9).","Check the midpoint (−1, 5) lies on the mirror and the joining line has gradient 1.","ordered");
ask("Exit · negative factor","An enlargement of factor −3 about (−1, 2) maps (1, 3) to which point?",
  "fmSigned",[1,3,-1,2,3,1,0,1],[-7,-1],"Use the centre as the temporary origin.",
  "Scale the offset (2, 1) to (−6, −3).","Restoring the centre gives (−7, −1).","ordered");
ask("Exit · equivalent reflection","Rotate a point 90° anticlockwise about O and then reflect it in x = 0. Give the final image of (−4, 3), then m for the equivalent mirror y = mx.",
  "fmTwo",[-4,3,8,0,0,0],[3,-4,1],"Follow the general pair (x, y).",
  "Rotation gives (−y, x). Reflection in x = 0 gives (y, x).","Thus (−4, 3) maps to (3, −4). The swap equals reflection in y = x, so m = 1.","ordered");

export const furtherMovesDeck=assemble(course[128],groups,cards,{model:"fmTwo",seed:[1,2,3,0,3,0]},{
  hook:"Slide an arrow and then turn it. Reverse the two instructions. The arrows face the same way, but do they land together?",
  objective:"Construct images in sloping mirrors and about general centres, use negative enlargement factors and track two transformations in order.",
  success:"I can recover a mirror or pivot, scale a signed displacement and check a two-step construction with labelled coordinates.",
  codes:"E7.1",
  homework:"Design a two-step tile pattern. Label each image and give full instructions. Exchange the order, compare two matching vertices and justify whether the new order has the same effect.",
  examples,notes:[
    ["Extended","Use a square grid and label original vertices A, B, C. The first images are A′, B′, C′ and the second are A″, B″, C″."],
    ["Mirrors","The mirror is the perpendicular bisector of the join to a distinct image. A point already on the mirror is fixed."],
    ["Rotation","Subtract the centre, rotate the displacement, then restore the centre. Include direction with a quarter turn."],
    ["Signed enlargement","For centre C and factor k, ~\\overrightarrow{CP'}=k\\overrightarrow{CP}~. Negative k places the image on the opposite ray for P distinct from C."],
    ["Order","Apply the second rule to the first image. Undo a pair by reversing both the order and the individual moves."],
    ["Equivalent rule","A numerical example may disprove equality. To prove equality compare the rules on a general point (x, y)."]
  ]
});
