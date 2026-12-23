import {assemble,type Model} from "./public-lesson";
import {lowerLessons} from "./public-lower-lessons";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<Model>();
const reader="lower-0862-s7-polygons-symmetry";

section("Find every mirror",reader,10,[1,2,3,4,5],"Match the whole boundary, including corners and notches. Test a suggested mirror by folding or reflecting.",
  ["A failed fold","On a 6 cm by 2 cm rectangle the diagonal cuts the area into two equal parts. Folding on it would place a 6 cm side on a 2 cm side. Equal areas cannot guarantee a mirror line."]);
ask("A folded roof","A doorway has a rectangular base and a centred triangular roof. The sides slope equally. Which line reflects the whole doorway onto itself?","syMirror",[1,90,0,0,0],"Vertical through the roof tip",
  "A unique top point has to stay put.","The vertical through the tip exchanges the left and right walls. The sloping edges also coincide.","A horizontal line would put the tip below the doorway. A sloping line would send a vertical wall to a different direction.",["A line along the base","Vertical through the roof tip","Horizontal through the walls","Either sloping edge"]);
ask("Two sides of a card","A plain rectangular pass is 8 cm wide and 4 cm high. Select every mirror line.","syMirror",[2,45,0,0,0],"Vertical through the centre|Horizontal through the centre",
  "Try a fold through opposite side midpoints and compare it with a diagonal fold.","Both centre lines put the short sides on short sides and long sides on long sides.","A diagonal fold would put unequal lengths together. A fold along an edge moves the whole card outside itself.",["One diagonal","Vertical through the centre","Horizontal through the centre","The bottom edge"]);
ask("Count both kinds","An unmarked square is balanced on one corner. How many mirror lines are there? Enter the number through opposite vertices, the number through opposite side midpoints and the total.","syMirror",[3,45,0,0,0],[2,2,4],
  "Turning the page cannot change which parts coincide.","Two diagonals join opposite vertices. Another two mirrors join opposite side midpoints.","These give four different lines. Each fold matches the entire square.","ordered");
ask("A diamond badge","A non-square rhombus has two acute angles and two obtuse angles. Which pair of lines gives its mirrors?","syMirror",[4,90,0,0,0],"Its two diagonals",
  "A reflected acute angle must land on an acute angle.","Each diagonal joins opposite vertices, fixing two and swapping the remaining equal angles.","A line through opposite side midpoints would need to exchange an acute and an obtuse angle.",["Its two diagonals","Both pairs of side midpoints","Two neighbouring sides","Any two lines through its centre"]);
ask("Two unequal ends","An isosceles trapezium has parallel sides of 5 cm and 9 cm and two equal sloping sides. Give the number of mirror lines, then its order of rotational symmetry.","syMirror",[7,90,0,0,0],[1,1],
  "Can the two parallel sides ever exchange places?","The line joining their midpoints reflects the sloping sides onto each other. A second mirror would have to exchange the unequal bases.","Only a full turn restores this trapezium. Its rotational order is 1.","ordered");

section("Count matching turns",reader,9,[6,7,9,10],"Start above zero degrees. Include the complete turn once. Compare shapes with similar outlines but different symmetry.",
  ["A turning wheel","Six identical spokes equally spaced around a hub match at 60°, 120°, 180°, 240°, 300° and 360°. There are six matches. The starting position at 0° adds no extra match."]);
ask("A tilted frame","A parallelogram is neither a rhombus nor a rectangle. Enter its number of mirror lines, its first positive matching turn in degrees and its rotational order.","sySpin",[5,90,0],[0,180,2],
  "Opposite sides are parallel and equal. Neighbouring sides have different lengths.","A half-turn about the intersection of the diagonals swaps both pairs of opposite vertices. A mirror fold would require equal neighbouring sides or right angles.","There are no mirrors. Matches at 180° and 360° give order 2.","ordered");
