import {assemble,course,type Model} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<Model>();
const core="geometry-circle-core-theorems",rim="geometry-circle-angle-theorems",
  tangent="geometry-circle-chords-tangents",similar="geometry-similar-lengths";

section("Core · two reasons for a right angle",core,7,[1,2,5,8],"Name the angle before giving a reason. A diameter subtends 90° at a third point on the circle. At contact the radius is perpendicular to the tangent.",
  ["Correct the reason","AB is a diameter and C is another point on the circle. Angle ACB is 90° because it stands on the diameter AB. Equal radii alone would only justify an isosceles triangle."]);
ask("Check a claim","AB is a diameter of a circle with centre O. C is on the upper arc with angle CAB = 34°. A pupil says angle ACB is 68° because the angle at the centre is double. Which statements are true? Select all that apply.",
  "circleSemi",[68,0],"C is on the circle|Angle ACB is 90°|Angle ABC is 56°","Check whether the vertex C is the centre or a point on the rim.",
  "C is on the circumference. The angle ACB stands on the diameter AB, so it is 90°.",
  "Angle ABC is 180° − 90° − 34° = 56°. The proposed reason uses the wrong vertex.",
  ["C is on the circle","C is the centre","Angle ACB is 90°","Angle ABC is 56°"]);
ask("Move the rim point","AB is a diameter. C lies on the circle and angle CAB is 47°. Give angles ACB and ABC in degrees.",
  "circleSemi",[94,0],[90,43],"Identify the side opposite C.",
  "The diameter gives angle ACB = 90°.","The other acute angle is 90° − 47° = 43°.","ordered");
ask("An equal pair","AB is a diameter. C lies on the circle with AC = BC. Give angle CAB and then angle ABC in degrees.",
  "circleSemi",[90,1],[45,45],"The acute angles are equal.",
  "The angle in a semicircle is 90°, leaving 90° for the two equal angles.",
  "Each is 90° ÷ 2 = 45°.","ordered");
ask("Trace to the diameter","AB is a diameter and O is its midpoint. Angle ABC = 28° with C on the circle. Give angles CAB and OAC in degrees.",
  "circleSemi",[124,1],[62,62],"The rays AO and AB coincide.",
  "Angle ACB is 90°, so CAB is 90° − 28° = 62°.",
  "O is between A and B, so OAC is the same angle, 62°.","ordered");
ask("A radius meets a tangent","PT touches a circle with centre O at T. Angle TOP = 36°. Give angles OTP and OPT in degrees.",
  "circleTangent",[36,0],[90,54],"At which vertex does the tangent touch?",
  "The angle between radius OT and tangent PT is 90°.",
  "The remaining angle at P is 180° − 90° − 36° = 54°.","ordered");
ask("Read from outside","PT is tangent at T, O is the centre and angle OPT = 23°. Find angle TOP followed by angle OTP, in degrees.",
  "circleAtP",[23,0],[67,90],"Draw OT and mark the contact angle.",
  "At T the angle is 90°. The other acute angles sum to 90°.",
  "So TOP is 90° − 23° = 67°. The requested order is 67°, 90°.","ordered");
ask("A ratio in the right triangle","PT is tangent at T. The angles TOP and OPT are in the ratio 2 to 3. Give both angles in the stated order, in degrees.",
  "circleTangent",[36,1],[36,54],"Share the angle remaining after the radius–tangent right angle.",
  "Five equal parts make 90°, so one part is 18°.",
  "Two parts give 36° and three give 54°.","ordered");
ask("Inside the semicircle","AB is a diameter and C lies on the circle. Angle BAC = 32°. Join OC to the centre O. Give angles OCA and OCB in degrees.",
  "circleSemi",[64,1],[32,58],"OA = OC. Split the right angle at C.",
  "In isosceles triangle AOC, angle OCA equals OAC, which is 32°.",
  "The full angle ACB is 90°. Angle OCB is therefore 90° − 32° = 58°.","ordered");

section("Extended · two tangent triangles",tangent,4,[9,11],"PA and PB touch a circle at A and B. Joining P to the centre O creates two right triangles reflected in OP.",
  ["Recover an angle","If angle AOP is 62°, then APO is 28° in the right triangle. The tangents are a reflected pair, so APB is 56°."]);
