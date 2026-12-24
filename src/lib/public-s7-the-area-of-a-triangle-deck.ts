import {assemble,type Model} from "./public-lesson";
import {lowerLessons} from "./public-lower-lessons";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<Model>();
const reader="lower-0862-s7-area";

section("Half a rectangle",reader,12,[1,2,3,5,6,7],"Derive a triangle area formula from a diagonal and explain which lengths belong together.",
  ["Cut across the corners","A 9 cm by 4 cm rectangle has area 36 cm². Cut along a diagonal. Turning one piece halfway about the centre matches the other exactly. Each triangle has area 18 cm²."]);
ask("Choose a reason","A diagonal divides a rectangle into two triangles. Which fact shows that each gets exactly half the rectangle's area?","s7BaseProof",[8,5,0,0],"A half-turn matches the pieces.",
  "Imagine turning the sheet through 180°.","The opposite corners exchange places and the diagonal stays on the same line.","The triangles match exactly. They cover the rectangle without overlap, so each gets half.",
  ["The two triangles share a side.","A half-turn matches the pieces.","Every triangle has a right angle."]);
ask("Cut a card","A 12 cm by 7 cm card is cut along a diagonal. Give the area of the card and the area of one triangle in cm².","s7BaseProof",[12,7,0,0],[84,42],
  "Find the entire rectangle first.","The card covers 84 cm².","The equal triangles each cover 42 cm².","ordered");
ask("Name the height","A right triangle has sides 6, 8 and 10 cm. The 6 cm and 8 cm sides meet at a right angle. For base 8 cm give the perpendicular height in cm and the area in cm².","s7BaseProof",[8,6,0,0],[6,24],
  "The sloping side is not perpendicular to the base.","The 6 cm side makes the right angle with the 8 cm base.","The area is half of 48 cm², giving 24 cm².","ordered");
ask("Turn the paper","A right triangle has perpendicular sides 5 cm and 12 cm. Use 5 cm as the base. Give the height in cm, the area in cm² and the area in cm² if you choose the other perpendicular side as base.","s7BaseProof",[5,12,5,0],[12,30,30],
  "Changing the chosen base swaps the two factors.","With height 12 cm, the area is half of 60 cm².","After turning, half of ~12\\times5~ is still 30 cm².","ordered");
ask("Odd number of squares","A rectangular flag measures 9 cm by 5 cm. Give its area and the area of one diagonal half in cm².","s7BaseProof",[9,5,9,0],[45,22.5],
  "Halves of square centimetres are allowed.","The rectangle has area 45 cm².","Half is 22.5 cm². The diagonal can split unit squares.","ordered");
ask("Two right triangles","A 10 cm base is divided into 4 cm and 6 cm by a perpendicular height of 5 cm. Give the two small triangle areas in that order and their sum in cm².","s7BaseProof",[10,5,4,0],[10,15,25],
  "Build a rectangle above each base piece.","Halve ~4\\times5~ and ~6\\times5~ to obtain 10 and 15 cm².","The sum is 25 cm². It is half the product of the entire base and height.","ordered");
ask("Keep the height","On an 8 cm base the height is 6 cm. Move the top vertex from 2 cm to 5 cm along a line parallel to the base, measuring from the left end. Give the two whole triangle areas in cm².","s7BaseProof",[8,6,2,0],[24,24],
  "Which measurements in the half-product change?","Both triangles have base 8 cm and height 6 cm.","Both areas are ~8\\times6\\div2=24~ cm². The side lengths can change.","ordered");

section("Heights inside and outside",reader,17,[8,9,10,11,13,14,16,18],"Drop a perpendicular to the line through the base. Generalise the formula and recover missing dimensions.",
  ["Beyond the base","For a base of 7 cm the height of 4 cm lands 2 cm beyond the right end. Subtract a small right triangle from a larger one. The area is ~9\\times4/2-2\\times4/2=14~ cm². The outside part cancels, leaving ~7\\times4/2~."]);
ask("Outside on the right","AB is 9 cm. The perpendicular from C lands 3 cm beyond B and is 6 cm long. Give the larger right triangle area, the smaller area to subtract and the area of ABC in cm².","s7BaseProof",[9,6,12,0],[36,9,27],
  "Use 12 cm and 3 cm as the two right triangle bases.","Half of ~12\\times6~ is 36 and half of ~3\\times6~ is 9.","The difference is 27 cm², half of ~9\\times6~.","ordered");