ask("Zero is a trap","A triangle has side lengths 5 cm, 7 cm and 8 cm. Enter its number of mirrors and its rotational order. Why are these answers different?","sySpin",[8,180,0],[0,1],
  "The longest side cannot trade places with a shorter one.","Each side length occurs once. No pair of sides matches across a mirror.","The triangle still returns to its place at 360°. It has zero mirrors and order 1.","ordered");
ask("Three equal sides","A plain equilateral warning triangle turns about its centre. List every matching angle greater than zero and at most 360°, in increasing order.","sySpin",[10,60,0],[120,240,360],
  "A vertex moves to the next vertex in one third of a turn.","~360\\div3=120~ degrees separates neighbouring vertices.","The matches occur at one, two and three such steps, giving 120°, 240° and 360°.","ordered");
ask("An eight-sided stop plate","Ignore all lettering on a regular octagon. Enter the smallest matching angle in degrees and the number of matches strictly between 0° and 360°.","sySpin",[13,22,0],[45,7],
  "The word strictly excludes both end positions.","One vertex step takes ~360\\div8=45~ degrees.","Seven steps give matches before 360°. The eighth completes the turn.","ordered");
ask("Count a star carefully","A star has five equally spaced tips, five identical notches halfway between the tips and ten boundary edges. Give its number of mirror lines, order and first matching turn in degrees.","s7StarTurn",[5,0,1,0],[5,5,72],
  "Can a long tip land on a short notch?","Each tip and the opposite notch determine one mirror. A matching rotation takes a tip to another tip.","There are five mirrors and five matches. The first turn is ~360\\div5=72~ degrees, not 36°.","ordered");

section("When the pattern matters",reader,14,[11,12,14,15,16,17],"Compare the outline with the complete design. Test the effect of changing only the marks or only the direction of a blade.",
  ["Turn without a mirror","Three identical bent blades point round a fan in the same direction. A turn of 120° sends each blade to the next. In a mirror the bends point the other way. Rotational order 3 can go with zero mirrors."]);
ask("Opposite dots","Mark the top right and bottom left corners of a square with identical dots. Enter the number of surviving mirror lines and the order of the marked square.","syBadge",[90,0,0],[2,2],
  "Track both dots as well as the four sides.","Each diagonal preserves the pair of dots, either fixing them or swapping them. Horizontal and vertical reflections send dots to blank corners.","A half-turn swaps the dots. A quarter-turn misses them. There are two mirrors and order 2.","ordered");
ask("A swept flower","Start with a regular six-tip star. Move every notch the same small amount clockwise towards the next tip without changing its distance from the centre. Enter the new number of mirrors and the new rotational order.","s7StarTurn",[6,1,2,0],[0,6],
  "Trace from a tip to the notch on each side. Are the two paths the same length?","A mirror reverses which side has the shorter edge from a tip. The reversed pattern does not coincide.","All six tip-to-tip sections still repeat. There are zero mirrors and order 6.","ordered");
ask("Eight tips, two types of mirror","An eight-tip star has evenly spaced tips and identical centred notches. How many mirror lines pass through opposite tips and how many through opposite notches? Give these counts in order, then the first matching angle in degrees.","s7StarTurn",[8,0,0,1],[4,4,45],
  "Each line through opposite tips uses two tips.","Eight tips give four opposite pairs. The eight notches give four more pairs.","There are four lines of each kind. The first turn takes a tip to the next tip, through ~360/8=45~ degrees.","ordered");
ask("Same direction on every blade","Four identical bent blades are evenly spaced and all curl clockwise. Enter the first matching turn in degrees and the number of mirrors. Explain why the centre alone cannot decide the answer.","sySpin",[18,45,0],[90,0],
  "Keep the curl on the same side as you follow a blade.","Turning 90° takes each blade onto the next, including its curl.","Reflection reverses every curl. Even a mirror through the centre fails, so the mirror count is zero.","ordered");