ask("Name the equal parts","PA and PB are tangents from P. A and B are distinct and O is the centre. Which facts must hold? Select all that apply.",
  "csAngle",[58,1,1],"PA = PB|Angle OAP equals angle OBP|Angle APO equals angle OPB","Compare radii, hypotenuses and the two contact angles.",
  "The right triangles share OP and have equal radii. Hence PA equals PB and OP bisects the angle at P.",
  "Both contact angles are right angles. A radius need not equal a tangent.",
  ["PA = PB","PA = OA","Angle OAP equals angle OBP","Angle APO equals angle OPB"]);
ask("Bisect at P","Tangents PA and PB enclose 58°. Give angles APO and AOP in degrees.",
  "csAngle",[58,1,0],[29,61],"Halve the angle at P before using the right angle.",
  "Reflection symmetry gives angle APO = 29°.","Angle AOP is 90° − 29° = 61°.","ordered");
ask("From centre to outside","The smaller angle AOB between radii to the tangent contacts is 136°. Give angles AOP and APB in degrees.",
  "csAngle",[44,1,1],[68,44],"The mirror line OP halves the smaller angle at O.",
  "Angle AOP is 68°. Angle APO is 90° − 68° = 22°.",
  "Double 22° to obtain APB = 44°.","ordered");
ask("An isosceles pair","Tangents PA and PB meet at 82°. Give the base angles PAB and PBA in degrees.",
  "csAngle",[82,0,1],[49,49],"The two lengths from P to the contacts agree.",
  "Triangle PAB is isosceles, leaving 180° − 82° = 98° for the two base angles.",
  "Each angle is 49°.","ordered");

section("Core · a second look",core,2,[13],"Check the exact location of the angle before applying a theorem.",
  ["Read the vertex","If ST touches a circle at T, the right angle is OTS. The middle letter names the vertex."]);
ask("Locate the error","A tangent PT touches at T and angle TOP is 51°. A learner puts the right angle at P. Give the correct angles at P and T in degrees.",
  "circleTangent",[51,0],[39,90],"Only one of the two vertices is on the circle.",
  "The radius is perpendicular to the tangent at T, giving 90° there.",
  "The angle at P is 90° − 51° = 39°. Give 39°, then 90°.","ordered");

section("Extended · follow the intercepted arc",rim,9,[14,16,18,22,26],"For the same arc AB the angle at O is twice the angle at the rim. Always use the arc that excludes the vertex at the rim.",
  ["Two possible central angles","The smaller angle AOB is 100°. A point C on the major arc gives ACB = 50°. A point D on the minor arc sees the other 260° arc and gives ADB = 130°."]);
ask("Two observers","The smaller angle AOB is 124°. C and D are on the major arc AB. Give angles ACB and ADB in degrees.",
  "caArc",[62,178,0,1,1],[62,62],"Both observers see the same minor arc.",
  "The first angle at the rim is 124° ÷ 2 = 62°.",
  "In the same segment, the other angle is also 62°.","ordered");
ask("Similar central triangles","Two circles have equal smaller central angles of 112°. The radii of the first and second circles are 6 cm and 9 cm. Give the angle on each major arc in degrees, then the scale factor for corresponding chords from the first to the second.",
  "caArc",[56,185,0,0,1],[56,56,1.5],"Halve the central angle. The two isosceles triangles made by the radii are similar.",
  "Both circumference angles are 112° ÷ 2 = 56°. Equal included angles and proportional radii give similar central triangles.",
  "The length scale factor is 9 ÷ 6 = 1.5.","ordered");
ask("The other segment","C and D stand on opposite arcs of chord AB. Angle ACB = 42°. Which facts follow? Select all that apply.",
  "caArc",[42,195,1,1,0],"Angle ADB is 138°|The intercepted arcs total 360°","The two angles see the two different arcs.",
  "C sees an arc of 84°. D sees 360° − 84° = 276°.",
  "The angle ADB is 276° ÷ 2 = 138°. The arcs together form the full circle.",
  ["Angle ADB is 42°","Angle ADB is 138°","The intercepted arcs total 360°","The smaller central angle is 138°"]);
