import {assemble,type Model} from "./public-lesson";
import {lowerLessons} from "./public-lower-lessons";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<Model>();
const reader="lower-0862-s7-scales-coordinates",shapes="lower-0862-s7-shapes-lines";

section("Slide every corner",reader,10,[1,2,4,5,6],"Predict coordinates without a grid. A prime mark names the corresponding point on the image.",
  ["One move for a whole shape","Slide A at ~(2,-1)~ and B at ~(6,-1)~ three left and four up. A becomes ~A'=(-1,3)~ and B becomes ~B'=(3,3)~. The segment is four units long before and after the move."]);
ask("Right and up","A point A at ~(-2,3)~ moves 5 units right and 4 up. Enter the coordinates of the image, horizontal coordinate first.","pmShift",[-2,3,5,4,0,0],[3,7],
  "Right increases the first coordinate. Up increases the second.","Start with ~-2+5=3~ for the horizontal position.","The height becomes ~3+4=7~, so the image is ~(3,7)~.","ordered");
ask("Through zero","A point B at ~(3,2)~ moves 8 left and 6 down. Give the coordinates of B after the slide.","pmShift",[3,2,-8,-6,0,0],[-5,-4],
  "Subtract each step from its own coordinate.","The first coordinate is ~3-8=-5~.","The second is ~2-6=-4~. The image is ~(-5,-4)~.","ordered");
ask("An upright edge","P is ~(1,-5)~ and Q is ~(1,2)~. Translate the edge 4 units left without changing its height. Give the image coordinates of P then Q.","pmShift",[1,-5,-4,0,0,0],[-3,-5,-3,2],
  "A horizontal slide leaves both heights unchanged.","Both horizontal coordinates change from 1 to −3.","The endpoints are ~(-3,-5)~ and ~(-3,2)~.","ordered");
ask("The three corners","Triangle ABC has A at ~(-4,1)~, B at ~(0,1)~ and C at ~(-4,3)~. Move it 6 right and 3 down. Enter the three image coordinate pairs in A, B, C order.","pmShift",[-4,1,6,-3,1,0],[2,-2,6,-2,2,0],
  "Use the same two operations three times.","The base moves from height 1 to height −2. Its endpoints become ~(2,-2)~ and ~(6,-2)~.","C moves from ~(-4,3)~ to ~(2,0)~.","ordered");
ask("Keep the base length","A horizontal base from ~(-6,-2)~ to ~(3,-2)~ slides 2 left and 5 up. Give the new horizontal coordinates in order, their common height and the base length.","s7Aligned",[-6,3,-2,0,0,0],[-8,1,3,9],
  "Change both end positions by the same two units.","The horizontal coordinates become −8 and 1. The new height is 3.","The base length is ~1-(-8)=9~, the same as before.","ordered");
ask("Load the rectangle","A rectangle is 3 units wide and 2 high. Its bottom left corner is ~(1,2)~. Move the rectangle 7 units left and 1 up. Give the new bottom left and top right coordinates, then the perimeter.","pmShift",[1,2,-7,1,2,0],[-6,3,-3,5,10],
  "Move one corner, then rebuild the rectangle.","The bottom left moves to ~(-6,3)~. Add 3 across and 2 up to obtain ~(-3,5)~.","Translation keeps the perimeter at ~2(3+2)=10~ units.","ordered");

section("Find the faulty image",shapes,10,[7,8,10,11,12],"Compare corresponding points. One correct pair is useful, but every pair must make the same move.",
  ["Check all corners","A correct slide moves every vertex 2 right and 5 down. If one corner moves 3 right and 5 down it is one unit too far right. Restore it by reducing only its first coordinate by one."]);
ask("Repair B","Triangle ~A=(1,2)~, ~B=(5,2)~, ~C=(1,4)~ should move 3 left and 4 up. B was placed at ~(3,6)~. Give the correct image coordinates of B and how many units left it must move to fix the error.","s7RepairSlide",[1,2,-3,4,2,1],[2,6,1],
  "Work with the original B.","Moving 3 left from 5 gives 2 and moving 4 up from 2 gives 6.","The trial point is one unit too far right.","ordered");
ask("A misplaced top vertex","A triangle has ~A=(-3,1)~, ~B=(1,1)~, ~C=(-3,3)~. It moves 5 right and 2 down. C is drawn at ~(0,1)~. Give the correct image of C, then its required horizontal correction, positive for right.","s7RepairSlide",[-3,1,5,-2,3,-2],[2,1,2],
  "Check each component of C separately.","The image should be ~(-3+5,3-2)=(2,1)~.","The height is correct. Move two units right from 0 to 2.","ordered");