ask("A folded square","A square is folded along its vertical and horizontal centre lines. A hole is punched 1 cm right and 2 cm above the centre through all layers. Open the sheet. Give the number of holes, the number of mirror lines of the whole design and its order.","syFold",[1,2,3,0],[4,2,2],
  "Reflect the hole in each fold. Compare the width and height of the rectangle of holes.","The holes have horizontal offsets of 1 cm and vertical offsets of 2 cm on each side. They form a non-square rectangle with four corners.","The two fold lines are mirrors. A half-turn works but a quarter-turn does not. The order is 2.","ordered");
ask("Punch on a diagonal","Fold a square on both centre lines as before. Punch 2 cm right and 2 cm above the centre. After opening, give the number of mirrors of the square with its holes and the first matching turn in degrees.","syFold",[2,2,3,0],[4,90],
  "This time the two offsets are equal.","The four hole centres form a square with sides parallel to the outer square.","Two centre lines and two diagonals are mirrors. A 90° turn sends each hole to the next.","ordered");
ask("Choose a counterexample","Which design disproves the claim that every shape of rotational order 3 must have three mirrors?","sySpin",[17,120,0],"A three-blade pinwheel with identical swept blades",
  "Look for three repeats facing the same way.","The swept pinwheel matches after 120°, 240° and 360°.","A reflection reverses its sweep, giving no mirror lines. The triangle has three mirrors and the other two designs have different orders.",["An equilateral triangle","A three-blade pinwheel with identical swept blades","An unmarked square","An arrow pointing right"]);

section("Create and test",reader,9,[18,19,20],"Sketch first, then build designs in the square frame. Number its cells 1 to 9 from top left, reading each row from left to right.",
  ["An unchanged centre","Every symmetry of a square fixes its centre. Shading or clearing only cell 5 cannot add or remove a reflection or turn. Try this with two different patterns."]);
ask("Design with exactly two mirrors","Draw your own polygon with exactly two mirrors and rotational order 2. For a tile version, shade cells 1 and 5. Which one extra cell must you shade for a half-turn? Enter its number and the total number of mirrors after the change.","s7Mosaic",[17,6,0],[9,2],
  "A half-turn sends a corner to its opposite.","A non-square rectangle is one possible polygon. In the tile, cell 1 must pair with 9 and cell 5 stays at the centre.","Shading 9 gives a diagonal of three cells. The diagonal through the cells and the other diagonal are both mirrors.","ordered");
ask("Design with just one mirror","Start with cells 1, 2, 3 and 5 shaded. Draw its mirror. Add the bottom middle cell. Give the new number of mirrors and the rotational order. Which row rules out a half-turn?","s7Mosaic",[23,1,0],[1,1],
  "Keep the top bar and follow its three shaded cells.","The vertical centre line exchanges cells 1 and 3 while leaving 2, 5 and 8 on the line.","The bottom row has just one shaded cell. No half-turn or other mirror works. The order is 1.","ordered");
ask("Design without mirrors","Create a square pattern with no mirror lines and order 1. Test the design with cells 1, 7, 8 and 9 shaded. Select every movement below that changes it.","s7Mosaic",[449,3,0],"Vertical reflection|Falling diagonal reflection|Half-turn",
  "Find a single shaded cell sent to a blank cell in each test.","Vertical reflection sends 1 to 3. The diagonal from top left to bottom right sends 7 to 3. A half-turn also sends 7 to 3.","All three change the design. Horizontal and rising diagonal reflections also fail. Only the full turn restores the pattern.",["Vertical reflection","Falling diagonal reflection","Half-turn","Full turn"]);

section("Repair a tile",reader,7,[21,22,24],"Use one mismatch to reject a test. To confirm a match, account for every occupied cell and the frame.",
  ["Opposite partners","A half-turn on this grid exchanges 1 with 9 and 2 with 8. Opposite cells add to 10, including the centre which stays at 5."]);
ask("Three corners","A framed tile has cells 1, 3 and 7 shaded. Which line is already a mirror before any repairs?","s7Mosaic",[69,1,0],"Diagonal from 1 to 9",
  "The unshaded corner has to stay put.","The line through 1 and 9 keeps both of those corners fixed and exchanges 3 and 7.","The other diagonal exchanges shaded cell 1 with blank cell 9. Horizontal and vertical lines also move the blank corner.",["Horizontal centre line","Vertical centre line","Diagonal from 1 to 9","Diagonal from 7 to 3"]);