ask("Use the reflex angle","The reflex angle AOB is 252°. Point C lies on the major arc AB and D on the minor arc. Give ACB and ADB in degrees.",
  "caArc",[54,172,1,1,1],[54,126],"The reflex angle corresponds to D, which is on the shorter arc.",
  "The smaller turn at O is 360° − 252° = 108°. C sees half of 108°, giving 54°.",
  "D sees half of 252°, giving 126°.","ordered");
ask("Repair the solution","C and D are distinct points on the major arc AB. A learner says angle ADB is twice ACB because both use chord AB. Select the valid corrections.",
  "caArc",[49,180,0,1,1],"The two rim angles are equal|The central angle on that arc is twice ACB","Look at the position of each vertex.",
  "The same-segment theorem gives equal angles at C and D.",
  "The doubling rule compares the central angle with a rim angle standing on the same arc.",
  ["The two rim angles are equal","The central angle on that arc is twice ACB","The two rim angles must add to 180°","D is the centre"]);
function arcChallenge(a:number,opposite:boolean,given:"minor"|"rim"|"reflex"){
  const info=given==="minor"?"The smaller central angle AOB is "+2*a+"°.":given==="reflex"?"The reflex angle AOB is "+(360-2*a)+"°.":"Angle ACB is "+a+"°.";
  const request=given==="rim"?"the smaller central angle AOB":"angle ACB";
  ask("Arc decision · "+(cards.length+1),info+" C is on the major arc AB. D is on the "+(opposite?"minor":"major")+" arc AB. Give "+request+" and then angle ADB in degrees.",
    "caArc",[a,180,+opposite,1,0],[given==="rim"?2*a:a,opposite?180-a:a],"Match each vertex to the arc not containing it.",
    (given==="reflex"?"Subtract the reflex angle from 360°. ":"")+"The minor arc gives a central angle of "+2*a+"° and an angle at C of "+a+"°.",
    opposite?"D sees the other arc, so ADB = 180° − "+a+"° = "+(180-a)+"°.":"D is in the same segment as C, so ADB is also "+a+"°.","ordered");
}
arcChallenge(28,false,"minor");
arcChallenge(37,true,"minor");
arcChallenge(53,false,"rim");
arcChallenge(63,true,"rim");
arcChallenge(71,false,"reflex");
arcChallenge(33,true,"reflex");
arcChallenge(46,true,"minor");
arcChallenge(72,true,"reflex");

section("Extended · opposite angles",rim,8,[27,29,31,34],"A cyclic quadrilateral has four vertices on one circle. Its opposite angles add to 180°. Check that the letters are in order before pairing them.",
  ["Why 180°?","In cyclic ABCD, angles BAD and BCD stand on opposite arcs joining B and D. The arcs make 360° together, so the two angles total half of 360°, or 180°."]);
ask("Name the opposite pairs","A, B, C and D lie in order around a circle. Select the pairs that must each total 180°.",
  "caCyclic",[73,96,0,0],"A and C|B and D","Skip one vertex to reach the opposite one.",
  "A and C are opposite, as are B and D.",
  "Each opposite pair is supplementary. Neighbouring angles need not add to 180°.",["A and B","A and C","B and D","C and D"]);
ask("Which shapes always work?","Which of the following simple quadrilaterals are always cyclic? Select all that apply.",
  "caCyclic",[90,90,0,1],"Square|Rectangle","A rectangle has four right angles. Consider a sloping parallelogram as a test.",
  "In a rectangle the diagonals are equal and bisect each other. Their midpoint is equally far from all four vertices. This includes a square.",
  "A non-square rhombus has equal opposite angles that are not 90°, and a general parallelogram can have the same issue.",
  ["Square","Rectangle","Every non-square rhombus","Every parallelogram"]);
ask("Pick the possible data","Which lists can give the four interior angles of cyclic ABCD in order? Select all that apply.",
  "caCyclic",[75,100,0,0],"75° 100° 105° 80°|90° 90° 90° 90°","Check separated angles. The total of 360° alone is insufficient.",
  "In the first list 75 + 105 and 100 + 80 both equal 180. The rectangle also satisfies both conditions.",
  "In the other lists A + C is 150° or 200°, so those quadrilaterals cannot be cyclic.",
  ["75° 100° 105° 80°","75° 105° 75° 105°","90° 90° 90° 90°","100° 80° 100° 80°"]);
