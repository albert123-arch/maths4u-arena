import {assemble,course} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";
import type {PerimeterModel} from "./public-perimeter-tools";
const {groups,cards,examples,section,ask}=lessonCards<PerimeterModel>();

section("Edge, face, space","mensuration-units",6,[1,6,13],"Choose a measure before changing units. Turn the cube to count rows, then layers.",
  ["A cube made of smaller cubes","A 2 cm edge holds 20 millimetres. Its square face holds 20 rows of 20 small squares. Fill 20 layers to get ~20^3=8000~ cubic millimetres."]);
const unit="paUnits";
ask("Ribbon order","A maker trims the four edges around the lid of a wooden box. Which unit belongs on the ribbon order?",unit,[4,36],"cm",
  "Imagine pulling the ribbon straight.","The ribbon follows a path along the edges.","Order a length in cm.",["cm²","cm","cm³"]);
ask("Label stock","Which jobs need an area measurement?",unit,[5,28],"Cover a lid|Paint the four walls",
  "Count square patches.","Both the lid and the walls are surfaces.","Filling needs volume. A single edge needs length.",["Fill a tank","Cover a lid","Measure a hinge pin","Paint the four walls"]);
ask("Matching measures","Select every expression for the space occupied by one litre of water.",unit,[10,65],"1000 cm³|1 dm³|1000 mL",
  "One millilitre fills one cubic centimetre.","A cube measuring 10 cm each way holds 1000 cm³.","That is one cubic decimetre, or 1000 mL.",["1000 cm³","1 dm³","100 cm³","1000 mL"]);
ask("Trail marker","A trail runs 1.8 km along a river and then 250 m uphill. Give its total length in metres.",unit,[2,12],2050,
  "Change the longer distance first.","1.8 km = 1800 m.","The trail is 1800 + 250 = 2050 m long.");
ask("Two edges","A frame strip measures 0.48 m. A second strip measures 75 mm. Give the difference in cm.",unit,[3,45],40.5,
  "Express both lengths in centimetres.","0.48 m = 48 cm and 75 mm = 7.5 cm.","Subtract to get 40.5 cm.");
ask("Centimetre grid","A paper face has area 36 cm². How many squares of side 1 mm would cover it exactly?",unit,[6,35],3600,
  "Expand each square in two directions.","A 1 cm square contains 10 × 10 millimetre squares.","There are 36 × 100 = 3600 squares.");
ask("Floor plan","An illustrator shades 8600 cm² on a display. Express this area in m².",unit,[8,20],0.86,
  "How many 1 cm squares fit inside a 1 m square?","Each metre contains 100 cm, so 1 m² contains 10 000 cm².","Divide 8600 by 10 000 to get 0.86 m².");
ask("Sheet offcut","A metal offcut covers 0.012 m². Find its area in mm².",unit,[3,65],12000,
  "Square the number of millimetres in a metre.","1 m² = 1000 × 1000 mm².","0.012 × 1 000 000 = 12 000 mm².");
ask("Lift the lid","The entire top of a cube of edge 7 cm is painted. Give the painted area in cm² and the cube’s volume in cm³, in that order.",unit,[7,17],[49,343],
  "A layer is one square face thick in unit cubes.","The face measures 7 × 7 = 49 cm².","Seven such layers give 343 cm³.","ordered");
ask("Ink reservoir","A label says 56 cL. Enter the volume in mL and then in cm³.",unit,[5,47],[560,560],
  "A centilitre is ten millilitres.","56 × 10 = 560 mL.","Each mL fills 1 cm³, so this is 560 cm³.","ordered");
ask("Rain tank","The space inside a water tank measures 0.375 m³. How many litres fill it?",unit,[10,15],375,
  "Think in cubes with a 1 dm edge.","A cubic metre contains 10 × 10 × 10 cubic decimetres.","0.375 × 1000 = 375 L.");
ask("Resin sample","A sample occupies 28 500 mm³. What volume in cm³ will the technician record?",unit,[3,68],28.5,
  "Ten millimetres fit along each centimetre.","Divide by ~10^3~ to group the tiny cubes.","28 500 ÷ 1000 gives 28.5 cm³.");
ask("One scale factor?","A pupil writes 3 m² = 300 cm² and 3 m³ = 300 cm³. What are the correct two numbers of cm² and cm³, respectively?",unit,[3,31],[30000,3000000],
  "Count how many directions are being converted.","The area factor is ~100^2~. The volume factor is ~100^3~.","Multiply each by 3 to get 30 000 cm² and 3 000 000 cm³.","ordered");
ask("Bag limit","A lift can carry 0.42 tonnes of sand. How many complete 7500 g bags can it carry in one trip?",unit,[4,80],56,
  "Use kilograms throughout.","0.42 tonnes = 420 kg and 7500 g = 7.5 kg.","420 ÷ 7.5 = 56 bags exactly.");
ask("Fill line","A cubical tank has internal edge 8 cm. It already contains 31 cL of water. Find the extra water in mL needed to fill it.",unit,[8,30],202,
  "Compare two volumes in mL.","Capacity is ~8^3=512~ cm³, or 512 mL.","Subtract 310 mL to get 202 mL.");

const shape="paHeight",fence="paFence",corner="paCorner";
section("Outlines and heights","mensuration-edges",7,[16,25,30,40],"Trace once round each boundary. Test a height whose foot lies outside the base.",
  ["Slide a triangle","A base of 9 cm on a horizontal line and a vertex 6 cm above it give ~\\tfrac12\\times9\\times6=27~ cm². Slide that vertex sideways. The height stays 6 cm even when its foot falls on the extended base."]);
ask("A break in the rail","A paddock is a 14 m by 9 m rectangle. Leave a 3 m gate in one side. How many metres of fixed rail are needed?",fence,[9,23],43,
  "Trace both pairs of sides before removing the gate.","The whole boundary is 2 × 23 = 46 m.","Leave out 3 m, so 43 m of rail remain.");
ask("Canvas border","A rectangle measures 55 cm by 0.8 m. How many metres of edging fit exactly around it?",fence,[11,27],2.7,
  "Convert 55 cm first.","Two adjacent sides total 0.55 + 0.8 = 1.35 m.","Doubling gives 2.7 m.");
ask("Running circuit","A rectangle is 24 m long and 16 m wide. How far in metres do you run in seven complete laps?",shape,[24,24,16,0],560,
  "Find one circuit.","Each lap uses 2 × (24 + 16) = 80 m.","Seven laps cover 560 m.");
ask("Square coaster","A square coaster has area 81 cm². Find its perimeter in cm.",shape,[9,9,9,0],36,
  "Which positive length squares to 81?","Each side measures 9 cm.","Four edges total 36 cm.");
ask("Three sail edges","A triangular sail has sides 5 m, 12 m and 13 m. Give the length in metres of a single edge binding around it.",shape,[12,0,5,0],30,
  "Use each edge once.","The two shorter edges total 17 m.","17 + 13 = 30 m.");
