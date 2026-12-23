import {assemble,course,type Model} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";
import {tiles} from "./public-plane-symmetry-tools";

const {groups,cards,examples,section,ask}=lessonCards<Model>();
const mirrors="geometry-plane-symmetry",vocab="geometry-solids-circle-terms",polygons="geometry-polygon-angles";

section("Test the whole outline",mirrors,6,[1,2],"A line of symmetry is a mirror line. Every point must reflect to another point of the figure, or stay fixed on the mirror.",
  ["A ticket with one notch","A rectangular ticket has a V-shaped notch centred on its top edge. A vertical fold pairs the two halves of the notch. A horizontal fold would send the notch to a straight edge, so it fails."]);
ask("The gallery entrance","The outline of a gallery entrance has a horizontal base, two equal vertical walls and two equal roof slopes meeting above the centre. Count its sides and then its mirror lines.",
  "syMirror",[1,0,0,0,0],[5,1],"Compare a horizontal fold with a vertical fold through the roof peak.",
  "There are five edges. A vertical line through the peak pairs the walls and slopes.",
  "The peak has no matching corner below the base. Only the vertical line works.","ordered");
ask("Off centre","An 8 cm by 4 cm horizontal rectangle is centred at the origin. The proposed mirror is x = 1. Enter the reflected x-coordinate of the right edge x = 4, then the correct x-coordinate of the vertical mirror.",
  "syMirror",[2,90,-20,1,0],[-2,0],"Measure how far x = 4 is from x = 1. Then compare the two edges of the original.",
  "The right edge is 3 units from the trial line. Its image is at 1 − 3 = −2, missing the left edge at −4.",
  "A correct vertical mirror bisects the distance from −4 to 4, so x = 0. The slider represents the offset in drawing units.","ordered");

section("Extended preview · a plane",vocab,2,[3],"A mirror in a solid is a plane. A flat drawing shows only one view of it.",
  ["Stacked layers","In a uniform 10 cm high block, a horizontal plane 5 cm above the bottom pairs each layer with an identical layer at the same distance on the other side."]);
ask("A box in the gallery","A rectangular block is 6 cm high. A trial horizontal plane lies 2 cm above its base. Give the height above that plane, then the height of the horizontal mirror plane above the base, in cm.",
  "syPlane",[2,25,1],[4,3],"Turn the block. A horizontal reflection exchanges its top and bottom.",
  "The height above the trial plane is 6 − 2 = 4 cm. The two parts have different heights.",
  "The mirror plane must lie halfway up at 6 ÷ 2 = 3 cm.","ordered");

section("Round objects and their boundaries",vocab,4,[4,6,8],"Every line through the centre of a circle is a mirror line. A radius lies on such a line. A diameter extends across the whole circle.",
  ["A marked wheel","An unmarked wheel outline has infinitely many mirror lines. Add one dot on its rim. Only the line through the centre and that dot can now be a mirror."]);
ask("Spokes and spans","A circle has diameter 26 cm. Give its radius in cm and the number of diameters through a fixed point on its circumference.",
  "circleLines",[3,90],[13,1],"A diameter must pass through the centre.",
  "The radius is half the diameter, 13 cm.","Exactly one straight line passes through the chosen point and the centre, so one diameter works.","ordered");
ask("Chord or diameter?","A straight chord has two ends on a circle and misses the centre. Give the number of endpoints on the circle, then the number of centres of this circle lying on the chord.",
  "circleLines",[2,95],[2,0],"Trace the straight join between the two rim points.",
  "A chord joins two points of the circle.","The centre is not on this chord, so the second count is zero.","ordered");
ask("Two routes round a dial","Two radii enclose a smaller angle of 105°. Give the angle of the major sector and then the number of straight edges of this sector.",
  "circleBoundary",[255,3],[255,2],"Subtract the smaller angle from a full turn. Count only straight boundaries.",
  "The larger angle is 360° − 105° = 255°.","Two radii and one arc enclose the sector. Two of those boundaries are straight.","ordered");
ask("A circular segment","A non-diameter chord cuts off a minor segment. Give the number of straight edges and then the number of curved edges on this segment.",
  "circleBoundary",[120,4],[1,1],"Follow the boundary once. A segment and a sector have different boundaries.",
  "The chord supplies one straight edge.","The minor arc supplies one curved edge.","ordered");
