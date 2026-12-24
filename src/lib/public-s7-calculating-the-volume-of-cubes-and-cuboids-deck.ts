import {assemble,type Model} from "./public-lesson";
import {lowerLessons} from "./public-lower-lessons";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<Model>();
const reader="lower-0862-s7-solids-volume";

section("Count a layer, then count the stack",reader,11,[1,2,3,5,7,8],"Use unit cubes to explain why three lengths are multiplied. Distinguish square units from cubic units.",
  ["A box of counters","A tray holds 4 rows of 5 unit cubes. The bottom layer contains 20 cubes. Place three identical layers one above another. There are ~20\\times3=60~ cubes, even though many cannot be seen. If each cube has edge 1 cm, the volume is 60 cm³."]);
ask("A unit cube","A cube has edge 1 cm. Give the area of one face in cm², the number of square faces and the volume in cm³.","s7BuildVolume",[1,1,1,35,0],[1,6,1],
  "One face is flat. Volume measures the space inside the whole solid.","A face is 1 cm by 1 cm. The cube has six faces.","A single cube of edge 1 cm occupies one cubic centimetre.","ordered");
ask("Hide the top layers","A stack of unit cubes is 5 across, 3 deep and 4 high. Give the number in the bottom layer, the number of layers and the total.","s7BuildVolume",[5,3,4,36,0],[15,4,60],
  "Turn the block and show one layer.","Three rows of five cubes make 15.","Four identical layers contain 60 cubes.","ordered");
ask("Restore the block","A block of 1 cm cubes is 6 cm long, 4 cm deep and 3 cm high. Give the base area in cm² and volume in cm³.","s7BuildVolume",[6,4,3,315,2],[24,72],
  "The view starts with one layer. Restore the block.","The base covers ~6\\times4=24~ cm².","Each of three layers has 24 cubes, giving 72 cm³.","ordered");
ask("Hidden under a lid","A box contains five complete layers, each 7 cubes by 4 cubes. Give the visible top layer count, the count below it and the total.","s7BuildVolume",[7,4,5,18,1],[28,112,140],
  "The top layer is one of the five.","Each layer has 28 cubes. Four more layers contain 112.","The whole box contains 140 cubes.","ordered");
ask("A tall tower","A tower has a square base of side 3 cm and is 8 cm high. Give the base area in cm² and the volume in cm³.","s7BuildVolume",[3,3,8,35,0],[9,72],
  "Imagine layers that are one centimetre high.","Each layer has a 3 by 3 base covering 9 cm².","The tower holds eight such layers, giving 72 cm³.","ordered");
ask("A flat layer","A tray is exactly 1 cm high inside. Its inner base is 12 cm by 5 cm. Give the base area in cm² and capacity in cm³.","s7BuildVolume",[12,5,1,330,0],[60,60],
  "The numbers might match even though the units differ.","The base area is 60 cm².","Multiplying by a height of one centimetre gives 60 cm³.","ordered");
ask("Spot the extra cubes","A 4 by 6 layer of unit cubes is repeated 3 times. Increase the height to 4 layers. Give the original count, new count and increase.","s7BuildVolume",[4,6,3,45,1],[72,96,24],
  "One extra layer has the same base.","The original count is 24 times three and the new count is 24 times four.","The increase is exactly 24 cubes.","ordered");
ask("Generalise the layer rule","A cuboid is 8 units long, 5 deep and 6 high. Give the number in one horizontal layer, in one vertical slice of width 1 across the 8-unit length, and in the whole cuboid.","s7BuildVolume",[8,5,6,45,0],[40,30,240],
  "The vertical slice extends through the depth and the height.","The horizontal layer has 40 cubes. A vertical slice contains ~5\\times6=30~.","Six layers or eight slices give 240. Any pair of dimensions gives a layer to repeat along the third.","ordered");

