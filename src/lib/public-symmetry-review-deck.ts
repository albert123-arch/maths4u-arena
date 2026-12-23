import {assemble,course,type Model} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<Model>();
const plane="geometry-plane-symmetry",solid="geometry-solid-symmetry",angles="geometry-circle-angle-theorems",
  core="geometry-circle-core-theorems",chord="geometry-circle-chords-tangents",right="trigonometry-pythagoras";

section("Core · lines and turns",plane,5,[1,3,4],"A reflection reverses a figure. A rotation turns it without flipping. Compare every edge or mark, including the inside of a design.",
  ["Rotated tile","A plain regular hexagon first returns after 60°. A single coloured vertex would have to return to its own position, so the marked tile would first return after 360°."]);
ask("Two triangles","Give the numbers of mirror lines for a scalene triangle and for a triangle with exactly two sides equal, respectively.",
  "syMirror",[8,90,0,0,0],[0,1],"Switch between outlines 8 and 9. A mirror must exchange equal sides.",
  "All three scalene sides differ, so no exchange works.",
  "For exactly two equal sides, the apex-to-midpoint line is the unique mirror.","ordered");
ask("Two diagonals","Consider a non-square rhombus and a non-square rectangle. For each, count the diagonals that are mirror lines. Give the rhombus count first.",
  "syMirror",[4,90,0,1,0],[2,0],"A diagonal mirror must exchange the two adjacent sides at a corner.",
  "Both rhombus diagonals work because each bisects its opposite angles.",
  "The unequal adjacent sides of the rectangle cannot be exchanged, so neither diagonal works.","ordered");
ask("A five-sided seal","An unmarked regular pentagon turns through a complete revolution. Give the angle of its third match, then the total number of matches excluding 0° but including 360°.",
  "sySpin",[11,72,0],[216,5],"First find one fifth of a full turn.",
  "The step is 72°, so the third match is 216°.",
  "Five steps complete the full turn. There are five matches.","ordered");
ask("Contrasting outlines","A centred arrow points right. A second figure is a regular hexagon. Give their rotational orders, arrow first.",
  "sySpin",[19,180,0],[1,6],"Look at the arrowhead. For the hexagon, track any edge.",
  "Only 360° restores the arrow, so its order is 1.",
  "The hexagon repeats every 60°, giving order 6.","ordered");

section("Extended · fix a direction",solid,4,[5,6],"When the object is solid, specify the axis for a rotation and the plane for a reflection.",
  ["Which square?","A cube can turn 90° around a face-centre axis. About a body diagonal, it takes 120° to move each of the three edges at a corner into the next edge’s position."]);
ask("An end and an edge","A cube is turned about an axis joining opposite face centres and then about one joining opposite parallel edge midpoints. Give the two orders in sequence.",
  "ssRotate",[3,4,90,28,1],[4,2],"Compare Axis 1 and Axis 4. Move the solid, not just the camera.",
  "The face-centre axis lets a square rotate by quarter-turns, giving order 4.",
  "The edge-midpoint axis exchanges ends of the fixed edge after a half-turn, giving order 2.","ordered");
ask("Prism and roof","Count the mirror planes of a right prism with equilateral triangular ends, then those of a right square pyramid.",
  "ssPlane",[4,1,0,23,1],[4,4],"The prism can exchange its ends. The pyramid must keep its apex fixed.",
  "The prism has three planes along the length and one between its ends.",
  "The square pyramid has one through its apex for each of the four base mirrors. Both totals are 4.","ordered");

section("Extended · symmetry of a circle",chord,5,[7,8,10],"Check whether a line joins two points of the circle or just touches it. Add radii to create triangles with a reason for each equality.",
  ["A perpendicular bisector","A chord has length 14 cm. Its perpendicular bisector contains the centre, splitting the chord into two 7 cm parts. That line also exchanges the endpoints by reflection."]);
ask("A reflected arc","Radii OA and OB enclose a smaller angle of 98°. The mirror through O and the midpoint of chord AB bisects that angle. Give each half-angle, then the angle standing on the same minor arc at C on the major arc, in degrees.",
  "caArc",[49,180,0,0,1],[49,49],"Use the mirror at O, then compare the central and rim angles.",
  "The mirror halves 98° to 49°.",
  "The angle ACB also measures half the central angle, giving 49°.","ordered");