ask("Two missing corners","Cyclic ABCD has angle A = 68° and angle B = 105°. Give angles C and D in order.",
  "caCyclic",[68,105,0,0],[112,75],"Subtract each given angle from a straight angle.",
  "C is opposite A, giving 180° − 68° = 112°.",
  "D is opposite B, giving 180° − 105° = 75°.","ordered");
ask("A variable at opposite corners","In cyclic ABCD, angle A is ~(2x+8)^\\circ~ and C is ~(3x-3)^\\circ~. Give x, then angles A and C in degrees.",
  "caCyclic",[78,94,0,0],[35,78,102],"Set the sum of the two expressions to 180.",
  "Solve ~5x+5=180~ to obtain x = 35.",
  "The angles are 2 × 35 + 8 = 78° and 3 × 35 − 3 = 102°.","ordered");
ask("Exterior at D","In cyclic ABCD the side CD is extended through D to E. Angle B is 83° and A is 112°. Give the interior angle CDA and the exterior angle ADE.",
  "caCyclic",[112,83,1,0],[97,83],"Angle CDA is opposite B. Then use the straight line CDE.",
  "Angle CDA is 180° − 83° = 97°.",
  "Angle ADE is 180° − 97° = 83°. It equals the opposite interior angle.","ordered");
ask("Shared chord in a quadrilateral","Draw both diagonals of cyclic ABCD. Which pairs are equal because they stand on the same chord in the same segment? Select all that apply.",
  "caCyclic",[72,85,0,1],"BAC and BDC|ABD and ACD","Read the first and last letters to identify the chord.",
  "Angles BAC and BDC stand on BC. Angles ABD and ACD stand on AD.",
  "Angles at opposite corners looking at a diagonal stand on opposite arcs, so equality is not guaranteed.",
  ["BAC and BDC","ABD and ACD","BAD and BCD","ABC and ADC"]);
ask("A cyclic parallelogram","ABCD is both cyclic and a parallelogram. Which conclusions must hold? Select all that apply.",
  "caCyclic",[90,90,0,1],"Each angle is 90°|The diagonals have equal lengths","Opposite angles are equal in a parallelogram and supplementary in a cyclic quadrilateral.",
  "Each equal pair adds to 180°, so each angle is 90°.",
  "The figure is a rectangle and has equal diagonals. Its sides need not all be equal and its diagonals need not be perpendicular.",
  ["Each angle is 90°","The diagonals have equal lengths","All sides are equal","The diagonals meet at right angles"]);
ask("Can the sum alone prove it?","A pupil claims that any quadrilateral with angles adding to 360° must be cyclic. Which statements correctly assess this claim? Select all that apply.",
  "caCyclic",[60,120,0,0],"Every simple quadrilateral has that sum|Opposite pairs need a separate check","Compare a sloping parallelogram with a rectangle.",
  "A simple quadrilateral splits into two triangles, so its angles add to 360°.",
  "A parallelogram with opposite angles of 60° has that sum, but the pair adds to 120°. It cannot be cyclic.",
  ["Every simple quadrilateral has that sum","Opposite pairs need a separate check","The claim is always true","The sum must instead be 180°"]);

section("Extended · compare cut-out triangles",similar,9,[36,39,41],"In cyclic ABCD let AC and BD meet inside at X. Compare triangles ABX and DCX. The triangles can have different sizes while matching angle for angle.",
  ["Read the correspondence","Angles BAX and CDX stand on BC. Angles ABX and DCX stand on AD. Thus A corresponds to D and B to C. If DC is twice AB, DX is twice AX and CX is twice BX."]);
ask("Compare the cut-outs","In cyclic ABCD, diagonals meet at X. Triangles ABX and DCX are similar, with AB = 8 cm and DC = 12 cm. Give the length scale factor from ABX to DCX and the ratio DX divided by AX.",
  "caSimilar",[8,12,1,1],[1.5,1.5],"Trace the matched sides in the names of the triangles.",
  "The factor is DC ÷ AB = 12 ÷ 8 = 1.5.",
  "Side DX corresponds to AX, so their quotient is also 1.5.","ordered");