ask("Slide a straight edge","A circle has radius 10 cm. A line moves parallel to itself. Count its intersections with the circle when its distance from the centre is 6 cm, 10 cm and 12 cm respectively.",
  "circleContact",[6,0],[2,1,0],"Compare each distance with 10 cm.",
  "Inside the radius the line cuts the circle twice. At exactly 10 cm it is a tangent with one contact.",
  "Beyond 10 cm the line misses the circle.","ordered");

section("Which folds pass?",mirrors,8,[9,11,14,17,20],"A trial line must pair every edge and corner. Equal areas on opposite sides are insufficient. Angles are measured anticlockwise from horizontal.",
  ["Check an oblique fold","A diagonal of a non-square rectangle divides it into congruent triangles. Reflecting across it would pair a long side with a short side, so this diagonal fails the mirror test."]);
ask("Square at an angle","A square has horizontal and vertical edges. Give the angle of its rising diagonal to the horizontal, then the total number of diagonal mirror lines.",
  "syMirror",[3,45,0,0,0],[45,2],"A diagonal bisects a 90° corner.",
  "Half a right angle is 45°. Reflection in either diagonal exchanges the other two vertices.",
  "Both diagonals work, giving two diagonal mirrors.","ordered");
ask("Kite at rest","A kite has its two equal longer sides meeting at the top and its equal shorter sides meeting at the bottom. The top and bottom vertices are on one vertical line. Give the number of mirrors and then the angle of the mirror from horizontal.",
  "syMirror",[6,0,0,0,0],[1,90],"The two side lengths are different. Which vertices must stay fixed?",
  "The top and bottom must each stay fixed because the long and short pairs cannot be exchanged.",
  "Their joining line is the only mirror. It is vertical, at 90°.","ordered");
ask("A rhombus on its tip","A non-square rhombus has horizontal and vertical diagonals. Enter the number of diagonal mirrors and then the number of other mirrors.",
  "syMirror",[4,45,0,0,0],[2,0],"Try reflecting in each diagonal, then in a sloping candidate.",
  "Both diagonals are perpendicular bisectors of the other diagonal and reflect the rhombus onto itself.",
  "No further mirror can exchange the unequal diagonals. The counts are 2 and 0.","ordered");
function candidates(id:number,label:string,angles:number[],valid:number[],reason:string){
  ask("Candidate mirrors · "+label,"In the "+label+", test lines through the marked centre at "+angles.join("°, ")+"° from horizontal. Enter 1 for a mirror or 0 for a failed test, in that order.",
    "syMirror",[id,angles[0],0,0,0],valid,"Use Reflect for each angle. Compare all edges including sloping or recessed ones.",
    reason,"In the stated order the tests give "+valid.map(n=>n?"yes":"no").join(", ")+".","ordered");
}
candidates(1,"upright gallery outline with a centred roof",[0,45,90],[0,0,1],"Only a vertical fold keeps the roof peak fixed and pairs the walls.");
candidates(2,"wide non-square rectangle with horizontal base",[0,45,90],[1,0,1],"The two midlines pair opposite edges. A diagonal direction cannot interchange unequal dimensions.");
candidates(3,"square with horizontal base",[0,30,45],[1,0,1],"The midline and the rising diagonal work. At 30° the edges miss.");
candidates(5,"sloping parallelogram with unequal adjacent sides and no right angles",[0,45,90],[0,0,0],"The midlines miss the sloping sides and neither diagonal is a mirror. This parallelogram has no mirror line.");
candidates(7,"isosceles trapezium with horizontal unequal bases",[0,90,135],[0,1,0],"Each base must reflect onto itself. Only the perpendicular bisector of both bases works.");
candidates(10,"equilateral triangle pointing upwards",[30,60,90],[1,0,1],"Each mirror runs from a vertex through the opposite midpoint. Their angles are 30°, 90° and 150°.");
candidates(12,"regular hexagon with leftmost and rightmost vertices level",[0,30,45],[1,1,0],"Mirrors alternate between opposite vertices and opposite side midpoints in steps of 30°.");
candidates(19,"horizontal arrow pointing right",[0,90,135],[1,0,0],"The upper and lower edges pair horizontally. Any other line would move the arrow tip or its shaft.");
ask("Slide a working line","A vertical line is a mirror of an isosceles trapezium. Move this line 3 cm right. A point on the old mirror is reflected in the new line. Give the distance it moves in cm, then enter 1 if the new line is a mirror or 0 if it fails.",
  "syMirror",[7,90,-15,1,0],[6,0],"A point 3 cm left of the new line maps 3 cm right of it.",
  "The displacement is 3 + 3 = 6 cm.","The new line no longer pairs the ends of either base. The test fails, giving 0.","ordered");