ask("Two equal struts","A triangular brace has base 16 cm and two equal sides of length 10 cm. Give the perimeter in cm.",shape,[16,0,6,8],36,
  "Count the equal sides separately.","Together the two sloping edges measure 20 cm.","Add the base to obtain 36 cm.");
ask("Kite frame","A kite has two sides of length 14 cm and two of length 23 cm. Find the total length of its outer frame in cm.",fence,[14,37],74,
  "Pair one long side with one short side.","Each pair totals 37 cm.","There are two pairs, so the frame measures 74 cm.");
ask("Regular sign","A regular eight-sided sign needs a reflective strip along every edge. Each edge is 17.5 cm long. How many metres of strip are needed?",fence,[10,30],1.4,
  "First calculate a length in cm.","All eight equal edges total 8 × 17.5 = 140 cm.","Divide by 100 for 1.4 m.");
ask("Parallel sides","A parallelogram has adjacent sides 13 cm and 15 cm. Its height above the 15 cm base is 12 cm. What is the perimeter in cm?",shape,[15,15,12,5],56,
  "The height is an internal measurement.","Opposite sides have equal lengths.","2 × (13 + 15) = 56 cm.");
ask("Boundary audit","A trapezium has bases 17 m and 11 m, equal sloping sides of 5 m and a height of 4 m. Which lengths occur in the perimeter sum?",shape,[17,11,4,3],"17 m|11 m|5 m twice",
  "Trace from a corner until you return to it.","The parallel bases contribute 17 + 11 m.","Each slope contributes 5 m. The height joins the parallel lines inside.",["17 m","11 m","5 m twice","4 m twice"]);
ask("Cut the corner","A 20 cm by 12 cm card loses a 3 cm by 4 cm corner rectangle. Find its new perimeter in cm.",corner,[17,8,3,4,0],64,
  "Compare the edges removed with the ones created.","The old perimeter is 2 × 32 = 64 cm.","Both the lost and the new edges total 7 cm, so it stays 64 cm.");
ask("Edge shared by two mats","Two identical 12 cm by 7 cm mats meet along a complete 7 cm side without overlap. Find the outside perimeter in cm.",shape,[24,24,7,0],62,
  "A join counted on two separate mats disappears twice.","The original sum is 2 × 38 = 76 cm.","Remove 2 × 7 = 14 cm. The result is 62 cm.");
ask("Apex over the base","A triangle has base 18 cm and perpendicular height 7 cm. Calculate the area in cm².",shape,[18,0,7,6],63,
  "Place two matching triangles together.","The parallelogram covers 18 × 7 = 126 cm².","One triangle covers half of 126, or 63 cm².");
ask("Apex past the end","A horizontal base runs from (2, 3) to (12, 3). The third vertex is (−1, 11). Give the height and area of the triangle, in that order.",shape,[10,0,8,-3],[8,40],
  "Drop a vertical line to the extension of the base.","Height is 11 − 3 = 8 units. The base is 10 units long.","The area is 10 × 8 ÷ 2 = 40 square units.","ordered");
ask("Two possible heights","A right triangle has sides 9 cm, 12 cm and 15 cm. Using 15 cm as the base, find the perpendicular height in cm.",shape,[12,0,9,0],7.2,
  "Find area using the two shorter sides first.","9 × 12 ÷ 2 gives 54 cm².","With the new base, 15h = 108, so h = 7.2 cm.");
ask("Height test","Which test identifies a valid height from the opposite vertex of a triangle to its chosen base?",shape,[12,0,5,-5],"Meets the base line at 90°",
  "The base line continues past both endpoints.","The shortest distance to a line is perpendicular to it.","The foot may be outside the triangle.",["Halves the base","Meets the base line at 90°","Bisects the vertex angle","Must stay inside"]);
ask("Sliding tile","A parallelogram has base 22 cm, sloping side 10 cm and perpendicular height 8 cm. Give its area in cm².",shape,[22,22,8,6],176,
  "Slide a triangular end to the other side.","The new rectangle has sides 22 cm and 8 cm.","The area is 22 × 8 = 176 cm².");
ask("Same strip","The top of a 12 cm by 5 cm rectangle slides horizontally by 4 cm. Its height stays 5 cm. Which quantities stay the same?",shape,[12,12,5,4],"Base|Area|Height",
  "Think about the sloping edges.","The base stays 12 cm and the height stays 5 cm, so the area remains 60 cm².","The other sides now run diagonally and are longer.",["Base","Area","Perimeter","Height"]);
ask("Two bases","A parallelogram has sides 18 m and 10 m. The distance between the 18 m sides is 8 m. Find the distance in metres between the 10 m sides.",shape,[18,18,8,6],14.4,
  "Use equal areas for the two base choices.","18 × 8 = 144 m².","Divide by 10 m to get 14.4 m.");
ask("Diamond panel","A rhombus has side 10 cm and distance 6 cm between opposite sides. Enter the perimeter in cm and area in cm².",shape,[10,10,6,8],[40,60],
  "All four sides are equal. Use the distance across for area.","The perimeter is 4 × 10 = 40 cm.","The area is 10 × 6 = 60 cm².","ordered");
ask("Average width","A trapezium has parallel sides 21 cm and 13 cm. They are 6 cm apart. Find its area in cm².",shape,[21,13,6,5],102,
  "Average the lengths of the parallel sides.","(21 + 13) ÷ 2 = 17 cm.","17 × 6 = 102 cm².");
ask("Different slopes","A trapezium has bases 24 cm and 10 cm. Each base is horizontal. The top is 9 cm above the bottom and starts 3 cm from the left edge. Find the area in cm².",shape,[24,10,9,3],153,
  "The sideways shift does not change the height.","The mean base is (24 + 10) ÷ 2 = 17 cm.","17 × 9 = 153 cm².");
ask("Field survey","The parallel boundaries of a field are 0.12 km and 80 m. The perpendicular distance is 65 m. Give the field area in m².",shape,[24,16,13,5],6500,
  "Write both bases in metres.","One base is 120 m, so their average is 100 m.","Multiply by 65 m to get 6500 m².");
ask("A formula at the limit","In the height model, slide Top to zero with a positive base and height. Which formula now gives the area?",shape,[14,0,9,8],"Half base × height",
  "The parallel top edge has shrunk to one point.","The trapezium rule gives (base + 0) × height ÷ 2.","The remaining shape is a triangle.",["Base × height","Half base × height","Base + twice the height"]);
ask("A misleading diagonal","A right trapezium has parallel edges 12 cm and 20 cm. One other edge is perpendicular to both and is 6 cm long. The fourth edge is 10 cm. Enter perimeter in cm and area in cm².",shape,[20,12,6,0],[48,96],
  "Use all four edges for one measure and the perpendicular edge for the other.","12 + 20 + 6 + 10 = 48 cm.","The average base is 16 cm. Area = 16 × 6 = 96 cm².","ordered");