ask("Reverse the comparison","In similar triangles ABX and DCX from crossed chords AC and BD, AB = 15 cm and DC = 6 cm. Give the length factor from ABX to DCX and then the reverse factor.",
  "caSimilar",[15,6,1,0],[0.4,2.5],"Start with the new length divided by the original.",
  "The forward factor is 6 ÷ 15 = 0.4.",
  "The reverse factor is 15 ÷ 6 = 2.5. Their product is 1.","ordered");
ask("Compare areas","For similar triangles ABX and DCX from crossed chords AC and BD, AB = 6 cm and DC = 9 cm. Give the length factor and then the area factor from ABX to DCX.",
  "caSimilar",[6,9,1,0],[1.5,2.25],"Area changes with two dimensions.",
  "The length factor is 9 ÷ 6 = 1.5.",
  "The area factor is ~1.5^2=2.25~.","ordered");
ask("Prove the angle match","Diagonals of cyclic ABCD meet at X. Select all equalities guaranteed by a common chord or by vertically opposite angles.",
  "caSimilar",[7,13,0,1],"BAX = CDX|ABX = DCX|AXB = DXC","Follow each ray past X to its endpoint on the circle.",
  "BAX and CDX stand on BC. ABX and DCX stand on AD.",
  "AXB and DXC are vertically opposite. A side length match does not follow from equal angles.",
  ["BAX = CDX","ABX = DCX","AXB = DXC","AB = DC"]);
ask("Keep the order","Cyclic ABCD has diagonals meeting at X. If triangle ABX is similar to triangle DCX, which ratios must equal DC divided by AB? Select all that apply.",
  "caSimilar",[5,12,1,1],"DX / AX|CX / BX","Use A ↔ D, B ↔ C and X ↔ X.",
  "Side AX corresponds to DX and BX to CX.",
  "The larger-to-smaller ratios in this diagram are DC / AB, DX / AX and CX / BX.",
  ["DX / AX","CX / BX","AX / DX","BX / CX"]);
ask("A hidden length factor","In cyclic ABCD the diagonals meet at X. Triangle DCX has four times the area of triangle ABX. If AB = 7 cm, give the length factor from ABX to DCX and then DC in cm.",
  "caSimilar",[7,14,1,1],[2,14],"Similar triangles have area ratio equal to the square of their length ratio.",
  "The same-segment angles give similar triangles. The positive length factor is ~\\sqrt4=2~.",
  "DC corresponds to AB, so DC = 2 × 7 = 14 cm.","ordered");

section("Extended · the alternate segment",rim,10,[42,44,47,50,54],"AT is tangent at A. Chord AB cuts off a minor arc. For T on the side giving the acute angle TAB, a point C on the major arc gives angle ACB equal to TAB.",
  ["Keep the endpoints","With angle TAB = 57°, follow the chord from A to B. The angle standing on AB in the alternate segment is ACB = 57°. The angle OAB between the radius and the chord is 90° − 57° = 33°."]);
ask("Identify the lines","A tangent AT touches the circle at A. B is another point on the circle and C lies on the major arc AB. Which descriptions are correct? Select all that apply.",
  "caAlternate",[45,0,1,1],"AT is a tangent|AB is a chord|OA is a radius","The centre is O. Trace the endpoints of each line segment.",
  "A and B lie on the circle, making AB a chord. OA joins the centre to the circle.",
  "AT touches at A. The point T is outside, so AT is not a diameter.",
  ["AT is a tangent","AB is a chord","OA is a radius","AT is a diameter"]);
ask("Read the alternate angle","AT is tangent at A and angle TAB = 38°. C is on the major arc AB. Give angle ACB and the angle OAT in degrees.",
  "caAlternate",[38,10,1,0],[38,90],"Use the alternate segment theorem and then the radius rule.",
  "The angle in the alternate segment is equal to TAB, so ACB is 38°.",
  "The radius meets the tangent at 90°.","ordered");
ask("From the arc back to the line","Point C on the major arc AB gives angle ACB = 61°. AT is the tangent ray giving an acute angle TAB. Give angles TAB and OAB in degrees.",
  "caAlternate",[61,-15,0,1],[61,29],"The two requested angles partition a right angle at A.",
  "The alternate segment theorem gives TAB = 61°.",
  "Subtract 61° from 90° to get OAB = 29°.","ordered");