ask("The anchor is wrong","~A=(-1,-2)~, ~B=(3,-2)~ and ~C=(-1,0)~ should move 2 right and 3 up. The image of A is mistakenly at ~(4,1)~. Give the correct image of A and then the image of B.","s7RepairSlide",[-1,-2,2,3,1,3],[1,1,5,1],
  "Use the original coordinates instead of following the incorrect image.","The correct A image is ~(1,1)~.","The base extends four units to the right, so B is now at ~(5,1)~.","ordered");
ask("What must stay the same?","Choose every property that a translation of a triangle preserves.","pmShift",[1,2,-4,-3,1,1],"Lengths of corresponding sides|Sizes of corresponding angles|Direction of the base from A to B",
  "A slide neither turns nor stretches the shape.","The same change at both ends of an edge preserves its length and direction.","All angles stay fixed. The position can change, so individual coordinates can change too.",
  ["Lengths of corresponding sides","Every horizontal coordinate","Sizes of corresponding angles","Direction of the base from A to B"]);
ask("Check the move","A single translation should send each point 2 left and 5 up. Select every correct pair.","pmShift",[4,-3,-2,5,0,0],"From (4, −3) to (2, 2)|From (0, 0) to (−2, 5)|From (−5, 1) to (−7, 6)",
  "Finish minus start must be −2 across and 5 vertically.","The images of (4, −3), (0, 0) and (−5, 1) are (2, 2), (−2, 5) and (−7, 6).","The image of (1, 2) should be (−1, 7).",
  ["From (4, −3) to (2, 2)","From (0, 0) to (−2, 5)","From (1, 2) to (3, 7)","From (−5, 1) to (−7, 6)"]);
ask("Test a side","The segment joining ~(2,3)~ to ~(6,3)~ should move 1 left and 4 down. A pupil puts the new endpoints at ~(1,-1)~ and ~(6,-1)~. Give the trial length, the correct length and the corrected second endpoint.","s7RepairSlide",[2,3,-1,-4,2,1],[5,4,5,-1],
  "Compare the two horizontal gaps.","The trial length is five, whereas the original side measures four.","The second endpoint should have horizontal coordinate ~6-1=5~ and height −1.","ordered");

section("Choose a convincing method",reader,8,[13,14,15,16],"Use corresponding vertices to justify a move, then check a second vertex or a preserved side.",
  ["Two routes to B","A rectangle moves from a lower left corner at ~(2,3)~ to ~(-1,5)~. Either move the top right corner 3 left and 2 up, or rebuild it from the new lower left corner using the same width and height. The answers must agree."]);
ask("A rectangle changes position","After a translation, the lower left corner of a 3 by 2 rectangle is ~(-4,-1)~. Its sides stay horizontal and vertical, with width 3. Select every other corner.","pmShift",[1,1,-5,-2,2,0],"(-1, -1)|(-1, 1)|(-4, 1)",
  "Use fixed width 3 and fixed height 2.","The right edge is at −1 and the top at 1.","The other corners are the lower right, upper right and upper left formed from these coordinates.",
  ["(-1, -1)","(-1, 1)","(-4, 1)","(-7, -1)","(-4, 2)"]);
ask("Different descriptions","A corner moves from ~(-2,4)~ to ~(3,1)~. Choose each description that would send the entire shape to the same final position by translation.","s7SlideChain",[-2,4,5,0,0,-3,2,1],"Five right then three down|Three down then five right|Seven right then two left and three down",
  "Keep a separate total for the two directions.","The net move is five right and three down. The order of the two component moves makes no difference.","Seven right followed by two left also gives five right. Three up would give the wrong height.",
  ["Five right then three down","Three down then five right","Five right then three up","Seven right then two left and three down"]);
ask("Two checks for C","A triangle has ~A=(2,-4)~, ~B=(6,-4)~ and ~C=(2,-2)~. After a slide A is at ~(-3,2)~. Give the signed horizontal and vertical changes, then the new coordinates of C.","pmShift",[2,-4,-5,6,1,0],[-5,6,-3,4],
  "Compare A with its image first.","The change is five left and six up. Applying it to C gives ~(-3,4)~.","Alternatively C stays two units directly above the new A.","ordered");
ask("Is one side enough?","A pupil says that two triangles must be translations of each other because their bases have equal length. Choose every valid response.","s7RepairSlide",[0,0,3,2,3,1],"The third vertex also needs checking|The direction of each corresponding side matters|A different move for the third vertex rules out a translation",
  "Try shifting the top vertex only.","Equal bases can occur in triangles of different shapes. Even congruent triangles may have been turned.","Compare all three displacements. They must be the same for a translation.",
  ["The third vertex also needs checking","The direction of each corresponding side matters","An equal base proves a translation","A different move for the third vertex rules out a translation"]);

