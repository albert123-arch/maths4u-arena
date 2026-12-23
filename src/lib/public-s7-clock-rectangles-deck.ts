import {assemble,type Model} from "./public-lesson";
import {lowerLessons} from "./public-lower-lessons";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<Model>();
const reader="lower-0862-s7-shapes-lines",angles="lower-0862-s7-angle-reasoning";

section("Make a clock rectangle",reader,13,[1,2,3],"Draw an evenly marked circle and test which four marks are the vertices of a rectangle.",
  ["Set up the investigation","Draw a circle with a compass. Mark 12 equal steps of 30° with a protractor. Label the top 0, then 1 to 11 clockwise. The segment from 2 to 8 is a diameter because its ends are six steps apart. A radius reaches from the centre to one mark."]);
ask("Start at zero","On the twelve-mark dial numbered 0 to 11, select all diameters. On paper draw each selected segment and label the centre O.","s7Dial",[12,0,4,0],"0 to 6|4 to 10",
  "A diameter is a chord through the centre. Count half a turn between its ends.",
  "Each step is 30°, so six steps make 180°. Both 0 to 6 and 4 to 10 go through O.",
  "A chord joining 1 to 6 spans only five steps. The shorter route from 3 to 11 spans four.",["0 to 6","1 to 6","4 to 10","3 to 11"]);
ask("Complete the outline","On the twelve-mark dial, take the diameters starting at marks 1 and 5. Enter their far endpoints in that order, then the smaller angle in degrees between the two diameters at O. Join the four endpoints in circular order.","s7Dial",[12,1,5,1],[7,11,60],
  "Add six to each start. Two straight lines form a pair of different angle sizes here.",
  "The opposite marks are 7 and 11. From mark 1 to mark 5 there are four steps, making 120° at the centre.",
  "The smaller angle is ~180°-120°=60°~. The outline runs through 1, 5, 7 and 11.","ordered");
ask("Explain the right angles","Draw the rectangle from marks 1, 5, 7 and 11. Add the two diameters. At the centre O the neighbouring angles are 120° and 60°. What two smaller angles combine at each corner of the rectangle? Check using a set square.","s7Dial",[12,1,5,1],"30° and 60°",
  "Each triangle with two radii as sides has equal base angles.",
  "A triangle with centre angle 120° has two base angles of 30°. The next triangle has centre angle 60°, so its base angles are 60°.",
  "Each corner combines one of each. The sum is 90°. In general the neighbouring centre angles total 180°, so their two base angles together always make 90°.",["30° and 60°","60° and 60°","30° and 30°","60° and 120°"]);

section("Count by diameters",angles,14,[4,5,6,7],"Record unordered pairs so rotations to different marks count, but reversing a pair does not.",
  ["Why every rectangle is counted","The diagonals of any rectangle meet at its centre. Each is cut in half and they are equally long. Their meeting point is therefore equally far from all four corners, so it is the centre of the circle through them. Each diagonal is a diameter. A square counts as a rectangle throughout this project."]);
ask("A small dial","Number an eight-mark dial 0 to 7. Name each diameter by its smaller endpoint. Enter the number of diameters, then the number of rectangles using diameter 0. Count each set of four marks once.","s7DiameterPairs",[8,1,0],[4,3],
  "Each diameter uses two opposite marks. Which other lines can join diameter 0?",
  "There are four diameters named 0, 1, 2 and 3.",
  "Diameter 0 can pair with 1, 2 or 3. These give three different rectangles.","ordered");
ask("Finish the eight-mark table","On an eight-mark dial there are four diameters, named 0 to 3. Count only partners with a larger name. Enter the number of new rectangles in row 1, then in row 2, then the total for the whole dial.","s7DiameterPairs",[8,1,0],[2,1,6],
  "Add one row at a time. Leave the diagonal blank.",
  "Row 0 contributes three. Row 1 gives partners 2 and 3. Row 2 gives only 3, and row 3 is empty.",
  "There are ~3+2+1=6~ rectangles. Reversing the order of two diameters gives the same four corners.","ordered");
