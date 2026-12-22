import {assemble,course} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";
import type {SimilarityModel} from "./public-similarity-tools";

const {groups,cards,examples,section,ask}=lessonCards<SimilarityModel>();
const lengths="geometry-similar-lengths",areas="geometry-similar-areas-volumes";
const hinge="shapeHinge",bars="shapeLength",tiles="shapeTiles",ring="shapeRing";
const boxes="shapeBoxes",stack="shapeStack",back="shapeRecover",tip="shapeTip";

section("What changes when a shape turns?",lengths,6,[1,3,6],
  "Two shapes are similar when corresponding angles agree and all matching lengths have the same ratio. Turning a shape can move its longest side from the bottom to the left.",
  ["A rotated print","A photograph measures 9 cm by 6 cm. A portrait display measures 20 cm by 30 cm. Rotate the print and compare long to long, short to short. Both ratios are 10/3. All four angles are right angles, so the display has the right shape."]);
ask("The brass hinge","Two rhombi have sides 5 cm and 7 cm. Their acute angles are 60° and 75°. Which statement is true?",hinge,[60,75,140,0],"Their angles rule out similarity",
  "Look at both the acute and obtuse angles.","The angle sets are 60°, 120° and 75°, 105°.","The side ratios agree but there are no equal corresponding angles.",["All rhombi are similar","Their angles rule out similarity","Only the size matters"]);
ask("Match the corner","Frame A is a rhombus with one angle of 68°. Frame B is similar. What is the obtuse angle of B in degrees?",hinge,[68,68,130,154],112,
  "Two adjacent angles add to 180°.","The obtuse angle of A is 180° − 68°.","Similarity preserves that angle, so B has an obtuse angle of 112°.");
ask("A poster on its side","A landscape poster is 15 cm wide and 10 cm high. Which rectangular screens could display the whole poster without stretching or margins, allowing a quarter turn? Select all that work.",bars,[3,6,2],"30 by 20|18 by 27",
  "Reduce the ratio of the longer edge to the shorter.","15 : 10 simplifies to 3 : 2. The same ratio holds for 30 : 20 and 27 : 18.","24 : 18 reduces to 4 : 3. The square screen has ratio 1 : 1.",["30 by 20","24 by 18","18 by 27","16 by 16"]);
ask("Follow a side around a pentagon","ABCDE and PQRST are similar pentagons in the stated order. After a half turn of the second shape, which edge still matches EA?",bars,[4,7,9],"TP",
  "Match letters by their positions in the names.","E is fifth, like T. A is first, like P.","EA therefore corresponds to TP, whatever the orientation.",["PQ","ST","TP","QR"]);
ask("A joint between two rods","In similar quadrilaterals KLMN and WXYZ, angle L is 103° and angle N is 81°. Give angles X and Z in degrees, in that order.",bars,[4,5,8],[103,81],
  "List the vertices in matching pairs.","K matches W, L matches X, M matches Y and N matches Z.","The angles at X and Z are 103° and 81° respectively.","ordered");
ask("Two tests for a copy","Which facts together guarantee that two convex quadrilaterals are similar in a given order? Select the two general conditions.",hinge,[74,74,115,91],"Equal corresponding angles|One ratio for all matching sides",
  "Imagine changing the angle of a rhombus or stretching a rectangle sideways.","Matching angles control the corners. Matching side ratios keep the same proportions.","A common perimeter or a single matching diagonal is not part of this test.",["Equal corresponding angles","Equal perimeters","One ratio for all matching sides","One equal diagonal"]);
ask("Resize a label","A label is changed from 8 cm by 5 cm to 12 cm by 9 cm. Which comparison identifies the fault?",bars,[8,12,5],"The length factors are 1.5 and 1.8",
  "Compare each new edge with the matching old edge.","12 ÷ 8 = 1.5 and 9 ÷ 5 = 1.8.","The factors differ, so the label was stretched.",["Both edges grew by 4 so it is similar","The length factors are 1.5 and 1.8","The area is larger so it is similar"]);
