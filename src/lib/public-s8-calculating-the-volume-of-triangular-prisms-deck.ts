import {assemble,type Model} from "./public-lesson";
import {lowerLessons} from "./public-lower-lessons";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<Model>();
const reader="lower-0862-s8-solids";

const box="s8Prism",slice="s8PrismSlice",compound="s8RoofBlock",design="s8PrismDesign";
section("From a box to a prism",reader,9,[1,2,3],
  "A prism has the same cross-section all the way along its length. Here the length is the perpendicular distance between the two identical triangular ends.",
  ["Two matching pieces","Cut a 4 cm by 6 cm by 9 cm box through a diagonal of each 4 by 6 end. The prism takes half the volume, ~4\\times6\\times9/2=108~ cm³. The end area is 12 cm²."]);
ask("The packing box","Two matching right triangular prisms fit together to fill a cuboid 8 cm wide, 5 cm high and 12 cm long. Find the volume of the cuboid in cm³.",box,[8,5,12,35,1,0],480,
  "Start with a complete rectangular end.","Its area is ~8\\times5=40~ cm².","Multiply by 12 cm to obtain 480 cm³.");
ask("One wedge","Two identical wedges form an 8 cm by 5 cm by 12 cm box without gaps. Give the volume of one wedge in cm³.",box,[8,5,12,35,0,0],240,
  "Complete the box in the model and compare the ends.","The box holds 480 cm³.","One of two equal wedges has volume ~480/2=240~ cm³.");
ask("Express the volume","A triangular end has base b and perpendicular height h. A right prism of length L has this cross-section. Select every expression giving its volume.",slice,[8,5,12,32,50,30,0],"b × h × L ÷ 2|(b × h ÷ 2) × L",
  "Think of one end first, then multiply by the distance between the ends.",
  "The area of the end is ~bh/2~.","Multiplying ~bh/2~ by L gives ~bhL/2~. Halving the full product gives the same result.",["b × h × L ÷ 2","(b + h) × L","(b × h ÷ 2) × L","b × h × L"]);
section("Slide a cross-section",reader,10,[4,6,9,11,12],
  "Imagine filling the prism with thin identical layers. The base and height are both on the triangular end. The length tells you how far the end extends through space.",
  ["A wooden rail","A triangular end of base 7 cm and height 4 cm has area 14 cm². A length of 25 cm therefore uses ~14\\times25=350~ cm³ of wood."]);
ask("The end area","A triangular prism is 18 cm long. Its end has base 9 cm and height 4 cm. Find the cross-sectional area in cm².",slice,[9,4,18,24,50,50,0],18,
  "The length between the ends is not needed yet.","The corresponding rectangle has area ~9\\times4=36~ cm².","The triangle covers half, 18 cm².");
ask("A stack of layers","A 20 cm long triangular prism has constant cross-sectional area 15 cm². Find the volume in cm³.",slice,[6,5,20,35,50,10,0],300,
  "One layer of thickness 1 cm occupies 15 cm³.","Twenty such layers fit along the prism.","The volume is ~15\\times20=300~ cm³.");
ask("Choose the height","The triangular end of a 10 m long roof has base 8 m, perpendicular height 3 m and two sloping edges of length 5 m each. Find the volume under the roof in m³.",slice,[8,3,10,38,50,60,0],120,
  "Look straight at the end. Which line meets the base at a right angle?","Use the height of 3 m to get an end area of 12 m².","Multiply by 10 m to obtain 120 m³.");
ask("A right-angled end","A triangular rail is 14 cm long. Its end is a right triangle with perpendicular sides 5 cm and 12 cm. Find the volume in cm³.",slice,[5,12,14,30,0,30,0],420,
  "The two short sides meet at the right angle.","The triangle has area ~5\\times12/2=30~ cm².","The rail occupies ~30\\times14=420~ cm³.");
ask("A fractional height","The end of a prism has base 9 cm and perpendicular height 3.5 cm. The prism is 8 cm long. Find its volume in cm³.",slice,[9,3.5,8,36,40,30,0],126,
  "Avoid rounding the area of the end.","The area is ~9\\times3.5/2=15.75~ cm².","The volume is ~15.75\\times8=126~ cm³.");
ask("Quarter cut","A triangular prism has base 6 cm, end height 4 cm and length 24 cm. The slice is a quarter of the way from one end. Find the volume between that end and the slice in cm³.",slice,[6,4,24,42,40,25,0],72,
  "How long is the shorter piece?","The shorter length is 6 cm and each end has area 12 cm².","The shorter piece occupies ~12\\times6=72~ cm³.");
