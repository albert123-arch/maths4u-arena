import {assemble,type Model} from "./public-lesson";
import {lowerLessons} from "./public-lower-lessons";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<Model>();
const reader="lower-0862-s8-area-distance";

const cut="s8SlideTriangle",join="s8DoubleTrap",target="s8TargetArea";
section("Slide a triangle",reader,9,[1,2,3],
  "A perpendicular height meets the base or its extension at a right angle. Cut off a triangular end and slide it to the other side. The resulting rectangle has the same base and height as the parallelogram.",
  ["A strip of fabric","A parallelogram has base 14 cm and perpendicular height 5 cm. Slide the end triangle across. The new rectangle has area ~14\\times5=70~ cm². The cut has added no fabric."]);
ask("After a cut","One end triangle of a parallelogram slides to fill the other end, making a 9 cm by 4 cm rectangle. What was the original area in cm²?",cut,[9,4,30,0],36,
  "Are any pieces discarded or added?","The two pieces fill the rectangle with no gaps or overlaps.","Its area is ~9\\times4=36~ cm².");
ask("Which length?","The base of a sloping panel is 12 m. The adjacent side is 10 m and the perpendicular distance between the two bases is 8 m. Select the measurements for its area as a parallelogram.",cut,[12,8,50,0],"12 m|8 m",
  "Look for the height at a right angle to the 12 m base.","The 10 m side leans. It cannot give the vertical height here.","Use the 12 m base and the 8 m perpendicular height.",["12 m","10 m","8 m"]);
ask("A diamond pattern","A tile in the shape of a parallelogram has base 7.5 cm and perpendicular height 6 cm. Find its area in cm².",cut,[7.5,6,40,0],45,
  "Move the end piece to make the area easier to see.","The equal-area rectangle measures 7.5 cm by 6 cm.","Multiplying gives 45 cm².");
section("Join a second copy",reader,11,[4,6,8,9],
  "A trapezium has a pair of parallel sides. Turn a copy through 180° and fit the sloping sides together. The resulting parallelogram has base equal to the sum of the parallel sides and the original perpendicular height.",
  ["A pair of patches","For parallel lengths 11 cm and 5 cm and height 4 cm, the pair has area ~(11+5)\\times4=64~ cm². One patch has half this area, 32 cm²."]);
ask("A double panel","Join two copies of a trapezium along a sloping edge to make a parallelogram. The parallel lengths are 13 and 7 cm and the height is 6 cm. Find the area of the pair in cm².",join,[13,7,6,50,0],120,
  "Trace the lower edge after joining the copy.","The long base is ~13+7=20~ cm.","For two panels the area is ~20\\times6=120~ cm².");
ask("Undo the turn","Two congruent trapezia form a parallelogram of base 24 cm and height 5 cm. What is the area of one trapezium in cm²?",join,[15,9,5,30,2],60,
  "Work out how many equal pieces form the given shape.","The joined area is ~24\\times5=120~ cm².","Divide by 2 to find 60 cm².");
ask("A general rule","Let a and b be the parallel sides of a trapezium and h its perpendicular height. Which formula gives the area?",join,[10,6,4,40,2],"(a + b) × h ÷ 2",
  "First describe the area of two identical copies.","Two copies form a parallelogram with base ~a+b~.","Half its area gives ~\\frac12(a+b)h~.",["a × b × h","(a + b) × h ÷ 2","a + b × h ÷ 2","(a − b) × h"]);
ask("The longer edge on top","A trapezium has top 16 mm, base 10 mm and height 7 mm. The top and base are parallel. Find its area in mm².",join,[10,16,7,70,0],91,
  "Either parallel edge can be on top.","The mean width is ~(16+10)/2=13~ mm.","Multiply by 7 mm to obtain 91 mm².");
ask("Tapered paving","A paving slab is a trapezium with parallel sides 9 dm and 4 dm separated by 3 dm. Find the area in dm².",join,[9,4,3,20,0],19.5,
  "Use the perpendicular separation as the height.","The paired slab has area ~(9+4)\\times3=39~ dm².","Half of 39 is 19.5 dm².");
