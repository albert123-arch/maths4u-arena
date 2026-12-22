import {assemble,course} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";
import type {CongruenceModel} from "./public-congruence-tools";

const {groups,cards,examples,section,ask}=lessonCards<CongruenceModel>();
const plane="geometry-plane-figures",build="geometry-geometrical-constructions";
const move="cgMove",measure="cgMeasure",cut="cgCut",facts="cgFacts",compass="cgCompass",fold="cgFold";

section("An exact fit",plane,8,[1,3,6,8],
  "Congruent figures have the same shape and size. A tracing can move, turn or flip and fit exactly. Its boundary must coincide all the way around.",
  ["A reversible stencil","Trace a stencil, turn the tracing over and slide it to a second outline. Every corner and edge matches without resizing. The two outlines are congruent even though one faces the other way."]);
ask("A backwards pattern","A designer flips a paper pattern over and slides it across the workbench. Which description applies to the original and its new outline?",move,[0,1,100,0],"Congruent and similar",
  "Nothing was cut or stretched.","A flip and a slide preserve every distance and every angle.","The shapes have the same size and shape, so they are congruent. Their similarity factor is 1.",["Congruent and similar","Similar but different sizes","Neither"]);
ask("Turn the pattern back","In the model the copy starts a quarter turn clockwise from the original, with no flip or resizing. Overlay it. How many more clockwise quarter turns give the first exact fit?",move,[90,0,100,0],3,
  "The outline has a unique sloping edge.","A full turn uses four quarter turns. One has already been made.","Three more give a total of 360° and put every edge back in place.");
ask("What can a tracing do?","Which actions always preserve congruence for a plane figure? Select all that work.",move,[180,1,100,0],"Translate it|Rotate it through 37°|Reflect it in a line",
  "Look for actions that keep all lengths unchanged.","A slide, turn or reflection preserves lengths and angles.","Changing just the height alters the figure. Enlarging it also changes its size.",["Translate it","Rotate it through 37°","Double its height only","Reflect it in a line","Enlarge it by factor 2"]);
ask("A reduced print","A copy is made at 80% of every original length. What is its relationship to the original non-zero pattern?",move,[0,0,80,1],"Similar but not congruent",
  "Compare one edge before and after printing.","Every length has the same multiplier 0.8. Angles are preserved.","The shape is preserved but its size has changed.",["Congruent","Similar but not congruent","Neither"]);
ask("The same boundary","A pupil puts one tracing over another. Three corners match but the remaining corner lies outside the other tracing. Does that placement give an exact fit?",move,[0,0,105,1],"No, the whole boundary must coincide",
  "Check each side as well as the vertices.","A corner outside the outline means some edges do not coincide.","This placement fails. A partial match is not an exact fit.",["Yes, three corners are enough","No, the whole boundary must coincide","Yes, if the areas agree"]);
ask("A matching vertex","Pentagons ABCDE and STUVW are congruent in the stated order. Which vertex corresponds to D after the second pentagon is reflected?",move,[90,1,100,0],"V",
  "Find the place occupied by D in its name.","D is the fourth vertex. The fourth letter of STUVW is V.","Reflection changes orientation but leaves the matching pairs unchanged.",["S","U","V","W"]);
ask("A reversed label","Triangles KLM and RQP are congruent in the stated order. Which side corresponds to KM?",move,[270,1,100,0],"RP",
  "Match the first and third letters.","K corresponds to R, L to Q and M to P.","The segment from K to M matches the segment from R to P.",["RQ","RP","QP"]);
ask("Match measurements","Quadrilaterals DEFG and JKMN are congruent in that order. EF = 7.8 cm and angle G = 106°. Give KM in centimetres and angle N in degrees, in that order.",move,[270,0,100,0],[7.8,106],
  "Pair the vertices D with J, E with K, F with M and G with N.","Corresponding lengths and angles are equal.","KM equals EF, which is 7.8 cm. Angle N equals angle G, which is 106°.","ordered");