ask("A different unit","A triangular prism has end area 18 mm² and length 7 mm. Which unit belongs to its volume?",slice,[9,4,7,29,30,40,0],"mm³",
  "Multiply the units along with the numbers.","Square millimetres measure an end. Multiplying by millimetres adds a third dimension.","The result is 126 mm³.",["mm","mm²","mm³"]);
ask("Scale roof","A scale model uses 1 cm for 2 m. Its triangular roof has base 4 cm, height 2 cm and length 9 cm. Find the volume of the real roof space in m³.",slice,[4,2,9,36,50,40,0],288,
  "Draw the end and side views. Convert all three dimensions.","The real end measures 8 m across and 4 m high, so its area is 16 m². The length is 18 m.","Multiply ~16\\times18=288~ m³.");
ask("Move only the apex","On both ends slide the top vertex sideways, keeping base 12 cm, perpendicular height 6 cm and length 11 cm. By how many cm³ does the volume change?",slice,[12,6,11,32,30,55,0],0,
  "Try three different apex positions and compare the end areas.","Each triangular end keeps area 36 cm².","The volume remains ~36\\times11=396~ cm³. The change is zero.");

section("Match all three units",reader,7,[13,15,16],
  "Convert all lengths to a common unit before multiplying. A cubic centimetre contains ten layers of one hundred cubic millimetres. One litre fills 1000 cm³.",
  ["A long bar","The triangular end of a bar is 20 mm by 15 mm at right angles. In centimetres its area is ~2\\times1.5/2=1.5~ cm². At 30 cm long it occupies 45 cm³."]);
ask("Mixed measurements","A prism has a triangular end of base 65 mm and perpendicular height 4 cm. Its length is 18 cm. Find the volume in cm³.",slice,[6.5,4,18,60,50,60,0],234,
  "Convert 65 mm to centimetres.","The triangle has area ~6.5\\times4/2=13~ cm².","The volume is ~13\\times18=234~ cm³.");
ask("A short stop","A doorstop has a right-angled triangular end 3 cm across and 2 cm high. Its length is 45 mm. Find the volume in mm³.",slice,[30,20,45,38,0,50,0],13500,
  "Put all three dimensions in millimetres.","The end area is ~30\\times20/2=300~ mm².","Multiply by 45 to obtain 13 500 mm³.");
ask("Capacity in litres","A trough has a triangular internal cross-section with base 30 cm and perpendicular height 20 cm. Inside length is 50 cm. How many litres fill the trough?",slice,[30,20,50,30,50,40,0],15,
  "One litre is 1000 cm³.","The internal volume is ~30\\times20\\times50/2=15000~ cm³.","Divide by 1000 to obtain 15 litres.");
ask("A planting ridge","The triangular end of a 6 m long ridge has base 1.5 m and height 50 cm. Find the volume of soil in m³.",slice,[1.5,.5,6,27,40,65,0],2.25,
  "Use half a metre as the height.","The end area is ~1.5\\times0.5/2=0.375~ m².","The six-metre ridge contains 2.25 m³ of soil.");
section("Separate a roof and a block",reader,9,[17,19,21],
  "A solid can be split into a cuboid and a triangular prism of equal length. Either add their volumes or add the end areas first. Be clear whether a height goes all the way down to the ground.",
  ["A storage shed","A 6 m wide building has walls 3 m high and a roof rising 2 m above the walls. The end area is ~6\\times3+6\\times2/2=24~ m². At length 8 m this gives 192 m³."]);
ask("A house-shaped end","A solid has a rectangular base block 8 cm wide, 5 cm high and 14 cm long. The roof rises 3 cm above it. Both parts run the full length. Find the total end area in cm².",compound,[8,3,14,28,5,0,0],52,
  "Separate the rectangular and triangular regions.","The rectangle covers 40 cm² and the triangle covers 12 cm².","The combined end area is ~40+12=52~ cm².");
ask("Whole model","A 14 cm long model has width 8 cm, wall height 5 cm and a triangular roof rising 3 cm. Find the total volume in cm³.",compound,[8,3,14,32,5,1,0],728,
  "Check that both parts have the same length.","The block occupies ~8\\times5\\times14=560~ cm³ and the roof occupies ~12\\times14=168~ cm³.","Together the parts occupy 728 cm³.");