ask("Sketch from coordinates","A plot has corners (1, 1), (13, 1), (10, 5) and (4, 5) in order. Each sloping side has length 5. Give perimeter and area in that order.",shape,[12,6,4,3],[28,36],
  "Take differences along each horizontal line.","The bases measure 12 and 6, so the boundary measures 12 + 6 + 10 = 28 units.","The height is 4. Area = 9 × 4 = 36 square units.","ordered");

section("Choose a useful join","mensuration-notch",7,[43,48,58],"Work from an enclosing shape or add non-overlapping pieces. Check that a join has no width.",
  ["Two ways to tile an L","Remove a 4 by 3 corner from a 10 by 8 rectangle. Subtraction gives 80 − 12 = 68. A strip across the bottom and a smaller top rectangle give 10 × 5 + 6 × 3 = 68."]);
ask("Corner desk","A 15 m by 8 m workroom loses a 6 m by 3 m corner to a store. Find the remaining floor area in m².",corner,[9,5,6,3,0],102,
  "Start with the complete rectangle.","The room covered 120 m². The store covers 18 m².","120 − 18 = 102 m².");
ask("Two cuts, one area","A 14 cm wide, 9 cm high sheet has a 4 cm wide cut extending 5 cm down from its top. Give the perimeter in cm for a corner cut, then for a cut centred on the top.",corner,[10,4,4,5,0],[46,56],
  "Move the cut in the model. Count the new vertical edges.","At the corner, matched pairs of old and new lengths cancel. The perimeter remains 46 cm.","A central cut adds two depths to the original outline. That makes 56 cm.","ordered");
ask("Window frame","The outside of a rectangular frame is 18 cm by 13 cm. The border is 2 cm wide all round. Find the area of the border in cm².",shape,[18,18,13,0],108,
  "Remove two widths from each outside dimension.","The opening is 14 cm by 9 cm.","Subtract 126 from 234 for 108 cm².");
ask("Mirror tape","A rectangular mirror is 16 cm wide and 12 cm tall. A central rectangular opening is 9 cm by 5 cm. How many cm of tape finish every outside and inside edge?",shape,[16,16,12,0],84,
  "There are two separate boundaries.","The outside needs 56 cm and the opening needs 28 cm.","Both are exposed, so use 84 cm.");
ask("Painted wall","A wall is 8 m wide and 3 m high. A 2 m by 1 m door and two separate 1.5 m by 1 m windows need no paint. Find the painted area in m².",shape,[8,8,3,0],19,
  "Count both windows.","The openings total 2 + 2 × 1.5 = 5 m².","The wall has 24 − 5 = 19 m² to paint.");
ask("Four corner tiles","Cut a square of side 3 cm from each corner of a 21 cm by 15 cm sheet. Give the remaining area in cm² and the perimeter in cm.",corner,[18,12,3,3,0],[279,72],
  "Try one cut in the model. Repeat the argument four times.","Remove four lots of 9 cm² from 315 cm², giving 279 cm².","Each pair of cut edges exactly replaces the old pair, leaving 72 cm.","ordered");
ask("Crossing paths","A 20 m by 12 m garden has two straight paths of width 2 m. Each runs the full length in one of the two perpendicular directions. They cross inside the garden. Find their combined area in m².",shape,[20,20,12,0],60,
  "Mark the square covered by both paths.","Their separate areas add to 40 + 24 = 64 m².","The 2 m by 2 m crossing was counted twice. Remove 4 m² once to leave 60 m².");
ask("House front","A 9 m by 4 m rectangle carries a triangular gable along its 9 m edge. The gable rises another 3 m. Find the total area in m².",shape,[9,0,3,4],49.5,
  "Draw a horizontal line at the foot of the gable.","The rectangle covers 36 m². The gable covers 9 × 3 ÷ 2 = 13.5 m².","Together they cover 49.5 m².");
ask("Clipped card","A triangular piece is cut off one corner of a 20 cm by 16 cm card. The cut joins points 6 cm and 8 cm from that corner along adjacent edges. Find the remaining area in cm².",shape,[8,0,6,0],296,
  "The two measured edges meet at 90°.","The missing triangle has area 6 × 8 ÷ 2 = 24 cm².","320 − 24 = 296 cm².");
ask("Shorter walk","On a 24 m by 15 m rectangular plot a 5 m edge and a 12 m edge at a corner are replaced by one 13 m diagonal. Find the new perimeter in metres.",shape,[12,0,5,0],74,
  "Replace only the removed portions.","The complete perimeter was 78 m. Remove 5 + 12 = 17 m.","Add 13 m to get 74 m.");
ask("Shared diagonal","A quadrilateral splits along a diagonal of length 14 cm. The remaining vertices are on opposite sides, 7 cm and 11 cm from the diagonal line. Find the total area in cm².",shape,[14,0,7,4],126,
  "Use the diagonal as the common base.","Both areas contain a factor of half of 14.","7 × (7 + 11) = 126 cm².");
ask("Pennant notch","A 16 cm by 12 cm flag has a triangular notch cut into one 12 cm side. The whole side is the base of the missing triangle. The point lies 5 cm inside, measured perpendicular to the side. Find the fabric area in cm².",shape,[12,0,5,6],162,
  "Rotate your sketch so the short side becomes the base.","The notch has area 12 × 5 ÷ 2 = 30 cm².","192 − 30 = 162 cm².");
ask("Join two trapezia","Two trapezia share their 18 cm edges and have disjoint interiors. Their other parallel sides measure 12 cm and 10 cm. Both heights are 5 cm. Find the total area in cm².",shape,[18,12,5,3],145,
  "Calculate the two mean widths separately.","Mean widths are 15 cm and 14 cm.","Multiply the sum by 5 to obtain 145 cm².");
ask("Flared sign","A 10 cm by 6 cm rectangle has a trapezium fixed along its 10 cm edge. The far parallel edge is 16 cm long and 4 cm away. What is the area of the complete sign in cm²?",shape,[16,10,4,3],112,
  "The join belongs to both sets of measurements.","The rectangle covers 60 cm². The trapezium covers 13 × 4 = 52 cm².","Their interiors do not overlap, so add to get 112 cm².");
ask("Centred bridge","A trapezium has bases 22 m and 12 m, height 8 m and two equal slopes. Drop perpendiculars from both ends of the shorter base. Find the area in m² of each outside triangle.",shape,[22,12,8,5],20,
  "The difference of the bases splits equally.","Each small base is (22 − 12) ÷ 2 = 5 m.","One triangle covers 5 × 8 ÷ 2 = 20 m².");
