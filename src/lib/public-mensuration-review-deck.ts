import {assemble,course,type Model} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<Model>();

section("Choose the measure","mensuration-flat",8,[1,3,5],"Compare a length, a covering and a capacity. Estimate first to catch a conversion error.",
  ["A quick check","A 2 m by 3 m floor covers 6 m². A 10 cm square tile covers 0.01 m². Expect hundreds of tiles. The exact count is 20 × 30 = 600."]);
ask("One edge, one face","A cube has edge 50 mm. Give the area of its top face in cm² and the volume of the cube in cm³, in that order.","paUnits",[5,23],[25,125],
  "Convert the edge first.","50 mm = 5 cm, so a face covers 5 × 5 = 25 cm².","Five layers of 25 unit cubes give 125 cm³.","ordered");
ask("Incorrect bill","A contractor quotes for 2400 cm² of film. Which equivalent areas could appear on the bill?","paUnits",[4,36],"0.24 m²|240 000 mm²",
  "Square the length conversion factors.","Divide by 10 000 for m² and multiply by 100 for mm².","The two correct areas are 0.24 m² and 240 000 mm².",["0.24 m²","24 m²","24 000 mm²","240 000 mm²"]);
ask("Two paths to a height","A survey describes a right trapezium with parallel edges 27 m and 15 m. The perimeter is 77 m and the sloping side measures 20 m. Find the perpendicular height from the perimeter and test the slope using Pythagoras’ theorem. Are the measurements consistent?","paHeight",[27,15,15,0],"No · height 15 m",
  "Recover the fourth side, then use the difference between the bases.","The height would be 77 − 27 − 15 − 20 = 15 m. The horizontal run is 12 m.",
  "The squared slope would be ~15^2+12^2=369~. Since ~20^2=400~, the measurements cannot all be correct.",["Yes · height 15 m","No · height 15 m","No · height 20 m"]);
ask("A support brace","A triangular frame has one side 24 cm long. The perpendicular distance from the opposite corner to that side’s line is 17 cm, with the foot outside the triangle. Give the area in cm².","paHeight",[24,0,17,-4],204,
  "Use the full distance to the line.","The base remains 24 cm even though its line was extended.","24 × 17 ÷ 2 = 204 cm².");
ask("One boundary, two quotes","A walled rectangle measures 19 m by 11 m. A gate takes 3 m of the wall. Painting each remaining metre of wall costs $4. Grass costs $3 per m² across the full plot. Enter the painting cost and the grass cost in dollars.","paFence",[11,30],[228,627],
  "Apply the cost per metre to a length and the cost per square metre to an area.","The wall costs (2 × 30 − 3) × 4 = $228 to paint.","The grass covers 19 × 11 = 209 m² and costs 209 × 3 = $627.","ordered");

section("Leave π until the end","mensuration-circles",8,[6,8,10],"Trace the boundary before evaluating. Distinguish an exact coefficient from a rounded measure.",
  ["Diameter on a cut","A semicircular cut of diameter 8 replaces a straight length of 8 by an arc of length ~4\\pi~. The boundary increases by ~4\\pi-8~ units."]);
ask("Lace the rim","A flat ring has inner diameter 12 cm and outer diameter 22 cm. Write its area as ~a\\pi~ cm² and the length of both rims as ~b\\pi~ cm. Give a and b.","paRing",[6,5],[85,34],
  "Use radii for the difference of areas.","The area coefficient is ~11^2-6^2=85~.","The two diameters add to 34, giving the coefficient for length.","ordered");
ask("Rolling distance","A wheel with diameter 42 cm rolls through 15 full revolutions without slipping. Give the distance travelled in metres to two decimal places.","paRing",[0,2.1],"19.79",
  "One turn measures a circumference.","The travel is ~15\\times42\\pi~ cm, or ~6.3\\pi~ m.","19.792… rounds to 19.79 m.","precision");
ask("Rounding too soon","A disc of radius 10 m fits exactly inside a square. One pupil uses π = 3.14 to estimate the uncovered area. Find the absolute difference in m² between this estimate and the value using the π key. Give two decimal places.","paRing",[0,10],"0.16",
  "The square’s area is identical in both calculations.","The absolute difference is ~100(\\pi-3.14)~ m².","The difference is about 0.1593 m², or 0.16 m².","precision");