ask("Parallel chords","Equal parallel chords of a circle lie on opposite sides of its centre. The gap between them is 18 cm. Give the two perpendicular distances to the centre in cm.",
  "csChord",[15,9,9,1,0],[9,9],"Symmetry divides the gap equally.",
  "Equal chords are equidistant from O.",
  "As the centre lies between them, the two distances add to 18 cm. Each is 9 cm.","ordered");
ask("Centre to a chord","A perpendicular from O to the 32 cm chord AB meets it at M. Give AM in cm, then the angle OMB in degrees. AB is not a diameter.",
  "csChord",[20,12,0,0,1],[16,90],"What does the perpendicular from the centre do to a chord?",
  "M is the midpoint, so AM = 32 ÷ 2 = 16 cm.",
  "OM is perpendicular to MB, giving 90°.","ordered");
ask("Tangent perimeter","Tangents PA and PB touch a circle of radius 9 cm. If PA = 13 cm, give PB and then the perimeter of OAPB, both in cm.",
  "csTangent",[9,13,1,1],[13,44],"The two tangents are equal and the other two edges are radii.",
  "PB equals PA, so each tangent is 13 cm.","The perimeter is 9 + 13 + 13 + 9 = 44 cm.","ordered");

section("Core · take a right angle",core,3,[11,12],"Locate the point where a radius meets a tangent or the point where a diameter subtends an angle.",
  ["Check the notation","If PT touches at T, the angle OTP has T as its vertex. It is a right angle. The angle OPT has a different vertex."]);
ask("A contact angle","Line PT is tangent at T and angle OPT = 41°. Give angle OTP and then angle POT, in degrees.",
  "circleAtP",[41,0],[90,49],"Take the radius–tangent right angle first.",
  "Angle OTP is 90°. Angles POT and OPT have sum 90°.",
  "So POT = 90° − 41° = 49°.","ordered");
ask("A chord across the centre","The chord AB passes through the centre. C is another point on the circle with angle CAB = 55°. Give angles ABC and ACB in degrees.",
  "circleSemi",[110,0],[35,90],"A chord through the centre is a diameter.",
  "Angle ACB is 90° because it stands on a diameter.",
  "ABC measures 180° − 90° − 55° = 35°. Report 35°, then 90°.","ordered");

section("Extended · name the arc",angles,6,[13,15,17],"Before doubling or halving an angle, identify its arc. Opposite segments intercept complementary parts of a whole circle.",
  ["Which direction?","A smaller central angle of 122° leaves a reflex angle of 238°. The angles at the rim are therefore 61° and 119°, depending on the segment."]);
ask("Same side","Points C and D lie on the major arc AB. Angle ACB is 48°. Give angle ADB and then the smaller central angle AOB in degrees.",
  "caArc",[48,186,0,1,0],[48,96],"Both points see arc AB from the same segment.",
  "The angle at D equals 48°.",
  "The central angle on the same arc is twice 48°, giving 96°.","ordered");
ask("Opposite sides","C is on the major arc AB and D is on the minor arc AB. Angle ADB is 143°. Find angle ACB and the smaller central angle AOB in degrees.",
  "caArc",[37,181,1,1,0],[37,74],"The two rim angles stand on opposite arcs.",
  "Angle ACB is 180° − 143° = 37°.",
  "Double 37° to find the smaller central angle, 74°.","ordered");
ask("Two opposite corners","Cyclic ABCD has interior angles of 86° at C and 111° at D. Give angles A and B in degrees.",
  "caCyclic",[94,69,0,0],[94,69],"For each requested corner skip one vertex to find its partner.",
  "Angle A is 180° − 86° = 94°.",
  "Angle B is 180° − 111° = 69°.","ordered");
ask("A ray at contact","AT is tangent at A. The acute angle TAB is 47°. C is on the major arc AB. Give ACB and OAB in degrees.",
  "caAlternate",[47,5,1,0],[47,43],"Use the alternate segment and the right angle at contact.",
  "Angle ACB equals the 47° tangent–chord angle.",
  "Angle OAB is the rest of the right angle OAT, so it is 43°.","ordered");
ask("Turn at the centre","The smaller central angle AOB is 146°. Give the angle standing on chord AB from the minor arc and then from the major arc.",
  "caArc",[73,172,1,1,1],[107,73],"For a point on the minor arc use the reflex turn.",
  "The reflex angle is 214°, so the first angle is 107°.",
  "Half of 146° gives the other angle, 73°.","ordered");