ask("Slide without stretching","A parallelogram has a 10 cm base and perpendicular height 7 cm. Its top slides 3 cm parallel to the base. Which quantities must stay the same?",cut,[10,7,30,0],"Area|Perpendicular height",
  "Make three different tilts in the lab and compare the rectangles.",
  "Each rectangle is still 10 cm by 7 cm.","The area and height stay fixed. The sloping edge and angles can change.",["Area","Sloping edge length","Perpendicular height","Angles"]);

section("Calculate two ways",reader,11,[10,12,14,16],
  "Split a trapezium into a rectangle and one or two triangles. The combined area of the triangles depends on their total base. Try sliding the shorter side while keeping it parallel.",
  ["One straight end","A trapezium with a vertical left edge, parallel sides 14 cm and 8 cm and height 5 cm splits into an 8 by 5 rectangle and a triangle with base 6 and height 5. The areas add to ~40+15=55~ cm²."]);
ask("Two end triangles","An isosceles trapezium has a bottom edge of 18 m, a parallel top edge of 10 m and height 6 m. Find the area of each equal end triangle in m².",join,[18,10,6,50,1],12,
  "Share the extra length equally between the two ends.","The triangles each have base ~(18-10)/2=4~ m.","Each area is ~4\\times6/2=12~ m².");
ask("Unequal ends","A trapezium is split into a central rectangle of width 8 cm and two right triangles of bases 2 cm and 3 cm. All heights are 6 cm. Find the whole area in cm².",join,[13,8,6,40,1],63,
  "Find the area of each of the three pieces.","The rectangle covers 48 cm². The ends cover 6 and 9 cm².","Add to obtain ~48+6+9=63~ cm².");
ask("A missing half","For a trapezium with parallel sides 6 cm and 12 cm and height 5 cm, Leon writes 90 cm². What area has he actually found?",join,[12,6,5,50,2],"Two trapezia",
  "Compare his answer with the joined shape.","His result is ~(6+12)\\times5~.","That covers two trapezia, so one has area 45 cm².",["One trapezium","Two trapezia","Only the rectangle","Only the triangles"]);
ask("Use the diagonal","A diagonal splits a parallelogram of base 11 cm and height 8 cm into two triangles. Find the area of either in cm².",cut,[11,8,40,0],44,
  "The two triangles have the same base length and height.","The whole area is ~11\\times8=88~ cm².","One triangle covers 44 cm².");
ask("A different diagonal","A trapezium has parallel sides 15 m and 9 m separated by 4 m. Its diagonal makes two triangles. Give their areas in m², smaller first.",join,[15,9,4,50,0],[18,30],
  "Each triangle uses a different parallel side as its base.","Both have height 4 m, so the areas are ~9\\times4/2~ and ~15\\times4/2~.","The smaller area is 18 m² and the larger 30 m².","ordered");
ask("Does the diagonal bisect?","A trapezium has positive height. Its diagonal makes two triangles of areas 36 cm² and 24 cm². What fraction of the whole does the smaller triangle occupy?",join,[12,8,6,50,0],"2/5",
  "Compare the smaller area with the total.","The total is 60 cm².","The smaller fraction is ~24/60=2/5~, so here the diagonal does not halve the area.");
ask("Offcuts from a frame","A trapezium with parallel sides 18 and 6 cm and perpendicular height 5 cm is cut from an 18 cm by 5 cm rectangle. Find the area left over in cm².",join,[18,6,5,30,1],30,
  "The two cut-off triangles have combined base 12 cm.","The rectangle has area 90 cm². The trapezium covers ~12\\times5=60~ cm².","The offcuts occupy ~90-60=30~ cm².");
