import {assemble,course} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";
import type {SimilarModel} from "./public-similar-tools";

const {groups,cards,examples,section,ask}=lessonCards<SimilarModel>();
const main="geometry-similar-lengths",parallel="geometry-parallel-line-angles";
const match="simMatch",scale="simRatio",nest="simNest",cross="simCross",shade="simShadow",mirror="simMirror";

section("Read the order of the vertices",main,7,[1,2,5],"Match angles before sides. In a statement of similarity, the first vertex matches the first, the second matches the second and the third matches the third.",
  ["A reflected copy","If ABC is similar to RQP in the given order, A matches R, B matches Q and C matches P. Side AC then corresponds to RP. Turning or reflecting the drawing does not change that order."]);
ask("Track the double arc","In the model, A and P carry one arc. B and Q carry two. Which vertex corresponds to C?",match,[120,1,105,0],"R",
  "Mark off the matched vertices first.","A matches P and B matches Q.","Only C and R remain. Their angles must also match because both triangle angle sums are 180°.",["P","Q","R"]);
ask("An edge after reflection","Triangles ABC and PQR are similar in that order. The second has been reflected. Which side corresponds to AC?",match,[0,1,125,0],"PR",
  "Use the endpoints of the side.","A corresponds to P and C corresponds to R.","The matching side joins P to R. A reflection does not change those labels.",["PQ","PR","QR"]);
ask("Name the matching triangle","Angle A equals angle P and angle B equals angle Q. Which ordered triangle corresponds to BCA?",match,[230,0,90,0],"QRP",
  "Follow the new order B, C, A one letter at a time.","B matches Q, C must match R and A matches P.","In the order B, C, A the matching list is Q, R, P.",["PQR","QPR","QRP","RPQ"]);
ask("A less obvious match","Triangles LMN and VUT are similar in the given order. Select both correct pairs.",match,[165,1,110,0],"LM and VU|MN and UT",
  "Write the two names one above the other.","The pairs of vertices are L with V, M with U and N with T.","Thus LM matches VU and MN matches UT. The remaining pair would be LN and VT.",["LM and VU","MN and UT","LN and VU","LM and VT"]);
ask("Same shape, different view","Which changes always preserve similarity? Select all that apply.",match,[300,1,80,0],"A rotation|A reflection|Scaling every length by 1.2",
  "Compare corresponding angles before and after the change.","A rotation or reflection preserves every length and angle. Uniform scaling preserves all angles and length ratios.","Changing only the height can change the angles. Test this with Alter height.",["A rotation","A reflection","Scaling every length by 1.2","Doubling just the height with a fixed base"]);

section("Extended · justify similarity",main,8,[6,8,10],"Two pairs of equal angles are sufficient because the third pair must agree. You can also compare all three corresponding side ratios.",
  ["Read two angle lists","One triangle has angles 48° and 65°. A second has 67° and 48°. Their missing angles are 67° and 65°, so all three angles match in pairs."]);
ask("Complete the angle test","In a triangle, two angles are 38° and 79°. A second triangle has angles 63° and 38°. Enter the first missing angle, then the second, in degrees.",match,[59,1,85,0],[63,79],
  "Subtract each known pair from 180°.","The first missing angle is 180° − 117° = 63°.","The other is 180° − 101° = 79°. Both sets of angles are 38°, 63°, 79°.","ordered");
ask("One angle in common","Two triangles each have one angle of 48°. Does that information alone prove they are similar?",match,[0,1,95,1],"No, the other angles may differ",
  "Try two different angle lists that total 180°.","A first triangle can have angles 48°, 60°, 72°. Another can have 48°, 50°, 82°.","These are not the same three angles. One common angle is insufficient.",["Yes, any equal angle is enough","No, the other angles may differ","Only if they face the same direction"]);
ask("Three corresponding sides","Which sets of side lengths give triangles similar to a triangle with sides 6, 8 and 10 cm? Select all that apply.",scale,[6,9,8],"9, 12, 15|15, 20, 25|3, 4, 5",
  "Sort each list and compare all three scale factors.","The first three sets multiply 6, 8 and 10 by 1.5, 2.5 and 0.5 respectively.","For 12, 16, 19 the first two lengths double but the third should be 20.",["9, 12, 15","15, 20, 25","3, 4, 5","12, 16, 19"]);