section("Sort polygons by their mirrors",polygons,8,[21,25,28,32,36],"A regular polygon with n sides has n mirror lines. An irregular polygon needs a separate test. The same number of sides can give several answers.",
  ["Odd or even?","A regular 14-gon has seven mirrors through opposite vertices and seven through opposite side midpoints. A regular 15-gon has fifteen mirrors, each through a vertex and the midpoint of the opposite side."]);
function classify(id:number,description:string,lines:number,reason:string){
  const {name,vertices}=tiles[id-1];
  ask(name+" · classify","Consider "+description+". Count the straight sides and then the lines of symmetry.",
    "syMirror",[id,0,0,0,0],[vertices.length,lines],"Start at one corner and trace the complete outline. Include inward corners. Test possible mirrors and then reveal them.",
    "The boundary has "+vertices.length+" sides. "+reason,"There "+(lines===1?"is 1 mirror line.":"are "+lines+" mirror lines."),"ordered");
}
classify(8,"a scalene triangle",0,"A reflection would need to exchange two sides of equal length. No pair is equal.");
classify(9,"an isosceles triangle with exactly two equal sides",1,"The line through the apex and the base midpoint exchanges the equal sides. The unequal base must stay in place.");
classify(10,"an equilateral triangle",3,"Each of its three vertices can be paired with the midpoint of the opposite side to define a mirror.");
classify(2,"a rectangle twice as wide as it is high",2,"The two midlines work. A diagonal swaps adjacent edges of different lengths.");
classify(4,"a rhombus whose diagonals have lengths 8 cm and 4 cm",2,"Each diagonal reflects the other two vertices onto one another. A further fold would need to exchange unequal diagonals.");
classify(3,"a square",4,"There are two diagonal mirrors and two mirrors joining opposite side midpoints.");
classify(6,"a convex kite with two different pairs of equal adjacent sides",1,"The mirror joins the two vertices where equal sides meet. The second diagonal cannot exchange the different pairs.");
classify(5,"a sloping parallelogram with unequal adjacent sides and no right angles",0,"The unequal side lengths rule out a rhombus and the angles rule out a rectangle. Neither diagonal nor midline is a mirror.");
classify(7,"an isosceles trapezium with unequal bases",1,"The perpendicular bisector of both bases pairs the two legs. The bases cannot be exchanged.");
classify(20,"a cross made from five equal squares, one central and one attached to each side",4,"Each of four arms has an end and two exposed side edges. Two midlines and two diagonal lines pair the arms.");
classify(21,"two identical horizontal rectangles joined along part of a long edge, with the upper one shifted right by half its length",0,"Each of the two inward steps contributes corners. A mirror across either midline would put a step on the wrong side, and a diagonal cannot exchange the unequal edge lengths.");
function regular(id:number){
  const n=tiles[id-1].vertices.length;
  ask(tiles[id-1].name+" · vertex pairs","In a regular "+n+"-sided polygon, how many mirrors pass through two vertices, and how many pass through just one vertex? Give the counts in that order.",
    "syMirror",[id,90,0,0,0],[n%2?0:n/2,n%2?n:0],"Decide whether a vertex has another vertex directly opposite it.",
    n%2?"There are no opposite vertex pairs. Each mirror joins a vertex to the midpoint of its opposite side.":"Opposite vertices come in "+n/2+" pairs. Each pair gives one mirror. The other mirrors join opposite side midpoints.",
    n%2?"The counts are 0 and "+n+".":"The counts are "+n/2+" and 0. There are "+n+" mirrors in total.","ordered");
}
[11,12,13,14,15,16].forEach(regular);