ask("Twelve equal wedges","A circular board of radius 18 cm is cut into twelve equal sectors. The curved edge of one sector is ~k\\pi~ cm long. Find k.","paArc",[18,30],3,
  "Start with a 30° central angle.","The full edge is ~36\\pi~ cm.","One twelfth of its length is ~3\\pi~ cm.");
ask("New curve","A semicircular notch of diameter 12 cm is cut from a straight side. Which expression gives the change in perimeter, in cm, compared with the original?","paJoin",[6,12,1],"6π − 12",
  "Compare the new edge with the one removed.","The semicircle adds an arc of length ~6\\pi~ cm.","The old straight edge loses 12 cm. The change is ~6\\pi-12~ cm.",["12π − 12","6π − 12","6π + 12","−12"]);

section("Predict a fold","geometry-nets-of-solids",7,[11,13],"Sketch your decision before rotating the model. Mark the faces touching one vertex.",
  ["Check the count","A square pyramid has 4 base vertices and 1 apex. Its 4 base edges and 4 sloping edges give 8 edges. Four triangles and a square give 5 faces."]);
ask("Which prism?","A right prism has exactly 18 vertices. Find the number of sides of each end, then the total number of edges and faces.","netCount",[6,0,29],[9,27,11],
  "Share the vertices between the two ends.","There are 9 vertices on each end. Two end rings and 9 joining edges make 27 edges.","There are 9 rectangular faces and 2 ends, making 11 faces.","ordered");
ask("Corners at the apex","A pyramid has 16 edges. How many triangles meet at its apex?","netCount",[8,1,22],8,
  "Separate the base edges from the rising edges.","Half of the 16 edges are around the base.","Each of these 8 edges supports a triangle reaching the apex.");
ask("Seam partner","Draw A B C D in a strip with E above B and F below D. Which two squares share an edge with C only after folding? Select both.","netHinge",[2,0,0,3],"E|F",
  "First remove the two neighbours already joined to C.","B and D already touch C. A becomes the opposite face.","E closes the top and F the bottom. Both gain an edge in common with C.",["A","B","D","E","F"]);
ask("One corner on top","The strip A B C D has E above B and F below B. Which other corners meet the top left corner of E? Use positions on the flat net.","netHinge",[1,0,0,5],"A top left|D top right",
  "Track the far end of the lid opposite the hinge.","E becomes the lid above B. Its top edge folds to the top edge of D in reverse.","Its top left meets D top right and A top left.",["A top left","B top right","C top right","D top right"]);

section("Compare containers","mensuration-prisms",8,[15,17,19],"Identify the area of a cross-section, then connect a change of level to a change in volume.",
  ["Invert the calculation","Pour 720 mL into a rectangular tank with base 12 cm by 10 cm. The depth is 720 ÷ 120 = 6 cm. The same volume poured into twice the base area reaches only half that depth."]);
ask("Brim to brim","A full tank 25 cm by 18 cm by 12 cm empties into a tank with a 30 cm by 24 cm base. The second tank is deep enough. Find the new water depth in cm.","svBox",[25,18,12,1,31],7.5,
  "Water volume stays fixed.","The first tank holds 5400 cm³. The second has a base area of 720 cm².","The depth is 5400 ÷ 720 = 7.5 cm.");
ask("Prism panels","A right triangular prism is 16 cm long. Its end has side lengths 8 cm, 15 cm and 17 cm, with a right angle between the first two. Find the area of just the three rectangular panels in cm².","svPrism",[8,15,16,31],640,
  "Walk around the edge of an end.","The three panel widths total 8 + 15 + 17 = 40 cm.","Their combined area is 40 × 16 = 640 cm².");
ask("Can the trough hold it?","A trough is 5 m long. At the brim its constant trapezium cross-section is 0.6 m wide at the bottom and 1.4 m wide at the top, with depth 0.8 m. How many litres overflow if 4250 L are poured into the empty trough?","svChannel",[0.6,1.4,0.8,5,32],250,
  "Use the mean of the parallel widths.","The section has area 1 × 0.8 = 0.8 m². The trough holds 4 m³ = 4000 L.","4250 − 4000 = 250 L spill over.");