section("Units, heights and scale",reader,11,[17,19,20,22,23],
  "The height must be perpendicular to the chosen base. Convert all lengths to the same unit. An enlargement by a factor k scales both the base and the height, so areas are multiplied by the square of k.",
  ["Change units first","Parallel sides of 0.7 m and 45 cm have mean length 57.5 cm. With perpendicular height 20 cm the area is ~57.5\\times20=1150~ cm²."]);
ask("Use the perpendicular","A parallelogram has base 10 cm and side 5 cm. The side leans 3 cm horizontally as it rises 4 cm. What is the area in cm²?",cut,[10,4,30,0],40,
  "Use the vertical rise with the horizontal base.","The 5 cm measurement follows a sloping edge.","Multiply the base by the rise, ~10\\times4=40~ cm².");
ask("Parallel vertical sides","The parallel vertical sides of a trapezium are 5.5 m and 8.5 m. They are 6 m apart horizontally. Find its area in m².",join,[8.5,5.5,6,50,0],42,
  "Turn the page to put the parallel sides across the page.","The perpendicular distance is 6 m. The mean side length is 7 m.","Multiply to get 42 m².");
ask("Reject a spare length","The parallel sides of a trapezium measure 20 cm and 8 cm. The left sloping side is 10 cm. The perpendicular height is 8 cm. Find the area in cm².",join,[20,8,8,50,0],112,
  "Select the two parallel lengths and the shortest distance between their lines.","The mean width is 14 cm, and the height is 8 cm.","The result is 112 cm². Using 10 cm would overestimate it.");
ask("Square centimetres","Find the area in cm² of a parallelogram with base 85 mm and height 4 cm.",cut,[8.5,4,40,0],34,
  "Put both lengths into centimetres first.","The base is 8.5 cm.","Multiply by 4 to obtain 34 cm².");
ask("Square metres","A trapezium has parallel edges 250 cm and 150 cm, with perpendicular distance 120 cm. Give the area in m².",join,[25,15,12,50,0],2.4,
  "The diagram can be measured in decimetres. Convert each actual length to metres.",
  "The mean width is 2 m and the separation 1.2 m.","The area is 2.4 m². This is equivalent to 24 000 cm².");
ask("Scale a banner","A trapezium of area 32 cm² with parallel sides 10 cm and 6 cm is enlarged by scale factor 3. Give the new area in cm².",join,[10,6,4,50,0],288,
  "Both mean width and height are tripled.","The area factor is ~3\\times3=9~.","The new area is ~9\\times32=288~ cm².");
ask("A rectangle of equal area","A trapezium has parallel sides 17 cm and 8 cm. A rectangle has equal area and the same height of 6 cm. Find the width of the rectangle in cm.",join,[17,8,6,20,0],12.5,
  "Match the widths halfway up the shapes.","The shared height cancels when the two area formulas are equated.","The width is the mean, ~(17+8)/2=12.5~ cm.");

section("Estimate and work backwards",reader,12,[24,26,28,29],
  "Estimate with easy numbers, then reverse the calculation. To find a missing parallel side, divide area by height to get the mean width, double it and subtract the known side.",
  ["A cut panel","A trapezium of area 84 cm² has height 7 cm. Its parallel sides average 12 cm, so they total 24 cm. If one is 15 cm the other is ~24-15=9~ cm."]);
ask("Estimate a carpet","A parallelogram has base 19.8 m and perpendicular height 5.1 m. Round each measurement to one significant figure and estimate the area in m².",cut,[20,5,20,0],100,
  "Choose a nearby whole ten and a nearby whole number.","The rounded lengths are 20 m and 5 m.","An estimate is ~20\\times5=100~ m².");
ask("Check a quotation","A garden bed has parallel sides 12 m and 8 m, with perpendicular height 7 m. Which interval contains its area?",join,[12,8,7,50,0],"60 to 80 m²",
  "The mean width is exactly halfway between 8 and 12.","The mean is 10 m.","An area of 70 m² lies between 60 and 80 m².",["20 to 40 m²","60 to 80 m²","120 to 160 m²"]);
