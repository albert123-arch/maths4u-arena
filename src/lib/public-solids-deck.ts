import {assemble,course} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";
import type {SolidsModel} from "./public-solids-tools";

const {groups,cards,examples,section,ask}=lessonCards<SolidsModel>();
const box="svBox",prism="svPrism",tube="svCylinder",pyramid="svPyramid",cone="svCone",ball="svSphere",join="svJoin",cut="svCut";

section("Cover or fill?","mensuration-prisms",8,[1,4,7],"Draw the six faces of a package. Check capacity separately from whether an item can actually fit.",
  ["Remove a lid","A closed 8 by 5 by 3 box has area 2 × (40 + 24 + 15) = 158 square units. Take off the 8 by 5 lid. The area falls to 118 square units. The space up to the brim is still 120 cubic units."]);
ask("Colour the pairs","A cuboid measures 9 cm by 5 cm by 4 cm. Sketch its net and pair equal faces. Give total surface area in cm² and volume in cm³, in that order.",box,[9,5,4,0,28],[202,180],
  "A surface calculation needs pairs of measurements.","The face pairs cover 2 × (45 + 36 + 20) = 202 cm².","The volume is 9 × 5 × 4 = 180 cm³.","ordered");
ask("Supply labels","Which expressions give the total area of all six faces of a box that is 12 cm long, 7 cm wide and 6 cm high?",box,[12,7,6,0,10],"2(84 + 72 + 42)|2 × 84 + 38 × 6",
  "Try opposite pairs, then two ends plus a wrapper.","The three different products are 84, 72 and 42. Doubling their sum gives 396 cm².",
  "Two 12 by 7 faces cover 168 cm². The remaining strip measures 38 by 6 and covers 228 cm².",["2(84 + 72 + 42)","12 × 7 × 6","2 × 84 + 38 × 6","84 + 38 × 6"]);
ask("Open tray","A tray has a 25 cm by 14 cm base and four vertical walls, each 6 cm high. Find the area of card in cm² for the tray without a lid or tabs.",box,[25,14,6,1,32],818,
  "Include one large rectangle and two pairs of walls.","The base is 350 cm². The walls are 2 × 6 × (25 + 14) = 468 cm².","350 + 468 = 818 cm².");
ask("Water mark","A tank has internal dimensions 32 cm by 25 cm by 18 cm. It is filled to three quarters of its height. How many litres of water does it contain?",box,[32,25,18,1,24],10.8,
  "The cross-section is constant, so the same fraction applies to the volume.","Full capacity is 32 × 25 × 18 = 14 400 cm³. Three quarters is 10 800 cm³.","Divide by 1000 to get 10.8 L.");
ask("Rebuild a cube","A solid cube has volume 729 cm³. What is the total area in cm² of its six faces?",box,[9,9,9,0,42],486,
  "First find the length of one edge.","Since ~9^3=729~, one square face covers 81 cm².","Six faces cover 6 × 81 = 486 cm².");
ask("Missing height","A closed box has a 14 cm by 8 cm base and a total surface area of 620 cm². Find its height in cm.",box,[14,8,9,0,18],9,
  "Subtract the two known faces to leave one long band.","The walls cover 620 − 2 × 112 = 396 cm².","The band is 2 × (14 + 8) = 44 cm long. Its height is 396 ÷ 44 = 9 cm.");
ask("Volume is only a bound","Pack cubes of side 4 cm in a box with inside lengths 11 cm, 9 cm and 7 cm. Keep all faces parallel to the box walls. Enter the whole-number volume bound, then the actual maximum number that fit.",box,[11,9,7,1,37],[10,4],
  "Round down once for the volume bound. For the actual arrangement count positions in each direction.","The volume ratio is 693 ÷ 64 = 10.828125. At most 10 could fit by volume.","Only 2 fit along 11 cm, 2 along 9 cm and 1 along 7 cm. This gives 4 cubes. Leftover gaps are too narrow.","ordered");
ask("Fold up a sheet","Cut a 3 cm square from each corner of a sheet measuring 24 cm by 18 cm. Fold the sides up to make an open box. Give the base area in cm² and capacity in mL.",box,[18,12,3,1,41],[216,648],
  "Both ends of each dimension lose 3 cm.","The base dimensions are 18 cm and 12 cm. Their product is 216 cm².","The 3 cm height gives 648 cm³, or 648 mL.","ordered");