ask("Two right triangles","One right triangle has an acute angle of 29°. Another has an acute angle of 61°. What is the strongest conclusion justified by these angles alone?",match,[99,0,120,0],"Similar, but their sizes may differ",
  "In a right triangle the acute angles sum to 90°.","Both triangles have angles 29°, 61° and 90°.","The angles prove similarity. No length is given to determine whether they are the same size.",["Definitely congruent","Similar, but their sizes may differ","Definitely different shapes"]);
ask("A proposed proof","A student compares two triangles with sides 5, 7, 9 and 10, 14, 17. What length must replace 17 to make the three pairs proportional?",scale,[5,10,9],18,
  "The first two pairs determine the factor. Use the model to compare ratios only.","The ratios are 10/5 = 2 and 14/7 = 2.","The last length must be 2 × 9 = 18. All three ratios now agree.");

section("Choose the direction of scale",main,8,[11,13,14],"Divide the new length by its matching original length. Apply that factor to a second pair. A reduction has a positive scale factor below one.",
  ["Work in either direction","A 12 cm side corresponds to 18 cm. The forward factor is 3/2. A different new side is 15 cm, so the original was 15 ÷ (3/2) = 10 cm."]);
ask("From a sketch to a sign","A triangular sign is similar to a sketch with base 8 cm and height 5 cm. The sign base is 28 cm. Give the scale factor from sketch to sign, then the new height in cm.",scale,[8,28,5],"7/2,35/2",
  "Start with the two bases, with the larger one on top.","The factor is 28/8 = 7/2.","Multiply 5 by 7/2 to get 35/2 = 17.5 cm.","ordered");
ask("A smaller copy","The base of a triangle changes from 24 cm to 10 cm in a similar copy. Find the new length matching a side of 18 cm.",scale,[24,10,18],"15/2",
  "The new side must be shorter.","Multiply by 10/24 = 5/12.","The new length is 18 × 5/12 = 15/2 cm.");
ask("Return to the original","Corresponding sides of similar triangles are 9 cm and 15 cm. A second side of the larger triangle is 22 cm. Find the matching side of the smaller triangle in cm.",scale,[15,9,22],"13.2",
  "Travel from larger to smaller.","The scale factor in this direction is 9/15 = 3/5.","Multiply 22 by 3/5 to get 13.2 cm.");
ask("A perimeter clue","Similar triangles have perimeters 42 cm and 63 cm. A side of the smaller triangle is 16 cm. Find the matching side of the larger one.",scale,[8,12,16],24,
  "Every term in the perimeter is multiplied by the same scale factor.","The length factor is 63/42 = 3/2.","The corresponding length is 16 × 3/2 = 24 cm.");

section("Extended · a line parallel to the base",parallel,9,[15,17,19],"In triangle ABC take D on AB and E on AC. When DE is parallel to BC, compare triangle ADE with the whole triangle ABC.",
  ["Part against whole","Suppose AD = 4, DB = 6 and BC = 15. The ratio AD/AB is 4/10, so DE = 15 × 4/10 = 6. The small triangle and the whole one share angle A and have equal corresponding angles."]);
const cut="In triangle ABC, D is on AB and E is on AC, with DE parallel to BC. ";
ask("A reason before a ratio",cut+"Select two facts which prove that ADE and ABC are similar.",nest,[4,3,14],"Angle A is shared|Angle ADE equals angle ABC",
  "Use the common vertex and the parallel segments.","The rays from A are the same in both triangles. The angles ADE and ABC are corresponding angles.","These two equal angles prove similarity. A parallel cut need not halve either side.",["Angle A is shared","Angle ADE equals angle ABC","AD must equal DB","DE must equal BC"]);
ask("A whole side is needed",cut+"AD = 3 cm, DB = 5 cm and BC = 24 cm. Calculate DE in cm.",nest,[3,5,24],9,
  "Do not use DB as the full side.","AB = 3 + 5 = 8 cm. The fraction AD/AB is 3/8.","DE = 24 × 3/8 = 9 cm.");
ask("Find the longer base",cut+"AD = 6 cm, DB = 4 cm and DE = 15 cm. Calculate BC in cm.",nest,[6,4,25],25,
  "Scale from the smaller triangle to the larger.","AB is 10 cm, giving the factor 10/6.","Multiply 15 by 10/6 to get BC = 25 cm.");
ask("Find the remaining section",cut+"AD = 5, DB = 7 and AE = 10. Find EC.",nest,[5,7,18],14,
  "Calculate the entire length AC before subtracting AE.","Since AB/AD = 12/5, we have AC = 10 × 12/5 = 24.","Subtract 10 to obtain EC = 14.");