section("Recover the missing point",reader,11,[17,18,20,22,23],"Work backwards by reversing both changes. Identify the matching corners before comparing coordinates.",
  ["Undo a slide","If ~D'=(4,-2)~ after moving 6 right and 1 down, return 6 left and 1 up. The original point was ~D=(-2,-1)~. Check by applying the stated translation again."]);
ask("Missing start","After moving 4 right and 3 up, a point lands at ~(1,8)~. Find its original coordinates.","pmShift",[-3,5,4,3,0,0],[-3,5],
  "Go in the opposite direction from the image.","Move back four left to get −3.","Move down three to get 5. The original point was ~(-3,5)~.","ordered");
ask("Find the translation","The corner ~K=(-6,2)~ goes to ~K'=(2,-7)~. Give the horizontal and vertical changes, positive for right or up, then the image coordinates of ~L=(-3,6)~.","pmShift",[-6,2,8,-9,0,0],[8,-9,5,-3],
  "Compare corresponding coordinates of K and its image.","The differences are ~2-(-6)=8~ and ~-7-2=-9~.","Adding 8 and subtracting 9 sends L to ~(5,-3)~.","ordered");
ask("The missing original corner","A triangle moves 6 left and 4 up. The images of B and C are ~(1,5)~ and ~(-3,7)~. Give the original coordinates of B and C in that order.","pmShift",[3,1,-6,4,1,0],[7,1,3,3],
  "Return six right and four down.","The original B is ~(1+6,5-4)=(7,1)~.","The original C is ~(-3+6,7-4)=(3,3)~.","ordered");
ask("Match two frames","The bottom left of a 3-unit wide rectangle moves from ~(-5,-1)~ to ~(2,5)~. Its height is 2. Give the original top right coordinates and the new top right coordinates.","pmShift",[-5,-1,7,6,2,0],[-2,1,5,7],
  "Top right is three right and two up from bottom left.","The original top right is ~(-5+3,-1+2)=(-2,1)~.","The new top right is ~(2+3,5+2)=(5,7)~. Both corners moved 7 right and 6 up.","ordered");
ask("A move parallel to the axis","A vertex slides from ~(-3,4)~ to ~(-3,-2)~. Give both signed changes and the new position of a second vertex originally at ~(2,1)~.","pmShift",[-3,4,0,-6,0,0],[0,-6,2,-5],
  "No horizontal move is needed.","The horizontal change is zero and the vertical change is −6.","The point ~(2,1)~ goes straight down to ~(2,-5)~.","ordered");
ask("Trace the original triangle","After moving 3 right and 5 down a triangle has corners ~A'=(0,-4)~, ~B'=(4,-4)~ and ~C'=(0,-2)~. Give the original coordinates in A, B, C order.","pmShift",[-3,1,3,-5,1,0],[-3,1,1,1,-3,3],
  "Reverse the move for every vertex.","Subtract three from each horizontal coordinate and add five to each vertical coordinate.","The three points are ~(-3,1)~, ~(1,1)~ and ~(-3,3)~. The base is still four units long.","ordered");
ask("Find a missing number","A translation sends ~(p,5)~ to ~(3,-1)~ and sends ~(-2,7)~ to ~(4,q)~. Give the horizontal and vertical changes, then the values of ~p~ and ~q~.","pmShift",[-2,7,6,-6,0,0],[6,-6,-3,1],
  "Use the second pair for the horizontal step and the first pair for the vertical step.","The changes are ~4-(-2)=6~ and ~-1-5=-6~.","Solve ~p+6=3~ to get ~p=-3~. The other height is ~q=7-6=1~.","ordered");

section("Combine translations",reader,15,[24,25,26,27,28],"Compare two-step paths, predict a direct slide and test a rule that works for every vertex.",
  ["Cancel opposite steps","Slide 6 right and 2 down, then 4 left and 7 up. Across, the result is ~6-4=2~. Vertically it is ~-2+7=5~. A single slide 2 right and 5 up gives the same image."]);
ask("Return to the start","First translate a triangle 3 left and 4 up. Select all sequences that would then restore the original triangle.","s7SlideChain",[1,1,-3,4,3,-4,2,1],"Three right and four down|Four down followed by three right|Five right, two left and four down",
  "The two horizontal changes must add to zero, as must the two vertical changes.","Undo three left with three right. Undo four up with four down.","Extra steps are allowed if their total effect is the same.",
  ["Three right and four down","Four down followed by three right","Three left and four down","Five right, two left and four down"]);
