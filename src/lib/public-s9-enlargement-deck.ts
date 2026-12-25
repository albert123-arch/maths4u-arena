import {assemble,type Model} from "./public-lesson";
import {lowerLessons} from "./public-lower-lessons";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<Model>();
const reader="lower-0862-s9-scale-and-area";

const rays="s9EnlargeRays",find="s9TestCentre";
const xy=" Enter x first, then y.";
section("Draw the rays",reader,15,[1,2,4,5,6],
  "An enlargement with positive integer scale factor k keeps each point on the ray from the centre through the original point. Multiply both signed steps from the centre by k, then add them to the centre. Use light construction lines and the same scale on both axes. A point at the centre stays fixed.",
  ["Move from the centre","Enlarge (4, 1) by scale factor 3 about (2, 2). Go 2 right and 1 down. The image is 6 right and 3 down from the same centre, so its coordinates are (8, −1)."]);
ask("The distance rule","A point is 5 grid units from the centre of enlargement. Its image is on the same ray at a distance of 15 units from the centre. What is the scale factor?",rays,[3,4,0,0,0,3,0,0],3,
  "Both distances start at the centre.","Divide the image distance by the original distance.","The scale factor is ~15/5=3~. The distance from the original point to the image is only 10 units.");
ask("A centre away from the origin","Enlarge A(2, 2) by factor 2 about (−1, 1). Find A′."+xy,rays,[2,2,-1,1,1,2,0,0],[5,3],
  "The centre is one unit left of the y-axis.","From the centre the move is 3 right and 1 up. Double it to 6 right and 2 up.","Starting at (−1, 1), that gives A′(5, 3).","ordered");
ask("Challenge a shortcut","A learner doubles the coordinates of A(2, 2) and obtains (4, 4). Which centre would make this a correct scale factor 2 enlargement?"+xy,rays,[2,2,0,0,0,2,1,0],[0,0],
  "The move from A to its image is (2, 2).","For factor 2 this is also the move from the centre to A.","Subtract (2, 2) from A to get (0, 0). Doubling raw coordinates uses the origin as centre.","ordered");
const first="Triangle A(2, 2), B(6, 2), C(2, 4) maps to A′(5, 3), B′(13, 3), C′(5, 7). ";
ask("Compare corresponding sides",first+"Find the scale factor, checking both perpendicular sides.",find,[1,0,0,1,0,0],2,
  "Use a length ratio before looking for the centre.","The horizontal length grows from 4 to 8 and the vertical length from 2 to 4.","Both ratios are 2, giving a scale factor of 2.");
ask("Intersect two joins",first+"Extend AA′ and BB′. Find the centre of enlargement."+xy,find,[1,0,0,2,0,0],[-1,1],
  "For a doubling, one step from the centre reaches A and a second equal step reaches A′.","From A to A′ go 3 right and 1 up. Reverse that move from A to get (−1, 1).","From B to B′ go 7 right and 1 up. Reversing from B also gives (−1, 1). The joins meet there.","ordered");
ask("Why two rays?",first+"Which construction confirms a unique centre from the drawings alone?",find,[1,0,0,2,0,0],"Intersect two different non-parallel joins of corresponding points",
  "One straight line contains infinitely many points.","The centre belongs to every non-degenerate line through a point and its image.","Two distinct non-parallel joins determine one intersection. A third pair checks the result.",["Take the midpoint of AA′","Join A to B and A′ to B′","Intersect two different non-parallel joins of corresponding points","Choose the centre of the paper"]);

section("Where is the centre?",reader,14,[7,8,9,10,11],
  "Place the centre on a vertex, inside a shape or outside it. The same rule works each time. Construct every image point separately and join vertices in the original order. Corresponding sides stay parallel or on the same line.",
  ["A fixed corner","A rectangle has lower-left corner (1, 2) and upper-right corner (4, 4). Enlarge by 2 about (1, 2). The first corner stays still. The opposite corner moves 6 right and 4 up from it, to (7, 6)."]);
ask("At a vertex","A triangle has vertices A(1, −1), B(5, −1), C(1, 1). Enlarge by factor 3 about A. Draw the full image, then enter the coordinates of C′."+xy,rays,[1,-1,1,-1,1,3,0,0],[1,5],
  "The side AC points straight up.","A stays at (1, −1). B′ is (13, −1). The vertical step to C grows from 2 to 6.","The new point C′ is (1, 5).","ordered");