ask("Copies of a regular tile","Which pairs are always similar? Select every correct answer.",hinge,[90,90,80,40],"Two squares|Two regular hexagons",
  "Regular polygons with the same number of sides have matching angles.","All sides of each regular polygon are equal. A single length factor matches all sides of the other.","Rectangles can have different proportions. Rhombi can have different angles.",["Two squares","Two rectangles","Two regular hexagons","Two rhombi"]);

section("Lengths, perimeters and units",lengths,8,[9,12,15,18],
  "Choose the direction first. Divide the new length by the original length in the same units. Multiply every other length, including the entire perimeter, by that factor.",
  ["A pattern for a sail","A 45 mm edge becomes 18 cm. In millimetres the length factor is 180 ÷ 45 = 4. A seam of 62 mm becomes 248 mm, or 24.8 cm. To go back, divide by 4."]);
ask("Badge to sign","The width of a badge changes from 4 cm to 10 cm on a similar sign. Its original height is 7 cm. Find the height on the sign in centimetres.",bars,[4,10,7],17.5,
  "How many original widths fit into the new width?","The multiplier is 10 ÷ 4 = 2.5.","The new height is 7 × 2.5 = 17.5 cm.");
ask("A narrow cut-out","A cut-out is reduced so an 11 cm edge becomes 6 cm. Give the exact linear factor from the original to the copy.",bars,[11,6,4],"6/11",
  "The copy is smaller.","Use new length divided by original length.","The factor is ~6/11~, which is less than 1.");
ask("Trace the outline","Corresponding sides of similar hexagons are 8 cm and 5 cm. The larger hexagon has perimeter 44 cm. Find the smaller perimeter in centimetres.",bars,[8,5,44],27.5,
  "All six sides have the same multiplier.","The factor from large to small is ~5/8~.","The sum of the sides scales too, giving ~44\\times5/8=27.5~ cm.");
ask("Concert backdrop","A border 72 mm long on a sketch becomes 2.16 m on the backdrop. A different edge on the sketch is 95 mm. How long is this edge on the backdrop in metres?",bars,[1,3,9],2.85,
  "Convert 2.16 m to millimetres.","2160 ÷ 72 = 30. Each original millimetre becomes 30 mm.","95 × 30 = 2850 mm, or 2.85 m.");
ask("Original from a reduction","Two similar arrows have shaft lengths of 9 cm and 4 cm. On the shorter arrow the head is 2.8 cm wide. Find the original larger width in centimetres.",bars,[4,9,3],6.3,
  "Start with the known width on the small arrow.","The multiplier back to the original is 9/4.","~2.8\\times9/4=6.3~ cm.");
ask("A pair of diagonals","The heights of two similar kites are in the ratio 5 : 8. The shorter kite has diagonals 15 cm and 10 cm. Give the corresponding lengths on the taller kite in that order, in centimetres.",bars,[5,8,15],[24,16],
  "A diagonal joins the same pair of corresponding corners.","Multiply both given lengths by 8/5.","~15\\times8/5=24~ and ~10\\times8/5=16~.","ordered");
ask("Extra edging","Two similar panels have widths in the ratio 7 : 10. The bigger panel needs 48 cm more edging. Find the perimeter of the smaller panel in centimetres.",bars,[7,10,14],112,
  "The extra edging represents the difference in ratio parts.","10 − 7 = 3 parts represent 48 cm. One part represents 16 cm.","The smaller perimeter is 7 × 16 = 112 cm.");
ask("A matched pair of arches","The widths of similar arches are 2.4 m and 3.6 m. Together their heights total 8.5 m. Find the taller height in metres.",bars,[2,3,4],5.1,
  "Reduce the width ratio and split the total height.","The reduced ratio is 2 : 3. Each of five parts is 8.5 ÷ 5 = 1.7 m.","The taller height is 3 × 1.7 = 5.1 m.");
ask("Two photocopies","One copy is made at 120% of the original linear size. A second machine makes a copy of that one at 75%. What percentage of the original length remains?",bars,[10,9,20],90,
  "Each machine acts on its own input.","The combined multiplier is 1.2 × 0.75 = 0.9.","Each final length is 90% of the original.");