section("Follow the cross-section","mensuration-prism-surface",8,[9,11,15],"Match the widths of the side panels to the perimeter of an end. Use the end area for volume.",
  ["A triangular spacer","A right triangle with sides 3, 4 and 5 has area 6 and perimeter 12. Extend it by 7 units. Two ends and a strip give 2 × 6 + 12 × 7 = 96 square units. Seven layers give 42 cubic units."]);
ask("Right triangular prism","A prism is 14 cm long. Its ends are right triangles with perpendicular sides 6 cm and 8 cm and hypotenuse 10 cm. Enter the end area in cm² and volume in cm³.",prism,[6,8,14,30],[24,336],
  "Choose the pair at right angles.","One end covers 6 × 8 ÷ 2 = 24 cm².","The section stays constant for 14 cm, giving 336 cm³.","ordered");
ask("Unroll the sides","A triangular prism is 15 cm long with end edges 5 cm, 12 cm and 13 cm. The 5 cm and 12 cm edges are perpendicular. Find its full surface area in cm².",prism,[5,12,15,22],510,
  "Open the net. Find two ends and three rectangular panels.","The two triangles together cover 5 × 12 = 60 cm².","The panels cover (5 + 12 + 13) × 15 = 450 cm², making 510 cm².");
ask("Tent fabric","A tent is a 9 m long triangular prism. Its ends are right triangles with sides 3 m, 4 m and 5 m. The 3 m edge lies on the ground. Both ends are covered but there is no floor. How many m² of fabric are needed?",prism,[3,4,9,32],93,
  "Leave out the rectangle along the 3 m edge.","The end panels together cover 3 × 4 = 12 m².","The two other panels cover (4 + 5) × 9 = 81 m². Add to get 93 m².");
ask("Recover the length","A right triangular prism has volume 540 cm³. Its end has perpendicular legs 9 cm and 12 cm. Find its length in cm.",prism,[9,12,10,39],10,
  "Divide by the area of a complete end.","Each end covers 9 × 12 ÷ 2 = 54 cm².","540 ÷ 54 = 10 cm.");
ask("Length doubles","A right prism with a triangular cross-section doubles in length. Its end dimensions stay fixed. Which quantities double?",prism,[8,15,10,28],"Volume|Area of the three rectangular sides together",
  "Compare a single end with a long panel.","Each panel and the volume gain a factor of 2.","The two end areas stay fixed. Their contribution prevents the full surface area from doubling.",["Volume","Area of one end","Area of the three rectangular sides together","Total surface area"]);
ask("Trapezium channel","The water in a straight channel has a constant trapezium cross-section. The parallel widths are 1.8 m and 1.2 m, 0.6 m apart. The channel is 24 m long and full to this depth. Find the water volume in m³.","svChannel",[1.2,1.8,0.6,24,40],21.6,
  "Use the average width to find the water area.","The mean width is 1.5 m. Multiply by 0.6 to obtain 0.9 m².","0.9 × 24 = 21.6 m³.");
ask("L-shaped extrusion","The model shows the uncut block. A metal bar has a constant cross-section formed by removing a 3 cm by 2 cm corner from an 8 cm by 5 cm rectangle. Its length is 20 cm. Find the volume in cm³ and the total surface area in cm².",box,[8,5,20,0,30],[680,588],
  "The two new cut edges replace equal lengths from the outside perimeter.","The section covers 40 − 6 = 34 cm². Its perimeter stays 26 cm. Volume = 34 × 20 = 680 cm³.",
  "Add two ends and the wrapper, 2 × 34 + 26 × 20 = 588 cm².","ordered");
ask("Blade material","A plastic wedge is a prism of length 40 mm with a right triangular section of legs 12 mm and 5 mm. Give its volume in cm³.",prism,[12,5,40,24],1.2,
  "Keep the first calculation in millimetres.","Volume = 12 × 5 ÷ 2 × 40 = 1200 mm³.","One cubic centimetre contains 1000 mm³, giving 1.2 cm³.");

section("Roll the rectangle","mensuration-prism-surface",8,[17,20,24],"Unroll a cylindrical wrapper. Keep π exact, then add the correct number of circular ends.",
  ["An open container","Radius 4 cm and height 11 cm give a wrapper 8π cm long and 11 cm high. Its area is ~88\\pi~ cm². With one base the total is ~104\\pi~ cm². The capacity is ~176\\pi~ cm³."]);