section("Sort the evidence",plane,4,[18,20,21],"Ask which change preserves every feature. A mark can break a symmetry that the outline alone would have.",
  ["One decorated corner","A square with exactly one marked corner has only the diagonal mirror through that corner. Any smaller turn moves the mark to a new corner."]);
ask("Separate the tests","For a non-square rectangle, give the number of midlines that are mirrors and then the number of matching rotations strictly between 0° and 360°.",
  "syMirror",[2,45,0,0,0],[2,1],"Count the horizontal and vertical midlines. Exclude a full turn here.",
  "Both midlines work as mirrors.",
  "Only 180° is a matching rotation in the open interval.","ordered");
ask("Recover an order","An emblem first returns to its original appearance after 72°. Give its rotational order and the last matching angle before a complete turn, in degrees.",
  "sySpin",[11,72,0],[5,288],"Divide 360 by the first matching angle, then stop one step short.",
  "The order is 360 ÷ 72 = 5.",
  "The fourth return occurs at 4 × 72° = 288°.","ordered");
ask("Stamp A","A square five-by-five grid has its four corner cells and its central cell filled. Give the number of mirror lines and then the rotational order.",
  "syStamp",[1,3,0],[4,4],"Check the two midlines and the two diagonals.",
  "All four mirrors preserve the marked corners and centre.",
  "Every quarter-turn also preserves them. The square border limits both counts to four.","ordered");
ask("Extended · one horizontal axis","A right circular cylinder is rotated around a horizontal diameter through its centre at half height. Select all listed angles that map it onto itself.",
  "ssRotate",[9,2,90,30,1],"180°|360°","Track where the two flat faces move.",
  "A half-turn exchanges the circular ends and the full turn restores them.",
  "At the other listed angles the ends are no longer horizontal.",["60°","90°","180°","360°"]);
ask("Exactly two mirrors","Select all outlines that have exactly two lines of symmetry.",
  "syMirror",[4,45,0,0,0],"Rectangle with unequal adjacent sides|Rhombus with unequal diagonals","The mirrors may run through vertices or side midpoints.",
  "The rectangle has its two midlines. The rhombus has its two diagonals.",
  "The square has four, and the isosceles trapezium with unequal bases has one.",
  ["Square","Rectangle with unequal adjacent sides","Rhombus with unequal diagonals","Isosceles trapezium with unequal bases"]);

section("Core · state the reason first",core,3,[23,24],"Say which two lines are perpendicular before using the angle sum of a triangle.",
  ["A ratio of 1 to 4","The two acute angles in a right triangle add to 90°. With ratio 1 to 4, one part is 18° and the other angle is 72°."]);
ask("Share a right angle","AB is a diameter. The angles CAB and CBA at the ends of the diameter are in the ratio 3 to 7, with C on the circle. Give the angles in order.",
  "circleSemi",[54,0],[27,63],"The angle at C is in a semicircle.",
  "The two requested angles total 90°, so one part is 9°.",
  "The angles measure 27° and 63°.","ordered");
ask("Read the larger angle","Line PT touches the circle at T. Angle TOP is 12° larger than angle OPT. Give angles TOP and OPT in degrees.",
  "circleTangent",[51,1],[51,39],"Remove the difference and halve the remaining total.",
  "Since OTP is 90°, the other two total 90°. The smaller angle is (90° − 12°) ÷ 2 = 39°.",
  "The larger is 51°. Return 51° then 39°.","ordered");

section("Extended · connect the theorems",angles,4,[25,28],"Use central and rim angles on a common arc. When lengths appear, look for a perpendicular bisector or a pair of equal tangents.",
  ["An algebra check","If opposite angles in a cyclic quadrilateral are ~2x^\\circ~ and ~(x+21)^\\circ~, their sum gives ~3x+21=180~. With x = 53 they measure 106° and 74°."]);
ask("Opposites with a variable","In cyclic ABCD, angle A is ~(x+12)^\\circ~ and angle C is ~2x^\\circ~. Give x then the size of angle C in degrees.",
  "caCyclic",[68,98,0,0],[56,112],"Angles A and C are opposite.",
  "Solve ~3x+12=180~ to get x = 56.",
  "Angle C is twice 56°, giving 112°.","ordered");
ask("Match the segment","C and D lie on the major arc AB. If angle ADB is 66°, give angle ACB and the reflex angle AOB in degrees.",
  "caArc",[66,185,0,1,0],[66,228],"The smaller turn is double the shared angle.",
  "Same-segment angles give ACB = 66°. The smaller angle at O is 132°.",
  "The remaining turn is 360° − 132° = 228°.","ordered");