ask("A path across a map","A 6 cm road on one map measures 9 cm on a similar map. A path is 22.5 cm on the second map. How many millimetres long is the path on the first?",bars,[9,6,15],150,
  "Return to the first map before changing units.","~22.5\\times6/9=15~ cm.","Each centimetre contains 10 mm, so the required length is 150 mm.");

section("Extended · two directions of growth",areas,7,[19,21,25],
  "Count rows and columns. When each length is multiplied by k, every unit of area is replaced by k squared units of area. This applies to curved shapes as well as polygons.",
  ["A mosaic","A square design grows from side 4 to side 6. Count 16 tiles and 36 tiles. The area factor is 36/16 = 9/4. A painted section of area 12 cm² becomes ~12\\times9/4=27~ cm²."]);
ask("A grid prediction","In the model compare squares of sides 2 and 6 units. How many copies of the small square tile the larger one without gaps?",tiles,[2,6,0],9,
  "Count the copies along a row and the number of rows.","Three copies fit along each edge.","Three rows of three give nine copies.");
ask("Shorter edges","All lengths of a silhouette are multiplied by 0.4. Which factor multiplies the area?",tiles,[5,2,1],0.16,
  "There are two dimensions in area.","Use ~k^2~ with k = 0.4.","~0.4^2=0.16~.");
ask("A curved patch","Similar curved patches have matching widths of 8 and 12 cm. The smaller area is 36 cm². Find the larger area in cm².",tiles,[8,12,1],81,
  "A curved boundary does not change the exponent.","The length factor is 12/8 = 3/2, so the area factor is 9/4.","~36\\times9/4=81~ cm².");
ask("A triangular pennant","The base of a pennant grows from 14 cm to 21 cm, and the height changes in the same proportion. What happens to its area?",tiles,[2,3,1],"It is multiplied by 2.25",
  "Use half base times perpendicular height.","Both measurements have factor 21/14 = 1.5. The constant half stays the same.","The area factor is 1.5 × 1.5 = 2.25.",["It is multiplied by 1.5","It is multiplied by 2.25","It is multiplied by 3"]);
ask("A change of logo size","A similar logo has lengths 30% greater than the original. What is the percentage increase in the printed area?",tiles,[7,9,1],69,
  "First find the new area as a percentage of the original.","The length factor is 1.3, so the area factor is ~1.3^2=1.69~.","The new area is 169% of the old area. The increase is 69%.");
ask("Shrinking fabric","A motif shrinks uniformly to 85% of its length after washing. What percentage of the original area is lost?",tiles,[10,8,1],27.75,
  "Calculate the fraction retained first.","~0.85^2=0.7225~, so 72.25% remains.","The loss is 100% − 72.25% = 27.75%.");
ask("A smaller enamel plaque","Two similar plaques have perimeters 35 cm and 49 cm. The larger has area 147 cm². Find the smaller area in cm².",tiles,[7,5,1],75,
  "A perimeter ratio is a length ratio.","From large to small, the linear factor is 35/49 = 5/7.","~147\\times(5/7)^2=75~ cm².");
ask("Model garden","A plan uses a length scale of 1 : 200. A flower bed covers 23 cm² on the plan. Find its actual area in m².",tiles,[1,2,1],92,
  "How many metres does 1 cm on the plan represent?","200 cm is 2 m, so each square centimetre represents 2 m × 2 m.","23 such squares represent 23 × 4 = 92 m².");
ask("Choose a valid explanation","A pupil says that increasing every length by 10% increases the area by 20%. Which explanation corrects this?",tiles,[10,11,1],"There is an extra 1% from the corner",
  "Draw a 10 by 10 square inside an 11 by 11 square.","The added strips each have area 10. The new corner contributes another 1.","The increase is 21 out of 100, or 21%.",["Area is measured in units of length","There is an extra 1% from the corner","All percentages double exactly"]);
ask("The curved border","A circular window of radius 6 dm has a surround 2 dm wide. What fraction of the complete disc, including the surround, is the surround?",ring,[6,2],"7/16",
  "The outside radius includes the surround.","The inner area is ~(6/8)^2=9/16~ of the whole area.","The surround takes ~1-9/16=7/16~.");