section("Unfold a punch",mirrors,9,[38,41,43,47,49],"Work backwards through the folds. A centre on a fold stays fixed, so count distinct positions only. The square sheet runs from −4 to 4 on each axis.",
  ["A fold through a centre","A hole centred at (0, 2) stays in place when reflected in the vertical axis. Reflection across the horizontal axis adds (0, −2). Two folds have produced only two distinct centres."]);
function cut(id:number,x:number,y:number,correct:string,choices:string[],first:string,last:string){
  const folds=["the vertical axis","the horizontal axis","the vertical and then the horizontal axis","the line y = x, then the vertical axis and finally the horizontal axis"][id-1];
  ask("Unfold · pattern "+(cards.length-37),"A punch is centred at ("+x+", "+y+"). Unfold by reflecting in "+folds+". Select all listed centres present on the open sheet, including the original if listed.",
    "syFold",[x,y,id,0],correct,"Each time, reflect all the centres you have so far. The line y = x exchanges coordinates.",first,last,choices);
}
cut(1,3,1,"(3, 1)|(-3, 1)",["(3, 1)","(1, 3)","(-3, 1)","(3, -1)"],
  "The vertical fold changes the sign of x only.","The two centres are (3, 1) and (−3, 1).");
cut(2,1,2,"(1, 2)|(1, -2)",["(-1, 2)","(1, 2)","(1, -2)","(-1, -2)"],
  "The horizontal fold changes the sign of y only.","The two centres are (1, 2) and (1, −2).");
cut(3,2,3,"(-2, 3)|(2, -3)|(-2, -3)",["(-2, 3)","(2, -3)","(3, 2)","(-2, -3)"],
  "The first fold adds (−2, 3). The second adds (2, −3) and (−2, −3).","Three of the listed points occur. No fold swaps the coordinates.");
cut(3,0,3,"(0, 3)|(0, -3)",["(0, 3)","(3, 0)","(-3, 0)","(0, -3)"],
  "The first fold fixes the centre since x = 0.","The second fold adds just (0, −3).");
cut(4,2,2,"(2, 2)|(-2, -2)|(-2, 2)",["(2, 2)","(-2, -2)","(2, 0)","(-2, 2)"],
  "Exchanging two equal coordinates has no effect. The two axes then give all four sign combinations.",
  "Both coordinate magnitudes remain 2. Only (2, 0) fails the test.");
cut(4,3,1,"(-1, 3)|(3, -1)|(-3, -1)",["(-1, 3)","(3, -1)","(-3, -1)","(1, 1)"],
  "The diagonal adds (1, 3). Both axes then produce all sign choices for both orders.",
  "There are eight centres. The magnitudes must be 1 and 3, so (1, 1) is excluded.");
function countPunch(x:number,y:number,mode:number,n:number,onAxis:number,explain:string){
  const folds=mode===1?"in the vertical axis":mode===3?"in the vertical axis and then the horizontal axis":"in y = x, then in the vertical and horizontal axes in order";
  ask("Count centres · "+(cards.length-43),"Start at ("+x+", "+y+"). Unfold "+folds+". Give the total number of distinct centres, then the number on at least one coordinate axis.",
    "syFold",[x,y,mode,0],[n,onAxis],"A centre at the origin is counted only once. Open the sheet after predicting.",
    explain,"There are "+n+" distinct centres, with "+onAxis+" on the axes.","ordered");
}
countPunch(2,0,1,2,2,"The image is (−2, 0). Both centres lie on the horizontal axis.");
countPunch(1,3,3,4,0,"Changing the signs of 1 and 3 independently gives four centres. Neither coordinate can become zero.");
countPunch(0,0,3,1,1,"Every reflection fixes the origin, which belongs to both axes.");
countPunch(3,0,4,4,4,"The diagonal adds (0, 3). The axis reflections add (−3, 0) and (0, −3).");
countPunch(1,1,4,4,0,"The diagonal fixes (1, 1). The coordinate axes then generate the four sign choices.");
countPunch(3,2,4,8,0,"The diagonal gives a second ordering. Each ordering gives four sign choices. There are no fixed centres on the folds.");

section("Look for a counterexample",mirrors,3,[50,51],"A statement about every shape fails if just one valid example breaks it.",
  ["Area test","A diagonal cuts a non-square rectangle into two equal areas. The diagonal is still not a mirror. Equal area is only one of the checks."]);