ask("Does order matter?","Move a shape 4 right and 1 down, then 2 left and 6 up. Choose every true statement.","s7SlideChain",[-1,2,4,-1,-2,6,2,2],"The direct translation is 2 right and 5 up|Doing the second translation first gives the same final image|All corresponding side lengths stay equal",
  "Compare the total in each direction separately.","Right four and left two give right two. Down one and up six give up five.","Addition in either order gives the same totals. Each intermediate image stays congruent.",
  ["The direct translation is 2 right and 5 up","Doing the second translation first gives the same final image","Reversing the order must give the same intermediate position","All corresponding side lengths stay equal"]);
ask("A general rule","A whole shape is translated twice. Select every rule that always works.","s7SlideChain",[0,0,2,3,-5,-1,2,1],"Add the signed horizontal changes|Add the signed vertical changes|Check the combined move on another vertex",
  "Left and down count as negative changes.","For each vertex the first and second horizontal changes combine by addition. The same holds vertically.","Checking another vertex can reveal a mistake. Adding unsigned lengths fails when some steps cancel.",
  ["Add the signed horizontal changes","Add all travel lengths and move right","Add the signed vertical changes","Check the combined move on another vertex"]);
ask("A two-stage puzzle","Start at ~(-4,3)~. Move 7 right and 2 down, then 5 left and 6 down. Give the intermediate point, the final point and the signed horizontal and vertical changes overall.","s7SlideChain",[-4,3,7,-2,-5,-6,1,0],[3,1,-2,-5,2,-8],
  "Find the two totals independently before checking the final point.","The intermediate point is ~(3,1)~. The second slide gives ~(-2,-5)~.","The total move is ~7-5=2~ horizontally and ~-2-6=-8~ vertically.","ordered");
ask("Match the target","A rectangle starts with lower left corner ~(-3,-2)~. It moves 4 right and 5 up and must finish at ~(-5,6)~. Give the signed changes for the missing second slide, then the signed changes for one direct slide.","s7SlideChain",[-3,-2,4,5,-6,3,1,2],[-6,3,-2,8],
  "Find the intermediate point before working out the missing step.","The intermediate point is ~(1,3)~. To reach ~(-5,6)~ move six left and three up.","From the start the direct move is two left and eight up. Adding the separate changes confirms it.","ordered");

section("Exit check",reader,6,[29,30,31],"Translate a vertex, undo a movement and combine two translations without a grid.");
ask("Exit · a corner","Translate ~(-7,4)~ by 5 right and 9 down. Give the image coordinates.","pmShift",[-7,4,5,-9,0,0],[-2,-5],
  "Change each coordinate once.","The horizontal coordinate becomes ~-7+5=-2~.","The height becomes ~4-9=-5~. The image is ~(-2,-5)~.","ordered");
ask("Exit · find the start","The image of a point is ~(6,-2)~ after a translation 3 left and 4 down. Give the original coordinates.","pmShift",[9,2,-3,-4,0,0],[9,2],
  "Undo both changes.","Return three right and four up.","Starting from the image gives ~(6+3,-2+4)=(9,2)~.","ordered");
ask("Exit · one slide","A triangle moves 6 left and 2 up, then 4 right and 7 down. Give the combined signed changes across and up, then the final coordinates of its corner that started at ~(3,1)~.","s7SlideChain",[3,1,-6,2,4,-7,2,1],[-2,-5,1,-4],
  "Take right and up as positive.","The signed changes are ~-6+4=-2~ and ~2-7=-5~.","The final vertex is ~(3-2,1-5)=(1,-4)~.","ordered");

export const slideShapesDeck=assemble(lowerLessons[69],groups,cards,{model:"s7SlideChain",seed:[-2,3,5,0,0,-4,1,1]},{
  hook:"If one corner lands exactly where you wanted it, could the rest of the triangle still be wrong? Find a way to convince a partner.",
  objective:"Find corresponding vertices without a grid, describe and reverse translations, and combine two slides into one.",
  success:"I can compare coordinate changes for all vertices, identify a misplaced point and explain why adding signed steps gives the direct translation.",
  codes:"7Gp.03 · 7Gp.02 · 7Gg.02 · TWM.02",
  homework:"Design a game with a triangle and a matching target. Give a partner just the coordinates and let them use one horizontal and one vertical slide. Check every vertex. Suggest a different pair of translations and explain why the target stays the same.",
  examples,notes:[
    ["Correspondence","Match A with its image A′, B with B′ and so on."],
    ["Steps","Right increases the first coordinate and up increases the second. Left and down decrease them."],
    ["Translation","Every point makes the same move. Corresponding lengths, angles and directions stay the same."],
    ["Reverse","Reverse both signed changes to find an original point."],
    ["Combine","Add the horizontal steps separately from the vertical steps. Opposite directions can cancel."]
  ]
});