section("Extended · recover a length",areas,7,[29,33,36],
  "For similar shapes divide the areas in the required direction. Take the positive square root of that ratio to obtain a length factor. Check that a smaller area gives a smaller length.",
  ["The two rugs","A pair of similar rugs has areas of 32 m² and 50 m². Divide by 2 to get 16 : 25. Taking square roots gives 4 : 5. A 4.8 m length on the first rug becomes 6 m on the second."]);
ask("Reverse a tiled area","The areas of two similar leaves are in the ratio 16 : 81. Find the linear factor from the first leaf to the second.",tiles,[4,9,1],2.25,
  "Use the positive square roots of both numbers.","The length ratio is 4 : 9.","From the first to the second multiply by 9/4 = 2.25.");
ask("Museum floor plans","The areas of the same gallery on two similar plans are 27 cm² and 75 cm². Its length on the smaller plan is 12 cm. Find the length in centimetres on the larger plan.",tiles,[3,5,1],20,
  "Reduce the area ratio before taking roots.","27 : 75 = 9 : 25, giving length ratio 3 : 5.","~12\\times5/3=20~ cm.");
ask("Find a smaller perimeter","The areas of similar badges are 98 mm² and 162 mm². The larger badge has perimeter 54 mm. Find the smaller perimeter in millimetres.",tiles,[9,7,1],42,
  "Perimeters scale like lengths.","98 : 162 reduces to 49 : 81. Take square roots to get 7 : 9.","~54\\times7/9=42~ mm.");
ask("A reduction in area","A drawing is reduced to 64% of its area. By what percentage has its height decreased?",tiles,[5,4,1],20,
  "Use 0.64 as an area multiplier.","The length factor is ~\\sqrt{0.64}=0.8~.","The height is 80% of the old height. It has decreased by 20%.");
ask("A puzzle about two rectangles","Rectangle A measures 3 cm by 12 cm. Rectangle B measures 6 cm by 6 cm. They have the same area. Can the area ratio be used to conclude that their corresponding lengths are equal?",tiles,[6,6,1],"No, their proportions differ",
  "First check whether the rectangles are similar.","A has long side to short side 4 : 1. B has ratio 1 : 1.","A common area cannot establish similarity. The length rule cannot be applied.",["Yes, both areas are 36 cm²","No, their proportions differ","Yes, all their angles match"]);
ask("Find the inner radius","The border of a circular sign covers 5/9 of its total area. The outside radius is 21 cm. Find the inside radius in centimetres.",ring,[2,1],14,
  "Recover the fraction taken by the inner disc.","The inner area fraction is 4/9. The radius fraction is its square root, 2/3.","~21\\times2/3=14~ cm.");
ask("A circular mat","A round mat has a central design of radius 8 cm covering 16/25 of the mat. Find the width of the plain border in centimetres.",ring,[8,2],2,
  "Find the full radius before the width.","The inner to outer radius ratio is 4 : 5. The outer radius is ~8\\times5/4=10~ cm.","The width of the ring is 10 − 8 = 2 cm.");
ask("Area difference","Matching heights of two similar sails are 3 m and 5 m. The larger sail has 48 m² more fabric area than the smaller. Find both areas, smaller first, in m².",tiles,[3,5,1],[27,75],
  "How many area parts make the difference?","The area ratio is 9 : 25. The difference of 16 parts is 48 m², so each part is 3 m².","The areas are 9 × 3 = 27 m² and 25 × 3 = 75 m².","ordered");
ask("Two views of a field","Two similar plans of a field have areas 40 cm² and 90 cm². A hedge is 3.2 cm longer on the larger plan. Find the smaller representation of the hedge in centimetres.",tiles,[2,3,1],6.4,
  "Reduce the area ratio and then recover a length ratio.","40 : 90 = 4 : 9, so the lengths are in the ratio 2 : 3.","The difference is one part, 3.2 cm. Two parts give 6.4 cm.");