ask("Outside on the left","A triangle has base 11 m. A height of 4 m meets the base line 5 m before its left end. Give the base length of the enclosing right triangle in m and the area of the original triangle in m².","s7BaseProof",[11,4,-5,0],[16,22],
  "The height still measures the perpendicular distance.","The longer base is 16 m. Its triangle covers 32 m².","Remove half of ~5\\times4~ to leave 22 m².","ordered");
ask("Which line to use?","A sail has a 10 m horizontal base. Its peak is 8 m above the base line and 6 m across from the left end. The left sloping edge is 10 m. Give the height in m and area in m².","s7BaseProof",[10,8,6,0],[8,40],
  "A height to a horizontal line is vertical.","The 8 m distance is perpendicular to the base.","Use ~10\\times8\\div2=40~ m². The two sloping edges need not be known.","ordered");
ask("Explain the rule","A triangle is 13 units across the base and 7 units high. Give the product of these lengths and the triangle area in square units. Explain why the answer is unchanged when the height lands outside.","s7BaseProof",[13,7,5,0],[91,45.5],
  "Move the vertex beyond B. Show the construction.","The product is 91. Halving gives 45.5 square units.","Inside, the two smaller bases add to 13. Outside, the two bases differ by 13. The same height gives the same result.","ordered");
ask("Fabric offcut","A triangle has base 7.5 cm and height 4 cm. Give the enclosing rectangle area for an inside height and the triangle area in cm².","s7BaseProof",[7.5,4,3,0],[30,15],
  "Multiplying a decimal length works in the same way.","The rectangle covers ~7.5\\times4=30~ cm².","Half the rectangle gives 15 cm².","ordered");
ask("Find the height","A triangular sign has area 54 cm² and base 12 cm. Give double its area in cm² and the perpendicular height in cm.","s7BaseProof",[12,5,3,0],[108,9],
  "Undo division by two before dividing by the base.","Double 54 to obtain 108 cm².","The height is ~108\\div12=9~ cm. Test it in the model.","ordered");
ask("Find the base","A pennant of area 38.5 cm² is 7 cm high. Give the product of base and height, then the base length in cm.","s7BaseProof",[6,7,3,0],[77,11],
  "Recover the full product first.","The product is twice 38.5, or 77.","Divide by seven to get 11 cm.","ordered");
ask("Same area, new height","A triangle has base 8 m and height 9 m. A second triangle has the same area but base 12 m. Give the common area in m² and the second height in m.","s7BaseProof",[8,9,2,0],[36,6],
  "Equal areas give equal base times height products.","Half of 72 gives 36 m².","For the second triangle, ~12h=72~, so its height is 6 m.","ordered");
ask("Match the units","A triangular badge has base 8 cm and height 35 mm. Give the height in cm, the area in cm² and the area in mm².","s7BaseProof",[8,3.5,2,0],[3.5,14,1400],
  "Use one unit for both lengths before multiplying.","The height is 3.5 cm. Half of ~8\\times3.5~ gives 14 cm².","Each cm² holds 100 mm², so the area is 1400 mm².","ordered");
ask("Double just the height","A triangle with base 15 cm has its height changed from 4 cm to 8 cm. Give the original and new areas in cm² and the factor of increase.","s7BaseProof",[15,4,10,0],[30,60,2],
  "Only one factor in the formula doubles.","Half of ~15\\times4~ is 30 cm².","Half of ~15\\times8~ is 60 cm², twice the original.","ordered");
ask("Use a different side","A right triangle has perpendicular sides 9 cm and 12 cm and longest side 15 cm. Give its area in cm² and the perpendicular height in cm when the 15 cm side is used as the base.","s7BaseProof",[12,9,0,0],[54,7.2],
  "Use the right angle to get the area first.","The area is ~9\\times12\\div2=54~ cm².","The other base-height pair has product 108. Divide by 15 to obtain 7.2 cm.","ordered");

