import {assemble,type Model} from "./public-lesson";
import {lowerLessons} from "./public-lower-lessons";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<Model>();
const reader="lower-0862-s9-rigid-moves";

const chain="s9Chain",dock="s9MatchRoute",xy=" Enter x first, then y.";
const marker="A marker has vertices A(1, 1), B(5, 1) and C(1, 3). ";
section("A translation and a reflection",reader,14,[1,2,3,4,5,6],
  "A combination uses the output of one transformation as the input to the next. Record an intermediate point with one prime and the final point with two primes. A translation adds the same signed move to each point. A reflection reverses the perpendicular distance from a mirror line.",
  ["Pause after the first move","From (−2, 4), go 5 right and 1 down to (3, 3). Reflect in the y-axis to reach (−3, 3). In the reverse order, (−2, 4) first becomes (2, 4) and then (7, 3)."]);
ask("Start a flight",marker+"Translate the triangle 3 units right and 2 up. Give the coordinates of A′ before any reflection."+xy,chain,[1,1,1,1,2,0,0,0],[4,3],
  "Add 3 to x and 2 to y.","The original point is (1, 1).","The translated point is (4, 3). Every vertex undergoes the same move.","ordered");
ask("Reach the first target",marker+"Translate 3 right and 2 up, then reflect in the x-axis. Enter the final coordinates of C. Check all vertices against target 1."+xy,dock,[1,1,2,0],[4,-5],
  "Apply the reflection to the translated point.","C moves first to (4, 5). Reflection in the x-axis changes the sign of the vertical coordinate.","C″ is (4, −5). The other two vertices finish at (4, −3) and (8, −3).","ordered");
const point="Start with P(−2, 3). ";
ask("Route A · First step",point+"Move 3 right and 2 up, then reflect in the x-axis. Enter the intermediate coordinates."+xy,chain,[-2,3,0,1,2,0,0,0],[1,5],
  "Pause before the mirror.","The horizontal value changes by 3 and the vertical value by 2.","This gives P′(1, 5).","ordered");
ask("Route A · Last step",point+"Move 3 right and 2 up, then reflect in the x-axis. Enter the final coordinates."+xy,chain,[-2,3,0,1,2,0,1,0],[1,-5],
  "Which coordinate is perpendicular to the x-axis?","The intermediate point is (1, 5).","Reverse the vertical distance only. The result is (1, −5).","ordered");
ask("Route B · Reverse the order",point+"Reflect in the x-axis first and then move 3 right and 2 up. Give the intermediate coordinates."+xy,chain,[-2,3,0,1,2,1,0,0],[-2,-3],
  "Begin with reflection this time.","The x-coordinate is unchanged and the y-coordinate changes sign.","The intermediate point is (−2, −3).","ordered");
ask("Route B · Compare endings",point+"Reflect in the x-axis and then translate 3 right and 2 up. Give the final point. Explain the difference from translating first."+xy,chain,[-2,3,0,1,2,1,1,0],[1,-1],
  "Add the translation to (−2, −3).","The result is (1, −1). Translating first had given (1, −5).","Reflection reverses an earlier upward move. The two routes differ by 4 units vertically.","ordered");

section("Turn and reflect",reader,17,[7,8,10,11,12,14],
  "A 90° anticlockwise rotation about the origin sends ~(x,y)~ to ~(-y,x)~. A clockwise quarter-turn sends it to ~(y,-x)~. For a mirror in x = a, the two x-coordinates have midpoint a. Check a second vertex whenever you propose a single transformation.",
  ["A vertical mirror","Reflect (−1, 5) in x = 3. The point is 4 left of the mirror. Its image must be 4 right, at (7, 5). Check that the midpoint (3, 5) lies on the mirror."]);
const turn="Point P is (−3, 2). ";
ask("Quarter-turn first",turn+"Rotate 90° anticlockwise about the origin, then reflect in the x-axis. Give the point immediately after the rotation."+xy,chain,[-3,2,0,5,2,0,0,0],[-2,-3],
  "A point in the top left moves to the bottom left.","Use ~(-y,x)~.","The turn gives (−2, −3).","ordered");
ask("Mirror after the turn",turn+"Rotate 90° anticlockwise about the origin, then reflect in the x-axis. Give the final coordinates."+xy,chain,[-3,2,0,5,2,0,1,0],[-2,3],
  "Start the reflection at (−2, −3).","The reflection changes the sign of −3.","The final position is (−2, 3).","ordered");