ask("Compare the splits","Which calculations give the area of a trapezium with horizontal bases 20 and 14 and height 8, if their left ends line up vertically?",shape,[20,14,8,0],"17 × 8|14 × 8 + 6 × 4|20 × 8 − 6 × 4",
  "Try the average width, then add or subtract a triangle.","The average width is 17. The triangle at the side covers 6 × 4 = 24.","All three valid expressions give 136 square units.",["17 × 8","14 × 8 + 6 × 4","20 × 8 − 6 × 4","20 × 8 − 6 × 8"]);
ask("Roof panels","A roof plan consists of two trapezia, each with bases 15 m and 9 m and height 4 m, plus two triangles of base 6 m and height 4 m. There is no overlap. How many 3 m² packs cover it if offcuts can be reused?",shape,[15,9,4,3],40,
  "Combine areas before you divide by pack size.","Each trapezium is 48 m² and each triangle is 12 m².","120 m² ÷ 3 m² per pack gives 40 packs.");
ask("Order extra","A corner cut 5 m by 3 m is missing from a 13 m by 8 m floor. Allow an additional 8% of the remaining area for waste. Tiles come in 4 m² packs. How many whole packs must be bought?",corner,[8,5,5,3,0],25,
  "Allow for waste after subtracting the missing area.","(104 − 15) × 1.08 = 96.12 m².","24 packs give only 96 m². Buy 25 packs.");

section("Recover and compare","mensuration-flat",6,[62,68,71],"Reverse a formula, then challenge a claim with a pair of rectangles.",
  ["Fixed boundary","A 36 m fence makes a 5 by 13 rectangle or an 8 by 10 rectangle. Both pairs sum to 18. The enclosed areas are 65 and 80 m², so the boundary alone cannot tell us the area."]);
ask("Recover the width","A rectangular lawn is 21 m long and has perimeter 68 m. Find its width in metres.",fence,[13,34],13,
  "Halve the perimeter first.","A length and a width total 34 m.","34 − 21 = 13 m.");
ask("Reverse a product","A strip of wallpaper covers 3.6 m². It is 60 cm wide. Find its length in metres.",shape,[10,10,1,0],6,
  "Express the width in metres.","The width is 0.6 m.","3.6 ÷ 0.6 = 6 m.");
ask("Missing parallel edge","A trapezium of area 108 cm² has height 9 cm and one parallel edge of 15 cm. Find the other parallel length in cm.",shape,[15,9,9,2],9,
  "First recover the mean of the bases.","108 ÷ 9 = 12 cm, so the bases total 24 cm.","24 − 15 = 9 cm.");
ask("Height of a sail","A triangle covers 57 m² with a 12 m base. What is the perpendicular height in metres?",shape,[12,0,9,4],9.5,
  "Double the area first.","Base × height = 114 m².","114 ÷ 12 = 9.5 m.");
ask("Restore a side","A parallelogram covers 168 cm² and has perpendicular height 14 cm above its base. How long is the base in cm?",shape,[12,12,14,4],12,
  "Reverse base times height.","The required length multiplied by 14 gives 168.","168 ÷ 14 = 12 cm.");
ask("Recover a corner","An 18 m by 10 m lawn has a rectangular corner removed. Its remaining area is 156 m². The missing corner is 6 m wide. Find its depth in metres.",corner,[12,6,6,4,0],4,
  "The difference in areas belongs to the lost rectangle.","The missing area is 180 − 156 = 24 m².","The depth is 24 ÷ 6 = 4 m.");
ask("Hidden depth","A 14 cm by 10 cm card has a rectangular notch in the middle of the top edge. Its new perimeter is 60 cm. Find the notch depth in cm.",corner,[8,4,6,6,1],6,
  "The horizontal lengths still add to twice the width.","The boundary has increased from 48 to 60 cm.","The two new vertical walls account for 12 cm. Each is 6 cm.");
ask("Longer by four","One side of a rectangle is 4 m longer than the other. Its perimeter is 52 m. Give the shorter and longer sides in metres.",fence,[11,26],[11,15],
  "Adjacent sides sum to half of 52.","After removing the extra 4 m there are 22 m for two equal lengths.","The sides are 11 m and 15 m.","ordered");
ask("Test a claim","Which two rectangles together disprove the claim that a longer perimeter always gives a larger area?",fence,[3,21],"3 by 18 and 8 by 8",
  "Look for a larger perimeter paired with a smaller area.","3 by 18 has perimeter 42 and area 54. The 8 by 8 square has perimeter 32 and area 64.","The longer fence encloses the smaller area.",["3 by 18 and 8 by 8","6 by 6 and 7 by 7","4 by 6 and 5 by 7"]);
ask("Same coverage","A 6 m by 12 m plot is reshaped into a rectangle 9 m wide with the same area. By how many metres does its perimeter decrease?",fence,[8,17],2,
  "Find the second dimension of the new plot.","72 ÷ 9 = 8 m. The new perimeter is 34 m.","The old perimeter was 36 m. The decrease is 2 m.");
ask("Same wire","A 40 cm wire forms first a square and then a 4 cm by 16 cm rectangle. How much area in cm² is lost?",fence,[4,20],36,
  "Find the square side from the wire length.","The square covers 100 cm². The rectangle covers 64 cm².","100 − 64 = 36 cm².");
ask("Largest vegetable bed","A rectangular bed uses exactly 46 m of fence. Both sides are whole numbers of metres. Find the greatest possible area in m².",fence,[8,23],132,
  "Hold the side sum at 23. Move the sides closer together.","For sides a and b with b at least 2 more than a, replacing them by a + 1 and b − 1 increases the product by b − a − 1.","The closest pair is 11 and 12. Their product is 132 m².");
ask("One wall is free","A rectangular run backs onto a long wall. Exactly 30 m of mesh fences the other three sides. The two ends have the same whole-number width in metres. Find both possible values of this width that maximise the area, one value per box.",fence,[8,22],[7,8],
  "For a width w, the remaining length is 30 − 2w.","~w(30-2w)=112.5-2(w-7.5)^2~ is greatest when w is closest to 7.5.","Widths 7 m and 8 m both give 112 m².");

const ring="paRing",arc="paArc",join="paJoin";
section("Circles, coverage and waste","mensuration-circles",6,[74,82,90],"Distinguish radius from diameter. Calculate with π until the last step.",
  ["One hole in a sheet","A hole of diameter 6 cm has radius 3 cm. Punch it out of an 8 cm square. The remaining area is ~64-9\\pi\\approx35.7~ cm² to one decimal place."]);
ask("Measure through the centre","A circular tray is 34 cm across through the centre. How far is the rim from the centre in cm?",ring,[0,17],17,
  "The line across the tray contains two radii.","The diameter is 34 cm.","Divide by two for a radius of 17 cm.");
ask("Incorrect disc","A pupil uses ~\\pi\\times12^2~ for the area of a disc 12 cm in diameter. By what factor is this answer too large?",ring,[0,6],4,
  "Compare the two radii before squaring.","The intended radius was 6 cm. A length of 12 cm is double this.","The area factor is 2 × 2 = 4.");