section("Lengths, areas and counterexamples",plane,9,[9,12,14,16],
  "An exact fit preserves every corresponding length and angle. Having just one feature in common may be misleading. Try to disprove a claim by finding a pair that breaks it.",
  ["A false shortcut","A 2 by 8 rectangle and a 4 by 4 square each cover 16 unit squares. Their perimeters are 20 and 16 units. They cannot be congruent even though the areas agree."]);
ask("Compare rectangular signs","Which rectangles are congruent to a 6 cm by 10 cm rectangle? Select all that work. All dimensions are in centimetres.",measure,[6,10,10,6],"10 by 6|6 by 10",
  "Compare the two side lengths, allowing a turn.","The pair 6 and 10 must be present. Their order does not matter.","5 by 12 has the same area. 7 by 9 has the same perimeter. Neither fits.",["10 by 6","5 by 12","6 by 10","7 by 9"]);
ask("Equal areas, different edges","A 4 by 9 rectangle and a 6 by 6 square each cover 36 cm². Find the difference in their perimeters in centimetres.",measure,[4,9,6,6],2,
  "Add twice each pair of adjacent lengths.","The rectangle has perimeter 2(4 + 9) = 26 cm. The square has perimeter 24 cm.","Their perimeters differ by 2 cm, ruling out congruence.");
ask("Equal perimeters instead","Rectangle A measures 3 cm by 11 cm and B measures 5 cm by 9 cm. Both have perimeter 28 cm. How much greater is the area of B, in cm²?",measure,[3,11,5,9],12,
  "Find each area separately.","The areas are 3 × 11 = 33 cm² and 5 × 9 = 45 cm².","The difference is 45 − 33 = 12 cm².");
ask("A universal claim","A pupil says all rectangles with the same perimeter are congruent. Which pair provides a counterexample? Dimensions are in the same units.",measure,[2,10,4,8],"2 by 10 and 4 by 8",
  "Look for equal sums of adjacent edges and different side pairs.","2 + 10 and 4 + 8 both equal 12. The perimeters are both 24.","The short sides have different lengths, so this pair disproves the claim.",["4 by 9 and 9 by 4","2 by 10 and 4 by 8","3 by 6 and 5 by 5"]);
ask("Perimeter of a copy","A rectangular frame is congruent to one of perimeter 38 cm. One side of the copy measures 12 cm. Find the other side length in centimetres.",measure,[12,7,7,12],7,
  "A rectangle has two pairs of equal sides.","One width plus one height is half of 38, which is 19 cm.","The missing side is 19 − 12 = 7 cm.");
ask("Two round tokens","One circle has diameter 34 mm and the other has radius 1.7 cm. Which conclusion follows?",move,[0,0,100,1],"Congruent because the radii are equal",
  "Convert both sizes to a radius in millimetres.","Half of 34 mm is 17 mm. Also 1.7 cm = 17 mm.","A circle is determined by its radius, so the circles fit exactly.",["Similar but different sizes","Congruent because the radii are equal","Their areas are needed first"]);
ask("A regular octagon","Two regular octagons are congruent. The first has perimeter 116 cm. Find the length of one edge of the second in centimetres.",move,[180,0,100,0],14.5,
  "Regular means the eight edges are equal.","The second octagon has perimeter 116 cm.","Each edge measures 116 ÷ 8 = 14.5 cm.");
ask("What is guaranteed?","Select every quantity that must agree for two congruent polygons drawn in different places.",move,[90,1,100,0],"Perimeter|Area|Lengths of corresponding diagonals",
  "A rigid movement preserves distance between each pair of points.","Perimeter is a sum of lengths. Diagonals are distances between matching corners.","The area covered is also unchanged. The direction of an edge can change.",["Perimeter","Area","Direction of the first edge","Lengths of corresponding diagonals"]);

section("Cut into matching parts",plane,9,[17,19,22,24],
  "For two congruent parts check the exact fit of their outlines. A rectangle turns onto itself about its centre through 180°. A straight cut through that centre swaps its two sides under the turn.",
  ["A sloping cut","A tile is 10 units across. A cut starts 2 units from the left along the top edge and ends 8 units from the left along the bottom edge. A half turn swaps these points. The pieces match."]);