ask("Use the total height","A greenhouse is 5 m wide and 12 m long. The vertical walls are 3 m high. Its pitched roof reaches 5 m above the ground. Find the total volume in m³.",compound,[5,2,12,37,3,0,0],240,
  "Subtract the wall height before finding the triangular area.","The rise is 2 m. The end area is ~5\\times3+5\\times2/2=20~ m².","Multiplication by 12 gives 240 m³.");
ask("Only the insulation","A triangular roof on a building 7 m wide and 15 m long rises 2 m above walls 4 m high. Insulation fills only the roof space. Find the volume required in m³.",compound,[7,2,15,38,4,1,0],105,
  "Ignore the space below the top of the walls.","The triangular end has area ~7\\times2/2=7~ m².","The insulation fills ~7\\times15=105~ m³.");
ask("A fraction of the building","An end consists of a rectangle 9 m by 4 m and a triangle of base 9 m and height 2 m. Both extend for 18 m. What fraction of the total volume is in the triangular prism?",compound,[9,2,18,35,4,0,0],"1/5",
  "The common length cancels from the fraction.","The roof end covers 9 m² and the wall end covers 36 m².","The required fraction is ~9/(36+9)=1/5~.");

section("Design to a fixed volume",reader,9,[22,24,26,27],
  "Hold volume fixed and change one dimension. To keep the same volume another dimension has to compensate. The end area times length is constant.",
  ["A design brief","A container must hold 540 cm³. A 30 cm² triangular end requires length 18 cm. Change the end area to 45 cm² and only 12 cm of length is needed."]);
ask("Design A","A 360 cm³ triangular prism needs a base of 12 cm and end height of 5 cm. What length in cm will work?",design,[12,5,10,26,360,0,0],12,
  "Divide the target volume by the area of the triangular end.","The end area is 30 cm².","The required length is ~360/30=12~ cm.");
ask("Design B","Keep the 360 cm³ target and the 5 cm height but double the 12 cm base. What length in cm will now work?",design,[24,5,12,29,360,0,0],6,
  "What happens to the end area when the base doubles?","The new end covers 60 cm².","The length halves to ~360/60=6~ cm.");
ask("Design C","The volume stays 360 cm³. Both a 12 cm base and a 5 cm height double. Find the required length in cm.",design,[24,10,6,35,360,1,0],3,
  "There are two separate factors of 2.","The end area becomes ~24\\times10/2=120~ cm².","Divide 360 by 120 to get 3 cm.");
ask("Equal capacities","Each triangular prism is 10 cm long. Choose all pairs of base and end height, in cm, that give a volume of 300 cm³.",design,[6,10,10,29,300,0,0],"6 and 10|12 and 5",
  "Find the required product of base and height.","The end area is 30 cm² so the product must be 60.","Both ~6\\times10~ and ~12\\times5~ give 60.",["6 and 10","8 and 8","12 and 5","15 and 2"]);
ask("More or less?","A triangular prism changes from base 8 cm, height 6 cm and length 12 cm to base 12 cm, height 4 cm and length 15 cm. How many more cm³ does the new prism contain?",design,[12,4,15,35,288,1,0],72,
  "Compare the products of base and height first.","Both triangular ends cover 24 cm². The length grows by 3 cm.","The increase is ~24\\times3=72~ cm³.");
ask("Whole units only","A triangular container has end base 7 cm and height 6 cm. Its length must be a whole number of centimetres. Find the shortest length to hold at least 250 cm³.",design,[7,6,11,36,250,0,0],12,
  "Compare the designs immediately above and below the target length.","Each centimetre of length adds 21 cm³. Eleven give 231 cm³.","Twelve give 252 cm³, the first value reaching the target.");
section("Work backwards and check",reader,10,[28,29,32,33],
  "Find an unknown end measurement by dividing out the length first. The end is a triangle, so double its area before dividing by its base or height.",
  ["Recover a height","For 210 cm³ of material in a 10 cm prism the end area is 21 cm². If its base is 7 cm, its perpendicular height is ~2\\times21/7=6~ cm."]);
ask("Unknown rise","A prism of volume 630 m³ is 15 m long. The triangular end has base 12 m. Find the perpendicular end height in m.",design,[12,4,15,34,630,0,0],7,
  "Start by finding the end area.","Each end covers ~630/15=42~ m².","Double 42 and divide by 12 to obtain 7 m.");