ask("Match the rim","An open tube has diameter 14 cm and length 18 cm. Its unrolled rectangle has width ~w\\pi~ cm around the rim and area ~a\\pi~ cm². Enter w and then a.",tube,[7,18,0,30],[14,252],
  "Unroll one circumference.","The width is ~14\\pi~ cm.","The wrapper covers ~14\\pi\\times18=252\\pi~ cm².","ordered");
ask("A pair of ends","A closed cylinder of radius 5 cm and height 12 cm has surface area ~a\\pi~ cm² and volume ~v\\pi~ cm³. Enter a, then v.",tube,[5,12,2,30],[170,300],
  "The circular ends each use ~25\\pi~ cm².","Wrapper and ends cover ~(2\\times5\\times12+2\\times25)\\pi=170\\pi~ cm².",
  "The base area multiplied by 12 gives ~300\\pi~ cm³.","ordered");
ask("Paint pot","An open cylindrical pot has radius 9 cm and height 14 cm. The outside wall and base have total area ~k\\pi~ cm². Find k.",tube,[9,14,1,22],333,
  "One end is open.","The curved surface contributes ~2\\pi\\times9\\times14=252\\pi~ cm².","The base adds ~81\\pi~ cm² for a total of ~333\\pi~ cm².");
ask("A label with overlap","A rectangular label covers the full curved wall of a jar of diameter 8 cm and height 11 cm. Add a 1 cm overlap along the whole height. Give its area in cm² to one decimal place.",tube,[4,11,0,34],287.5,
  "The overlap changes the length round the rim.","The label width is ~8\\pi+1~ cm.","The area is ~11(8\\pi+1)\\approx287.5~ cm².");
ask("Last full cup","A cylindrical jug of internal radius 5 cm is filled to a depth of 16 cm. How many complete 150 mL cups can you pour?",tube,[5,16,1,41],8,
  "One cubic centimetre fills one millilitre.","The volume is ~400\\pi~ cm³, about 1256.64 mL.","The quotient is about 8.38. Only 8 cups are full.");
ask("Rise in the level","A tank has a circular base of radius 6 cm. An object of volume ~90\\pi~ cm³ sinks completely under water without overflow. How many centimetres does the level rise?",tube,[6,8,1,50],2.5,
  "The displaced volume occupies a thin cylinder.","Divide the displaced volume by the base area.","~90\\pi/(36\\pi)=2.5~ cm.");
ask("Reconstruct the radius","A cylinder of height 13 cm has volume ~637\\pi~ cm³. Find its diameter in cm.",tube,[7,13,2,25],14,
  "Divide by the height and π before taking a square root.","~r^2=637/13=49~, so r = 7 cm.","The diameter is 14 cm.");
ask("Two ways to roll","A sheet of width 30 cm and length 48 cm is rolled into an open cylinder using either dimension as circumference. No overlap is allowed. Divide the volume with circumference 48 cm by the volume with circumference 30 cm.",tube,[8,30,0,19],1.6,
  "Express the radius as circumference divided by 2π. Use the other dimension for height.","The ratio is ~\\frac{48^2\\times30}{30^2\\times48}~ because the common factor ~1/(4\\pi)~ cancels.",
  "One factor of each length cancels, giving 48 ÷ 30 = 1.6.");
ask("Capacity test","A cylindrical can has internal diameter 12 cm and height 20 cm. How many mL, to the nearest whole number, will remain unused after pouring in 2 L?",tube,[6,20,1,15],262,
  "Compare capacity and liquid in mL.","Capacity is ~720\\pi~ mL. Two litres is 2000 mL.","~720\\pi-2000\\approx261.95~, so 262 mL remain unused.");

section("Vertical or slant?","mensuration-cones",8,[26,28,31],"Rotate the solid to see the axis. Use the perpendicular height for volume and a face or slant height for area.",
  ["One base, two heights","A square pyramid has base edge 10 and vertical height 12. The distance from the base centre to a side midpoint is 5. A triangular face has height ~\\sqrt{12^2+5^2}=13~. Volume is ~100\\times12/3=400~ and total surface area is ~100+4\\times10\\times13/2=360~."]);