ask("One complete turn","A wheel of radius 14 cm rolls through one revolution without slipping. Find the distance travelled in cm to one decimal place.",ring,[0,14],"88.0",
  "Unroll the circumference.","The distance is ~28\\pi~ cm.","87.964… cm rounds to 88.0 cm.","precision");
const discs=[
  ["Drum skin","A drum has radius 4 cm",8,"50.27"],
  ["Porthole","A circular window is 12 cm across",12,"113.10"],
  ["Pot lid","A round lid has diameter 15 cm",15,"176.71"],
  ["Circular mat","A mat has radius 12 cm",24,"452.39"],
  ["Button","A circular button has diameter 7 cm",7,"38.48"]
] as const;
for(const [title,object,d,answer] of discs){
  ask(title,object+". Find its area in cm² to two decimal places.",ring,[0,d/2],answer,
    "Identify the radius before you square it.","The radius is "+d/2+" cm. The exact area is ~"+d*d/4+"\\pi~ cm².",
    "Use the π key and round once to get "+answer+" cm².","precision");
}
ask("Square blank","Cut the largest possible circle out of an 8 cm square. Give the waste in cm² to one decimal place.",ring,[0,4],13.7,
  "The square side is the diameter.","The square covers 64 cm² and the disc covers ~16\\pi~ cm².","~64-16\\pi\\approx13.7~ cm².");
ask("Universal waste","For any circle touching all four sides of a square, find the percentage of the square outside the circle. Give one decimal place.",ring,[0,8],21.5,
  "Let the radius be r. Divide the unused area by the original square area.","The fraction used is ~\\pi r^2/(4r^2)=\\pi/4~.","~100(1-\\pi/4)\\approx21.5~ percent.");
ask("Sheet with two holes","A 20 cm by 10 cm plate has two separate holes each of radius 4 cm. What area in cm² remains to one decimal place?",ring,[0,4],99.5,
  "Subtract two equal circular areas.","The holes occupy ~32\\pi~ cm² altogether.","~200-32\\pi\\approx99.5~ cm².");
ask("Four badges","Four circles of diameter 6 cm fit in two rows of two on a 12 cm square. Give the leftover area in cm² to one decimal place.",ring,[0,3],30.9,
  "Work out each radius, then count all four badges.","Four discs use ~4\\times9\\pi=36\\pi~ cm².","~144-36\\pi\\approx30.9~ cm².");
ask("Same cutting yield","From a square of side 18 cm, which cuts give the same total area of discs as one disc of radius 9 cm? Assume each arrangement fits.",ring,[0,9],"Four discs of radius 4.5 cm|Nine discs of radius 3 cm",
  "Compare the sums of the squared radii.","One large disc uses ~81\\pi~ cm². Both 4 × 4.5² and 9 × 3² equal 81.","Two discs of radius 4.5 cm use only half the target area.",["Four discs of radius 4.5 cm","Two discs of radius 4.5 cm","Nine discs of radius 3 cm"]);
ask("Tablecloth","A circular table is 160 cm across. The cloth must hang 20 cm beyond the edge all round. Find the area of a circular cloth in m² to two decimal places.",ring,[0.8,0.2],3.14,
  "Add the overhang to the radius.","The cloth radius is 80 + 20 = 100 cm, or 1 m.","The area is π m², about 3.14 m².");
ask("Sprinkler reach","Water reaches 5.2 m in every direction on level ground. How many square metres are watered, to the nearest whole number?",ring,[0,5.2],85,
  "The reach starts at the centre.","~A=5.2^2\\pi=27.04\\pi~ m².","84.948… rounds to 85 m².");
ask("Second coat","A circular floor of radius 6 m needs two coats of sealant. Each can covers 25 m² for one coat. Find the minimum number of cans.",ring,[0,6],10,
  "Include both coats before rounding up.","The required coverage is ~72\\pi~ m², just over 226 m².","Nine cans cover only 225 m². Ten are needed.");
ask("Cost of turf","Circular turf of diameter 18 m costs $4 per square metre, charged on the exact area. Give the cost to the nearest dollar.",ring,[0,9],1018,
  "Multiply by the rate before rounding.","The area is ~81\\pi~ m². The cost in dollars is ~324\\pi~.","1017.876… rounds to $1018.");
ask("Edge or surface?","A pool of radius 12 m needs both an edge strip and a flat cover. Give the strip length in metres and cover area in m², each to the nearest whole number.",ring,[0,12],[75,452],
  "One formula uses the radius once. The other squares it.","The edge measures ~24\\pi~ m and the cover ~144\\pi~ m².","Round separately to 75 m and 452 m².","ordered");
ask("Triple the reach","A circular sensor range triples in radius. By what factors do the circumference and area increase, respectively?",ring,[0,3],[3,9],
  "Replace r by 3r in both formulae.","The circumference gains a factor of 3.","The area gains a factor of ~3^2=9~.","ordered");
ask("Half the width","A scale drawing halves a circle’s diameter. What percentage of the previous area remains?",ring,[0,10],25,
  "The radius also halves.","The area factor is ~\\tfrac12\\times\\tfrac12=\\tfrac14~.","One quarter is 25%.");
ask("Reverse the area","A circular courtyard has area ~196\\pi~ m². Find the diameter in metres.",ring,[0,14],28,
  "Remove the common π factor.","The radius is the positive square root of 196, or 14 m.","Double the radius for the diameter, 28 m.");
ask("Circular track","A model train travels 10 laps on a circular track of diameter 1.8 m. How far does it travel in metres to one decimal place?",ring,[0,0.9],56.5,
  "Use the diameter directly for each lap.","Ten laps cover ~10\\times1.8\\pi=18\\pi~ m.","56.548… rounds to 56.5 m.");
ask("Choose the larger","A square of side 16 cm and a disc of radius 9 cm are compared. Which covers more, and by how many cm² to one decimal place?",ring,[0,9],"Square by 1.5",
  "Keep π until you subtract.","The square covers 256 cm². The disc covers ~81\\pi~ cm².","~256-81\\pi\\approx1.5~ cm², in favour of the square.",["Disc by 1.5","Square by 1.5","Square by 2.0","Equal areas"]);
ask("Compare two orders","A shop can cut one disc of radius 10 cm or two of radius 7 cm from suitable stock. By how many cm² does the first option exceed the second, to two decimal places?",ring,[0,10],6.28,
  "Subtract exact areas.","The difference is ~(100-2\\times49)\\pi=2\\pi~ cm².","Round to 6.28 cm².");

const pair=" Write the answer as ~a+b\\pi~ and enter a, then b.";
section("Exact curved measures","mensuration-circles",7,[99,105,111],"Keep π as a symbol. Subtract holes for area but include their edges in the boundary.",
  ["Keep both kinds of length","A semicircle of radius 7 has half a circumference, ~7\\pi~, and a straight diameter of 14. Its perimeter is ~14+7\\pi~ units. The area is ~49\\pi/2~ square units."]);