ask("Inside the rectangle","A rectangle has corners (−2, −2), (1, −2), (1, 0), (−2, 0). Enlarge by 2 about (−1, −1). Find the image of the top right corner."+xy,rays,[-2,-2,-1,-1,2,2,0,0],[3,1],
  "The centre is strictly inside the rectangle.","The top right corner is 2 right and 1 up from it. Double to 4 right and 2 up.","This gives (3, 1). The other corners map to (−3, −3), (3, −3) and (−3, 1).","ordered");
ask("Outside the rectangle","The lower left corner A of a 3 by 2 rectangle is (−2, 0). Its sides point right and up. Enlarge by 3 about the external point (1, −1). Find A′."+xy,rays,[-2,0,1,-1,2,3,0,0],[-8,2],
  "Left is a negative horizontal move.","From the centre to A go 3 left and 1 up. Tripling gives 9 left and 3 up.","Starting at (1, −1) gives (−8, 2).","ordered");
ask("On an edge","A triangle has base from (−4, 1) to (0, 1) and third point (−4, 3). Double the triangle about the base midpoint. Find the image of the third point."+xy,rays,[-4,1,-2,1,1,2,0,0],[-6,5],
  "Start by calculating the base midpoint.","The midpoint is (−2, 1). The third point is 2 left and 2 up from there.","The new move is 4 left and 4 up, giving (−6, 5).","ordered");
ask("Rebuild a rectangular base","A 3 by 2 rectangle must become a 6 by 6 square, with the lower left corner fixed. Test whether a single enlargement can do this. If the image width must be 6, enter the correct height and area of a true enlargement.",find,[6,0,0,2,0,0],[4,24],
  "Compare the two side ratios.","The proposed width ratio is 2 while the height ratio is 3. A single enlargement needs equal ratios.","Using factor 2 gives a height of 4 and area ~6\\times4=24~ square units. The proposed square is distorted.","ordered");

section("Recover and verify",reader,22,[12,13,14,15,16,17,18],
  "Compare matching sides to find k. When k is greater than 1, the move from a point to its image is k minus one copies of the move from the centre to that point. This helps you recover the centre. To recover an original point, divide the signed image displacement from the centre by k.",
  ["Undo a triple","A(1, 3) maps to (5, 9) under factor 3. The change from the original is (4, 6), two copies of the centre-to-A step. One step is (2, 3). Subtract this from (1, 3) to recover (−1, 0). Check that three steps from this centre reach (5, 9)."]);
const rect="Rectangle ABCD has vertices (−2, 0), (1, 0), (1, 2), (−2, 2). The corresponding image vertices are (−8, 2), (1, 2), (1, 8), (−8, 8). ";
ask("Identify the factor",rect+"Use both width and height to identify the scale factor.",find,[2,0,0,1,0,0],3,
  "Read the differences of x-coordinates and of y-coordinates.","The width changes from 3 to 9 and the height from 2 to 6.","The ratios ~9/3~ and ~6/2~ agree at 3.");
ask("Locate the unknown centre",rect+"Find the centre and state the full transformation in your working."+xy,find,[2,0,0,3,0,0],[1,-1],
  "Use the vertical join from (1, 0) to (1, 2).","The factor is 3. The two-unit rise from B to B′ represents two steps, so B is one unit above the centre.","The centre is (1, −1). A is 3 left and 1 up from that centre, and A′ is 9 left and 3 up. This confirms factor 3.","ordered");
ask("Test a fifth point",rect+"Where does the point (0, 1) inside the original map?"+xy,rays,[0,1,1,-1,0,3,0,0],[-2,5],
  "Use the same centre (1, −1) and factor 3 for every point.","The move to (0, 1) is 1 left and 2 up. The image move is 3 left and 6 up.","Add this to the centre to get (−2, 5), inside the image rectangle.","ordered");
ask("Work back to the original","An enlargement by 2 about (0, 3) takes P to (−8, −1). Find the original P."+xy,find,[5,0,3,2,0,0],[-4,1],
  "Measure the image from the given centre.","The move is 8 left and 4 down. Take half of each step.","From (0, 3) go 4 left and 2 down to get (−4, 1).","ordered");
