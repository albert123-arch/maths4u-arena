import {assemble,type Model} from "./public-lesson";
import {lowerLessons} from "./public-lower-lessons";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<Model>();
const reader="lower-0862-s9-polygons-angles";

const roof="s9Roof",legs="s9Legs",parallel="parallelTest";
const hall="In convex pentagon ABCDE, AB is parallel to EC and ED = DC. The segment EC lies inside the pentagon. ";
const frame="In isosceles trapezium ABCD the bases AB and CD are parallel, AD = BC and diagonal AC is drawn. ";
section("Use the marked relationships",reader,15,[1,2,3,4],
  "In angle ABC the middle letter B is the vertex. Matching arrows identify parallel lines and matching ticks identify equal lengths. With parallel lines, corresponding angles are equal, alternate angles are equal and interior angles on the same side of a transversal sum to 180°.",
  ["A beam inside a polygon","In pentagon ABCDE with AB parallel to EC, angle ABC is 80°. Along transversal BC, angle BCE = 180° − 80° = 100°. If ECD is 32°, the complete angle BCD is 100° + 32° = 132°."]);
ask("Across two lines","A transversal crosses two marked parallel lines. One angle is 67°. Find its corresponding angle in degrees at the other crossing.",parallel,[67,0,1,1],67,
  "Identify the two angles in matching positions.","A corresponding pair is equal when the lines are parallel.","The second angle is 67°. Tilt one line in the model to test why the condition matters.");
ask("Same side of the transversal",hall+"Angle ABC is 72°. Find angle BCE in degrees, stating the rule used.",roof,[78,72,36,1,0,0],108,
  "Follow BC from one parallel line to the other.","ABC and BCE are interior angles on the same side of BC.","Their sum is 180°, so BCE = 180° − 72° = 108°.");
ask("A complete pentagon angle",hall+"Angles EAB, ABC and ECD are 78°, 72° and 36° respectively. Find angle DEA in degrees and check the pentagon total.",roof,[78,72,36,7,0,0],138,
  "Split the angle at E into AEC and CED.","Parallel lines give AEC = 180° − 78° = 102°. Since ED = DC, the base angle CED equals ECD = 36°.","DEA = 102° + 36° = 138°. Check the five angles 78° + 72° + 144° + 108° + 138° = 540°.");
ask("Remove the marks","Two lines in a sketch look parallel. No parallel condition is given or proved. A transversal makes a 73° angle with the first line. What can be concluded about the corresponding angle?",parallel,[73,8,1,1],"It cannot be determined from the information",
  "Try a small change of tilt in the model.","The same first angle is compatible with several inclinations of the second line.","The corresponding angle can change. Equality would require parallel lines.",["It must be 73°","It must be 107°","It cannot be determined from the information"]);

section("Give a reason for every step",reader,18,[5,6,7,8,9],
  "First list the equal or supplementary angles. Mark any equal sides before using an isosceles triangle. A diagonal or an internal beam can split a required angle into two pieces. Label each piece separately before you add or subtract.",
  ["Read an exterior turn","An exterior angle at the vertex of an isosceles triangle is 82°. The adjacent interior is 98°. The two equal base angles have total 82°, so each is 41°."]);
ask("Two intersecting lines","Two straight lines intersect. A sector vertically opposite an angle of 64° is split into angles of 25° and x°. Find x.", "crossingPair",[64,0],39,
  "Find the complete opposite angle before subtracting the known part.","Vertically opposite angles are equal, so the sector measures 64°.","Remove 25° from 64° to get x = 39.");
ask("Use the roof triangle",hall+"Angle ECD is 41°. Find the apex angle CDE in degrees.",roof,[82,79,41,6,0,0],98,
  "Which angles are opposite the two equal sides?","ED = DC, so ECD and CED are both 41°.","The triangle sum gives CDE = 180° − 82° = 98°.");
ask("An angle under the beam",hall+"Angle EAB is 84°. Find angle AEC in degrees.",roof,[84,79,41,2,0,0],96,
  "Look only at AB, EC and AE.","The same-side interior angles on AE sum to 180°.","AEC = 180° − 84° = 96°.");
ask("Work back from an apex",hall+"Angle ABC is 76° and CDE is 104°. Find the complete angle BCD in degrees.",roof,[80,76,38,5,0,0],142,
  "Find ECD using the triangle. Find BCE using parallel lines.","The equal roof angles are (180° − 104°)/2 = 38°. The angle BCE is 180° − 76° = 104°.","The beam splits BCD into these two parts. Their sum is 142°.");