section("Use all three dimensions",reader,12,[9,10,11,13,14,16,17],"Calculate volumes in mm³, cm³ or m³ and recognise a cube as a special cuboid.",
  ["From layers to a formula","For a cuboid of length ~l~, width ~w~ and height ~h~, a layer holds ~lw~ unit cubes. There are ~h~ layers, giving ~V=lwh~. For a cube all three dimensions are ~s~, so ~V=s^3~."]);
ask("Small metal block","A metal block measures 12 mm by 5 mm by 4 mm. Give the area of its 12 by 5 face in mm² and its volume in mm³.","s7BuildVolume",[12,5,4,22,0],[60,240],
  "Treat each millimetre of thickness as one layer.","The base covers 60 mm².","Four layers give 240 mm³.","ordered");
ask("Equipment store","An empty cuboid store is 8 m long, 4 m wide and 3 m high inside. Give the floor area in m² and the volume of air in m³.","s7BuildVolume",[8,4,3,325,0],[32,96],
  "Use metres for all the lengths.","The floor covers 32 m².","The space above it has volume ~32\\times3=96~ m³.","ordered");
ask("A cube of wax","A cube has edge 5 cm. Give the area of its base in cm² and its volume in cm³.","s7BuildVolume",[5,5,5,33,1],[25,125],
  "Use the side twice for area and three times for volume.","The base covers 25 cm².","Five layers of 25 give 125 cm³.","ordered");
ask("Tiny cube, larger cube","Cubes have edges 2 mm and 6 mm. Give the volumes in mm³ in order and the number of small cubes that fit exactly into the large cube.","s7BuildVolume",[6,6,6,37,0],[8,216,27],
  "Three little cubes fit along each edge of the large one.","The volumes are 8 and 216 mm³.","There are ~3\\times3\\times3=27~ spaces for the little cubes.","ordered");
ask("Turn the parcel","A parcel is 10 cm by 6 cm by 4 cm. It is turned from its 10 by 6 face onto its 6 by 4 face. Give the new base area in cm², new height in cm and volume in cm³.","s7BuildVolume",[6,4,10,320,0],[24,10,240],
  "Find which dimension is now vertical.","The base area is 24 cm². The remaining dimension is 10 cm.","The volume stays 240 cm³ because the parcel has only turned.","ordered");
ask("Check the scale","A block has dimensions 2 cm, 8 mm and 5 mm. Give the first length in mm and the volume in mm³.","s7BuildVolume",[20,8,5,25,0],[20,800],
  "Change the centimetres before multiplying.","The lengths in mm are 20, 8 and 5.","The volume is ~20\\times8\\times5=800~ mm³.","ordered");
ask("Join two cubes","Two identical cubes of edge 4 cm are glued face to face. Give the new length in cm, the volume of one cube and the total volume in cm³.","s7BuildVolume",[8,4,4,45,0],[8,64,128],
  "Line the cubes up without overlap.","The long edge measures 8 cm. Each cube occupies 64 cm³.","The volume is ~8\\times4\\times4=128~ cm³.","ordered");
ask("Fractional height","A tank has a base 6 m by 4 m. It contains water to a depth of 1.5 m. Each grid step in the model represents 0.5 m. Give the base area in m², the volume of a 1 m layer and the full water volume in m³.","s7BuildVolume",[12,8,3,35,0],[24,24,36],
  "In the model each small cube has edge half a metre. Work in metres for the answer.","The base area is 24 m². The first metre of water takes 24 m³.","Half a metre more adds 12 m³, giving 36 m³.","ordered");
ask("Which methods work?","Select every correct calculation of the volume in cm³ of a box measuring 3 cm by 7 cm by 8 cm.","s7BuildVolume",[3,7,8,35,0],"21 × 8|56 × 3|24 × 7",
  "Each full calculation needs three lengths.","The three possible layer sizes are 21, 56 and 24.","Multiply by the unused dimension each time to get 168 cm³.",
  ["21 × 8","56 × 3","2 × (3 + 7 + 8)","24 × 7"]);

