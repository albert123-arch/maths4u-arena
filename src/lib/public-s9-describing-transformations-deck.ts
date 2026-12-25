import {assemble,type Model} from "./public-lesson";
import {lowerLessons} from "./public-lower-lessons";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<Model>();
const reader="lower-0862-s9-rigid-moves";

const scale="lower-0862-s9-scale-and-area",turn="s9Decode",resize="s9Rebuild";
const xy=" Give x first, then y.",start="A sign has vertices A(2, 1), B(5, 1), C(2, 3). ";
const middle="The first picture shows A′(−1, 0), B′(−1, 3), C′(−3, 0). ";
const end="The second shows A″(3, 0), B″(3, 3), C″(5, 0). ";
section("Recover a rotation and a reflection",reader,24,[1,2,3],
  "Keep the letters in matching order. Follow a directed edge such as AB to read the turn. A rotation centre is equally far from a point and its image, so it lies on the perpendicular bisector of their join. For a reflection the mirror itself bisects each moving point’s join at right angles.",
  ["Two clues for a rotation","P(1, 2) maps to (−1, 2) and Q(4, 2) to (−1, 5). A rightward edge turns upwards. The first pair has bisector x = 0. The point (0, 1) on it gives equal distances to Q and its image. Check a 90° anticlockwise turn there. The moves (1, 1) and (4, 1) become (−1, 1) and (−1, 4)."]);
ask("Direction of the sign",start+middle+"A rotation took the sign to the first picture. Identify the turn from the shortest change of direction of AB. Verify it with AC.",turn,[0,0,2,0,0,1,0],"90° anticlockwise",
  "Trace from A towards B first, then from A′ towards B′.","AB points right and A′B′ points up. This is a quarter turn anticlockwise.","AC points up and A′C′ points left, so the same turn works for both edges.",["90° clockwise","180°","90° anticlockwise"]);
ask("The missing pivot",start+middle+"The sign turned 90° anticlockwise. Find the centre of rotation. Test it with all three vertices."+xy,turn,[0,-1,1,0,0,1,0],[1,-1],
  "If the centre is (h, k), the move (2 − h, 1 − k) turns into (k − 1, 2 − h).","Add this turned move to the centre. For A′ we need h + k − 1 = −1 and k + 2 − h = 0. So h + k = 0 and h − k = 2.","The centre is (1, −1). From it the moves to B and C are (4, 2) and (1, 4). They turn into (−2, 4) and (−4, 1), reaching B′ and C′.","ordered");
ask("A line between frames",middle+end+"Describe the reflection between these pictures. Explain why a translation that works for A′ and B′ fails on C′.",turn,[1,-1,1,0,0,2,0],"Reflection in x = 1",
  "Check the midpoint of each horizontal join.","All three midpoints have x-coordinate 1, with y unchanged in each pair. The perpendicular bisector is vertical.","Reflect in x = 1. A′ and B′ move 4 right but C′ moves 8 right. A translation would give every vertex the same move.",["Reflection in x = 1","Reflection in y = 1","Translation 4 right","Reflection in x = 2"]);

const scaled="The middle drawing has A′(3, 0), B′(9, 0), C′(3, 4). ";
const finish="The final drawing has A″(−1, 3), B″(5, 3), C″(−1, 7). ";
section("Identify a scale change and a translation",scale,24,[4,5,6],
  "A positive enlargement multiplies corresponding lengths by the same factor. Extend two distinct joins of matching vertices to find the centre when the factor is greater than one. Use the middle picture again to describe the translation separately. Its horizontal and vertical moves must work for every pair.",
  ["Recover the enlargement from a print","A 3 cm edge becomes 9 cm, giving factor 3. If P(4, 2) becomes (10, 4), the extra move (6, 2) represents two copies of the original move from the centre. Step back (3, 1) from P to find (1, 1). From there Q(4, 5) would become (10, 13)."]);
ask("Measure the change",start+scaled+"Identify the positive scale factor of the enlargement. Check it on both short and long perpendicular edges.",resize,[0,0,1,0,0,1,0],2,
  "Measure AB and A′B′ before comparing areas.","AB has length 3 and A′B′ has length 6. Their ratio is 6 ÷ 3 = 2.","AC changes from 2 to 4 as well. The length factor is 2. An area factor of 4 would answer a different question.");