ask("Missing end","A cylinder of radius 8 cm and height 10 cm is made using exactly ~224\\pi~ cm² of sheet. Ignore joins. How many circular ends were included?","svCylinder",[8,10,1,40],1,
  "Subtract the curved part first.","The curved part covers ~160\\pi~ cm². That leaves ~64\\pi~ cm².","One disc of radius 8 cm covers exactly that area.");
ask("Triple test","A cylinder doubles its radius while its height is divided by four. Which quantities remain unchanged?","svCylinder",[4,20,2,21],"Volume",
  "Compare the factors for the base area and height.","The base area increases by a factor of 4. Multiplying by one quarter of the old height gives the same volume.","The curved area halves and the circumference doubles.",["Volume","Base area","Curved area","Circumference"]);

section("Account for hidden faces","mensuration-solids",8,[20,22,24],"Label the height in each formula and decide what a coat of paint can reach.",
  ["Two hemispheres","Two solid hemispheres of radius 5 each have total area ~75\\pi~. Joining their flat faces hides ~50\\pi~ altogether, leaving the spherical area ~100\\pi~."]);
ask("Shelter roof","A square pyramid roof has base edge 10 m, vertical height 12 m and sloping face height 13 m. There is no floor. Find the roof covering in m² and enclosed volume in m³.","svPyramid",[10,12,25],[260,400],
  "Count four triangular panels.","The material covers 4 × 10 × 13 ÷ 2 = 260 m².","The volume is 10² × 12 ÷ 3 = 400 m³.","ordered");
ask("Conical pile","A cone has base diameter 14 m and volume ~196\\pi~ m³. Give its vertical height in metres.","svCone",[7,12,35],12,
  "First recover the volume of the cylinder on the same base.","The cylinder volume is ~588\\pi~ m³.","Divide by ~49\\pi~ m² to find the height of 12 m.");
ask("Dome and floor","A solid hemisphere has total surface area ~192\\pi~ cm² including its flat face. Its volume is ~k\\pi~ cm³. Find the exact value of k.","svSphere",[8,1,10],"1024/3",
  "The entire area equals three times the area of the flat disc.","~3r^2=192~ gives r = 8 cm.","~k=2\\times8^3/3=1024/3~.");
ask("Paired ends","A capsule has a cylindrical barrel of length 18 cm and diameter 10 cm with a hemisphere on each end. The outside area is ~k\\pi~ cm². Find k.","svJoin",[5,18,2,24],280,
  "The ends make the curved surface of one sphere.","The barrel has area ~180\\pi~ cm². No discs remain exposed.","The two ends add ~100\\pi~ cm² to give ~280\\pi~ cm².");
ask("Extended · scale the sphere","One sphere has four times the surface area of another. Give the ratio of their radii and then of their volumes, larger divided by smaller.","svSphere",[6,0,45],[2,8],
  "The surface scale is the square of the length scale.","A surface factor of 4 means the radius factor is 2.","The volume factor is ~2^3=8~.","ordered");

section("Exam-style problems","mensuration-sectors",14,[25,26,27,28,30],"Draw a labelled sketch for each problem. Keep units throughout and justify each discarded length or area.",
  ["Estimate a sector","A sweep of 170° covers just under half a circle. For radius 9 the area should be a little below 127.3 square units. The calculation ~81\\pi\\times170/360\\approx120.2~ agrees."]);
ask("Sign maker","An 18 cm by 10 cm nameplate has a semicircle on one complete 10 cm end and an equal semicircular cutout at the other. Find the area in cm², then the perimeter in cm to the nearest whole number.","paJoin",[5,13,1],[180,67],
  "The half-disc areas cancel. Both arcs still need edging.","The area stays 18 × 10 = 180 cm².","Two long edges and a full circumference measure ~36+10\\pi\\approx67.416~ cm. The nearest whole number is 67.","ordered");
ask("Steps in a boundary","A rectangular courtyard is 27 m by 16 m. A single entrance recess, 8 m wide and 5 m deep, is cut from the middle of a 27 m edge. A border follows the entire remaining outline. Find its length in metres and the paving area in m².","paCorner",[19,11,8,5,1],[96,392],
  "The recess keeps the horizontal total and adds two vertical depths.","Perimeter = 2 × 43 + 2 × 5 = 96 m.","Paving area = 27 × 16 − 8 × 5 = 392 m².","ordered");