ask("Choose a reason","AT is tangent at A, AB is a chord and C is in the alternate segment. Which facts directly justify angle TAB = angle ACB and angle OAT = 90°, respectively? Select the two relevant theorems.",
  "caAlternate",[36,10,1,1],"Alternate segment theorem|Radius perpendicular to tangent","Read the two pairs of rays in turn.",
  "The tangent and chord form the same angle as the chord in the alternate segment.",
  "The right angle uses OA, the radius to the point of contact.",
  ["Alternate segment theorem","Opposite angles of a cyclic quadrilateral","Radius perpendicular to tangent","Angle in a semicircle"]);
ask("Move only C","Keep the tangent AT and chord AB fixed. Move C along the major arc AB. Which angles must keep the same size? Select all that apply.",
  "caAlternate",[50,-26,0,1],"TAB|ACB","Track which chord each angle sees.",
  "TAB uses fixed lines. ACB stands on the fixed chord AB from the same segment.",
  "At A and B the rays going to C change as it moves. CAB and ABC can change.",
  ["TAB","ACB","CAB","ABC"]);
function alternate(a:number,source:"tangent"|"centre"|"base"|"opposite"){
  const label=source==="tangent"?"TAB":source==="centre"?"AOB (smaller)":source==="base"?"OAB":"ACB";
  const value=source==="centre"?2*a:source==="base"?90-a:a;
  const query=source==="tangent"?"ACB and OAB":source==="base"?"TAB and the smaller AOB":source==="centre"?"ACB and TAB":"OAB and the smaller AOB";
  const answers=source==="tangent"?[a,90-a]:source==="base"?[a,2*a]:source==="centre"?[a,a]:[90-a,2*a];
  const start=source==="tangent"?"The alternate segment gives ACB = TAB = "+a+"°.":
    source==="base"?"Subtract "+value+"° from the right angle OAT. This gives TAB = "+a+"° and hence ACB = "+a+"°.":
    source==="centre"?"Half of "+value+"° gives ACB = "+a+"°. The alternate segment gives TAB = "+a+"°.":"The alternate segment gives TAB = ACB = "+a+"°.";
  ask("Trace chord AB · "+(cards.length+1),"AT is tangent at A, angle TAB is acute, and C is on the major arc AB. Angle "+label+" is "+value+"°. Give angles "+query+" in degrees.",
    "caAlternate",[a,20-cards.length%5*10,0,0],answers,"The angle at C equals the acute tangent–chord angle. The radius makes a right angle with the tangent.",
    start,"The smaller central angle is twice "+a+"°, giving "+2*a+"°. The remaining angle OAB is 90° − "+a+"° = "+(90-a)+"°.","ordered");
}
alternate(27,"tangent");
alternate(56,"centre");
alternate(67,"base");
alternate(35,"opposite");
alternate(74,"tangent");
alternate(48,"centre");
alternate(39,"base");
alternate(63,"opposite");
alternate(52,"base");

section("Extended · rebuild the proof",rim,5,[56,58,59],"Draw both radii. In the isosceles triangle OAB, name the base angles before using the angles at the centre and on the circumference.",
  ["Write a general argument","Let angle OAB be x. Then OBA is x and the smaller AOB is ~180^\\circ-2x~. The major-arc point C gives ACB = ~90^\\circ-x~. Since OAT is a right angle, TAB also equals ~90^\\circ-x~."]);
ask("Missing first line","A proof uses angle OAB = angle OBA to relate chord AB and a tangent at A. Which statements give a valid justification? Select all that apply.",
  "caAlternate",[43,0,1,0],"OA and OB are radii of the same circle|Triangle OAB is isosceles","Focus on the triangle whose base is AB.",
  "Radii OA and OB have equal length. They are two sides of triangle OAB.",
  "Its base angles at A and B are therefore equal. AB need not be a radius.",
  ["OA and OB are radii of the same circle","Triangle OAB is isosceles","AB is a radius","The tangent passes through O"]);