ask("Recover the split",cut+"DE = 12 cm, BC = 20 cm and AB = 15 cm. Enter AD and DB in cm.",nest,[9,6,20],[9,6],
  "Use the base ratio DE/BC.","The fraction 12/20 is 3/5. Hence AD = 15 × 3/5 = 9 cm.","The remaining part DB is 15 − 9 = 6 cm.","ordered");

section("Extended · triangles across a crossing",parallel,8,[20,22,24],"Lines AC and BD meet at O. The end segments AB and CD are parallel. Trace the line through each vertex to match A with C and B with D.",
  ["Opposite sides of O","Triangles AOB and COD have equal angles at O. The angle at A matches the angle at C by alternate angles. If AO = 3 and OC = 6, every length in COD is twice its partner in AOB."]);
const crossing="AC and BD cross at O, with AB parallel to CD. ";
ask("Across the centre",crossing+"Which side of triangle COD corresponds to OB?",cross,[3,5,12],"OD",
  "Trace B through O.","B lies on the same straight line through O as D.","The side OB matches OD. The other sides match AO with OC and AB with CD.",["OC","OD","CD"]);
ask("A parallel bank",crossing+"AO = 4 m, OC = 9 m and AB = 8 m. Find CD in metres.",cross,[4,9,8],18,
  "Write the ratio CD/AB using the intersecting line AC.","Equal vertical and alternate angles give similar triangles. The factor from AOB to COD is 9/4.","Multiply 8 by 9/4 to obtain CD = 18 m.");
ask("Second path",crossing+"AO = 7 cm, OC = 5 cm and OD = 15 cm. Find BO in cm.",cross,[7,5,17],21,
  "Travel from COD back to AOB.","Use the ratio BO/OD = AO/OC = 7/5.","The length BO is 15 × 7/5 = 21 cm.");
ask("Use a complete length",crossing+"AC = 18 m, AO = 8 m and CD = 25 m. Find AB in metres.",cross,[8,10,20],20,
  "Use the part OC as the matching side for AO.","OC is 18 − 8 = 10 m. The ratio AB/CD is 8/10.","AB is 25 × 8/10 = 20 m.");
ask("A road divided by a crossing",crossing+"AB = 12, CD = 18 and BD = 35. Give BO and OD in that order.",cross,[4,6,12],[14,21],
  "Find the ratio of the two parts of the whole road.","Since BO to OD is 12 to 18, the ratio reduces to 2 to 3.","Five parts total 35. Each is 7, so BO = 14 and OD = 21.","ordered");

section("Heights from shadows",main,8,[25,27,28],"Use vertical objects on level ground with shadows measured at the same time. Parallel rays give equal angles, so height divided by shadow length is constant.",
  ["Keep the units consistent","A 150 cm pole casts a 2 m shadow. A tree casts an 8 m shadow. The shadow ratio is 4, so the tree height is 600 cm or 6 m."]);
ask("A courtyard tree","On level ground a 2 m vertical pole casts a 3 m shadow. A vertical tree casts an 18 m shadow at the same instant. Find the tree height in metres.",shade,[2,3,18],12,
  "Use the ratio of the shadows.","The scale factor is 18/3 = 6.","The tree is 2 × 6 = 12 m high.");
ask("The missing shadow","A tower and a pole stand vertically on level ground. A 4 m pole casts a 5 m shadow. At the same time the tower is 24 m high. Find its shadow length in metres.",shade,[4,5,30],30,
  "Find the ratio of tower to pole heights.","The height factor is 24/4 = 6.","The tower shadow is 5 × 6 = 30 m.");
ask("Two different units","A vertical measuring stick 120 cm long casts a 1.5 m shadow. On the same level ground a vertical mast casts a 12 m shadow at the same time. Find its height in metres.",shade,[4,5,40],"9.6",
  "The lab uses a common reduced scale. Convert 120 cm to 1.2 m.","The shadow factor is 12/1.5 = 8.","The mast is 1.2 × 8 = 9.6 m tall.");
ask("A flawed survey","Extended. A pupil measures a pole and its shadow at 9 am, then uses a tree shadow measured at noon. Which reason makes the height estimate unreliable?",shade,[3,5,14],"The angle of the sunlight may have changed",
  "The argument needs two equal angles.","Right angles can be assumed for vertical objects on level ground. The second angle is set by the direction of the sunlight.","Different times can mean different angles, so the height-to-shadow ratios may differ.",["Both shadows must have equal lengths","The angle of the sunlight may have changed","Only objects of equal height work"]);