ask("Trace back from the print",start+scaled+"Find the centre of the enlargement by tracing at least two joins. Check your centre on the third pair."+xy,resize,[1,1,2,0,0,1,0],[1,2],
  "At factor 2, the original vertex lies halfway from the centre to its image.","A moves (1, −1) to A′. Step back (1, −1) from A to get (1, 2). B moves (4, −1) so stepping back also gives (1, 2).","The move from (1, 2) to C is (1, 1). Double it to reach (3, 4), which is C′.","ordered");
ask("Move the print",start+scaled+finish+"Describe the translation by giving the signed horizontal and vertical moves, in that order. Then tell a partner how to reproduce both stages from the original sign.",resize,[1,2,2,-3,2,2,0],[-4,3],
  "Subtract each middle coordinate from the corresponding final one.","For A′ the change is (−1 − 3, 3 − 0) = (−4, 3). B′ and C′ both move 4 left and 3 up.","First enlarge the original sign by factor 2 about (1, 2). Then translate 4 left and 3 up. The larger print is similar to the original but is not congruent to it.","ordered");

section("Exit check",reader,12,[7,8,9],
  "Decide whether the evidence supports every step. A correct final picture may have been reached by more than one route.");
ask("Exit · Another set of instructions",start+scaled+finish+"Sam enlarges by 2 about (0, 0), then moves 5 left and 1 up. Which recorded pictures match Sam’s work?",resize,[0,0,2,-5,1,3,0],"Final only",
  "Record Sam’s A′ and A″, then check B and C as well.","Sam’s middle points (4, 2), (10, 2), (4, 6) are each 1 right and 2 up from the recorded middle.","Moving these 5 left and 1 up gives (−1, 3), (5, 3), (−1, 7). Only the final picture matches.",["Both pictures","Middle only","Final only","Neither picture"]);
ask("Exit · Pass a new point through", "Apply a 90° anticlockwise rotation about (1, −1) and then a reflection in x = 1 to the point (−1, 2). Give its final position."+xy,turn,[1,-1,1,0,1,3,0],[4,-3],
  "Rotate the move from the centre first.","The move (−2, 3) becomes (−3, −2), so the first image is (−2, −3).","The point is 3 left of x = 1. Reflect to 3 right, at (4, −3).","ordered");
ask("Exit · A claim about size",start+end+"A student thinks the change from rightward AB to upward A″B″ proves the triangle has changed size. Which evidence rules this out?",turn,[0,0,2,1,1,3,0],"Both moves preserve lengths and angles",
  "Decide what a turn and a mirror can change.","A 90° anticlockwise turn about (1, −1) and a reflection in x = 1 give this final picture. Both are rigid movements.","The two triangles are congruent. The reflection reverses orientation, but neither move changes a length or angle.",["Both moves preserve lengths and angles","One pair of sides is parallel","The vertices keep the same coordinates","A mirror doubles every distance"]);
export const describeMoves9Deck=assemble(lowerLessons[205],groups,cards,{model:turn,seed:[0,0,1,0,0,1,0]},{
  hook:"An animator left three pictures and lost the instructions. Which details can you recover from the pictures alone?",
  objective:"Describe a rotation and a reflection, then recover an enlargement and a translation from corresponding vertices.",
  success:"I can name each move precisely, check every vertex and distinguish matching a final picture from reproducing every step.",
  codes:"9Gp.03 · 9Gp.04 · 9Gp.05 · 9Gp.06",
  homework:"Draw a scalene triangle, turn it about a marked point, then reflect it. Give only the labelled pictures to a partner. Ask for complete instructions. Repeat with an enlargement and translation. Keep the middle picture hidden at first and compare two possible routes.",
  examples,notes:[
    ["Rotation","Give centre, angle and direction. A half-turn needs no direction."],
    ["Reflection","Give the equation or name of the mirror line."],
    ["Translation","Give two signed moves, horizontal then vertical."],
    ["Enlargement","Give the centre and the ratio of image length to original length."],
    ["Check","Compare every corresponding point at each step. Rigid moves preserve lengths and angles."]
  ]
});