ask("Extended · turntable","A circular platform of radius 12 m loses a sector of 105°. The exposed edge of the remainder includes both cuts. Give the perimeter in metres as ~a+b\\pi~, entering a then b.","paArc",[12,105],[24,17],
  "The remaining arc spans the reflex angle.","The curved length is ~24\\pi\\times255/360=17\\pi~ m.","The two cuts add 24 m, giving ~24+17\\pi~ m.","ordered");
ask("Extended · paint fraction","A sector of angle 135° is taken from a disc of radius 10 cm. Inside the sector, the part within 4 cm of the centre is left bare. What fraction of the full disc is painted if only the rest of this sector is coloured?","paArc",[10,135],"63/200",
  "Use a sector of a ring. Compare with the full disc.","The painted area is ~\\frac{135}{360}(100-16)\\pi=31.5\\pi~ cm².","Divide by ~100\\pi~ cm². The resulting fraction is ~63/200~.");
ask("Storage test","A cylindrical drum has internal radius 20 cm and height 30 cm. It contains 30 L of liquid. Give the unused capacity in litres to one decimal place.","svCylinder",[20,30,1,41],7.7,
  "Convert the full volume to litres.","Capacity = ~12000\\pi~ cm³, which is ~12\\pi~ litres.","~12\\pi-30\\approx7.699~ L, so 7.7 L remain.");
ask("Extended · matching cones","A cone is cut parallel to its base. The original height is 24 cm, and the frustum left below the cut has height 15 cm. Find the fraction of the original volume in the frustum.","svCut",[3,5,15,23],"485/512",
  "Recover the height of the similar tip.","The small height is 9 cm, so the length factor is 9/24 = 3/8.","Subtract the small volume fraction. ~1-(3/8)^3=485/512~.");

section("Exit check","mensuration-notch",7,[31,32,33],"Check one unit, one seam and one joined solid without opening a worked example.");
ask("Exit · convert an area","A panel occupies 0.075 m². Holes remove 125 cm². How many cm² of panel remain?","paUnits",[5,40],625,
  "Change square metres to square centimetres first.","0.075 × 10 000 = 750 cm².","750 − 125 = 625 cm².");
ask("Exit · two squares","In a cube net A B C D form a row. E is above B and F is below B. Which face is opposite C?","netHinge",[1,0,0,3],"A",
  "Follow the four walls of the strip.","B and D touch C. The top and bottom are E and F.","A is the wall across the cube from C.",["A","B","D","F"]);
ask("Exit · material order","A solid cylinder of radius 4 cm and height 7 cm has a hemisphere of the same radius attached on top. The bottom disc stays visible. Write the outside area as ~a\\pi~ cm² and volume as ~v\\pi~ cm³. Enter a then v.","svJoin",[4,7,1,33],"104,464/3",
  "A circular join contributes no exposed area.","The surface coefficient is 2 × 4 × 7 + 2 × 16 + 16 = 104.","The volume coefficient is ~16\\times7+2\\times64/3=464/3~.","ordered");

export const mensurationReviewDeck=assemble(course[40],groups,cards,{model:"svJoin",seed:[5,12,1,30]},{
  hook:"A maker quotes one price for a container’s skin and another for its contents. How could the same diagram lead to two correct calculations with different units?",
  objective:"Choose a model for a length, area or volume. Defend the dimensions, precision and surfaces included in each result.",
  success:"I can check a net, challenge impossible measurements and explain the effect of joining or cutting a shape.",
  codes:"C4.1 / E4.1 · C4.2 / E4.2 · C5.1–5.5 / E5.1–5.5 · E4.4 · C6.1 / E6.1",
  homework:"Choose a package at home. Measure it and draw its net. Estimate its capacity and the material required. Identify one real feature your model ignores and explain whether it makes your estimate too high or too low.",
  examples,
  notes:[
    ["Dimension","Read the unit before choosing a formula. A factor of ten in length becomes a factor of one hundred in area and one thousand in volume."],
    ["Cuts","Walk round the new outline. A join can remove two copies of the same edge. A cut may create two new edges."],
    ["Circular parts","Use the selected angle as a fraction of a turn. For a closed sector count both radii as well as the arc."],
    ["Solid faces","A net covers each face once. Mark one end, roll the side panels around it and identify where the other end belongs."],
    ["Estimate","Keep exact quantities until the final rounding step. Check that an answer for part of a shape is sensible compared with the whole."]
  ]
});