ask("Optional · challenge a claim","A designer says that a polygon with all sides equal must have as many mirrors as sides. Which examples disprove the claim? Select all that apply.",
  "syMirror",[4,90,0,0,0],"Non-square rhombus|Cross made of five equal squares","A counterexample must have all sides equal and fewer mirrors than sides. Count the exposed unit edges of the cross.",
  "A non-square rhombus has four equal sides but only two mirrors. The equal-armed cross has twelve equal edges and four mirrors.",
  "The square has four mirrors. A scalene triangle does not meet the condition.",
  ["Square","Non-square rhombus","Scalene triangle","Cross made of five equal squares"]);
ask("An arrow sign","A right-pointing arrow with a centred shaft and symmetric arrowhead has a horizontal mirror. Give the number of vertical mirrors, then the total number of mirrors.",
  "syMirror",[19,90,0,1,0],[0,1],"The point and the flat tail cannot exchange places.",
  "A vertical reflection reverses the arrow, so no vertical line works.","Only the horizontal line through the centre works. The counts are 0 and 1.","ordered");

section("Find the first matching turn",mirrors,5,[52,53,58],"Rotate about the centre without flipping. The order counts matches in one full turn, counting 360° but not the starting position at 0°.",
  ["Order from a dial","A dial has five equally spaced identical marks. The first match is 360° ÷ 5 = 72°. It matches at 72°, 144°, 216°, 288° and 360°, so its order is 5."]);
ask("Track a rectangle","Turn a non-square rectangle about its centre. Give the first positive matching angle in degrees and the order of rotational symmetry.",
  "sySpin",[2,90,0],[180,2],"At 90° the long sides go where the short ones were.",
  "A half-turn exchanges each pair of opposite sides and is the first match.","The matches are 180° and 360°, giving order 2.","ordered");
ask("Square dial","A plain square rotates about its centre. List all matching angles strictly between 0° and 360° in any order, in degrees.",
  "sySpin",[3,45,0],[90,180,270],"Count quarter-turns. Here the endpoints of the interval are excluded.",
  "A square has order 4, so a step is 90°.","The allowed matches are 90°, 180° and 270°. The full turn is excluded here.");
function track(id:number,description:string,order:number,why:string){
  const angle=360/order;
  ask(tiles[id-1].name+" · first return","Rotate "+description+" about its centre. Give the smallest positive matching angle in degrees and then the order.",
    "sySpin",[id,45,0],[angle,order],"Ignore the starting angle. Check the outline between predicted matches too.",
    why,"The first match is "+angle+"°. The order is 360 ÷ "+angle+" = "+order+".","ordered");
}
track(1,"the gallery entrance with one centred roof peak",1,"Any smaller turn moves its unique peak to a different position.");
track(4,"a non-square rhombus",2,"A half-turn exchanges opposite vertices. A quarter-turn would exchange unequal diagonals.");
track(5,"a non-rectangular parallelogram with unequal adjacent sides",2,"Its diagonals bisect each other, so a half-turn pairs opposite vertices. Adjacent sides are unequal.");
track(6,"a kite with a long pair and a short pair of sides",1,"A full turn is needed to return the junction of the longer sides to itself.");
track(7,"an isosceles trapezium with unequal bases",1,"The two parallel sides differ in length. A half-turn cannot exchange them.");
track(8,"a scalene triangle",1,"Each side has a unique length. No non-trivial turn can permute all three sides.");
track(9,"an isosceles triangle with exactly two equal sides",1,"Its unequal side must return to its original position. The vertical fold is not a rotation.");
track(10,"an equilateral triangle",3,"Each vertex moves to the next vertex after a third of a turn.");

section("Compare rotations and reflections",polygons,6,[62,67,68,71],"Count mirror lines independently of rotations. A pattern may repeat after a turn even when a reflection reverses its handedness.",
  ["A three-arm rotor","Three identical bent arms spaced by 120° return to the same places at 120°, 240° and 360°. A mirror reverses each bend. The rotor has order 3 and no mirror line."]);