ask("A mark on the bottom","A straight cut crosses the centre of a 10 by 6 tile. It begins 3 units from the left on the top edge. How far from the left is its end on the bottom edge?",cut,[3,4,0],7,
  "After a half turn the left end of the top edge becomes the right end of the bottom edge.","The end of the cut is 3 units from the right on the bottom.","From the left this is 10 − 3 = 7 units.");
ask("A central vertical cut","A 10 by 6 tile is cut along a line joining the midpoints of the two longer edges. What is the perimeter of each resulting rectangle in units?",cut,[5,5,0],22,
  "Which side is halved?","Each rectangle is 5 by 6 units.","Its perimeter is 2 × (5 + 6) = 22 units.");
ask("The diagonal cut","A rectangle is cut along one diagonal. Which single movement about its centre always takes one triangular piece to the other?",cut,[0,10,0],"A half turn",
  "Track both ends of the diagonal.","A rotation through 180° interchanges opposite corners and swaps the ends of the diagonal.","The remaining two corners swap too. This places one triangle exactly on the other.",["A quarter turn","A half turn","A full turn"]);
ask("A strip for a border","A 10 by 6 tile is cut vertically 4 units from its left side. Find the areas of the two pieces, left first, in square units.",cut,[4,4,0],[24,36],
  "The widths add to 10.","The left piece has area 4 × 6 = 24. The right one has width 6.","The right area is 6 × 6 = 36. Unequal areas rule out congruence.","ordered");
ask("Three possible cuts","Top and bottom distances from the left of a 10 by 6 tile are listed as pairs. Which cuts divide it into congruent pieces? Select all that work.",cut,[6,4,0],"1 and 9|6 and 4|5 and 5",
  "A half turn exchanges distances from opposite ends.","When the two distances add to 10, the midpoint of the cut is the tile centre.","Each listed pair except 3 and 6 adds to 10. The remaining cut gives unequal areas.",["1 and 9","3 and 6","6 and 4","5 and 5"]);
ask("A sloping boundary","A cut goes from 1 unit along the top of a 10 by 6 tile to 7 units along the bottom. Both distances start at the left. Find the left area in square units.",cut,[1,7,0],24,
  "Treat the left piece as a trapezium.","The parallel sides are 1 and 7 units long, with perpendicular distance 6.","Its area is ~\\tfrac12(1+7)\\times6=24~ square units.");
ask("Move only one endpoint","A cut joins the marks 8 on the top and 5 on the bottom of a tile 10 units wide. Both marks are measured from the left. How far must the bottom mark move to give congruent pieces?",cut,[8,5,0],3,
  "Find the target mark, then take the difference.","The matching bottom mark is 10 − 8 = 2.","The mark moves 5 − 2 = 3 units to the left.");
ask("A different width","A rectangle 24 cm wide is split into two pieces by a straight cut through its centre. One end is 9 cm from the left on the top. The other end is how far from the left on the bottom, in centimetres?",cut,[4,6,1],15,
  "Use the same half-turn idea as in the tile experiment.","The distance from the right along the bottom is 9 cm.","The distance from the left is 24 − 9 = 15 cm.");

section("Enrichment · read triangle facts",build,8,[25,27,29,32],
  "Investigating congruence is optional in 0580. Use the marks as evidence. SSS uses three sides. SAS uses two sides and their included angle. ASA uses two angles and the side between them. RHS uses a right angle, the hypotenuse and a shorter side.",
  ["Between the sides","If AB = PQ, BC = QR and angle ABC equals angle PQR, the known angles are between the matching sides. This is SAS. A different angle away from the join would need more care."]);
ask("Three measured edges","One triangle has sides 7, 8 and 12 cm. Another has sides 12, 7 and 8 cm. Which test uses exactly these facts?",facts,[1,0],"SSS",
  "Reorder the numbers before comparing.","Each side of the first has a matching side on the second.","The three equal pairs of sides give side–side–side, SSS.",["ASA","SSS","RHS","SAS"]);