section("Extended · mirror measurements",main,7,[29,31],"A horizontal mirror on level ground reflects the top of a vertical wall to the observer’s eye. Angles at the mirror are equal. Use the horizontal distances to the mirror, with eye height measured above the ground.",
  ["Similar triangles face each other","With eye height 1.6 m, the observer stands 2 m from the mirror. A wall is 11 m beyond it. The wall height is 1.6 × 11/2 = 8.8 m."]);
ask("Look across the mirror","An observer sees the top of a vertical wall in a horizontal mirror on level ground. Eye height is 150 cm. The mirror is 3 m from the observer and 18 m from the wall. Calculate the wall height in metres.",mirror,[150,3,18],9,
  "Use the distance ratio and express the eye height in metres.","The height is multiplied by 18/3 = 6.","Multiply 1.5 by 6 to get 9 m.");
ask("Place the mirror","The top of a vertical 12 m wall is seen in a mirror on level ground. An observer’s eye is 160 cm above ground. The mirror is 15 m from the wall. How far in metres is the observer from the mirror?",mirror,[160,2,15],2,
  "Match each height to its own horizontal distance.","Let d be the required distance. The equal ratios give 1.6/d = 12/15.","Solve 12d = 24 for d = 2 m.");
ask("The full distance is given","A person stands 21 m from a vertical wall. A horizontal mirror on the ground lies 3 m in front of the person, between them and the wall. The wall top is visible in the mirror. Eye height is 170 cm. Find the wall height in metres.",mirror,[170,3,18],"10.2",
  "The full 21 m is not a side of either small right triangle.","The mirror-to-wall distance is 21 − 3 = 18 m. Convert 170 cm to 1.7 m.","The height is 1.7 × 18/3 = 10.2 m.");
ask("Check the instrument","A mirror on level ground shows the top of a vertical wall. Its distances to observer and wall are 4 m and 20 m. Someone uses a height of 1.8 m instead of their true eye height of 1.65 m. How many centimetres too high is the wall estimate?",mirror,[165,4,20],75,
  "The same scale factor multiplies the error.","Eye height was overestimated by 15 cm. The scale factor is 20/4 = 5.","The estimate is too high by 15 × 5 = 75 cm.");

section("Exit check",main,5,[33,34,35],"Match a side, scale a length and justify a parallel-line argument.");
ask("Exit · follow the order","If triangles ABC and PQR are similar in that order, which side corresponds to BC?",match,[72,1,95,0],"QR",
  "Read the positions of B and C.","The second vertex B matches Q. The third vertex C matches R.","Side BC therefore corresponds to QR.",["PQ","PR","QR"]);
ask("Exit · a reduction","A triangle with base 18 cm and height 14 cm is reduced to a similar triangle of base 9 cm. Find the new height in cm.",scale,[18,9,14],7,
  "Use the new base divided by the old base.","The factor is 9/18 = 1/2.","The new height is 14 × 1/2 = 7 cm.");
ask("Exit · use the whole side","Extended. "+cut+"AD = 4 cm, DB = 6 cm and DE = 9 cm. Give BC in cm.",nest,[4,6,22.5],"22.5",
  "Corresponding angles are equal because DE is parallel to BC.","The whole length AB is 10 cm, so AB/AD is 10/4.","The matching base BC is 9 × 10/4 = 22.5 cm.");

export const similarDeck=assemble(course[55],groups,cards,{model:match,seed:[42,1,120,0]},{
  hook:"A reflected triangle looks different. Which measurements let you match its sides without turning the page?",
  objective:"Identify corresponding vertices, choose the scale factor in the right direction and use similar triangles to find an inaccessible distance.",
  success:"I can match a pair of sides, distinguish a part from the whole and justify a claim of similarity using angles or side ratios.",
  codes:"C4.1 / E4.1 · C4.4 / E4.4",
  homework:"Draw a triangle and a reflected enlargement. Label the matched angles and calculate a missing length. Design a shadow survey and explain which measurements must be taken together.",
  examples,
  notes:[
    ["Order","In similar triangles ABC and PQR, the pairs are A and P, B and Q, C and R. Match endpoints before taking ratios."],
    ["Scale factor","Use new length divided by corresponding original length. The same positive factor applies to heights and perimeters."],
    ["Extended · proof","Two pairs of equal angles suffice. Alternatively, show that all three pairs of corresponding sides have the same ratio."],
    ["Parallel cut","With D on AB, E on AC and DE parallel to BC, ~AD/AB=AE/AC=DE/BC~. Include both parts of each whole side."],
    ["Measurements","A shadow survey needs a common light direction. A level mirror gives equal angles. Convert to matching units before solving."]
  ]
});