ask("Opposite arcs in a ratio","Angles ACB and ADB in opposite segments are in the ratio 2 to 3. Give the smaller angle first, then the larger.",
  "caArc",[72,193,1,1,0],[72,108],"The two arcs make one full circle, so their rim angles add to 180°.",
  "Each part is 180° ÷ 5 = 36°.",
  "The angles are 72° and 108°.","ordered");
ask("At chord AB","AT is tangent at A with acute angle TAB. Angle OAB is 48° and C lies on the major arc AB. Give angles TAB and ACB.",
  "caAlternate",[42,18,1,0],[42,42],"Split angle OAT, then apply the alternate segment theorem.",
  "At contact 90° − 48° = 42°, so TAB is 42°.",
  "Angle ACB has the same measure, 42°.","ordered");
section("Extended · compare lengths",right,2,[30],"Use the half-chord in a right triangle, then return to the requested whole length.",
  ["Distance check","A 12 cm chord lies 8 cm from the centre. The radius is the hypotenuse of a triangle with legs 6 and 8, so the diameter is 20 cm."]);
ask("Compare two equal chords","Two equal chords each measure 30 cm and one is 20 cm from the centre of the same circle. Give the other chord’s distance from the centre, then its half-length, in cm.",
  "csChord",[25,20,20,1,1],[20,15],"Equal chords are equidistant from the centre.",
  "The other chord is also 20 cm from O.",
  "The perpendicular from O cuts it into lengths of 15 cm each.","ordered");
ask("Rebuild a diameter","A chord has length 42 cm. The distance of the chord from the centre is 20 cm. Give the radius and the diameter in cm.",
  "csChord",[29,20,0,0,0],[29,58],"Construct a right triangle with one leg equal to half of 42.",
  "The legs measure 21 and 20. The radius is ~\\sqrt{441+400}=29~ cm.",
  "Twice 29 gives 58 cm.","ordered");
ask("Two equal tangents","Tangents PA and PB from one point have lengths ~(3x+1)~ cm and ~(5x-9)~ cm. Give x and then their common length in cm.",
  "csTangent",[12,16,1,1],[5,16],"Equate the two expressions.",
  "From ~3x+1=5x-9~ we have ~2x=10~, so x = 5.",
  "The common length is 3 × 5 + 1 = 16 cm.","ordered");

section("Core · test the stamps",plane,6,[32,34,36,37],"The square boundary counts as part of each stamp. Use a five-by-five grid. Rows run from top to bottom and columns from left to right. All filled cells have the same colour.",
  ["How to disprove a mirror","A vertical reflection of row 2, column 1 lands in row 2, column 5. If one cell is filled and the other empty, this single mismatch rejects the line."]);
function stamp(id:number,description:string,answer:number[],reason:string){
  ask("Stamp "+"ABCDEFGH"[id-1],"In a square five-by-five grid, fill "+description+". Leave the other cells empty. Count the mirror lines, then give the rotational order.",
    "syStamp",[id,1,0],answer,"Try all four mirror tests. Look for the smallest positive matching turn and count 360°.",
    reason,"There are "+answer[0]+" working mirror lines. The first return is "+360/answer[1]+"°, giving order "+answer[1]+".","ordered");
}
stamp(2,"the middle row",[2,2],"The vertical and horizontal midlines work. A diagonal fold or quarter-turn would make a column instead of a row.");
stamp(3,"the top row and the middle column",[1,1],"A vertical mirror preserves this T. A turn through 180° takes the bar to the bottom and a quarter-turn takes it to a side.");
stamp(4,"the top and bottom rows and the diagonal from top right to bottom left",[0,2],"A half-turn exchanges the bars and preserves the diagonal. A midline changes the diagonal, and a diagonal mirror turns the bars into columns.");
stamp(5,"row 1 column 2 and row 5 column 3",[0,1],"The marks are at different distances from the centre. Each would have to remain fixed, but they share no mirror of the square.");
stamp(6,"cells (1, 2), (2, 5), (5, 4) and (4, 1) in row, column order",[0,4],"Each quarter-turn moves one mark onto the next. Every reflection reverses the arrangement. For example, the top mark has no partner in column 4 of its row.");
stamp(7,"only the top left and bottom right corners",[2,2],"Both diagonal mirrors preserve the pair. A half-turn exchanges the corners. A quarter-turn uses the other pair.");