section("Extended · wrap a solid",areas,6,[38,41,45],
  "Surface area measures the material covering a solid. Each corresponding patch has two dimensions. On similar solids each patch has the same area factor, including a curved patch.",
  ["An open tray","An open tray needs 160 cm² of foil to line its base and walls. A similar tray has all lengths 1.5 times as large. Lining the same parts needs ~160\\times1.5^2=360~ cm². Neither tray has a lid."]);
ask("Wrap two parcels","Every edge of a box is doubled to make a similar box. How many times as much paper covers the new box, ignoring overlaps?",boxes,[1,2,30,0],4,
  "Consider one rectangular face.","Both of its dimensions double, so its area is multiplied by 4.","All six faces have the same factor, so the total area also has factor 4.");
ask("A storage case","Similar closed cases have widths of 30 cm and 50 cm. The smaller case has surface area 2700 cm². Find the larger surface area in cm².",boxes,[3,5,72,0],7500,
  "Use the ratio of corresponding widths.","The linear factor is 5/3. Its square is 25/9.","~2700\\times25/9=7500~ cm².");
ask("Paint a scale model","A full-size object needs paint for 24 m². Its similar display model is one twentieth of the height. What area in cm² needs paint on the model?",boxes,[10,1,132,0],600,
  "There are 10 000 cm² in one square metre.","The area factor is ~1/20^2=1/400~. The model needs ~24/400=0.06~ m².","0.06 × 10 000 = 600 cm².");
ask("Which quantities use a square?","For two similar hollow containers with corresponding inner and outer surfaces, select every quantity with factor k² when lengths scale by k.",boxes,[3,4,114,0],"Area of a lid|Total inside surface area",
  "Decide how many directions are measured.","The rim is a length and the capacity is a volume.","Lid area and inside surface area both measure two dimensions.",["Rim length","Area of a lid","Capacity","Total inside surface area"]);
ask("Curved surface","Similar lampshades have diameters of 12 cm and 18 cm. Fabric for the smaller curved surface costs £4.80. At a fixed cost per unit area and with no waste, how much in pounds does the larger covering cost?",boxes,[2,3,18,0],10.8,
  "Cost is proportional to area for this material.","Diameter factor 18/12 gives surface factor 9/4.","The cost is ~4.80\\times9/4=10.80~ pounds.");
ask("A carved sphere","A spherical bead has radius 5 mm. A second has radius 4 mm. What percentage of the larger bead’s surface area does the smaller one have?",boxes,[5,4,206,0],64,
  "Compare the radii from large to small.","The surface factor is ~(4/5)^2=16/25~.","16/25 of 100% is 64%.");
ask("Small ornaments","Two similar ornaments have surface areas 125 cm² and 245 cm². The smaller stands 15 cm high. Find the height of the larger in centimetres.",back,[5,7,2,65],21,
  "Take a square root to return to height.","125 : 245 = 25 : 49, so the length ratio is 5 : 7.","~15\\times7/5=21~ cm.");
ask("A misleading height","In the parcel model match the base lengths, then double only the height of B. Why does squaring this height factor fail to give the surface area factor?",boxes,[4,4,49,1],"Base areas stay fixed while wall areas double",
  "Watch the top face as the height changes.","No single factor multiplies all the dimensions. Only the height doubles.","Each wall doubles in area, but neither base changes, so the boxes are not similar.",["Base areas stay fixed while wall areas double","Every face doubles","Every face quadruples"]);

section("Extended · build a volume",areas,7,[46,48,52,55],
  "A layer of a similar solid has area factor k² and the depth contributes another factor k. Volume and capacity therefore have factor k³ when the inside dimensions scale together.",
  ["A crate of cubes","A 3 by 3 by 3 cube contains 27 unit cubes. A 6 by 6 by 6 cube contains 216. Doubling each edge makes four times as many in each layer and twice as many layers, so the total is eight times as large."]);
ask("Just one layer","Use a 5 by 5 by 5 stack. Keep one horizontal layer. Give the number of cubes in the layer and in the full stack, in that order.",stack,[5,4,34],[25,125],
  "Count a row and then count rows.","One layer has 5 × 5 = 25 cubes.","Five layers give 25 × 5 = 125 cubes.","ordered");