ask("Name the included angle","The two known sides of triangle ABC are AB and BC. Which is the included angle?",facts,[2,0],"ABC",
  "Use the vertex common to the two segments.","AB meets BC at B.","The middle letter is B in the name of angle ABC.",["BAC","ACB","ABC"]);
ask("Fixed hinges","Two pairs of rods are 9 cm and 14 cm long. Each pair is joined at 58°. A third rod closes each triangle. Which test explains why the resulting triangles fit exactly?",facts,[2,0],"SAS",
  "The two given rods meet at the known angle.","Two corresponding sides are equal and the angle between them is equal.","This is side–angle–side, SAS.",["AAA","SAS","RHS","ASA"]);
ask("An edge between angles","A 9 cm baseline has angles of 43° and 69° at its ends. A second triangle uses exactly the same data. Which test uses the marked angles and the baseline?",facts,[3,0],"ASA",
  "Read the data in order from one end of the base.","Angle, side and angle are fixed. The given side joins the marked corners.","The test is ASA.",["RHS","SSS","ASA","SAS"]);
ask("A ladder triangle","Two right-angled triangles each have hypotenuse 17 cm and a shorter side of 8 cm. Which test uses these three pieces of information directly?",facts,[4,0],"RHS",
  "Decide which of the sides is opposite the right angle.","The hypotenuse and one leg match, and the right angle is given.","This gives right angle–hypotenuse–side, RHS.",["SAS","RHS","ASA","AAA"]);
ask("Find the remaining leg","A right-angled triangle is congruent to one with hypotenuse 13 cm and a leg of 5 cm. Find the other leg in centimetres.",facts,[4,0],12,
  "The hypotenuse is the longest side.","By Pythagoras the required squared length is ~13^2-5^2=144~.","The positive square root is 12 cm.");
ask("A missing angle first","Two triangles have matching angles of 48° and 57° and an equal side opposite the 48° angle. Which angle in degrees can you calculate so the known side lies between two known angles?",facts,[3,0],75,
  "The given side joins the vertices other than the 48° corner.","The remaining angle is 180° − 48° − 57° = 75°.","The equal side now lies between the matching 57° and 75° angles.");
ask("Triple angle trap","Two triangles each have angles of 40°, 50° and 90°. Which statement is justified by those facts alone?",facts,[5,0],"They are similar and might be different sizes",
  "Enlarge a right-angled triangle by factor 2.","All three angles are unchanged but the side lengths double.","The angles give similarity, while the scale factor remains unknown.",["They are congruent","They are similar and might be different sizes","Their areas must agree"]);
ask("Which side is the hypotenuse?","In triangles ABC and PQR the right angles are B and Q respectively. Which equal pair would give the hypotenuse condition in RHS?",facts,[4,0],"AC = PR",
  "Find the side that does not touch the right-angled corner.","AC is opposite B. PR is opposite Q.","The required condition is AC = PR.",["AB = PQ","BC = QR","AC = PR"]);
ask("The side marks","In the first fact set in the model, a single tick marks AB and PQ. Two ticks mark BC and QR. Three mark AC and PR. If AB = 9 cm, BC = 12 cm and AC = 15 cm, give QR and PR in centimetres in that order.",facts,[1,0],[12,15],
  "Read the number of ticks on each side.","QR matches BC, and PR matches AC.","QR = 12 cm and PR = 15 cm.","ordered");

section("Enrichment · a swinging compass",build,7,[35,37,39],
  "Hold the ray from P fixed. Point Q is 8 units along the ray and 6 above it. The line PQ makes a fixed angle with the ray. A circle of fixed radius centred on Q can meet the ray more than once.",
  ["Why the angle position matters","Let PQ be 10 and QR be 7. R must lie on the ray beyond P. Its horizontal distance from the foot of the perpendicular is ~\\sqrt{7^2-6^2}=\\sqrt{13}~. Either direction works. The two possible bases have different lengths."]);
ask("A short compass setting","Using the model, set QR to 5 units. How many triangles PQR are possible when R must lie on the ray beyond P?",compass,[5,0],0,
  "Compare 5 with the perpendicular distance to the ray.","The shortest possible distance from Q to the line is 6.","The circle cannot reach the ray. No triangle is possible.");