for(const [title,d] of [["Token",16],["Dial",27],["Headlight",11],["Clock face",32]] as const){
  const r=d/2;
  ask(title+" coefficients","A circular "+title.toLowerCase()+" has diameter "+d+" cm. Its circumference is ~c\\pi~ cm and area ~a\\pi~ cm². Enter c and then a.",ring,[0,r],[d,r*r],
    "Use the diameter for length and the radius for area.","The circumference is ~"+d+"\\pi~ cm. The radius is "+r+" cm.",
    "Square the radius to obtain ~"+r*r+"\\pi~ cm².","ordered");
}
ask("Cord to cover","A circular board uses exactly ~30\\pi~ cm of cord round its edge. Its area is ~k\\pi~ cm². Find k.",ring,[0,15],225,
  "Read off the diameter from the circumference.","The radius is 30 ÷ 2 = 15 cm.","The coefficient of π in the area is ~15^2=225~.");
ask("Cover to cord","A drum skin has area ~121\\pi~ cm². The cord round it has length ~k\\pi~ cm. Find k.",ring,[0,11],22,
  "Recover the radius first.","The radius is 11 cm since ~11^2=121~.","The circumference is ~22\\pi~ cm.");
for(const [name,r,h] of [["Seal",9,4],["Washer",13,5],["Pipe end",7,6],["Circular path",20,12]] as const){
  ask(name+" profile","A "+name.toLowerCase()+" forms a ring of outer radius "+r+" cm and inner radius "+h+" cm. Write its area as ~a\\pi~ cm² and its total boundary as ~b\\pi~ cm. Enter a, then b.",ring,[h,r-h],[r*r-h*h,2*(r+h)],
    "Remove the inner disc for area. Trace both edges for length.","The area coefficient is "+r+"² − "+h+"² = "+(r*r-h*h)+".",
    "Both circumferences contribute, giving 2 × ("+r+" + "+h+") = "+2*(r+h)+".","ordered");
}
ask("Missing hole","A metal ring has outer radius 15 mm and area ~161\\pi~ mm². Find the radius of its hole in mm.",ring,[8,7],8,
  "Restore the missing area before taking a square root.","The hole has area ~(225-161)\\pi=64\\pi~ mm².","Its radius is 8 mm.");
ask("Rim thickness","The inner and outer circumferences of a ring are ~18\\pi~ and ~24\\pi~ cm. Find the radial width of the ring in cm.",ring,[9,3],3,
  "Recover both radii.","The two radii are 9 cm and 12 cm.","The difference is 3 cm.");
ask("Half a disc","A semicircle has diameter 22 cm. Its area is ~k\\pi~ cm². Give k as a fraction or decimal.",arc,[11,180],"121/2",
  "Halve the area of a circle of radius 11 cm.","The full area is ~121\\pi~ cm².","The coefficient for half is ~121/2~.");
ask("One curved edge","A half-round arch spans 18 m along its diameter. Only the curved part is lit. The lighting length is ~k\\pi~ m. Find k.",arc,[9,180],9,
  "Take half of the full circumference.","The circle has diameter 18 m.","Half of ~18\\pi~ m is ~9\\pi~ m.");
ask("Edge of the fan","Find the complete perimeter in cm of a semicircular fan of radius 8 cm."+pair,arc,[8,180],[16,8],
  "A closed boundary must return to the starting point.","The curved edge is ~8\\pi~ cm and the straight edge is 16 cm.","The total is ~16+8\\pi~ cm.","ordered");
ask("Find the span","A semicircle has area ~72\\pi~ m². Find the length of its straight side in metres.",arc,[12,180],24,
  "Double to get the full circular area.","The radius squared is 144, so the radius is 12 m.","The straight side is the diameter, 24 m.");
ask("Two equal pieces","A circular disc of radius 5 cm is cut into two semicircles. By how many cm does the sum of their perimeters exceed the original circumference?",arc,[5,180],20,
  "Both halves of the curve are still there.","Two new straight boundaries appear. Each is a diameter of 10 cm.","The total increase is 20 cm.");
ask("A missing term","A semicircle has radius r. Which expression gives the length of its entire boundary?",arc,[6,180],"r(π + 2)",
  "Half a circumference contributes πr.","The diameter contributes 2r.","Factor ~\\pi r+2r=r(\\pi+2)~.",["πr","r(π + 1)","r(π + 2)","2πr + r"]);
ask("Curved strip","Half an annulus has inner radius 4 cm and outer radius 10 cm. Its area is ~k\\pi~ cm². Find k.",ring,[4,6],42,
  "An annulus is a ring. Start with the whole ring.","The area of the ring is ~(100-16)\\pi=84\\pi~ cm².","Half gives ~42\\pi~ cm².");
ask("Both cut ends","Find the total perimeter in cm of a half-ring with radii 3 cm and 8 cm."+pair,ring,[3,5],[10,11],
  "Include two arcs and two short straight edges.","The semicircular arcs total ~11\\pi~ cm. Each cut end is 8 − 3 = 5 cm.","The result is ~10+11\\pi~ cm.","ordered");
ask("Exact leftover","A circle touches all four edges of a square of side 14 cm. Find the area in cm² outside the circle but inside the square."+pair,ring,[0,7],[196,-49],
  "Use a negative coefficient for the circular area.","The square area is 196 cm². The circle has radius 7 cm.","The leftover area is ~196-49\\pi~ cm².","ordered");

section("Arc or complete sector?","mensuration-sectors",7,[118,121,130],"Identify the sweep, scale a full circle and inspect the two radii. Extended questions use other angles and major sectors.",
  ["One sixth of a turn","Take radius 12 and angle 60°. The arc is ~24\\pi/6=4\\pi~. The area is ~144\\pi/6=24\\pi~. To close the perimeter add two radii to the arc, giving ~24+4\\pi~."]);
ask("One slice","A sector is cut from a disc using an angle of 45° at its centre. What fraction of the full area is in the slice?",arc,[8,45],"1/8",
  "Compare the angle with a complete turn.","The share is 45 ÷ 360.","Divide top and bottom by 45 to obtain 1/8.");
ask("Quarters of wire","A quarter-circle of radius 14 cm has curved length ~k\\pi~ cm. Find k.",arc,[14,90],7,
  "Take a quarter of the circumference.","The full circle measures ~28\\pi~ cm around.","A quarter gives ~7\\pi~ cm.");
ask("Third of a lawn","A sprinkler with reach 9 m sweeps 120°. The watered area is ~k\\pi~ m². Find k.",arc,[9,120],27,
  "Translate the sweep to a fraction of a turn.","120 ÷ 360 = 1/3. The whole disc covers ~81\\pi~ m².","One third gives ~27\\pi~ m².");