ask("Unknown base","A triangular prism is 16 cm long with end height 7 cm. Its volume is 504 cm³. Find the base of its triangular end in cm.",design,[6,7,16,32,504,0,0],9,
  "The length and height play different roles.","The end has area ~504/16=31.5~ cm².","The base is ~2\\times31.5/7=9~ cm.");
ask("Cut a sample","A 30 cm long triangular bar has base 8 cm and end height 5 cm. A piece 6 cm long is cut off parallel to the end. What volume remains in cm³?",slice,[8,5,30,32,50,20,0],480,
  "Use the unchanged end and the remaining length.","The end area is 20 cm² and the length left is 24 cm.","There are ~20\\times24=480~ cm³ left.");
ask("Recast the sample","A 120 cm³ sample is melted into another triangular prism. Its new base is 6 cm and its end height is 5 cm. With no loss, find the length in cm.",design,[6,5,10,36,120,0,0],8,
  "The material keeps the same volume.","A length of 1 cm uses ~6\\times5/2=15~ cm³.","The new length is ~120/15=8~ cm.");
ask("A metal award","A triangular prism of silver alloy has base 2 cm, end height 1.5 cm and length 8 cm. Each cubic centimetre has mass 10.2 g. Find the total mass in grams.",slice,[2,1.5,8,34,50,50,0],122.4,
  "Find the number of cubic centimetres before using mass per cubic centimetre.","The alloy occupies ~2\\times1.5\\times8/2=12~ cm³.","Its mass is ~12\\times10.2=122.4~ g.");
ask("A false shortcut","Two prisms have triangular ends with equal perimeter and the same prism length. Does this information alone guarantee equal volumes?",slice,[6,8,10,38,0,40,0],"No",
  "Compare two different triangles with the same perimeter.",
  "A 6, 8, 10 right triangle has area 24. Join two 4.5, 6, 7.5 right triangles along the side of length 6 to make an isosceles triangle.",
  "The isosceles triangle has sides 7.5, 7.5 and 9. Its height is 6 and area is 27. Both perimeters are 24 but the volumes differ.",["Yes","No"]);
section("Exit check",reader,6,[34,35,36],"Label the end and prism length, match the units and explain one change that would leave the volume fixed.");
ask("Exit · Tent","A tent has a triangular end of base 3 m and perpendicular height 2 m. It is 4.5 m long. Find the air volume in m³.",slice,[3,2,4.5,35,50,50,0],13.5,
  "Find the area of a triangular entrance.","The end covers ~3\\times2/2=3~ m².","Multiply by 4.5 m to obtain 13.5 m³.");
ask("Exit · A block with a roof","A model 9 cm long has a 6 cm wide end consisting of a rectangle 4 cm high with a triangle 3 cm high above it. Find the total volume in cm³.",compound,[6,3,9,32,4,0,0],297,
  "Add two areas before multiplying by the length.","The end area is ~24+9=33~ cm².","The volume is ~33\\times9=297~ cm³.");
ask("Exit · New length","A triangular prism holds 420 cm³. Its end is 10 cm across and has height 7 cm. Find the length in cm.",design,[10,7,9,39,420,0,0],12,
  "Find the area of the end using half a rectangle.","The end area is 35 cm².","The required length is ~420/35=12~ cm.");

export const triangularVolume8Deck=assemble(lowerLessons[160],groups,cards,{model:slice,seed:[8,5,12,32,50,35,0]},{
  hook:"Slide a cut through a long triangular bar. What stays the same from one end to the other?",
  objective:"Derive volume from a triangular cross-section and length, then find missing dimensions and combine two solids.",
  success:"I can distinguish the triangular height from the prism length, use cubic units and check a design by substitution.",
  codes:"8Gg.06 · 8Gg.07 · TWM.02",
  homework:"Design two triangular roof spaces of volume 216 m³. Sketch each end and side view to a scale of 1 cm for 2 m and label all real dimensions. Explain how you know their volumes agree.",
  examples,notes:[
    ["Cross-section","A cut parallel to a triangular end gives a congruent triangle."],
    ["End area","Multiply base by perpendicular height, then halve. ~A=bh/2~."],
    ["Volume","Multiply the end area by the length. ~V=AL=bhL/2~."],
    ["Reverse","~L=V/A~ and ~h=2V/(bL)~."],
    ["Capacity","1000 cm³ fills one litre. A cubic metre holds 1000 litres."]
  ]
});