section("Two cuts through a step",reader,15,[18,19,20,21,22,24,25],"Split a compound solid into two non-overlapping cuboids. Check with a different cut or by subtracting a missing block.",
  ["Horizontal or vertical?","A step 3 cm deep has a base 8 cm long and 2 cm high. A cap 5 cm long adds 4 cm in height over the same depth. The base and cap give ~48+60=108~ cm³. A vertical cut gives ~5\\times3\\times6+3\\times3\\times2=108~ cm³."]);
ask("Base plus cap","A step has an 8 cm by 4 cm base of height 3 cm. A cap 5 cm long covers the full depth of 4 cm and adds 2 cm in height. Give the base, cap and total volumes in cm³.","s7StepSolid",[5,3,4,3,2,315,0],[96,40,136],
  "Treat the two colours as separate blocks.","Multiply ~8\\times4\\times3~ for the base and ~5\\times4\\times2~ for the cap.","The sum is ~96+40=136~ cm³.","ordered");
ask("Cut the other way","A step is 4 cm deep. Its tall end is 5 cm long and 5 cm high. The other end is 3 cm long and 3 cm high. Give the tall part, low part and total volumes in cm³.","s7StepSolid",[5,3,4,3,2,315,1],[100,36,136],
  "The vertical cut divides the length into five and three.","The tall part occupies ~5\\times4\\times5=100~ cm³. The low part occupies ~3\\times4\\times3=36~ cm³.","The sum is 136 cm³. Changing the cut leaves the outside unchanged.","ordered");
ask("Complete the missing corner","A step has total length 10 m, depth 3 m and maximum height 7 m. A space 4 m long, 3 m deep and 5 m high is missing from the top right. Give enclosing, missing and remaining volumes in m³.","s7StepSolid",[6,4,3,2,5,330,0],[210,60,150],
  "Complete the step to a full cuboid.","The outer block would hold 210 m³. The missing block takes 60 m³.","The difference is 150 m³.","ordered");
ask("Find a thickness","A flat block has base 9 cm by 8 cm and volume 360 cm³. Give the base area in cm² and the missing height in cm.","s7BuildVolume",[9,8,3,35,0],[72,5],
  "The height tells you how many layers of 72 cubes there are.","The base area is 72 cm².","The height is ~360\\div72=5~ cm. Adjust the model to check.","ordered");
ask("A step in a garden","Two stone cuboids share a depth of 2 m. One is 3 m long and 4 m high. The other is 5 m long and 1 m high. Placed side by side without overlap, what is their combined volume in m³?","s7StepSolid",[3,5,2,1,3,325,1],34,
  "Use the full height of each part with a vertical cut.","The two volumes are 24 m³ and 10 m³.","They add to 34 m³.");
ask("Block letters","A printing block has a lower piece 12 mm long, 5 mm deep and 3 mm high. Above it is a piece 4 mm long, 5 mm deep and 6 mm high. What is the total volume in mm³?","s7StepSolid",[4,8,5,3,6,32,0],300,
  "Both parts extend from front to back.","The base has volume 180 mm³ and the upper piece 120 mm³.","Together they occupy 300 mm³.");
ask("Recover the rise","A step occupies 168 cm³. Its base is 9 cm long, 4 cm deep and 3 cm high. A cap 5 cm long and 4 cm deep sits on top. How high is just the cap in cm?","s7StepSolid",[5,4,4,3,2,335,0],3,
  "Subtract the base before dividing by the cap's footprint.","The base uses 108 cm³. The cap uses the remaining 60 cm³.","The cap covers 20 cm². Its height is ~60\\div20=3~ cm.");
ask("Do not count twice","A step has depth 3 cm. Its two ends are each 4 cm long with heights 5 cm and 2 cm. Which sums give the volume in cm³?","s7StepSolid",[4,4,3,2,3,310,1],"60 + 24|48 + 36",
  "Compare a vertical cut with a horizontal one.","Vertically the two parts have volumes 60 and 24. Horizontally the base has volume 48 and the cap 36.","Both sums give 84 cm³. Adding the tall end to the whole base would count part of the solid twice.",
  ["60 + 24","60 + 48","48 + 36","48 + 24"]);