ask("Peel two layers","From a solid cube with 6 unit cubes along each edge, remove two complete horizontal layers. How many cubes remain?",stack,[6,2,63],144,
  "The base does not shrink.","There are 6 × 6 = 36 cubes in each layer. Four layers remain.","4 × 36 = 144 cubes remain in a cuboid.");
ask("Expand a mould","A mould produces a similar solid at 150% of each original length. The original volume is 80 cm³. Find the new volume in cm³.",boxes,[2,3,228,0],270,
  "150% of a length is 1.5 times that length.","The volume factor is ~(3/2)^3=27/8~.","~80\\times27/8=270~ cm³.");
ask("A smaller jug","The inside lengths of a second jug are 3/4 of those of a similar 2 litre jug. Find the new capacity in millilitres.",boxes,[4,3,144,0],843.75,
  "Work in millilitres and use three dimensions.","2 litres is 2000 ml. The capacity factor is 27/64.","~2000\\times27/64=843.75~ ml.");
ask("A pair of candles","Two geometrically similar solid candles are made of the same wax. Their heights are 6 cm and 10 cm. The shorter one has mass 54 g. Find the mass of the taller one in grams.",boxes,[3,5,300,0],250,
  "For the same density, mass follows volume.","The volume ratio is ~3^3:5^3=27:125~.","~54\\times125/27=250~ g.");
ask("A stack without its top","A builder removes one full layer of unit cubes from a cube of side 4 units. What fraction of the original volume remains?",stack,[4,1,97],"3/4",
  "The new solid has dimensions 4, 4 and 3.","The volume is 48 instead of 64.","48/64 = 3/4. Cubing 3/4 would incorrectly shrink all the dimensions.");
ask("Larger tank","Each internal length of a tank increases by 20%. Find the percentage increase in capacity.",boxes,[5,6,47,0],72.8,
  "Compare the new capacity with the original.","~1.2^3=1.728~, so the new capacity is 172.8% of the original.","Subtract the original 100% to obtain a 72.8% increase.");
ask("Sheet and filling","An ornament is made at 2.5 times its original linear size. Give the factors for its outer coating area and its solid filling volume, in that order.",boxes,[2,5,219,0],[6.25,15.625],
  "Use two different powers of the same number.","The coating area factor is ~2.5^2=6.25~.","The solid filling factor is ~2.5^3=15.625~.","ordered");
ask("A costly assumption","A new box has twice the original length, twice the width and four times the height. What is the volume factor?",boxes,[3,6,312,1],16,
  "Multiply the three individual dimension factors.","The base area has factor 2 × 2 = 4. The height has factor 4.","The volume factor is 4 × 4 = 16. A common scale factor does not exist.");
ask("Model reservoir","A scale model of the inside of a reservoir uses lengths at 1 : 50. The model holds 320 ml. Find the corresponding actual capacity in cubic metres.",boxes,[1,5,85,0],40,
  "One millilitre is one cubic centimetre.","Multiply 320 cm³ by ~50^3~ to get 40 000 000 cm³.","Divide by ~100^3~ to obtain 40 m³.");

section("Extended · work back from a solid",areas,7,[56,59,62],
  "Start at the measurement you know. Take a cube root for volume or a square root for area. Use this length factor to reach the measurement you want.",
  ["Two crystal models","Volumes of 54 cm³ and 250 cm³ reduce to the ratio 27 : 125. The lengths are in the ratio 3 : 5. Corresponding face areas are therefore in the ratio 9 : 25."]);
ask("Which root?","The volume of one solid is 64 times that of a similar solid. Which calculation gives the factor for the height, from smaller to larger?",back,[1,4,3,40],"Cube root of 64",
  "Look for the number whose third power is 64.","~4^3=64~, so the length factor is 4.","Use the positive cube root. A square root would undo an area factor.",["64 divided by 3","Square root of 64","Cube root of 64"]);
ask("The tall and short bottles","Two similar bottles have internal capacities 135 ml and 320 ml. The first has internal height 18 cm. Find the second internal height in centimetres.",back,[3,4,3,17],24,
  "Divide both volumes by 5 first.","135 : 320 = 27 : 64. The cube roots give the length ratio 3 : 4.","~18\\times4/3=24~ cm.");