ask("Quarter plate","A sector has angle 90° and radius 10 cm. Find its complete perimeter in cm."+pair,arc,[10,90],[20,5],
  "Trace from the centre along a radius.","The arc is one quarter of ~20\\pi~ cm.","Return along the second radius. The boundary is ~20+5\\pi~ cm.","ordered");
ask("One fifth of a turn","A 72° sector of radius 15 m has arc length ~a\\pi~ m and area ~b\\pi~ m². Find a and then b.",arc,[15,72],[6,45],
  "A full turn contains five equal sweeps.","Divide the full circumference coefficient 30 by 5 to get 6.","Divide the full area coefficient 225 by 5 to get 45.","ordered");
ask("Recover the sweep","An arc measures ~4\\pi~ cm on a circle of radius 12 cm. Give its central angle in degrees.",arc,[12,60],60,
  "Form the ratio of arc to circumference.","The share is 4/24 = 1/6.","One sixth of 360° is 60°.");
ask("Find the radius","A sector of angle 40° has area ~16\\pi~ m². Find its radius in metres.",arc,[12,40],12,
  "How many 40° sectors make a disc?","Nine sectors make the whole disc, of area ~144\\pi~ m².","The radius is 12 m.");
ask("Six equal slices","A circle of radius 9 cm is cut into six 60° sectors. Find the increase in total perimeter in cm compared with the intact disc.",arc,[9,60],108,
  "The full curved edge remains.","Each of the six pieces has two straight edges of 9 cm.","There are 12 new radii. Their total length is 108 cm.");
ask("Extended · long route","The smaller angle between two radii of a 10 cm circle is 108°. The longer arc measures ~k\\pi~ cm. Find k.",arc,[10,108],14,
  "Select Other sector to inspect the longer route.","The major sweep is 360° − 108° = 252°, or 7/10 of a circle.","Multiply 20 by 7/10 to obtain 14.");
ask("Extended · reflex area","A sector has radius 12 cm and central angle 225°. Its area is ~k\\pi~ cm². Find k.",arc,[12,225],90,
  "Keep the reflex angle.","The fraction is 225/360 = 5/8.","Five eighths of 144 is 90.");
ask("Extended · narrow beam","A beam sweeps through 35° with reach 18 m. Find the exact coefficient of π in the arc length in metres.",arc,[18,35],"7/2",
  "Multiply the full circumference by the angle fraction.","The coefficient is ~36\\times35/360~.","Cancelling 36 gives 35/10 = 7/2.");
ask("Extended · open the gate","The tip of a gate 2.4 m long sweeps through 135°. Find the distance in m travelled by the tip to two decimal places.",arc,[24,135],5.65,
  "The tip traces an arc. The gate is one radius.","The length is ~2\\pi\\times2.4\\times135/360=1.8\\pi~ m.","5.654… rounds to 5.65 m.");
ask("Extended · remove a wedge","A 75° wedge is removed from a disc of radius 12 m. Find the complete perimeter of the remaining sector in metres."+pair,arc,[12,75],[24,19],
  "Use the angle that remains.","The arc is ~24\\pi\\times285/360=19\\pi~ m.","The two exposed radii add 24 m to give ~24+19\\pi~ m.","ordered");
ask("Extended · equal arcs","An arc on a circle of radius 8 cm subtends 150°. An equal arc on a circle of radius 10 cm subtends how many degrees?",arc,[8,150],120,
  "The product of the radius and the angle must stay constant.","Equate the two arc lengths and cancel ~2\\pi/360~.","~8\\times150=10\\theta~, giving 120°.");
ask("Extended · area from arc","The curved edge of a sector is exactly 14 cm and its radius is 9 cm. Find the area in cm² without rounding an angle.",arc,[9,89],63,
  "Area and arc take the same fraction of a circle.","The ratio of full area to circumference is ~\\pi r^2/(2\\pi r)=r/2~.","Sector area is arc length × radius ÷ 2 = 14 × 9 ÷ 2 = 63 cm².");

section("Seams and exposed curves","mensuration-notch",7,[133,138,147],"Compare a rounded end with a hollow of the same radius. Decide which lines survive on the boundary.",
  ["A rounded label","A 12 by 8 rectangle gains a semicircle on one 8-unit side. The diameter becomes a seam. Perimeter is ~12+12+8+4\\pi=32+4\\pi~. Area is ~96+8\\pi~."]);
ask("Out or in?","A semicircular cap is added along a rectangular card’s right edge. A second identical rectangle has a semicircular hollow cut along the same edge. Both arcs fit and have the same radius. What is equal?",join,[4,9,0],"Perimeter only",
  "Toggle the rounded end and the hollow. Trace the exposed curve.","Each boundary has three original straight edges and the same arc length.","One gains a semicircle of area while the other loses it.",["Area only","Perimeter only","Both","Neither"]);
ask("Half-round end","A 22 m by 10 m rectangle gains a semicircular end along a 10 m side. Find the outside perimeter in metres."+pair,join,[5,17,0],[54,5],
  "Leave out the join.","The straight length is 22 + 22 + 10 = 54 m.","The radius is 5 m, so the arc adds ~5\\pi~ m.","ordered");
ask("Extra paving","A 19 m by 12 m rectangle is extended with a semicircle on one 12 m side. Give the full area in m²."+pair,join,[6,13,0],[228,18],
  "The diameter is 12 m.","The rectangle covers 228 m² and the half-disc covers ~6^2\\pi/2~ m².","The total is ~228+18\\pi~ m².","ordered");
ask("Scoop out","A semicircle with diameter 8 cm is removed from the end of a 15 cm by 8 cm rectangle. Give the remaining area in cm²."+pair,join,[4,11,1],[120,-8],
  "Use the radius in the half-disc formula.","The rectangle covers 120 cm². The removed area is ~8\\pi~ cm².","This leaves ~120-8\\pi~ cm².","ordered");
ask("Inside curve","A 16 cm by 14 cm rectangle has a semicircular hollow cut into one complete 14 cm side. Give its new perimeter in cm."+pair,join,[7,9,1],[46,7],
  "The hollow is still on the boundary.","Straight sides total 16 + 16 + 14 = 46 cm.","The arc adds ~7\\pi~ cm, giving ~46+7\\pi~ cm.","ordered");
ask("Two ends","A stadium shape has a 30 m by 16 m rectangle between two semicircles on its shorter ends. Give its perimeter in metres."+pair,join,[8,22,0],[60,16],
  "Join the two curves mentally.","The two straight sections total 60 m. The curved ends form a circle of diameter 16 m.","The perimeter is ~60+16\\pi~ m.","ordered");
ask("Stadium turf","Two semicircles of radius 6 m complete the ends of a 25 m by 12 m rectangle. Find the total area in m²."+pair,join,[6,19,0],[300,36],
  "Two halves of the same size make a disc.","The rectangle contributes 300 m². The disc contributes ~36\\pi~ m².","Add to obtain ~300+36\\pi~ m².","ordered");