section("Missing lengths and new shapes",reader,16,[26,28,29,30,32,33,35,37,38],"Use division for missing lengths. When material is melted without loss, keep its volume fixed.",
  ["Recast a block","A block of volume 150 cm³ is melted into cubes of edge 3 cm. Each needs 27 cm³. Five need 135 cm³, leaving 15 cm³. The leftover material is too little for a sixth cube."]);
ask("Unknown depth","A cuboid has volume 420 cm³, length 12 cm and height 5 cm. Find its depth in cm.","s7BuildVolume",[12,3,5,320,0],7,
  "Multiply the two known dimensions.","The 12 cm by 5 cm face has area 60 cm².","Divide 420 by 60 for a depth of 7 cm.");
ask("A square end","A beam has a square end of side 6 cm and volume 540 cm³. Give the end area in cm² and the beam length in cm.","s7BuildVolume",[10,6,6,315,0],[36,15],
  "A layer across the beam is a square.","The end covers 36 cm².","Divide by 36 to obtain a length of 15 cm.","ordered");
ask("A missing base side","A cuboid is 8 mm high and has volume 864 mm³. Its base is 12 mm long. Give the base area in mm² and width in mm.","s7BuildVolume",[12,5,8,25,0],[108,9],
  "Undo the height first.","The base area is ~864\\div8=108~ mm².","Its width is ~108\\div12=9~ mm.","ordered");
ask("Unknown ledge length","A step has depth 4 cm and total volume 144 cm³. The taller part is 4 cm long and 6 cm high. The low part is 2 cm high. Give the volume of the low part in cm³, its length and the full length in cm.","s7StepSolid",[4,3,4,2,4,320,1],[48,6,10],
  "Use a vertical cut, then adjust the low length in the model.","The tall end occupies 96 cm³. The low part has 48 cm³ left.","Divide by ~4\\times2~ to get 6 cm. The full length is 10 cm.","ordered");
ask("Test cube edges","A cube has volume 216 cm³. Give the edge length in cm and the area of one face in cm².","s7BuildVolume",[5,5,5,27,0],[6,36],
  "Try whole numbers whose cubes are close to 216.","Five cubed gives 125. Six cubed gives 216 exactly.","The edge is 6 cm and a face covers 36 cm².","ordered");
ask("A cube of clay","A 9 cm by 3 cm by 8 cm clay block is pressed into a cube without loss. What is the new edge length in cm?","s7Recast",[9,3,8,4,30,0],6,
  "Find the original volume. Then try equal edges.","The clay occupies 216 cm³.","A cube measuring 6 cm each way also has volume 216 cm³.");
ask("Whole cubes from wax","A block measuring 11 cm by 5 cm by 4 cm is melted to make cubes of edge 3 cm. Give the original volume in cm³, number of whole cubes and leftover volume in cm³.","s7Recast",[11,5,4,3,330,0],[220,8,4],
  "Melting allows all the material to be used, even if the edges are not multiples of three.","There are 220 cm³. Each cube takes 27 cm³.","Eight cubes need 216 cm³, leaving 4 cm³. Nine would need 243 cm³.","ordered");
ask("Reshape a rod","A rod 18 cm long, 4 cm wide and 2 cm high becomes a cuboid with a 6 cm by 6 cm base. Give the unchanged volume in cm³ and the new height in cm.","s7BuildVolume",[18,4,2,28,0],[144,4],
  "Use the same material volume twice.","The rod has volume 144 cm³.","A base of 36 cm² needs a height of 4 cm.","ordered");
ask("Two trays","A 12 cm by 10 cm by 6 cm block fills two identical cuboid moulds exactly. Each mould has base 9 cm by 8 cm. Give the volume of each mould in cm³ and its height in cm.","s7BuildVolume",[12,10,6,35,0],[360,5],
  "Halve the volume first.","The original volume is 720 cm³. Each mould holds 360 cm³.","Divide 360 by the base area of 72 for 5 cm.","ordered");