ask("A fixed vertex hides a ray","One vertex stays at (1, −1) under a scale factor 3 enlargement. Explain why it is the centre and choose the evidence that verifies this conclusion.",find,[3,0,0,3,0,0],"A distance equal to three times itself must be zero",
  "Let the vertex be d units from the centre.","If the point remains fixed, ~3d=d~, so ~2d=0~.","Only the centre has zero distance. Its join has no direction, so use the other two joins to check.",["The fixed vertex must be a midpoint","A distance equal to three times itself must be zero","All points stay fixed in an enlargement","All triangles have the same centre"]);
ask("Reverse a rectangle","A rectangle was enlarged by 2 about (−1, −1). Its image has opposite corners (−3, −3) and (3, 1). Find the original width and height in that order, assuming sides parallel to the axes.",find,[4,-1,-1,2,1,0],[3,2],
  "Compute the image dimensions before reversing the scale.","The horizontal span is 6 and the vertical span is 4.","Divide both by 2. The original width and height are 3 and 2.","ordered");
ask("The unchanged drawing","A non-degenerate triangle maps exactly to itself, with every vertex staying in place, by positive integer scale factor 1. What can we deduce about the centre?",rays,[2,1,-2,3,1,1,0,0],"Any centre works",
  "Move the centre in the lab while the factor remains one.","One copy of the move from the centre to a vertex always reaches the original vertex.","Every point is fixed, so the drawing cannot identify a unique centre.",["Only the origin works","Only a vertex works","Any centre works","No centre works"]);

section("Exit check",reader,9,[19,20,21],
  "State both centre and factor in a full description. Check your construction using another vertex, then use an inverse step on a fresh point.");
ask("Exit · A signed step","Enlarge (−2, 3) by factor 4 about (1, 2). Find its image."+xy,rays,[-2,3,1,2,0,4,0,0],[-11,6],
  "Use the signed horizontal move.","The displacement is (−3, 1), so the new displacement is (−12, 4).","Adding it to (1, 2) gives (−11, 6).","ordered");
ask("Exit · Describe a transformation","A triangle goes from (−4, 1), (0, 1), (−4, 3) to (−8, −1), (0, −1), (−8, 3). Enter the scale factor, centre x and centre y in that order.",find,[5,1,1,1,0,0],[2,0,3],
  "Compare the horizontal side lengths and then join the matching vertices.","The width changes from 4 to 8. At (0, 1) the point moves down 2, so the centre is 2 above the original.","A factor of 2 about (0, 3) also maps (−4, 3) to (−8, 3).","ordered");
ask("Exit · A lost corner","An enlargement about (−2, 1) with factor 3 produces the image vertex (7, −5). Recover its original coordinates."+xy,rays,[1,-1,-2,1,0,3,0,0],[1,-1],
  "Trace one third of the ray from the centre to the image.","The full image step is 9 right and 6 down. The original step is 3 right and 2 down.","Add this to (−2, 1) for (1, −1).","ordered");

export const enlargeFrom9Deck=assemble(lowerLessons[203],groups,cards,{model:rays,seed:[2,2,-1,1,1,2,0,0]},{
  hook:"A shape doubles in size. Where should the larger copy go? Move the centre and see which parts of the construction change.",
  objective:"Construct and describe enlargements with a positive integer scale factor and a centre outside, on or inside a shape.",
  success:"I can draw corresponding rays, find a centre from two joins, test a proposed image and work backwards to the original.",
  codes:"9Gp.06",
  homework:"Draw an asymmetric quadrilateral. Enlarge by 3 from a vertex and from an outside point. Leave the construction lines visible. Exchange the drawings and reconstruct both centres without being told their positions. Check every corresponding vertex.",
  examples,notes:[
    ["Move","Count right or left and up or down from the centre."],
    ["Scale","Multiply each signed move by the positive scale factor."],
    ["Construct","Start at the centre, use the scaled moves and join vertices in matching order."],
    ["Identify","State the factor and centre. Use two distinct corresponding joins when the factor exceeds 1."],
    ["Undo","Divide the image move from the centre by the factor."]
  ]
});