ask("Turn at the eaves",hall+"Angle EAB is 70° and ECD is 32°. Find the exterior turn in degrees at E.",roof,[70,84,32,7,0,0],38,
  "First reconstruct the full interior angle DEA.","AEC = 180° − 70° = 110° and CED = ECD = 32°. Their sum is 142°.","The exterior turn is 180° − 142° = 38°. The flap shows the interior angle for checking.");

section("Cover an angle and exchange diagrams",reader,18,[10,11,12],
  "For an isosceles trapezium, the base angles at the ends of the same parallel side agree. Its diagonal crosses both parallel sides. Work with a partner. Keep the flap closed, exchange reasons and then compare your answers with the measured angles.",
  ["Use two triangles","Suppose DAB = 70° and BAC = 29°. The equal base angles give ABC = 70°. In triangle ABC the remaining angle is 81°. In triangle ACD the angles are CAD = 41°, DCA = 29° and CDA = 110°."]);
ask("Follow the diagonal",frame+"Angle DAB is 68° and BAC is 24°. Find DCA in degrees.",legs,[68,24,3,0,0],24,
  "Use AC as a transversal across AB and CD.","DCA and BAC are alternate angles between parallel lines.","DCA equals 24°. Equal legs are unnecessary for this particular deduction.");
ask("Use the equal legs",frame+"Angle DAB is 68° and BAC is 24°. Find angle ACB in degrees.",legs,[68,24,5,0,0],88,
  "Find the other angle at the longer base first.","AD = BC gives equal base angles in this isosceles trapezium, so ABC = 68°.","Use triangle ABC. ACB = 180° − 68° − 24° = 88°.");
ask("Design a flap puzzle",frame+"Set DAB to 74° and BAC to 31°. Cover CAD. Calculate CAD in degrees, then choose another angle to cover and write a clue for a partner.",legs,[74,31,4,0,0],43,
  "The diagonal divides DAB into two adjacent angles.","BAC and CAD together make DAB, so CAD = 74° − 31°.","The answer is 43°. For another puzzle, cover ACB. The equal base angles give ACB = 180° − 74° − 31° = 75°.");

section("Exit check",reader,9,[13,14,15],
  "Choose a short route to each answer and a second route to check it. Identify any information that is unnecessary.");
ask("Exit · Another roof",hall+"The apex angle CDE is 92° and ABC is 81°. Find BCD in degrees.",roof,[78,81,44,5,0,0],143,
  "Use both the parallel sides and equal roof lengths.","BCE = 180° − 81° = 99°. The equal base angles of CDE each measure (180° − 92°)/2 = 44°.","BCD = 99° + 44° = 143°.");
ask("Exit · An angle in two ways",frame+"Angle DAB is 65° and BAC is 27°. Find the complete interior angle BCD in degrees.",legs,[65,27,2,0,0],115,
  "Use angles at the same base before looking at the diagonal.","ABC = DAB = 65°. The interior pair on BC then gives BCD = 180° − 65° = 115°.","Alternatively ACB = 180° − 65° − 27° = 88° and DCA = 27°. Adding them gives 115°.");
ask("Exit · Which condition matters?",frame+"A pupil uses equal legs alone to claim that angles BAC and DCA are equal. Which fact directly justifies their equality?",legs,[72,34,3,0,0],"AB is parallel to CD",
  "Identify which two lines AC cuts.","BAC and DCA are alternate angles formed by the transversal AC.","Parallel bases justify the equality. A trapezium with unequal legs has the same alternate-angle relationship.",["AD = BC","AB is parallel to CD","The diagonal bisects angle DAB"]);
export const angleChain9Deck=assemble(lowerLessons[216],groups,cards,{model:roof,seed:[78,72,36,7,0,0]},{
  hook:"Cover one angle on a drawing. Which marks would let a partner recover it exactly?",
  objective:"Combine parallel-line, intersecting-line and polygon properties to calculate missing angles with reasons.",
  success:"I can read the middle letter as the vertex, distinguish a whole angle from a part and justify a chain of deductions.",
  codes:"9Gg.07 · 9Gg.08 · 9Gg.09",
  homework:"Draw three different missing-angle problems. Include a polygon, an isosceles triangle and a pair of parallel lines. Mark every condition. Cover the answers with paper flaps. Exchange diagrams and check a written reason for each step before opening the flaps.",
  examples,notes:[
    ["Crossing","Vertically opposite angles agree. Adjacent angles on a straight line total 180°."],
    ["Parallel","Corresponding and alternate angles agree. Same-side interior angles total 180°."],
    ["Equal lengths","Angles opposite equal sides of a triangle agree."],
    ["Sum","Triangles total 180°, quadrilaterals 360° and pentagons 540°."],
    ["Exterior","In a convex polygon each exterior turn supplements its interior angle."]
  ]
});