ask("Spot a circular argument","A pupil is proving the alternate segment theorem for acute angle TAB and C on the major arc AB. Which facts can be used without assuming the result? Select all that apply.",
  "caAlternate",[58,0,1,1],"OAT is a right angle|AOB is twice ACB for the same arc|OA equals OB","Do not use the claim under investigation as one of its premises.",
  "The radius–tangent right angle, the central angle theorem and equal radii are independent facts.",
  "Assuming TAB = ACB at the start would simply assume the conclusion.",
  ["OAT is a right angle","AOB is twice ACB for the same arc","TAB equals ACB by the theorem being proved","OA equals OB"]);
ask("Complete a numerical proof","Angle OAB is 31°. C lies on the major arc AB. AT is tangent at A and TAB is acute. Give the smaller angle AOB, then angles ACB and TAB in degrees.",
  "caAlternate",[59,18,1,0],[118,59,59],"Find the base angles in triangle OAB, then use two different reasons to get the last pair.",
  "Equal radii give 31° at both base angles, so AOB is 180° − 62° = 118°.",
  "Angle ACB is half of 118°, giving 59°. Angle TAB is 90° − 31° = 59° as well.","ordered");
ask("Solve the equality","AT is tangent at A. Angle TAB is ~(3x+7)^\\circ~ and angle ACB in the alternate segment is ~(5x-25)^\\circ~. Give x, the common angle and the smaller angle AOB in degrees.",
  "caAlternate",[55,-12,1,1],[16,55,110],"Set the two expressions equal. Use the central angle rule afterwards.",
  "Solve ~3x+7=5x-25~ to obtain 2x = 32 and x = 16.",
  "Each angle is 55°. The central angle on the same minor arc is 110°.","ordered");

section("Independent check",rim,6,[60,61,62],"Give a reason for a right angle, a supplementary pair and a tangent–chord angle.");
ask("Exit · diameter","AB is a diameter and C lies on the circle with angle CBA = 53°. Give ACB then CAB in degrees.",
  "circleSemi",[74,0],[90,37],"AB is the side opposite angle C.",
  "The angle in a semicircle is 90°.","The third angle is 180° − 90° − 53° = 37°.","ordered");
ask("Exit · pair the corners","In cyclic ABCD the interior angles at A and B are 117° and 71°. Give the angles at C and D in degrees in order.",
  "caCyclic",[117,71,0,0],[63,109],"Pair each unknown with the opposite corner.",
  "Angle C is 180° − 117° = 63°.",
  "Angle D is 180° − 71° = 109°.","ordered");
ask("Exit · two theorems","The minor arc AB gives a central angle of 132°. C lies on the major arc. AT is the tangent ray giving acute angle TAB. Find angles ACB and TAB in degrees.",
  "caAlternate",[66,0,0,0],[66,66],"Find the angle on the circumference before using the alternate segment theorem.",
  "The rim angle is half the angle at the centre, giving 66°.",
  "The angle between tangent AT and chord AB is the same 66°.","ordered");

export const circleAnglesDeck=assemble(course[109],groups,cards,{model:"caArc",seed:[43,175,0,1,0]},{
  hook:"How can you move the vertex of an angle without changing its size?",
  objective:"Find and justify angles in circles, from right angles to same-segment, cyclic and tangent–chord arguments.",
  success:"I can name the chord, identify the matching arc and give a reason for each step, including in a short proof.",
  codes:"C4.7 / E4.7 · C4.1 / E4.1 · C4.6 / E4.6 · E4.4 · E4.8",
  homework:"For Core, draw a triangle on a diameter with one angle of 39° and find the others. Draw a tangent at one endpoint. For Extended, form a cyclic quadrilateral with one angle 114°, find the opposite angle and prove the alternate segment result using two radii.",
  examples,notes:[
    ["Core","Use Q1–8, Q13 and Q60 for the two right angles. The vertex of the angle in a semicircle is on the rim. A radius is perpendicular to a tangent at the point of contact."],
    ["Same arc","The angle at the centre is twice the angle at the circumference on the same arc. A point on the shorter arc sees the longer arc, so its central angle is reflex."],
    ["Same segment","Two points in the same segment give equal angles standing on the same chord. On opposite segments the angles add to 180°."],
    ["Cyclic","Opposite angles in a cyclic quadrilateral are supplementary. An exterior angle equals the opposite interior angle."],
    ["Alternate segment","An angle between a tangent and a chord equals the angle subtended by that chord in the alternate segment. Identify the correct tangent ray first."]
  ]
});