section("Join or subtract simple shapes",reader,14,[19,20,22,23,24,25],"Mark the height of each part. Check that the parts neither overlap nor leave a gap.",
  ["House front","A wall 6 m wide and 4 m high has a triangular roof above it. The peak is 2 m above the top of the wall. The area seen from the front is ~6\\times4+6\\times2/2=30~ m². Only the extra height belongs to the triangle."]);
ask("Two flags on a line","Two triangles share a 12 cm base and lie on opposite sides of it. The heights are 3 cm and 5 cm. Give the two areas in that order and the combined area in cm².","s7BaseProof",[12,3,5,0],[18,30,48],
  "Use the shared base twice. Change the height between calculations.","The areas are 18 cm² and 30 cm².","The triangles meet along an edge only. Adding gives 48 cm².","ordered");
ask("Folded kite","A kite is made from two triangles on opposite sides of a common 9 cm base. Its area is 54 cm². The first height is 4 cm. Give the area of each triangle in cm² in order and the second height in cm.","s7BaseProof",[9,4,4.5,0],[18,36,8],
  "Find and subtract the first area.","The first triangle covers 18 cm², leaving 36 cm².","The second height is ~2\\times36\\div9=8~ cm.","ordered");
ask("Clip the corner","A 14 cm by 9 cm sheet has a right triangle with legs 6 cm and 4 cm removed from one corner. Give the removed area and remaining area in cm².","s7BaseProof",[6,4,0,0],[12,114],
  "The model shows just the piece removed.","The corner covers half of ~6\\times4~, or 12 cm².","The rectangle covers 126 cm². Subtract 12 for 114 cm².","ordered");
ask("Barn front","A barn front consists of a rectangle 10 m wide and 6 m high with a triangular roof on top. The roof rises 3 m above the wall and spans its full width. Give wall, roof and total areas in m².","s7RoofCut",[10,6,3,0,0],[60,15,75],
  "Use the same width for both parts.","The wall covers 60 m². The roof covers half of 30 m².","Add 60 and 15 to get 75 m².","ordered");
ask("Find the roof rise","A 12 m wide shed has walls 5 m high. The peak is 9 m above ground. Give the roof rise in m, roof triangle area in m² and total front area in m².","s7RoofCut",[12,5,4,0,0],[4,24,84],
  "Separate the two heights.","Subtract five from nine for a 4 m rise. The triangle covers 24 m².","Add ~12\\times5=60~ m² to get 84 m².","ordered");
ask("Swallowtail banner","A banner starts as an 8 cm by 15 cm rectangle. A triangular notch along the whole 8 cm edge goes 6 cm into the banner. Give the rectangle area, missing area and remaining area in cm².","s7RoofCut",[8,9,6,1,1],[120,24,96],
  "Use the rectangle before cutting.","The rectangle covers 120 cm². The notch covers ~8\\times6/2=24~ cm².","Subtract to leave 96 cm².","ordered");
ask("Recover a missing dimension","A sign has a 10 cm by 7 cm rectangle topped by a triangle with the same base width. The total is 95 cm². Give the triangle area in cm², its height in cm and the full height in cm.","s7RoofCut",[10,7,2,0,0],[25,5,12],
  "Take away the rectangle, then undo the half-product.","The triangle covers ~95-70=25~ cm². Its height is ~50\\div10=5~ cm.","The whole sign is 7 plus 5, or 12 cm high.","ordered");

section("Land, labels and a proof",reader,12,[26,27,28,29,31],"Use the rule in context. Choose consistent lengths and justify two different methods.",
  ["A triangle in a field","A triangular allotment has base 80 m and perpendicular height 50 m. Its area is 2000 m² or 0.2 ha. A rectangle with those dimensions would need twice as much land."]);
ask("Half a plot","A diagonal path of negligible width divides a field 250 m by 120 m. Give the whole area in m², one triangular half in m² and that half in ha.","s7LongField",[250,120,1,0],[30000,15000,1.5],
  "The opposite corners of a rectangle form a diagonal.","The field covers 30 000 m². Each triangle covers 15 000 m².","Divide by 10 000 for 1.5 ha.","ordered");
ask("Garden allowance","A gardener has a 60 m by 40 m space and reserves a triangle of base 30 m and perpendicular height 20 m inside it. Give the triangle area and the space left in m².","s7LongField",[60,40,1,0],[300,2100],
  "Subtract just the triangular part.","The garden covers 2400 m². The triangle covers half of 600 m².","This leaves 2100 m².","ordered");