function regularTurn(id:number){
  const n=tiles[id-1].vertices.length,step=360/n;
  ask(tiles[id-1].name+" · two returns","Starting from zero, turn a regular "+n+"-gon about its centre. Give the first and second positive matching angles in degrees.",
    "sySpin",[id,0,0],[step,step*2],"Every vertex moves to the next at the first match.",
    "The angle from one vertex to the next at the centre is 360° ÷ "+n+" = "+step+"°.",
    "The second matching turn is twice this angle, "+step*2+"°.","ordered");
}
[11,12,13,14,15,16].forEach(regularTurn);
track(17,"a pinwheel with three identical equally spaced bent blades",3,"The next blade takes the previous blade’s place after a third of a turn. Their bends all face the same way.");
track(18,"a pinwheel with four identical equally spaced bent blades",4,"Each quarter-turn puts a blade exactly on its neighbour, including the bend.");
track(19,"a single right-pointing arrow",1,"The arrow has a unique tip. A half-turn makes it point left.");
track(20,"a cross made from five equal squares with four equal arms",4,"After a quarter-turn every arm occupies the next arm’s place. At 45° the edges fail to match.");
track(21,"two horizontal rectangles of the same size, the upper one shifted right by half its length and sharing part of a long edge with the lower one",2,"A half-turn exchanges the two rectangles, including the two steps. A quarter-turn would put the long edges upright.");
ask("Find a missing order","An unmarked regular polygon first matches after 40°. Give its order of rotation and then its number of mirror lines.",
  "sySpin",[14,40,0],[9,9],"Divide a full turn by 40.",
  "There are 360 ÷ 40 = 9 returns. The shape is a regular nonagon.","Each vertex lies on its own mirror. There are nine mirrors.","ordered");
ask("A skipped return","A regular hexagon turns through 240°. How many first-return steps has it made, and how many more are needed to finish a complete turn?",
  "sySpin",[12,240,0],[4,2],"The first match is one sixth of a full turn.",
  "A step is 60°, so 240° is four steps.","The remaining 120° consists of two more steps.","ordered");

section("Decide which claims hold",mirrors,4,[75,77,81],"Test a general claim on contrasting examples. Keep the positions occupied by the whole shape in view.",
  ["A half-turn without a mirror","A sloping parallelogram with unequal sides and no right angle returns after 180°. None of its mirror tests work. Order 2 does not force two mirror lines."]);
ask("Exactly order two","Which outlines have rotational symmetry of order exactly 2? Select all that apply.",
  "sySpin",[5,180,0],"Non-square rectangle|Non-square rhombus|Sloping parallelogram with unequal sides","Distinguish matching at 180° from first matching at 180°.",
  "Each of the three non-square shapes listed matches first at 180°.","The square also matches at 180° but first returns at 90°, so it has order 4.",
  ["Non-square rectangle","Square","Non-square rhombus","Sloping parallelogram with unequal sides"]);
ask("Optional · combining turns","A pattern matches after a 120° turn and also after a 180° turn about the same centre. Which turns must also match? Select all that apply.",
  "sySpin",[12,120,0],"60°|240°|300°","Combining matching turns, including reversing one, still gives a match.",
  "The difference is 180° − 120° = 60°. Two 120° turns give 240°, and the sum is 300°.",
  "A regular hexagon has all those matches but fails at 90°, so a 90° match is not guaranteed.",
  ["60°","90°","240°","300°"]);
ask("A single mirror","Which shapes have exactly one mirror line? Select all that apply.",
  "syMirror",[7,90,0,1,0],"Kite with two unequal pairs|Isosceles trapezium with unequal bases","Try a line through the special vertices or the midpoints of parallel sides.",
  "The kite and isosceles trapezium each have one line of symmetry.",
  "The equilateral triangle has three. A scalene triangle has none.",
  ["Kite with two unequal pairs","Equilateral triangle","Scalene triangle","Isosceles trapezium with unequal bases"]);
ask("Round frame","Which statements are true for an unmarked circle? Select all that apply.",
  "circleLines",[3,60],"Every diameter lies on a mirror line|Every angle about its centre gives a match","Imagine turning a circular frame with no labels or other markings.",
  "Any line through the centre pairs every point with another point on the circle or with itself.",
  "A rotation through any angle about the centre also preserves the circle. There is no smallest positive matching angle.",
  ["Every diameter lies on a mirror line","Every angle about its centre gives a match","There are exactly 360 mirrors","The smallest positive matching angle is 1°"]);