ask("The first contact","Set QR to 6 units in the compass model. Find PR in units.",compass,[6,1],8,
  "The radius now equals the height of Q above the line.","The circle touches the ray at the foot of the perpendicular through Q.","This point is 8 units from P.");
ask("Two base lengths","Set QR to 8 units. How many different non-degenerate triangles PQR can be drawn on the given ray?",compass,[8,1],2,
  "Count only intersections to the right of P.","The horizontal offset from the foot is ~\\sqrt{8^2-6^2}=\\sqrt{28}~, between 0 and 8.","Both ~8-\\sqrt{28}~ and ~8+\\sqrt{28}~ are positive. There are two triangles.");
ask("Ignore a zero base","In the compass experiment QR is now 10 units. The circle passes through P. Find the only positive value of PR in units.",compass,[10,1],16,
  "Use the perpendicular from Q to split the chord.","The horizontal offset is ~\\sqrt{100-36}=8~. The two intercepts are 8 − 8 and 8 + 8.","A base of zero gives no triangle. PR must be 16 units.");
ask("Why two intersections matter","Suppose QR = 9 in the experiment. The same PQ, the same QR and the same angle at P give two different triangles. Why can the SAS test not be used with these facts?",compass,[9,1],"The given angle is at P, while the sides meet at Q",
  "Find the vertex common to PQ and QR.","The angle between the two known sides is PQR, with vertex Q.","The given angle is at P. Two sides and a non-included angle do not always determine one triangle.",["The given angle is at P, while the sides meet at Q","There are no known sides","SAS needs three angles"]);

section("Enrichment · build an argument",plane,7,[40,41,43],
  "Use the kite model. Segment TB meets LR at O at right angles. When LO = OR, consider the small triangles TOL and TOR first. Give a reason for each equality you use.",
  ["A side that belongs to both","TO is a side of both TOL and TOR. Write TO = TO because it is the same segment. If LO = OR, the two right angles at O lie between equal pairs of sides, so SAS applies."]);
ask("A shared side","In the kite diagram which side belongs to both triangle TOL and triangle TOR?",fold,[5,5,8,0],"TO",
  "Write down the two sets of vertices.","Both triangles contain T and O.","The common side is the segment joining them, TO.",["TL","LR","TO","OB"]);
ask("A reason for the angles","In the kite model, TB is perpendicular to LR at O. Why are angles TOL and TOR equal?",fold,[6,6,9,0],"Each is a right angle",
  "Use the meaning of perpendicular.","Each angle is formed by one arm of LR and the line through T and O.","Both measure 90°. This conclusion holds even before checking LO and OR.",["Each is a right angle","They are vertically opposite","The drawing looks symmetric"]);
ask("Complete the matching order","Given LO = OR and TB perpendicular to LR at O, triangle LOT is congruent to which triangle in corresponding order?",fold,[4,4,6,1],"ROT",
  "O and T each stay in position. L changes to R.","LO = RO, the included angles at O are right angles and OT is shared.","SAS pairs L with R, O with O and T with T, giving ROT.",["ORT","RTO","ROT","TOR"]);
ask("A length from the argument","In the kite diagram TO = 8 cm and LO = OR = 6 cm. TB is perpendicular to LR at O. Find the combined length TL + TR in centimetres.",fold,[6,6,8,0],20,
  "Start with the right triangle TOL.","~TL=\\sqrt{8^2+6^2}=10~ cm. The triangle TOR has the same two legs and included angle.","The corresponding length TR is also 10 cm. Their sum is 20 cm.");

section("Enrichment · test a conclusion",plane,7,[44,46],
  "A conclusion must follow from the stated facts. Try moving one point while keeping every given fact true. If the proposed conclusion can change, a condition is missing.",
  ["Move just one endpoint","Keep TB perpendicular to LR and keep O fixed. Slide R away from O. Both angles at O remain right angles but the two small triangles can now have different areas. Perpendicularity alone does not make O a midpoint."]);