ask("Mirror before the turn",turn+"Reflect in the x-axis, then rotate 90° anticlockwise about the origin. Enter the final coordinates."+xy,chain,[-3,2,0,5,2,1,0,0],[2,-3],
  "Reflect to (−3, −2) first.","A quarter-turn sends (−3, −2) to (2, −3).","This is the negative of the ending from the other order. A half-turn about the origin links the two endings.","ordered");
ask("Describe the combined action","Reflect in the x-axis, then rotate 90° anticlockwise about (0, 0). Which single transformation matches both steps for every point?",chain,[-3,2,1,5,2,1,2,0],"Reflection in y = x",
  "Use an arbitrary (x, y).","The mirror sends it to ~(x,-y)~. The turn sends this to ~(y,x)~.","Swapping the two coordinates reflects the plane in y = x.",["Reflection in y = x","Reflection in y = −x","Rotation through 180°","Translation 4 right"]);
ask("Parallel mirrors · First",marker+"Reflect in the y-axis, then in x = 2. Find B′ before the second reflection."+xy,chain,[1,1,1,3,8,0,0,0],[-5,1],
  "B is five units to the right of the first mirror.","The first mirror is x = 0.","The image is five to its left, so B′ is (−5, 1).","ordered");
ask("Parallel mirrors · Second",marker+"Reflect in the y-axis and then in x = 2. Find B″. Check the whole triangle against target 4."+xy,dock,[4,3,8,1],[9,1],
  "The intermediate point is (−5, 1).","This point is 7 units left of x = 2. Its reflection lies 7 units to the right.","B″ is (9, 1). A″ and C″ are (5, 1) and (5, 3).","ordered");
ask("Parallel mirrors · Reverse",marker+"Reflect in x = 2 and then in the y-axis. Give the final coordinates of B."+xy,chain,[1,1,1,3,8,1,0,0],[1,1],
  "Reflect (5, 1) in x = 2 first.","The x-coordinate becomes ~4-5=-1~.","Reflecting in x = 0 then gives (1, 1). The original point moved 4 left.","ordered");
ask("Recognise a translation","For every point, what single transformation replaces reflection in x = 0 followed by reflection in x = 2?",chain,[1,1,1,3,8,0,2,0],"Translation 4 units right",
  "Write a formula for the new horizontal coordinate.","The first reflection sends x to −x. The second sends this to ~4-(-x)=4+x~.","The y-coordinate stays fixed. Every point goes four units right.",["Translation 2 units right","Translation 4 units right","Translation 4 units left","Reflection in x = 1"]);

section("Does order always matter?",reader,19,[15,16,17,18,19,20],
  "For a half-turn the centre is the midpoint of a point and its image. A translation parallel to a mirror behaves differently from one with a perpendicular component. Compare the full drawings. Congruence means exactly the same shape and size, even if the positions or orientations differ.",
  ["A turn away from the origin","A half-turn about (3, 2) sends (1, 6) to (5, −2). Check the midpoint by averaging the two x-coordinates and then the two y-coordinates. The result is (3, 2)."]);
const off="A marker starts at (1, −1). ";
ask("Offset turn · Start with a shift",off+"Move 3 right and 2 up, then turn 180° about (1, 1). Find the intermediate point."+xy,chain,[1,-1,0,1,7,0,0,0],[4,1],
  "There is no rotation yet.","Adding (3, 2) gives (4, 1).","The intermediate point is 3 units to the right of the rotation centre.","ordered");
ask("Offset turn · Finish",off+"Move 3 right and 2 up, then turn 180° about (1, 1). Find the final point."+xy,chain,[1,-1,0,1,7,0,1,0],[-2,1],
  "Look for a point opposite (4, 1).","A half-turn places it 3 units left of (1, 1).","The final point is (−2, 1). Its midpoint with (4, 1) is the given centre.","ordered");
ask("Reverse · Turn first",off+"Turn 180° about (1, 1), then move 3 right and 2 up. Where is the point immediately after the turn?"+xy,chain,[1,-1,0,1,7,1,0,0],[1,3],
  "The point starts two below the centre.","A half-turn takes it two above the centre.","The intermediate point is (1, 3).","ordered");