ask("The usual clock","Use a 12-mark dial. Count every different set of four marks making a rectangle. Enter the number of rectangles including squares, then the number that are squares. Explain how the angle between diameters helps.","s7DiameterPairs",[12,2,0],[15,3],
  "A square needs two diameters at right angles. Count a quarter turn in marks.",
  "Six diameters give ~5+4+3+2+1=15~ pairs. A quarter turn is three marks.",
  "The pairs named 0 and 3, 1 and 4, 2 and 5 are perpendicular. These three produce squares.","ordered");
ask("Two new dials","Predict the count of rectangles including squares on a 14-mark dial and then on a 15-mark dial. Enter the two counts. Explain why an extra mark can make the count fall.","s7DiameterPairs",[14,1,0],[21,0],
  "Ask whether a half turn takes one mark exactly onto another.",
  "Fourteen marks give seven diameters. There are ~6+5+4+3+2+1=21~ pairs.",
  "On a 15-mark dial the halfway point is 7.5 steps away. No diameter has both ends marked, so no rectangle is possible.","ordered");

section("Test a family of shapes",reader,15,[8,9,10,11],"Distinguish a square, another rectangle and a quadrilateral that just looks close to a rectangle.",
  ["Move one vertex","On a twelve-mark dial, 1, 4, 7 and 10 are equally spaced. Swap 10 for 9. One diagonal still passes through the centre, but the other misses it. One diameter alone does not guarantee a rectangle."]);
ask("A tilted shape","Join marks 2, 5, 8 and 11 in order on a twelve-mark dial. Choose every description that applies. Mark which sides are parallel.","s7ClockFamily",[2,5,8,11,0],"Rectangle|Square|Rhombus",
  "Count the four gaps and locate the two diagonals.",
  "All gaps are three steps. The diagonals join opposite marks and meet at right angles. This makes a square.",
  "Four right angles make it a rectangle. Four equal sides make it a rhombus. Each side is parallel to the side two places further round.",["Rectangle","Square","Rhombus","Exactly one pair of parallel sides"]);
ask("A stretched outline","Join marks 0, 2, 6 and 8 on a twelve-mark dial. What is the most precise description? Explain how the diagonals and the gaps between marks support your choice.","s7ClockFamily",[0,2,6,8,1],"Rectangle with unequal adjacent sides",
  "Which marks are opposite? Are all four steps between successive vertices the same size?",
  "Both 0 to 6 and 2 to 8 are diameters. Their four endpoints make a rectangle.",
  "The gaps are two, four, two and four steps. The two-step chord is shorter than the four-step chord, so this rectangle is not a square.",["Square","Rectangle with unequal adjacent sides","Quadrilateral with no parallel sides"]);
ask("One mark too far","Change the last corner from 8 to 9 in the list 0, 2, 6, 8 on a twelve-mark dial. Which observation proves the new outline is not a rectangle?","s7ClockFamily",[0,2,6,9,1],"The diagonal from 2 to 9 misses the centre",
  "Check both diagonals, even if some angles look right.",
  "The segment from 0 to 6 is still a diameter. The opposite mark to 2 is 8, not 9.",
  "The other diagonal misses the centre. A rectangle on this circle needs both diagonals to be diameters.",["One diagonal joins 0 to 6","The diagonal from 2 to 9 misses the centre","The sides are slanted","The four angles add to 360°"]);
ask("Repair the shape in two ways","Start with marks 0, 2, 6 and 9. Keep 0 and 6. Move either 2 or 9 to a new mark so the outline is a rectangle. Enter the two possible destination marks, in either order.","s7ClockFamily",[0,2,6,9,0],[3,8],
  "The unchanged pair is already a diameter. Find the mark opposite each of the other two.",
  "If 9 stays, move 2 to 3. If 2 stays, move 9 to 8.",
  "Each fixed mark has just one opposite, so the list is complete. One repair makes a square and one makes a non-square rectangle.");

section("Defend the counting rule",angles,10,[12,13],"Use a counterexample and a complete count to defend a conclusion.",
  ["An efficient check","Name a diameter and list its possible partners. Repeat for every diameter. Each rectangle has now been named twice, once from either diagonal. Halve that count."]);