ask("Match a panel","Which trapezium has the same area as a parallelogram of base 12 cm and height 5 cm? Each choice gives parallel sides followed by height, in cm.",target,[14,6,5,60,0],"14 and 6, height 6",
  "Look for area 60 cm², then compare mean widths and heights.","The three areas are ~10\\times5~, ~10\\times6~ and ~9\\times6~ cm².","Only the middle shape covers 60 cm².",["14 and 6, height 5","14 and 6, height 6","10 and 8, height 6"]);
ask("Equal-area cards","Card A has parallel sides 10 cm and 4 cm and height 8 cm. Card B has parallel sides 12 cm and 4 cm and height 7 cm. Card C has parallel sides 9 cm and 6 cm and height 8 cm. Which trapezia have equal areas?",target,[10,4,8,56,0],"A|B",
  "Use the product of mean width and height for each card.","A and B have areas ~7\\times8~ and ~8\\times7~. C has area ~7.5\\times8~.","A and B each cover 56 cm² and C covers 60 cm².",["A","B","C"]);
ask("Recover the height","A trapezium has area 96 cm² and parallel sides of 18 cm and 6 cm. Find the perpendicular height in cm.",target,[18,6,5,96,0],8,
  "Which rectangle width gives the same area and height?","The mean width is 12 cm.","Divide 96 by 12 to get 8 cm.");
ask("Recover the base","A trapezium of area 73.5 m² has height 7 m. One parallel edge measures 13 m. Find the other in metres.",target,[13,5,7,73.5,0],8,
  "The area divided by height gives the mean length.","The mean is ~73.5/7=10.5~ m. The two lengths total 21 m.","The other length is ~21-13=8~ m.");
section("Exit check",reader,6,[30,31,32],"Identify the perpendicular height, give areas in square units and test a missing length by substitution.");
ask("Exit · Height or side?","A parallelogram has horizontal base 16 cm. The vertical gap between the bases is 4.5 cm. Find the area in cm².",cut,[16,4.5,20,0],72,
  "The vertical gap is perpendicular to the horizontal base.","Use a rectangle of width 16 cm and height 4.5 cm.","The area is ~16\\times4.5=72~ cm².");
ask("Exit · Plot","A trapezium has parallel lengths of 21 m and 14 m with a perpendicular gap of 9 m. Find its area in m².",join,[21,14,9,30,0],157.5,
  "Find the mean of the two parallel lengths.","The mean is 17.5 m.","The area is ~17.5\\times9=157.5~ m².");
ask("Exit · Missing length","A trapezium has area 126 cm², height 9 cm and one parallel side 11 cm. Find the other parallel side in cm.",target,[11,13,9,126,0],17,
  "The total of the parallel lengths is twice the area divided by height.","The two lengths add to ~252/9=28~ cm.","Subtract 11 cm to obtain 17 cm. Check that ~14\\times9=126~.");

export const areaTrapezium8Deck=assemble(lowerLessons[159],groups,cards,{model:join,seed:[12,6,5,30,0]},{
  hook:"Can you change the outline of a patch of fabric while keeping every square centimetre? Try a cut and a slide.",
  objective:"Derive the areas of a parallelogram and a trapezium, then use them to find areas and missing lengths.",
  success:"I can identify a perpendicular height, justify the factor of one half and check my result by a different method.",
  codes:"8Gg.04 · TWM.02",
  homework:"Draw three different trapezia of height 5 cm and area 45 cm². Include one with no line of symmetry. Mark a right angle and explain why every pair of parallel sides has the same sum.",
  examples,notes:[
    ["Parallelogram","Slide a triangle to make a rectangle. ~A=bh~."],
    ["Trapezium","Two copies give ~2A=(a+b)h~, so ~A=\\tfrac12(a+b)h~."],
    ["Height","Measure the perpendicular distance between the parallel lines."],
    ["Reverse","The mean width is ~A/h~. The two parallel lengths total ~2A/h~."],
    ["Units","Convert lengths first. Use square units for area."]
  ]
});