ask("Recover a diameter","The volumes of two similar bowls are 16π cm³ and 250π cm³. The larger diameter is 35 cm. Find the smaller diameter in centimetres.",back,[5,2,3,190],14,
  "The common factor π cancels.","16 : 250 = 8 : 125. Cube roots give 2 : 5.","The smaller diameter is ~35\\times2/5=14~ cm.");
ask("Volume to paint","A small statue has volume 56 cm³ and surface area 96 cm². A similar statue has volume 189 cm³. Find its surface area in cm².",back,[2,3,3,233],216,
  "Reduce the volume ratio using 7.","56 : 189 = 8 : 27, so lengths have ratio 2 : 3.","The area factor is 9/4. The new area is ~96\\times9/4=216~ cm².");
ask("Paint to volume","Two similar models have corresponding painted areas 45 and 80 cm². The smaller volume is 81 cm³. What is the larger volume in cm³?",back,[3,4,2,335],192,
  "Start by taking square roots of the area ratio.","45 : 80 = 9 : 16. Lengths have ratio 3 : 4.","The volume is ~81\\times(4/3)^3=192~ cm³.");
ask("A pair of similar solids","Similar solids have volumes in the ratio 125 : 343. Their total surface area is 444 cm². Find the two surface areas, smaller first, in cm².",back,[5,7,3,137],[150,294],
  "Convert the volume ratio to a surface area ratio.","Cube roots give 5 : 7, then squares give 25 : 49. Each of the 74 parts is 6 cm².","The surface areas are 25 × 6 = 150 cm² and 49 × 6 = 294 cm².","ordered");
ask("A smaller trophy","An exact scale copy has 51.2% of the volume of the original trophy. By what percentage is the area of its surface smaller?",back,[5,4,3,291],36,
  "Find the length factor before the surface factor.","~0.8^3=0.512~, so the area multiplier is ~0.8^2=0.64~.","The new area is 64% of the original. It is 36% smaller.");
ask("Use the difference","Two similar solids have surface areas in the ratio 4 : 9. The difference in their volumes is 95 cm³. Find the larger volume in cm³.",back,[2,3,2,29],135,
  "Convert from squares to cubes through lengths.","Lengths have ratio 2 : 3. Volumes have ratio 8 : 27, with a difference of 19 parts.","95 ÷ 19 = 5 cm³ per part, so 27 parts give 135 cm³.");

section("Extended · cut a cone",areas,7,[64,66,69],
  "A cut parallel to the base leaves a smaller similar cone at the tip. The remaining solid is a frustum. Compare the tip with the complete cone, then subtract the tip from the whole.",
  ["A cut near the vertex","A 15 cm cone is cut 3 cm down from its vertex. The small cone has height fraction 1/5 and volume fraction 1/125. From a complete volume of 500 cm³, remove 4 cm³. The frustum has volume 496 cm³."]);
ask("Choose the similar pair","A plane parallel to the base cuts through a cone. Which pair must be similar?",tip,[3,5,67,1],"Tip cone and original cone",
  "Use a vertical section through the axis.","The section shows a small triangle inside a larger one, with parallel bases and a shared vertex.","The small cone is a scaled copy of the whole cone. The frustum has two circular ends.",["Tip cone and original cone","Frustum and original cone","Tip cone and frustum"]);
ask("A halfway cut","A cone of volume 720 cm³ is cut parallel to its base at half its height. Find the volume of the small cone in cm³.",tip,[4,4,111,1],90,
  "Which fraction is a length and which is a volume?","The tip has half the original height. Its volume fraction is ~(1/2)^3=1/8~.","720 ÷ 8 = 90 cm³.");
ask("Subtract the tip","The height of a cone is 15 cm. A parallel cut leaves a tip 6 cm high. The whole cone has volume 625 cm³. Find the volume of the frustum in cm³.",tip,[6,9,15,0],585,
  "Compare the tip height with the complete height.","6/15 = 2/5. The tip volume is ~625\\times8/125=40~ cm³.","The remaining volume is 625 − 40 = 585 cm³.");