ask("Choose both heights","A right square pyramid has a base edge of 12 cm and vertical height 8 cm. The height of each triangular face is 10 cm. Which expressions give its volume in cm³ and one triangular face area in cm², in that order?",pyramid,[12,8,28],"144 × 8 ÷ 3 and 12 × 10 ÷ 2",
  "Volume uses a perpendicular to the base plane.","A third of the matching prism has volume 144 × 8 ÷ 3 = 384 cm³.","The triangular face has base 12 cm and face height 10 cm, so its area is 60 cm².",
  ["144 × 10 ÷ 3 and 12 × 8 ÷ 2","144 × 8 ÷ 3 and 12 × 10 ÷ 2","144 × 8 and 12 × 10 ÷ 2"]);
ask("Apex above the centre","A square pyramid has base edge 16 cm and vertical height 15 cm. Each triangular face has height 17 cm. Find the total surface area in cm² and volume in cm³.",pyramid,[16,15,29],[800,1280],
  "Include the square under the four triangles.","Surface area = 16² + 4 × 16 × 17 ÷ 2 = 800 cm².","Volume = 16² × 15 ÷ 3 = 1280 cm³.","ordered");
ask("Recover a slant","A right cone has base radius 5 cm and vertical height 12 cm. Give its slant height in cm and then k if its total surface area is ~k\\pi~ cm².",cone,[5,12,48],[13,90],
  "Form a right triangle in an axial section.","~l=\\sqrt{5^2+12^2}=13~ cm.","The curved area and disc give ~\\pi(5\\times13+25)=90\\pi~ cm².","ordered");
ask("Fill a mould","A cone of internal diameter 18 cm has perpendicular height 16 cm. The volume is ~k\\pi~ cm³. Find k.",cone,[9,16,20],432,
  "Divide the matching cylinder volume by three.","The radius is 9 cm. The cylinder coefficient is 81 × 16.","Divide 1296 by 3 to get 432.");
ask("Keep the base open","A conical lampshade has radius 7 cm and slant height 25 cm. It has no base. The material covers ~k\\pi~ cm². Find k.",cone,[7,24,70],175,
  "Use the distance along the material.","The curved surface is ~\\pi rl~.","7 × 25 = 175. There is no extra circular disc.");
ask("Lost height","A cone with radius 8 cm has volume ~320\\pi~ cm³. Give its perpendicular height in cm and then its slant height in cm.",cone,[8,15,35],[15,17],
  "Restore the cylinder volume first.","~h=3\\times320/64=15~ cm.","The slant is ~\\sqrt{15^2+8^2}=17~ cm.","ordered");

section("New surfaces after a cut","mensuration-spheres",7,[32,34,36],"Cut a sphere through its centre. Identify the new circular face before deciding which area is required.",
  ["A solid half-ball","A sphere of radius 3 has surface area ~36\\pi~. Each half has curved area ~18\\pi~ and a new disc of area ~9\\pi~. The complete surface of one half covers ~27\\pi~ square units."]);
ask("Globe measures","A sphere of diameter 12 cm has surface area ~a\\pi~ cm² and volume ~v\\pi~ cm³. Give a, then v.",ball,[6,0,20],[144,288],
  "Take half the diameter for r.","~4r^2=4\\times36=144~.","~4r^3/3=4\\times216/3=288~.","ordered");
ask("Uncover the radius","The surface area of a ball is ~324\\pi~ cm². Find the radius in cm.",ball,[9,0,56],9,
  "Use the surface area formula.","4r² = 324 gives r² = 81.","The radius is the positive root, 9 cm.");
ask("Paint every face","A solid hemisphere has radius 7 cm. Give the coefficients of π for the curved area alone and then the complete surface area, both in cm².",ball,[7,1,23],[98,147],
  "Separate the circular face.","Half of the spherical area gives ~2\\times49\\pi=98\\pi~ cm².","Add ~49\\pi~ cm² for the flat face. The total is ~147\\pi~ cm².","ordered");
ask("Small scoops","A solid sphere of radius 6 cm is melted and recast into hemispheres of radius 3 cm without loss. How many complete hemispheres are made?",ball,[3,1,48],16,
  "Compare volumes. A hemisphere is half of a sphere of the same radius.","The original volume is ~288\\pi~ cm³ and each hemisphere occupies ~18\\pi~ cm³.","288 ÷ 18 = 16 hemispheres.");
ask("After the cut","A sphere is cut into two equal hemispheres. By what percentage does the combined surface area exceed the original surface area?",ball,[8,0,30],50,
  "Both flat circular faces are now exposed.","The original surface was ~4\\pi r^2~. The extra area is ~2\\pi r^2~.","The increase is 2/4 of the original, or 50%.");