ask("Reverse · Translate last",off+"Turn 180° about (1, 1), then move 3 right and 2 up. Give the final point."+xy,chain,[1,-1,0,1,7,1,1,0],[4,5],
  "Start the translation at (1, 3).","Adding (3, 2) gives (4, 5).","It differs from the other ending (−2, 1) by 6 right and 4 up, twice the original translation.","ordered");
ask("A size guarantee","A rectangle has width 3 and height 2. It is reflected in y = x and turned 90° clockwise about the origin. Enter the final perimeter and area. Explain why the original and image are congruent.",chain,[1,-1,2,4,6,0,0,0],[10,6],
  "Check which measurements each move preserves.","Reflection and rotation both preserve distances and angles. The same holds when the moves are combined.","The perimeter stays ~2(3+2)=10~ units and the area stays ~3(2)=6~ square units. A change in orientation does not change either measure.","ordered");
ask("Find a pair that commutes","Which pair of moves gives the same final image for every object in either order? Use the arrow in the lab and justify your choice for an arbitrary point.",chain,[1,1,3,10,2,0,0,0],"Move 4 right and reflect in the x-axis",
  "Try a translation parallel to a mirror.","Moving 4 right changes x only. Reflecting in the x-axis changes the sign of y only. Both orders give ~(x+4,-y)~.","The other options conflict. A perpendicular translation reverses under reflection and swapping parallel mirrors reverses the resulting shift.",["Move 4 right and reflect in the x-axis","Move 4 right and reflect in the y-axis","Reflect in x = 0 and reflect in x = 2"]);

section("Exit check",reader,10,[21,22,23],
  "Write two complete instructions that a partner can follow. Include every mirror line, centre and turn direction. Test a route on all three vertices.");
ask("Exit · Land at target 3",marker+"Reflect in the x-axis, then in y = x. Enter B″. Check whether the result is the same as a single 90° anticlockwise turn about the origin."+xy,dock,[3,2,4,0],[-1,5],
  "B starts at (5, 1).","The first reflection sends it to (5, −1), then swapping coordinates gives (−1, 5).","The two reflections send every (x, y) to (−y, x), the rule for that quarter-turn.","ordered");
ask("Exit · Select a flight",marker+"The target is (−1, −1), (−1, −5), (−3, −1) in corresponding order. Which instruction pair reaches it? All turns are about the origin.",dock,[2,5,3,0],"Reflect in the y-axis, then turn 90° anticlockwise",
  "Follow A and B first. The target is below the x-axis.","Reflection in the y-axis sends (x, y) to (−x, y). A quarter-turn anticlockwise gives (−y, −x).","Applying this rule to A, B and C gives all three target points.",["Turn 90° anticlockwise, then reflect in the y-axis","Reflect in the y-axis, then turn 90° anticlockwise","Move 4 right, then reflect in the x-axis"]);
ask("Exit · One point is insufficient","A rotation of 90° anticlockwise about (0, 0) and reflection in the x-axis both fix (0, 0). Test (2, 0) instead. Enter its final y-coordinate for rotation then reflection, and for the reverse order.",chain,[2,0,0,5,2,0,0,0],[-2,2],
  "The rotation takes (2, 0) to (0, 2).","Reflecting after that rotation gives (0, −2). Reflecting first leaves (2, 0) unchanged and the rotation then gives (0, 2).","The two y-coordinates are −2 and 2. A single point of agreement did not establish an identical transformation.","ordered");

export const routes9Deck=assemble(lowerLessons[204],groups,cards,{model:chain,seed:[1,1,1,1,2,0,0,0]},{
  hook:"Two pilots follow exactly the same two instructions in different orders. Will their markers land together?",
  objective:"Perform, reverse and describe combinations of translations, reflections and rotations on a coordinate grid.",
  success:"I can record intermediate images, compare the two orders on several vertices and explain why size and shape are preserved.",
  codes:"9Gp.03 · 9Gp.04 · 9Gp.05",
  homework:"Use the triangular marker lab. Write a pair of instructions for each target. Swap with a partner and verify the three vertices. Find two different routes to target 2 and prove with coordinates that the two routes agree for every point.",
  examples,notes:[
    ["Sequence","Apply the second transformation to the result of the first."],
    ["Reflection","The mirror line is the perpendicular bisector of the join for each moving point."],
    ["Half-turn","The rotation centre is the midpoint of every point and its image."],
    ["Order","Find one different result to disprove agreement. Use an arbitrary point to establish a general match."],
    ["Congruence","Every rigid move preserves distances and angles. A sequence of them does too."]
  ]
});