ask("From halves to angles","Suppose TL = TR and BL = BR in quadrilateral TLBR. The two halves share TB. Which test directly shows that triangles TLB and TRB are congruent?",fold,[7,7,10,0],"SSS",
  "Count known side pairs, including the shared side.","TL = TR, BL = BR and TB = TB.","Every pair of corresponding sides is equal. The test is SSS.",["ASA","SAS","SSS","RHS"]);
ask("A bisected angle","Triangles TLB and TRB are congruent in that order, and TB lies inside angle LTR. If angle LTB is 31°, find angle LTR in degrees.",fold,[4,4,7,1],62,
  "Identify the other angle at T.","Angle BTR corresponds to LTB, so each is 31°.","The whole angle is 31° + 31° = 62°.");
ask("An incomplete claim","A pupil says the two halves of any quadrilateral cut by perpendicular diagonals must be congruent. Keep TO = 8, OB = 4 and LO = 5 in the model. Which OR disproves the claim for halves split along TB?",fold,[5,5,8,0],"OR = 7",
  "Compare the two areas with base TB.","TB is 12, so the left area is 12 × 5 ÷ 2 = 30. With OR = 7 the right area is 42.","The areas differ although the diagonals are perpendicular. Congruence is impossible.",["OR = 5","OR = 7"]);

section("Exit · use the vocabulary",plane,5,[47,48,49],
  "Decide whether the shapes match in size as well as shape. Read corresponding vertices in order and look for an exact fit.");
ask("Exit · trace and flip","A cut-out is turned over, then rotated through a quarter turn. Every point on its boundary fits a second shape exactly. Which word describes the match in both size and shape?",move,[90,1,100,0],"Congruent",
  "The paper was not resized.","The tracing fits all the way around, including after the flip.","An exact fit means congruent.",["Perpendicular","Parallel","Congruent"]);
ask("Exit · correspondences","Triangles ABC and YXZ are congruent in the stated order. AC is 11 cm and angle B is 72°. Give YZ in centimetres and angle X in degrees in that order.",move,[180,0,100,0],[11,72],
  "A matches Y, B matches X and C matches Z.","AC matches YZ, so YZ = 11 cm.","Angle X equals angle B, so it is 72°.","ordered");
ask("Exit · a rectangular copy","A 5 cm by 12 cm rectangle is compared with a 6 cm by 10 cm rectangle. Which statement is correct?",measure,[5,12,6,10],"Equal areas but different side lengths",
  "Calculate the products and compare the shorter sides.","Both areas are 60 cm². The short sides are 5 cm and 6 cm.","Their areas agree but their side lengths rule out an exact fit.",["Congruent after turning","Equal areas but different side lengths","Equal perimeters and different areas"]);

export const congruenceDeck=assemble(course[57],groups,cards,{model:move,seed:[270,1,100,0]},{
  hook:"Can you make the two patterns coincide without changing their size? What would you check before cutting a second piece of material?",
  objective:"Use congruent and similar accurately, identify matching measurements and recognise when a tracing fits exactly.",
  success:"I can match vertices after a turn or flip and give a counterexample to a claim about equal areas. The triangle investigations are optional enrichment.",
  codes:"C4.1 / E4.1",
  homework:"Draw two different rectangles of area 48 square units. Draw a congruent copy of one after a quarter turn. Label matching sides. Optional: cut a rectangle through its centre and describe how one piece fits the other.",
  examples,
  notes:[
    ["Congruent","Same size and shape. A translation, rotation or reflection preserves lengths and angles. A tracing can fit exactly."],
    ["Similar","The same shape can occur at another size. Congruent figures are similar with scale factor 1."],
    ["Counterexample","Equal area alone or equal perimeter alone does not establish an exact fit. Try changing the side lengths of a rectangle."],
    ["Optional triangle tests","SSS uses three sides. SAS needs the angle between two sides. ASA uses two angles and the included side. RHS uses a right angle, the hypotenuse and a leg."],
    ["Optional reasoning","AAA fixes shape but need not fix size. SSA can allow two triangles. Give reasons for equal sides and angles before drawing a conclusion."]
  ]
});