section("Count exposed parts","mensuration-solids",7,[37,39,42],"Add volumes of disjoint parts. Remove both copies of every hidden contact face.",
  ["Dome on a drum","A cylinder of radius 4 and height 9 gains a hemisphere of radius 4. Only one disc remains exposed. Area is ~(72+32+16)\\pi=120\\pi~. The circular join contributes no outside area."]);
ask("Museum roof","A solid model consists of a cylinder of radius 6 cm and height 10 cm topped by a matching hemisphere. The base is visible. Select every part of the outside surface.",join,[6,10,1,34],"Curved cylinder wall|Curved hemisphere|Lower disc",
  "Imagine dipping the whole joined model in paint.","Paint reaches the cylindrical wall, the curved dome and the lower disc.","The two flat faces at the join are hidden.",["Curved cylinder wall","Curved hemisphere","Lower disc","Upper cylinder disc","Flat dome face"]);
ask("Dome volume","A hemisphere sits on a cylinder. Both have radius 3 m and the cylinder is 8 m high. The combined volume is ~k\\pi~ m³. Find k.",join,[3,8,1,31],90,
  "Add the two occupied spaces.","The cylinder contributes ~72\\pi~ m³ and the dome contributes ~18\\pi~ m³.","The total is ~90\\pi~ m³.");
ask("Two domes","A capsule has a 14 cm long cylindrical part and two hemispherical ends, all of radius 3 cm. Give the coefficients of π in the outside area in cm² and the volume in cm³.",join,[3,14,2,41],[120,162],
  "Combine the ends into one sphere.","Area = ~(2\\times3\\times14+4\\times9)\\pi=120\\pi~ cm². There are no exposed discs.",
  "Volume = ~(9\\times14+4\\times27/3)\\pi=162\\pi~ cm³.","ordered");
ask("Read the overall length","A capsule with two hemispherical ends is 32 cm long from tip to tip and 12 cm in diameter. Its surface area is ~k\\pi~ cm². Find k.",join,[6,20,2,12],384,
  "Subtract two radii to find the length of the straight section.","The cylinder is 20 cm long. Its wall contributes ~240\\pi~ cm².","The ends contribute ~144\\pi~ cm². The total is ~384\\pi~ cm².");
ask("Stack two boxes","Two 10 cm by 6 cm by 4 cm cuboids are glued along complete 10 cm by 6 cm faces. Find the outer area of the joined block in cm².",box,[10,6,8,0,28],376,
  "Increase only the height, or remove two hidden faces.","The new dimensions are 10 cm by 6 cm by 8 cm.","Twice (60 + 80 + 48) gives 376 cm².");
ask("Swap an end","A cylinder of radius 5 m already has a matching dome at one end. A second dome replaces its flat base. By how much does the outside area increase, as a multiple of π m²? Enter the coefficient.",join,[5,11,1,18],25,
  "Count the disc that becomes hidden.","The new dome adds ~50\\pi~ m² of curved area but hides ~25\\pi~ m².","The net increase is ~25\\pi~ m².");

section("Extended · parallel cuts","mensuration-frustum",6,[43,45],"Sketch an axial section. Restore the tip of the cone and use similarity before subtracting.",
  ["A smaller cone inside a larger one","A cone of radius 9 loses a similar tip of radius 3. The length scale is 1/3, the curved area scale is 1/9 and the volume scale is 1/27. A closed frustum also has two circular faces."]);
ask("Restore the tip","A frustum is formed by cutting a right cone parallel to the base. Its radii are 4 cm and 10 cm, and its vertical height is 12 cm. Enter the height of the removed cone and the original height in cm.",cut,[4,6,12,22],[8,20],
  "Match a radius increase of 6 cm to a height increase of 12 cm.","Similar triangles give 2 cm of height for each centimetre of radius.","The small cone is 8 cm high and the full cone is 8 + 12 = 20 cm high.","ordered");
ask("Subtract the tip","A cone of height 18 cm and radius 9 cm is cut parallel to the base. The removed cone has radius 3 cm. The frustum volume is ~k\\pi~ cm³. Find k.",cut,[3,6,12,31],468,
  "The small height is one third of the original.","The full volume coefficient is 81 × 18 ÷ 3 = 486. The small one is 9 × 6 ÷ 3 = 18.","486 − 18 = 468.");