ask("Move the plug","A semicircle is cut from one 10 cm side of a 24 cm by 10 cm rectangle and attached externally to the opposite 10 cm side. Find the new area in cm².",join,[5,19,1],240,
  "No material is discarded or overlapped.","The two changes in area cancel.","The original rectangle covered 24 × 10 = 240 cm².");
ask("Curved corners","A square of side 18 cm loses a quarter-disc of radius 4 cm at each corner, centred at that corner. Find the new perimeter in cm."+pair,arc,[4,90],[40,8],
  "Each side loses 4 cm at both ends.","There are four straight lengths of 10 cm. Four quarter-arcs make one circumference.","The result is ~40+8\\pi~ cm.","ordered");
ask("Quarter cuts","A rectangle measures 20 cm by 14 cm. Remove a quarter-disc of radius 5 cm from each corner, centred there. Find the remaining area in cm²."+pair,arc,[5,90],[280,-25],
  "The four cutouts do not overlap.","They combine into one disc of radius 5 cm.","Subtract ~25\\pi~ cm² from 280 cm².","ordered");
ask("Twin arches","Two adjacent semicircles of diameter 8 m sit outside a 16 m by 5 m rectangle along its entire top. Find the perimeter of the combined outline in metres."+pair,arc,[4,180],[26,8],
  "Both diameters become joins.","Three sides remain, totalling 16 + 5 + 5 = 26 m.","The two arches together measure ~8\\pi~ m.","ordered");
ask("A curved segment","Two perpendicular radii of length 10 cm enclose a quarter-circle. Join their outer endpoints with a straight chord. Find the area in cm² between the chord and the minor arc."+pair,arc,[10,90],[-50,25],
  "Remove the right triangle from the sector.","The sector covers ~25\\pi~ cm². The triangle covers 10 × 10 ÷ 2 = 50 cm².","Write ~25\\pi-50~ as ~-50+25\\pi~ cm².","ordered");
ask("Extended · three-quarter rim","A 270° piece of a ring has inner radius 4 m and outer radius 8 m. Give its complete perimeter in metres."+pair,arc,[8,270],[8,18],
  "Trace two arcs and two radial segments.","The arcs sum to ~\\tfrac34(16+8)\\pi=18\\pi~ m.","Each of the two ends is 4 m long. The total is ~8+18\\pi~ m.","ordered");
ask("Extended · curved stripe","A stripe lies between concentric arcs of radii 6 cm and 12 cm with the same sweep of 140°. Its area is ~k\\pi~ cm². Find k.",arc,[12,140],42,
  "Take the same share of a ring as of a circle.","The complete ring covers ~(144-36)\\pi=108\\pi~ cm².","~108\\times140/360=42~.");
ask("Extended · safety rail","A 210° sector of radius 12 m is fenced, except for a 2 m gate on one straight edge. Calculate the rail length in metres."+pair,arc,[12,210],[22,14],
  "Use the reflex sweep and leave the gate open.","The arc measures ~24\\pi\\times210/360=14\\pi~ m.","The straight pieces need 24 − 2 = 22 m. Total length is ~22+14\\pi~ m.","ordered");
ask("Extended · new perimeter","A 150° sector of radius 6 cm is replaced by a 210° sector of the same radius. The perimeter increases by ~k\\pi~ cm. Find k.",arc,[6,150],2,
  "Compare only the edges that change.","The two radii in each perimeter cancel. The arc gains a 60° sweep.","~12\\pi\\times60/360=2\\pi~ cm.");

section("Exit check","mensuration-flat",7,[149,150,151],"Choose units, justify a split and identify the exposed curve. Write the units beside each result.");
ask("Exit · layer count","A square sticker of side 6 cm covers the lid of a cube exactly. Give the sticker area in mm² and the cube volume in mL, in order.",unit,[6,53],[3600,216],
  "Choose the unit before raising a length to a power.","The sticker covers 60 × 60 = 3600 mm².","The cube holds ~6^3=216~ cm³, equivalent to 216 mL.","ordered");
ask("Exit · missing piece","A rectangle 16 m wide and 11 m high has a 6 m wide, 4 m deep rectangular notch in the middle of its top. Give the area in m² and the perimeter in metres.",corner,[10,7,6,4,1],[152,62],
  "The cut removes area while adding a pair of vertical edges.","The area falls to 176 − 24 = 152 m².","The perimeter rises from 54 m to 54 + 8 = 62 m.","ordered");
ask("Exit · trace the join","A semicircle is attached outside a 17 cm by 12 cm card along a complete 12 cm edge. Give the perimeter of the new outline in cm."+pair,join,[6,11,0],[46,6],
  "The diameter is internal.","The exposed straight sides total 17 + 17 + 12 = 46 cm.","The curved part adds ~6\\pi~ cm. The perimeter is ~46+6\\pi~ cm.","ordered");

export const perimeterDeck=assemble(course[37],groups,cards,{model:"paCorner",seed:[8,6,4,3,0]},{
  hook:"How can a cut make an object smaller yet leave more edge to paint? Slide a rectangular cut from the corner into the middle of a side.",
  objective:"Choose units, calculate area and perimeter and use exposed edges to solve problems with straight and curved boundaries.",
  success:"I can justify a perpendicular height, check a split two ways and explain which arcs, straight edges and seams to count.",
  codes:"C5.1 / E5.1 · C5.2 / E5.2 · C5.3 / E5.3 · C5.5 / E5.5 · C5.4 / E5.4 (cube) · C4.1 / E4.1 · C4.2 / E4.2",
  homework:"Design two signs using the same rectangle and semicircle. Use a cap for one and a hollow for the other. Label all dimensions. Compare the exact perimeters, then calculate the difference in paint coverage to one decimal place.",
  examples,
  notes:[
    ["Choose a unit","An edge uses length, a region uses area and a filled space uses volume. A conversion by factor k along one axis becomes ~k^2~ for area and ~k^3~ for volume. One cm³ holds 1 mL."],
    ["Area","For perpendicular height h and base b, a triangle has area ~bh/2~ and a parallelogram ~bh~. For a trapezium with parallel sides a and b, use ~(a+b)h/2~."],
    ["Circle","For radius r, the diameter is 2r, circumference is ~2\\pi r~ and area is ~\\pi r^2~. Keep π until the last calculation."],
    ["Sectors","Use the share ~\\theta/360~ for a sweep of θ degrees. Multiply the full circumference for the arc and the full area for the sector. Two exposed radii add 2r to a sector’s arc length."],
    ["Boundary","Trace the outside and each exposed hole. A shared seam is internal. Count a curved indentation even when its area was subtracted."],
    ["Check","A fixed perimeter allows different areas. Try a long thin rectangle and a nearly square one. Use a second split to check a compound area."]
  ]
});