ask("A larger cube","A cube has volume 729 mm³. Give its edge length in mm and the volume in mm³ of a cube with edge 1 mm longer.","s7BuildVolume",[8,8,8,320,0],[9,1000],
  "Try the cube of the number just below ten.","Nine cubed gives 729, so the edge length is 9 mm.","The larger cube has edge 10 mm and volume 1000 mm³.","ordered");
ask("Double all three edges","A block of 2 cm by 3 cm by 4 cm is replaced with one that has every length doubled. Give the original volume, the new volume in cm³ and the volume factor.","s7BuildVolume",[4,6,8,33,0],[24,192,8],
  "Count how many factors of two appear in the new product.","The first product is 24. The second is ~4\\times6\\times8=192~.","Each length contributes a factor of two, so the volume factor is eight.","ordered");
ask("Exactly enough metal","How many complete cubes of edge 4 mm can be cast without loss from a metal block of 16 mm by 10 mm by 8 mm?","s7Recast",[16,10,8,4,31,0],20,
  "Use volumes because the metal is melted.","The block has volume 1280 mm³. Each cube needs 64 mm³.","The quotient is exactly 20.");
ask("A limit on cube size","A wax block of 12 cm by 10 cm by 9 cm must make five equal cubes. Waste is allowed. What is the largest possible whole number of centimetres for each cube edge?","s7Recast",[12,10,9,5,315,0],6,
  "Find the volume available for each cube. Compare consecutive cubes.","The total is 1080 cm³, allowing 216 cm³ per cube.","Six cubed is 216. Seven cubed is 343, so 6 cm is the largest possible edge.");

section("Exit · reason in three dimensions",reader,6,[39,40,41],"Use a layer, a cut and a cube to check three volume methods.");
ask("Exit · count the layers","A 7 cm by 3 cm base carries 6 layers of 1 cm cubes. Give the number of cubes per layer and volume in cm³.","s7BuildVolume",[7,3,6,38,0],[21,126],
  "Multiply the two lengths along the base.","A layer holds 21 cubes.","Six layers give 126 cm³.","ordered");
ask("Exit · a low step","A base 7 m by 2 m by 1 m carries a cap 3 m by 2 m by 2 m. What is the total volume in m³?","s7StepSolid",[3,4,2,1,2,320,0],26,
  "The parts meet without overlapping.","The base occupies 14 m³ and the cap 12 m³.","Together they occupy 26 m³.");
ask("Exit · conserve the volume","A 14 cm by 7 cm by 4 cm block is melted without loss into cubes of edge 7 cm. Give the number of full cubes and the amount left in cm³.","s7Recast",[14,7,4,7,36,0],[1,49],
  "Compare the block with one cube.","The material occupies 392 cm³. Each cube needs 343 cm³.","One cube can be made, with 49 cm³ left.","ordered");

export const volumeLayersDeck=assemble(lowerLessons[77],groups,cards,{model:"s7BuildVolume",seed:[5,4,3,325,1]},{
  hook:"How many cubes are hidden inside the block? Lift the top layer, predict the whole volume and test your rule on a different stack.",
  objective:"Derive and use volume rules for cubes and cuboids, split compound solids and conserve volume when reshaping material.",
  success:"I can explain the three factors, choose a cubic unit and check a compound volume with a second cut.",
  codes:"7Gg.07",
  homework:"Build a step from two cuboids with a total volume of 72 cm³. Draw and label it. Show two different ways of dividing your step and write a volume calculation for each.",
  examples,notes:[
    ["Unit cube","A cube 1 cm long, 1 cm wide and 1 cm high occupies 1 cm³."],
    ["Cuboid","Base area times height gives the volume. In symbols, ~V=lwh~."],
    ["Cube","All edges have length ~s~, giving ~V=s^3~."],
    ["Units","Use matching lengths. Metres give m³, centimetres give cm³ and millimetres give mm³."],
    ["Compound solid","Add separate volumes or subtract a missing part from a complete cuboid."],
    ["Recasting","Without loss, the volume stays the same. Count only complete new solids and record the remainder."]
  ]
});