ask("One cell repair","Shade cells 1, 2 and 9. Add just one cell for order 2 without a mirror. Give its number, then the number of mirrors and the order to record on your diagram.","s7Mosaic",[259,6,0],[8,0,2],
  "The two corners already match after a half-turn.","Cell 2 turns into cell 8. Shading it completes the half-turn pairs.","Vertical and horizontal mirrors fail at the corners. Both diagonals send 2 to a blank side cell. A quarter-turn changes 1 to 3. This gives zero mirrors and order 2.","ordered");
ask("Cost of a quarter-turn","Cells 1 and 2 are shaded. You may add cells only. To make a quarter-turn match, how many corner cells and how many side-middle cells must be added? Give the two counts, then the smallest total number of shaded cells.","s7Mosaic",[3,5,0],[3,3,8],
  "Follow cell 1 through four quarter-turns. Repeat with cell 2.","Cell 1 visits 3, 9 and 7. Cell 2 visits 6, 8 and 4. All six positions must be filled.","Add three corners and three side cells. Eight occupied cells suffice because the centre stays fixed.","ordered");
ask("Four holes in a cross","Shade 2, 4, 6 and 8 and draw all the mirror lines. Now fill the centre as well. Enter the original mirror count, the new mirror count and the new order.","s7Mosaic",[170,3,0],[4,4,4],
  "Check the two diagonals and the two centre lines.","All four reflection lines preserve the four side-middle cells. The centre is fixed under each reflection.","The same four mirrors remain. Every quarter-turn also matches, giving order 4.","ordered");
ask("Remove a tile instead","A tile has cells 1, 2, 6, 8 and 9 shaded. Clear one cell to restore a half-turn. Which cell must it be? Enter its number and the smallest matching angle in degrees after the repair.","s7Mosaic",[419,6,0],[6,180],
  "Look for a cell whose opposite partner is empty.","Pairs 1 and 9, and 2 and 8, are complete. Cell 6 has no partner at 4.","Clear 6. A half-turn works but a quarter-turn sends 1 to empty cell 3. The first match is 180°.","ordered");

section("Read the whole sign",reader,6,[26,27,29],"Ignore any writing. Test the circular border and the complete symbol inside it together.",
  ["A horizontal bar","A centred rectangular bar in a circular frame matches in its two centre lines. Its unequal side lengths rule out diagonal mirrors and quarter-turns. The plain circle has more symmetries than the finished sign."]);
ask("Direct the traffic","A circular sign contains only a horizontal arrow pointing right. Sketch all its mirrors. Enter the number of mirror lines and the rotational order of the whole sign.","s7RoundSign",[2,90,1,0],[1,1],
  "The arrowhead and the tail cannot swap.","The horizontal line through the shaft fixes the tip and exchanges the two sloping edges.","There is one mirror. Any positive turn below 360° changes the arrow direction, so the order is 1.","ordered");
ask("Select all matching turns","A circular first-aid sign has a centred cross with four identical arms at right angles. Which turns below keep it unchanged?","s7RoundSign",[3,45,0,0],"90°|180°|270°",
  "An arm must land on another arm, not on the space between arms.","There are four arms, so the first matching turn is ~360\\div4=90~ degrees.","The listed multiples of 90° work. A turn of 45° sends an arm to a gap.",["45°","90°","180°","270°"]);
ask("Build a sign with no mirror","Design a circular sign of order 3 with no mirror line. Try three identical equally spaced swept blades. Enter the two matching turns smaller than a full turn in increasing order.","s7RoundSign",[4,60,0,0],[120,240],
  "Place one blade, rotate it by a third of a turn and repeat.","The blade directions agree after 120° and 240°. Each reflection would reverse their sweep.","This gives exactly two positive matches before the full turn. With the full turn included the order is 3.","ordered");