section("Mixed · state and check a claim",core,5,[38,39,41],"Make a prediction first. Use the model to look for a counterexample and describe the relevant angle or symmetry.",
  ["Use the endpoints","If AB is a diameter, a point C on the rim makes angle ACB a right angle. Moving C changes the acute angles but preserves their sum of 90°."]);
ask("A moving point","AB is a diameter and C lies on the circle. Angle CAB changes from 24° to 49°. Give the initial angle ABC and the decrease in angle ABC, both in degrees.",
  "circleSemi",[48,0],[66,25],"Each time the two acute angles add to a right angle.",
  "ABC starts at 90° − 24° = 66° and ends at 90° − 49° = 41°.",
  "The decrease is 66° − 41° = 25°.","ordered");
ask("Extended · compare a third angle","AT is tangent at A. C is on the major arc AB. If ACB measures 33° and TAB is acute, give angle TAB followed by angle OAB in degrees.",
  "caAlternate",[33,-12,0,1],[33,57],"Use the alternate segment and the right angle between radius and tangent.",
  "The acute tangent–chord angle equals the angle at C, giving 33°.",
  "The remaining part of OAT is 90° − 33° = 57°.","ordered");
ask("A bent rotor","Three bent blades are identical and equally spaced at 120°. Each bends clockwise. Give the rotational order, then the number of mirror lines through the centre.",
  "sySpin",[17,120,0],[3,0],"Trace the bend of a single blade.",
  "The three matching turns are 120°, 240° and 360°.",
  "Any reflection would reverse the bends, so there are no mirror lines.","ordered");
ask("Stamp H","A five-by-five square stamp has all corner cells except the bottom right one filled, and no other marks. Select every transformation that maps it onto itself.",
  "syStamp",[8,4,1],"Mirror from top left to bottom right|Turn 360°","The unique empty corner must be fixed.",
  "The diagonal through the empty corner preserves it and exchanges two filled corners.",
  "A full turn also works. The other diagonal and a half-turn move the empty corner.",
  ["Mirror from top left to bottom right","Mirror from top right to bottom left","Turn 180°","Turn 360°"]);
ask("First and last","A regular decagon rotates about its centre. Give the first positive matching angle in degrees and the number of matching angles strictly between 0° and 360°.",
  "sySpin",[15,36,0],[36,9],"Take one tenth of a turn. Exclude the return at 360° from the second count.",
  "The step is 36°, and ten such steps make 360°.",
  "Only the first nine matching angles lie strictly inside the interval.","ordered");

section("Extended · defend a chain of reasons",angles,7,[43,45,47,48],"Label each deduction with a reason. For tangent pairs, check carefully which angle the line from the external point to the centre bisects.",
  ["From a central angle","Radii OA and OB enclose 140°. The two tangents meet at P. The two right angles at contact leave 180° for the central angle and APB. So APB = 40°."]);
ask("A cyclic exterior","ABCD is cyclic and AB is extended through B to E. Angle ADC = 102°. Give angle ABC then angle CBE in degrees.",
  "caCyclic",[80,78,1,0],[78,102],"First use opposite angles, then a straight line.",
  "ABC is opposite ADC, so ABC = 180° − 102° = 78°.",
  "CBE supplements 78°, giving 102°.","ordered");
ask("From the major arc","C lies on the major arc AB. The reflex angle AOB is 236°. Give the smaller AOB and then ACB in degrees.",
  "caArc",[62,186,0,0,1],[124,62],"C sees the shorter arc.",
  "The smaller turn at O is 360° − 236° = 124°.",
  "The corresponding rim angle is half of 124°, giving 62°.","ordered");
ask("From the other side","The smaller central angle AOB measures 124°. C lies on the major arc AB and D on the minor arc. Give angles ADB and ACB, in that order.",
  "caArc",[62,160,1,1,0],[118,62],"D sees the reflex angle. C sees the smaller one.",
  "The angle at D is half of 236°, giving 118°.",
  "The angle at C is half of 124°, giving 62°. The check is 118 + 62 = 180.","ordered");
ask("Link in the tangent","The acute angle TAB between tangent AT and chord AB is 62°. Give angle OAB and the smaller angle AOB in degrees.",
  "caAlternate",[62,8,1,1],[28,124],"The two base angles of OAB are equal.",
  "Subtract 62° from 90° to get OAB = 28°.",
  "Both radii are equal. The central angle is 180° − 2 × 28° = 124°.","ordered");