ask("Order three without mirrors","Which changes preserve a three-blade pinwheel whose identical blades are equally spaced and all bend clockwise? Select all that apply.",
  "sySpin",[17,60,0],"Turn 120°|Turn 240°","A reflection reverses the bend of each blade.",
  "The first return is 360° ÷ 3 = 120°. The next one is 240°.",
  "A 60° turn does not align the blades. A reflection would reverse their handedness.",
  ["Turn 60°","Turn 120°","Turn 240°","Reflect vertically"]);
ask("Optional · a painted square","A square has two opposite corners marked with identical dots. The other corners are unmarked. Which symmetries remain? Select all that apply.",
  "syBadge",[90,0,1],"Half-turn|Both diagonal mirrors","Overlay the marked square. Compare its dots as well as its edges.",
  "A half-turn swaps the dots. One diagonal mirror fixes both dots and the other exchanges them.",
  "A quarter-turn or a fold through opposite side midpoints moves the dots onto unmarked corners.",
  ["Quarter-turn","Half-turn","Both diagonal mirrors","Both midline mirrors"]);
ask("A badge with steps","A badge is the stepped strip of two identical horizontal rectangles, with the top rectangle shifted half its length to the right. Enter the number of mirror lines, then its rotational order.",
  "sySpin",[21,90,0],[0,2],"Track both inward corners. Test a reflection separately from a turn.",
  "No reflection pairs all the corners. The inward steps are exchanged by a half-turn.",
  "There are zero mirror lines but two matching turns, 180° and 360°.","ordered");

section("Independent check",mirrors,5,[82,83,84],"Test a fold, count the centres and interpret a turn.");
ask("Exit · a regular octagon","A regular octagon has one vertex at the top. How many mirror lines pass through opposite side midpoints, and what is its rotational order?",
  "syMirror",[13,0,0,0,0],[4,8],"Count pairs of opposite sides. Each turn to the next vertex is a match.",
  "Eight side midpoints form four opposite pairs, giving four such mirrors.",
  "A full turn has eight matching positions, so the order is 8.","ordered");
ask("Exit · paper and axes","A punch at (0, 2) is reflected in y = x, then all available centres are reflected in each coordinate axis in turn. Give the number of distinct centres and the distance between the leftmost and rightmost in grid units.",
  "syFold",[0,2,4,0],[4,4],"The diagonal reflection gives (2, 0). Sketch both axis reflections.",
  "The centres are (0, 2), (2, 0), (0, −2) and (−2, 0).",
  "There are four. The extreme x-values differ by 2 − (−2) = 4.","ordered");
ask("Exit · first return","A rotor with four identical equally spaced bent blades has no mirror line. Enter the first positive matching turn in degrees and the number of matching turns strictly between 0° and 360°.",
  "sySpin",[18,0,0],[90,3],"Divide by four, then omit the complete turn.",
  "The first match is 360° ÷ 4 = 90°.","The interior angles are 90°, 180° and 270°, giving three matches.","ordered");

export const planeSymmetryDeck=assemble(course[106],groups,cards,{model:"syMirror",seed:[1,90,0,0,0]},{
  hook:"A pinwheel can match itself after a turn. Why might every mirror fail?",
  objective:"Test reflections, unfold a pattern and determine the order of rotational symmetry of a plane figure.",
  success:"I can justify a mirror using the entire boundary and find the order from the first positive return.",
  codes:"C4.5 / E4.5 · C4.1 / E4.1 · E4.5 preview at Q3",
  homework:"Draw a non-square rectangle, a kite and a regular hexagon. Mark all their mirrors and write their first matching angles. Make an order-two pattern without a mirror. Explain why one proposed fold fails.",
  examples,notes:[
    ["Reflection","Points on the mirror stay fixed. Each other point and its image lie at equal perpendicular distances on opposite sides. All marks on the figure must match."],
    ["Regular polygons","A regular n-gon has n mirrors and rotational order n. The first match is ~360^\\circ/n~. For an even n, half the mirrors pass through opposite vertices."],
    ["Unfolding","Reflect every centre found so far. Keep only distinct positions. Points on a crease can reduce the final count."],
    ["Rotation","Count returns after zero up to and including 360°. Order 1 means only a full turn works. Reflection and rotation are separate tests."],
    ["Circle","Every line through the centre of a circle is a mirror. Every angle gives a rotation onto itself. A mark may reduce both symmetries."]
  ]
});