ask("Radii instead of heights","A frustum has top radius 3 cm and base radius 5 cm. The two ends are parallel. What fraction of the original cone’s volume remains?",tip,[3,2,240,0],"98/125",
  "The two radii are corresponding lengths of the tip and whole cone.","The small cone has fraction ~(3/5)^3=27/125~ of the volume.","The frustum has fraction ~1-27/125=98/125~.");
ask("Position of a cut","The removed tip of a cone has volume 64 cm³, leaving a frustum of volume 936 cm³. The original cone was 25 cm high. How far from the vertex in centimetres was the parallel cut?",tip,[2,3,327,1],10,
  "Add the two volumes to reconstruct the original cone.","The tip volume fraction is 64/1000. Take the cube root to get 4/10.","The cut is ~25\\times4/10=10~ cm from the vertex.");
ask("Reconstruct the cone","A parallel cut leaves a frustum of height 12 cm and a tip of height 8 cm. The frustum has volume 702 cm³. Give the volumes of the original cone and the tip in that order, in cm³.",tip,[8,12,80,0],[750,48],
  "The original height is the sum of the two pieces.","The tip fraction is ~(8/20)^3=8/125~. The frustum represents 117/125, so one part is 702 ÷ 117 = 6 cm³.","The original volume is 125 × 6 = 750 cm³. The tip volume is 8 × 6 = 48 cm³.","ordered");

section("Exit · choose the dimension",areas,5,[70,71,72],
  "For each question name the matching pair of lengths and the power needed. Check your result against the direction of the change.");
ask("Exit · a matching border","A 12 cm side of a picture becomes 9 cm in a similar copy. The original perimeter is 52 cm. Find the new perimeter in centimetres.",bars,[12,9,26],39,
  "Perimeter is a sum of lengths.","The linear factor is 9/12 = 3/4.","The new perimeter is ~52\\times3/4=39~ cm.");
ask("Exit · from surface to capacity","Two similar open containers with negligible wall thickness have surface areas in the ratio 25 : 36. The smaller holds 375 ml. Find the larger capacity in millilitres.",back,[5,6,2,218],648,
  "Check whether you are starting with areas or volumes.","Take square roots for length ratio 5 : 6. Cube to get capacity ratio 125 : 216.","~375\\times216/125=648~ ml.");
ask("Exit · keep the lower piece","A cut parallel to the base removes a cone whose height is one third of the original. What fraction of the original volume is in the frustum?",tip,[1,2,161,1],"26/27",
  "Start with the removed tip.","Its volume fraction is ~(1/3)^3=1/27~.","The remaining fraction is ~1-1/27=26/27~.");

export const similarityDeck=assemble(course[56],groups,cards,{model:stack,seed:[4,3,38]},{
  hook:"Double the edge of a cube. How many times as much paper would wrap it? How many times as much sand would fill it?",
  objective:"Match lengths on similar shapes, choose the right power for areas and volumes, and work back from a measurement to a scale factor.",
  success:"I can check similarity, justify the exponent for a measurement and subtract a smaller similar cone to find a frustum volume.",
  codes:"C4.4 / E4.4",
  homework:"Sketch two similar labels. Choose a non-integer scale factor and compare the perimeters and areas. Extended: design a parallel cut that removes exactly 12.5% of a cone by volume. Explain your choice of height.",
  examples,
  notes:[
    ["Lengths","Check corresponding angles and a common ratio of sides. Divide new length by original length in the same units. Perimeters also have factor k."],
    ["Extended · areas","Both dimensions grow. The area or surface area factor is ~k^2~. A given area ratio gives a length ratio by positive square roots."],
    ["Extended · volumes","Scale the cross-section and the depth. The volume factor is ~k^3~. Use positive cube roots to return to lengths."],
    ["Change of measure","Find the length factor first. For example, volume ratio 8 : 125 gives lengths 2 : 5 and surface areas 4 : 25."],
    ["Parallel cuts","Compare a small cone with the complete cone. If the small height is fraction r of the whole, the remaining frustum holds fraction ~1-r^3~ of the volume."]
  ]
});