ask("Add the second tangent","PA and PB touch at A and B. The smaller central angle AOB is 124°. Give angle APB, then angle APO in degrees.",
  "csAngle",[56,1,1],[56,28],"Subtract both right angles and the central angle from 360°.",
  "APB is 360° − 180° − 124° = 56°.",
  "By symmetry OP bisects the angle, so APO = 28°.","ordered");
ask("Justify the final step","Tangents PA and PB are drawn from P to the circle with centre O. Which statements justify that OP is the perpendicular bisector of AB? Select all that apply.",
  "csTangent",[10,14,1,1],"OA and OB are radii of equal length|PA and PB are equal tangents|Two distinct points equidistant from A and B determine the bisector","Locate two different points on the perpendicular bisector.",
  "The centre O is equidistant from A and B, as is P by equality of tangents.",
  "The line through those two points is the perpendicular bisector. The chord need not be a diameter.",
  ["OA and OB are radii of equal length","PA and PB are equal tangents","AB is a diameter","Two distinct points equidistant from A and B determine the bisector"]);
ask("Core · finish the rotation","A regular octagon starts at a match and turns through 135°. How many first-match steps has it completed? Give this number and the extra angle in degrees needed to complete the revolution.",
  "sySpin",[13,135,0],[3,225],"Find the smallest positive return for eight equal sides.",
  "A step is 45°. The 135° turn contains three steps.",
  "The angle remaining is 360° − 135° = 225°.","ordered");

section("Independent check",plane,6,[50,51,52],"Move from a flat design to a solid and finish with a circle angle.");
ask("Exit · a stamp with two opposite dots","A square grid has just its top left and bottom right cells filled. Give its first matching positive rotation in degrees and its number of diagonal mirrors.",
  "syStamp",[7,5,0],[180,2],"A quarter-turn takes the two dots to the other diagonal.",
  "A half-turn is the first match at 180°.",
  "One diagonal fixes the two marked cells. The other swaps them. Both are mirrors.","ordered");
ask("Exit · a roof in three dimensions","A regular pentagonal pyramid stands upright. Give its total number of mirror planes, then its first matching angle about the line from the base centre to the apex.",
  "ssRotate",[8,1,36,28,1],[5,72],"A vertical mirror must include the apex and a base mirror line.",
  "Five base mirrors give five planes. There is no horizontal mirror.",
  "Five equal turns complete a revolution, so the first return is at 72°.","ordered");
ask("Exit · opposite arcs","C and D are on different arcs AB. Angle ACB is 69°. Give the smaller angle AOB at the centre and then angle ADB.",
  "caArc",[69,182,1,1,0],[138,111],"Use one arc for the central angle and both arcs for the opposite pair.",
  "The angle at C is acute, so it sees the minor arc. Doubling gives 138° at O.",
  "The angle at D is supplementary to 69°, giving 111°.","ordered");

export const symmetryReviewDeck=assemble(course[110],groups,cards,{model:"syStamp",seed:[6,5,0]},{
  hook:"Can a design keep every quarter-turn of a square while losing every mirror?",
  objective:"Distinguish mirror and rotational symmetries, identify planes and axes, and justify circle facts in connected problems.",
  success:"I can produce a counterexample, count a turn only once and explain which line or arc gives each angle.",
  codes:"C4.5 / E4.5 · C4.1 / E4.1 · C4.6 / E4.6 · C4.7 / E4.7 · E4.8 · C6.1 / E6.1",
  homework:"Make two five-by-five stamps of order 2 with different numbers of mirror lines. Draw a circle on a diameter and justify the angle at a third point. For Extended, add tangents at the ends of a chord and explain why their lengths are equal.",
  examples,notes:[
    ["Core route","Use Q1–4, Q11–12, Q18–20, Q22–24, Q32–38, Q40–42 and Q49–50. Include the marked parts of a design in every symmetry test."],
    ["Turns","For finite order n, the first positive matching turn is ~360^\\circ/n~. Count the full turn for the order. A question about an open interval excludes its endpoints."],
    ["Solids","Name the axis. Compare horizontal and vertical mirrors separately. The cube has extra possibilities because its lengths agree."],
    ["Right angles","A diameter gives a right angle at the circumference. A radius meets a tangent at a right angle at the point of contact."],
    ["Extended","For chords, draw the perpendicular from the centre. For angles, name the matching arc. Equal tangent lengths use a common external point."]
  ]
});