ask("Paper sails","Six identical triangular sails have base 14 cm and perpendicular height 9 cm each. Give the area of one and the total area of paper used for the sails in cm², without waste.","s7BaseProof",[14,9,4,0],[63,378],
  "Halve before multiplying by six.","A single sail covers 63 cm².","Six sails cover ~6\\times63=378~ cm².","ordered");
ask("Large triangular sticker","A sticker has base 0.2 m and height 15 cm. Give the base in cm, then the area in cm² and in m².","s7BaseProof",[20,15,7,0],[20,150,0.015],
  "One metre is a hundred centimetres.","The base is 20 cm. Half of ~20\\times15~ is 150 cm².","Divide by 10 000 for 0.015 m².","ordered");
ask("Two corners removed","Two separate right triangles with legs 3 cm and 8 cm are removed from a rectangle 16 cm by 10 cm. Give the total area removed and the area left in cm².","s7BaseProof",[8,3,0,0],[24,136],
  "Two copies of the triangle make a rectangle.","The two cuts remove ~3\\times8=24~ cm².","The original area is 160 cm². The remainder is 136 cm².","ordered");
ask("Same area or different?","A rectangle is 8 wide and 5 high. Design A adds a triangular roof of base 8 and height 4. Design B adds a full 8 by 4 strip and cuts out a triangle of base 8 and height 4. Which statements are true?","s7RoofCut",[8,5,4,0,0],"Both designs cover 56 square units.|Each uses half the extra strip.",
  "Switch between the roof and notch. Show the frame.","Both start with 40 square units. The extra strip would add 32.","A roof adds 16. Cutting 16 from the full strip also leaves 16. Both designs cover 56 square units.",
  ["Both designs cover 56 square units.","Design B has 16 more square units.","Each uses half the extra strip.","The triangle covers 32 square units."]);

section("Exit · choose your height",reader,5,[32,33,34],"Check the height, reverse the rule and combine areas independently.");
ask("Exit · outside height","A triangle has a base of 16 cm. Its 5 cm perpendicular height lands 2 cm beyond the base. Find its area in cm².","s7BaseProof",[16,5,18,0],40,
  "Use the actual base length.","The extra 2 cm only locates the foot of the perpendicular.","Half of ~16\\times5~ is 40 cm².");
ask("Exit · missing side","A triangle has area 48 m² and perpendicular height 6 m. Find its base in metres.","s7BaseProof",[8,6,3,0],16,
  "What product gives 48 when halved?","Double 48 to get 96.","The base is ~96\\div6=16~ m.");
ask("Exit · wall panel","A panel has a rectangle 9 cm wide and 8 cm high topped by a triangle of base 9 cm and height 6 cm. Give the triangle area and total area in cm².","s7RoofCut",[9,8,6,0,0],[27,99],
  "Count the roof height only once.","The triangle covers ~9\\times6/2=27~ cm².","The lower area is 72 cm². The total is 99 cm².","ordered");

export const triangleMeasureDeck=assemble(lowerLessons[76],groups,cards,{model:"s7BaseProof",seed:[10,6,3,0]},{
  hook:"Slide the peak of a triangle sideways until it is beyond the base. Has the area changed? Make a prediction, then show the construction.",
  objective:"Derive the formula for triangle area and use it with rectangles to calculate areas of compound shapes.",
  success:"I can choose a perpendicular height, explain the factor of one half and add or subtract areas in matching units.",
  codes:"7Gg.05 · 7Gg.04",
  homework:"On squared paper draw three different triangles with area 18 square units. Put one height outside its triangle. Use a diagonal and a subtraction to justify two of your answers.",
  examples,notes:[
    ["Right angle","A rectangle cut along a diagonal makes two equal-area right triangles."],
    ["Height","Measure from the opposite vertex at 90° to the line through the chosen base."],
    ["Area","~A=\\frac12 bh~. The height may meet an extension of the base."],
    ["Reverse","The product of base and height is twice the area."],
    ["Compound shapes","Mark the separate heights. Add non-overlapping parts or subtract missing pieces."],
    ["Units","Use one length unit throughout the product and give the area in square units."]
  ]
});