ask("Closed frustum","A right circular frustum has radii 6 cm and 3 cm and vertical height 4 cm. The complete surface area is ~k\\pi~ cm². Use similar cones to find k.",cut,[3,3,4,38],90,
  "The missing cone has the same height as the frustum. Use a 3, 4, 5 triangle for its slant.","The large and small cones have slants 10 cm and 5 cm. Subtract curved areas to get ~(60-15)\\pi=45\\pi~ cm².",
  "The two discs add ~(36+9)\\pi~ cm², making ~90\\pi~ cm².");
ask("Fraction retained","A smaller similar cone with base radius two thirds of the original is removed by a parallel cut. Give the fraction of the initial volume left in the frustum.",cut,[6,3,5,27],"19/27",
  "The ratio of volumes is the cube of the length ratio.","The removed cone takes ~(2/3)^3=8/27~ of the original.","The remaining fraction is ~1-8/27=19/27~.");

section("Exit check","mensuration-solids",8,[47,48,49],"Check one open net, one sloping length and one hidden join. Write units with your working.");
ask("Exit · open package","A box is open at the top. Its base measures 18 cm by 10 cm and its height is 5 cm. Enter the area of the five faces in cm² and the capacity in mL. Ignore thickness.",box,[18,10,5,1,20],[460,900],
  "The base appears once in the area.","The faces cover 180 + 2 × 5 × 28 = 460 cm².","The space is 180 × 5 = 900 cm³, giving 900 mL.","ordered");
ask("Exit · two heights","A right circular cone has radius 6 cm, vertical height 8 cm and slant height 10 cm. Enter the coefficients of π in the curved area in cm² and volume in cm³.",cone,[6,8,31],[60,96],
  "Use the slope for the surface and the axis for volume.","Curved area = ~6\\times10\\pi=60\\pi~ cm².","Volume = ~36\\times8\\pi/3=96\\pi~ cm³.","ordered");
ask("Exit · one flat end","A cylinder 9 cm long with radius 5 cm is joined to a matching hemisphere along one circular end. The entire outside is painted, including the flat base. The area is ~k\\pi~ cm². Find k.",join,[5,9,1,34],165,
  "Include one disc and both curved parts.","The wall, dome and disc contribute ~90\\pi~, ~50\\pi~ and ~25\\pi~ cm².","The total is ~165\\pi~ cm².");

export const solidsDeck=assemble(course[39],groups,cards,{model:"svCylinder",seed:[5,12,2,28]},{
  hook:"Cut the wrapper from a tin. Its height is easy to measure. What determines the other dimension of the rectangle, and which pieces are missing from it?",
  objective:"Use cross-sections and nets to find volume and exposed area. Select the right height and check whether a proposed packing will fit.",
  success:"I can trace a solid’s outside, choose between vertical and slant height, and justify the parts of a composite volume.",
  codes:"C5.4 / E5.4 · C5.5 / E5.5 · C5.1 / E5.1 · C4.1 / E4.1 · C4.2 / E4.2 · E4.4",
  homework:"Compare two closed packages with equal volume. Try a 12 cm by 6 cm by 4 cm box and a cuboid of your own design. Draw their nets, calculate the card required and decide whether each can hold a cube of side 5 cm.",
  examples,
  notes:[
    ["Measure","A net shows all pieces needed for the surface. Capacity measures enclosed space. One cm³ holds 1 mL, and 1000 cm³ hold 1 L."],
    ["Right prism","For end area A, end perimeter P and length L, volume is ~AL~ and total area is ~2A+PL~. A cylinder has ~A=\\pi r^2~ and ~P=2\\pi r~."],
    ["Pointed solids","A pyramid or cone has volume ~Ah/3~ with perpendicular height h. A pyramid’s lateral faces are triangles. Use each triangle’s own height. The curved surface of a right cone is ~\\pi rl~ with slant height l."],
    ["Sphere","Surface area is ~4\\pi r^2~ and volume is ~4\\pi r^3/3~. A hemisphere has half the volume. Its curved area is ~2\\pi r^2~ and its circular base adds ~\\pi r^2~."],
    ["Joins","Add volumes when the interiors do not overlap. If you add full surface areas first, remove the contact area from each solid."],
    ["Parallel cut","The cone above the cut is similar to the original. For a length ratio k the area ratio is ~k^2~ and the volume ratio is ~k^3~."]
  ]
});