ask("Does a half turn suffice?", "A student claims that every evenly spaced dial with an even number of marks has a marked square. Which dial disproves this? Draw your example and explain.","s7DiameterPairs",[10,5,1],"10 marks",
  "Diameters need half turns. A square also needs quarter turns.",
  "Ten marks give five diameters but a quarter turn spans 2.5 steps. No two marked diameters are perpendicular.",
  "The 8-, 12- and 16-mark dials all allow whole numbers of steps for a quarter turn.",["8 marks","10 marks","12 marks","16 marks"]);
ask("Poster challenge","Prepare a short explanation for a 16-mark dial. Enter the number of rectangles including squares, the number of squares and then the number of non-square rectangles. Include a drawing and a counting argument that rules out duplicates.","s7DiameterPairs",[16,3,0],[28,4,24],
  "There are eight choices of a first diameter. How many remain for the second?",
  "The ordered count is ~8\\times7=56~. Halving gives 28 rectangles. The perpendicular pairs differ by four steps, so there are four squares.",
  "Removing those squares leaves 24 non-square rectangles. Check by adding rows of lengths 7 down to 1.","ordered");

section("Exit check",reader,8,[14,15,16],"Check a square, a count and a near miss on a dial.");
ask("Exit · opposite marks","On a 20-mark dial numbered from 0, take marks 3 and 8. Enter the marks opposite them in that order, then the smaller angle in degrees between the diameters.","s7Dial",[20,3,8,0],[13,18,90],
  "A half turn is ten steps. A quarter turn is five.",
  "Opposite 3 is 13 and opposite 8 is 18.",
  "The starts are five steps apart. This is a quarter turn of 90°, so the rectangle is a square.","ordered");
ask("Exit · a larger dial","How many rectangles, including squares, are there on an 18-mark dial? How many are squares? Enter the counts in order.","s7DiameterPairs",[18,1,0],[36,0],
  "Count distinct pairs of diameters and check for a whole number of steps in a quarter turn.",
  "Nine diameters give ~9\\times8\\div2=36~ rectangles.",
  "A quarter turn would take 4.5 steps. None of these rectangles is a square.","ordered");
ask("Exit · replace one mark","A twelve-mark dial has corners at 1, 3, 7 and 10. Keep the first three. Which mark should replace 10 to make a rectangle? Enter the mark number and explain.","s7ClockFamily",[1,3,7,10,1],9,
  "Which two of the three fixed corners are opposite already?",
  "The segment from 1 to 7 is a diameter. The other diameter must have one end at 3.",
  "Six steps beyond 3 is 9. Join 1, 3, 7 and 9 in order.");

export const clockRectanglesDeck=assemble(lowerLessons[28],groups,cards,{model:"s7Dial",seed:[12,1,4,0]},{
  hook:"How many rectangles hide on a clock face? Does drawing more marks always create more rectangles?",
  objective:"Draw and classify quadrilaterals on a circle. Use diameters, right angles and systematic counting to explain which rectangles are possible.",
  success:"I can explain why two different diameters produce a rectangle, count each set of vertices once and test a claim about squares.",
  codes:"7Gg.11 · 7Gg.13 · 7Gg.14 · 7Gg.03 · TWM.03 · TWM.04 · TWM.05",
  homework:"Make a one-page display for a 24-mark dial. Label a radius, a diameter, a chord and a tangent. Draw a square and another rectangle. Predict the counts, show a table and explain to a younger learner why counting reversed pairs would be a mistake.",
  examples,notes:[
    ["Dial","Use equal steps round the circumference. Put zero at the top. Marks opposite one another are half a turn apart."],
    ["Circle","A radius runs from the centre to the circle. A chord joins two points on it. A diameter is a chord through the centre. A tangent touches the circle at one point."],
    ["Four corners","Join endpoints in circular order. Two diameters make four isosceles triangles with the centre. Neighbouring base angles combine to make right angles."],
    ["Rectangle","The two diagonals of a rectangle are equal and bisect each other. On the dial they must both be diameters."],
    ["Count","Choose different diameters. Reversing their order gives the same rectangle. Different sets of four marks count separately, even if one is a rotation of another."],
    ["Square","A square is also a rectangle. Its diameters are perpendicular. A quarter turn must land exactly on another mark."]
  ]
});