ask("Compare two symbols","The circle contains a stepped strip with a left step below the centre and the matching right step above it. The strip matches after a half-turn but has no mirror. Replace it by a centred horizontal non-square rectangle. How many mirrors are gained? What is the order after the change?","s7RoundSign",[5,180,0,1],[2,2],
  "Test the top and bottom of the replacement symbol.","The stepped strip has zero mirrors. The rectangle has a vertical and a horizontal one, so two are gained.","The half-turn still works. A quarter-turn would swap unequal dimensions, so order 2 stays the same.","ordered");
ask("Explain the limit","A circular frame contains a centred equilateral triangle. A designer expects infinitely many mirrors. Choose the best correction.","s7RoundSign",[6,0,1,0],"Only the three triangle mirrors work",
  "Follow one vertex in the reflected picture.","A mirror of the sign must also preserve the triangle. Each line from a vertex to the opposite midpoint does so.","There are exactly three such mirrors. Each also passes through the centre of the circle.",["The frame removes all mirrors","Only the three triangle mirrors work","Any line through the centre works","There are six mirrors, one per half-side"]);

section("Independent check",reader,5,[31,32,33],"Explain a failed match, a first matching turn and the effect of one extra cell.");
ask("Exit · a plain kite","A kite has two different pairs of equal adjacent sides and just one mirror line. Enter the order and the smallest positive matching turn in degrees.","sySpin",[6,180,0],[1,360],
  "Can the two ends of the mirror line change places?","The ends meet different side lengths. A half-turn would exchange them, so it fails.","The first return is a full turn. That means order 1 and angle 360°.","ordered");
ask("Exit · nine tips","A nine-tip star has equally spaced tips and equal, centred notches. Enter the smallest matching turn in degrees, the number of mirrors and the order.","s7StarTurn",[9,0,1,0],[40,9,9],
  "Count tips rather than boundary edges.","The tip spacing is ~360/9=40~ degrees. Each tip is opposite one notch on a mirror line.","The nine distinct lines and nine matches give mirror count 9 and order 9.","ordered");
ask("Exit · restore a reflection","A square tile has cells 1, 3 and 8 shaded. Clear cells 1 and 3. Add one cell to make a horizontal mirror through the middle row. Enter the new cell number and the rotational order of the finished design.","s7Mosaic",[133,2,0],[2,2],
  "After the removals the only remaining cell is at the bottom middle.","Its reflection goes to the top middle, cell 2.","Cells 2 and 8 swap on a half-turn. A quarter-turn moves them to blank side cells. The order is 2.","ordered");

export const shapeSymmetryDeck=assemble(lowerLessons[39],groups,cards,{model:"s7StarTurn",seed:[5,0,0,0]},{
  hook:"A ten-edged star has five tips. Does a turn of one tenth of a revolution make it fit? Mark a tip and follow it.",
  objective:"Identify all mirror lines and the order of rotational symmetry of plane shapes and patterns. Construct designs that meet given symmetry conditions.",
  success:"I can test the full design, explain why the order is never zero and show exactly which feature breaks a proposed symmetry.",
  codes:"7Gg.10",
  homework:"Make a four-design exhibition. Show two mirrors with order 2, no mirrors with order 1, one mirror with order 1 and no mirrors with order 3. Draw the successful lines and list the successful positive turns through 360°. Mark one point that disproves a tempting extra symmetry for each design.",
  examples,notes:[
    ["Reflect","All edges and marks must land exactly on their partners. Equal area on each side does not prove reflection."],
    ["Rotate","Count positive turns up to and including 360°. A shape that only fits after a full turn has order 1."],
    ["Calculate","For a finite rotational order, divide 360° by the order to find the first positive matching angle."],
    ["Design","Repeat a bent motif in one direction to obtain turns without mirrors. Check that no smaller turn fits."],
    ["Check","One mismatched corner disproves a symmetry. A successful match must account for the whole design."]
  ]
});
