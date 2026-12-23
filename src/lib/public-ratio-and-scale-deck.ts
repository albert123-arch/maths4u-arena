import {assemble,course,type Model} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<Model>();
const ratio="ratio-simplifying",scale="ratio-scale",metric="mensuration-metric",plan="mensuration-flat",map="geometry-scale-and-bearings";
section("Start with corresponding lengths",scale,6,[1,2,4],"A scale of 1 : n means one drawing unit represents n actual units of the same kind. Compare the same feature on the drawing and on the object.",
  ["The clock tower","A model is 8 cm tall. The tower is 24 m, or 2400 cm. The scale is 8 : 2400 = 1 : 300. A 3 cm feature represents 900 cm or 9 m."]);
ask("Roof of a theatre","A model hemispherical roof has radius 8 cm. Its real diameter is 24 m. Give the model diameter in cm and the denominator n of the scale 1 : n.",
  "svSphere",[8,1,12],[16,150],"Rotate the model to see the rim. Compare diameter with diameter.",
  "The model diameter is 16 cm. The actual diameter is 2400 cm.",
  "The scale is 16 : 2400 = 1 : 150.","ordered");
ask("Reduce a printed scale","A drawing shows 12 mm for every 900 mm of actual length. Give the drawing to actual ratio in the form 1 : n, first term then second.",
  "rsUnit",[12,900,0],[1,75],"Divide both terms by 12.",
  "The first term becomes 12 ÷ 12 = 1.",
  "The second term becomes 900 ÷ 12 = 75, so the scale is 1 : 75.","ordered");
ask("Go back to the model","A machine part measures 1250 mm and its model measures 25 mm. Give the factor from model to actual length, then the factor from actual to model length.",
  "rsUnit",[25,1250,0],[50,0.02],"Divide the target length by the starting length each time.",
  "From the model to the part the multiplier is 1250 ÷ 25 = 50.",
  "In reverse use 25 ÷ 1250 = 0.02.","ordered");
ask("Name the unit first","A 6 cm plan line represents 15 m. Give the two terms of the plan to real scale with the first term equal to 1.",
  "rsUnit",[6,1500,0],[1,250],"Express 15 metres in centimetres.",
  "The comparison is 6 : 1500.",
  "Dividing by 6 gives 1 : 250.","ordered");
ask("A magnified detail","A 4 mm component is drawn 30 mm long. Give the scale drawing to object in the form n : 1.",
  "rsUnit",[30,4,1],[7.5,1],"Here the drawing is larger. Divide by the object length.",
  "Divide 30 and 4 by 4.",
  "The enlarged drawing uses 7.5 : 1.","ordered");

section("Read in either direction",metric,5,[6,8,9],"A pair of aligned scales can use different units if each line is clearly labelled. Start with a known pair and extend or reverse it.",
  ["A short trail","3 cm represents 750 m. Divide by 3 to get 250 m per cm. For 2 km, divide 2000 m by 250 m per cm to obtain 8 cm."]);
ask("Festival site","On a site drawing 2 cm represents 9 m. Give the real distances in metres for 8 cm and 14 cm.",
  "wrDouble",[2,9,4],[36,63],"Count the number of two-centimetre steps for each distance.",
  "Four steps give 4 × 9 = 36 m.",
  "Seven steps give 7 × 9 = 63 m.","ordered");
ask("Shelving plan","Each centimetre on a shelf plan represents 0.75 m. How many centimetres on the plan correspond to 3 m and 6 m?",
  "wrDouble",[1,0.75,4],[4,8],"Divide each real length by the amount represented by one centimetre.",
  "The first plan length is 3 ÷ 0.75 = 4 cm.",
  "The second is 6 ÷ 0.75 = 8 cm.","ordered");
ask("Convert a route scale","A map uses 1 : 25 000. Give the metres represented by 1 cm and the kilometres represented by 12 cm.",
  "wrDouble",[1,0.25,12],[250,3],"The model lines show centimetres and kilometres.",
  "25 000 cm is 250 m or 0.25 km.",
  "Twelve centimetres represent 12 × 0.25 = 3 km.","ordered");
ask("Find a drawing length","A path is 3.6 km long. A route map uses 1 : 40 000. Give the real metres per map centimetre and the route length on the map in cm.",
  "wrDouble",[3,120,30],[400,9],"The model uses steps of 3 map millimetres and 120 real metres.",
  "One map centimetre means 40 000 cm or 400 m.",
  "The path is 3600 m, requiring 3600 ÷ 400 = 9 cm.","ordered");

section("Make one term unity",ratio,5,[10,13,16],"For 1 : n divide both terms by the first. For n : 1 divide by the second. Keep the original order of the quantities.",
  ["A pair of prints","The ratio of two print widths is 15 : 24. Divide by 15 for 1 : 1.6. Divide by 24 for 0.625 : 1. These describe the same comparison."]);
function unitPair(title:string,context:string,a:number,b:number){
  ask(title+" · first term",context+" Give the comparison as 1 : n, entering both terms in order.",
    "rsUnit",[a,b,0],[1,b/a],"Divide by the first term, including any decimal part.",
    "The first term becomes "+a+" ÷ "+a+" = 1.",
    "The second becomes "+b+" ÷ "+a+" = "+b/a+". The ratio is 1 : "+b/a+".","ordered");
  ask(title+" · second term",context+" Keep the order and give the comparison as n : 1, entering both terms.",
    "rsUnit",[a,b,1],[a/b,1],"Divide both terms by the second term.",
    "The first term becomes "+a+" ÷ "+b+" = "+a/b+".",
    "The second becomes 1, giving "+a/b+" : 1.","ordered");
}
unitPair("Banner heights","Compare a 16 cm print with a 40 cm banner.",16,40);
unitPair("A smaller copy","Compare a 35 mm original with a 14 mm copy.",35,14);
unitPair("Scale bars","The lengths of two scale bars are 4.5 cm and 9 cm. Compare the first with the second.",4.5,9);
unitPair("A cropped border","Compare border widths of 32 mm and 40 mm.",32,40);

section("Read reductions and enlargements",scale,5,[19,22,24],"A scale larger than one enlarges. A scale between zero and one reduces. Use a consistent direction for every comparison.",
  ["A magnifier","A diagram uses scale 6 : 1. A line 4.5 mm long on the original appears as 27 mm. A 15 mm line on the diagram represents 2.5 mm."]);
unitPair("A microscope image","A 50 mm print shows a 2 mm feature. Compare print to feature.",50,2);
unitPair("Two maps","A path is 12.5 cm on the first map and 20 cm on the second. Compare the two drawn lengths.",12.5,20);
ask("Scale a fine line","A detail drawing uses a scale of 12 : 1. Give the lengths on the drawing for actual lengths of 3 mm and 4.5 mm, in millimetres.",
  "wrDouble",[0.5,6,9],[36,54],"Use one half-millimetre as a step on the real object.",
  "A 3 mm detail becomes 3 × 12 = 36 mm.",
  "A 4.5 mm detail becomes 4.5 × 12 = 54 mm.","ordered");
ask("Reduce a template","A 5 : 1 template has two edges of 75 mm and 105 mm. Give the actual edge lengths in mm.",
  "wrDouble",[5,1,15],[15,21],"The template is the larger version.",
  "Divide 75 by 5 to get 15 mm.",
  "Divide 105 by 5 to get 21 mm.","ordered");
ask("A copied drawing","A 1 : 80 drawing is copied at twice its original length in every direction. Give the new denominator for scale 1 : n and the real length in m represented by a 5 cm line on the copy.",
  "wrDouble",[1,40,5],[40,2],"Two new centimetres represent the same length as one old centimetre.",
  "Two centimetres now represent 80 cm, giving scale 1 : 40.",
  "Five centimetres represent 200 cm or 2 m.","ordered");

section("Check the direction and units",metric,6,[25,27,30],"Ask whether the result should be larger or smaller before calculating. Convert units once and keep them visible.",
  ["A map in two units","A 1 : 5000 map shows a 48 mm river crossing. The real crossing is 240 000 mm. Dividing by 1000 gives 240 m."]);
ask("A short crossing","A scale of 1 : 2000 is used for a bridge. Give the real lengths in metres represented by 12 mm and 45 mm.",
  "wrDouble",[3,6,15],[24,90],"One millimetre represents two metres.",
  "Twelve millimetres represent 12 × 2 = 24 m.",
  "Forty-five millimetres represent 45 × 2 = 90 m.","ordered");
ask("Across a campus","A 1 : 5000 plan must show a 125 m path and a 375 m path. Give both plan lengths in mm.",
  "wrDouble",[5,25,5],[25,75],"One millimetre on this drawing represents 5 m.",
  "The first path needs 125 ÷ 5 = 25 mm.",
  "The second needs 375 ÷ 5 = 75 mm.","ordered");
ask("Choose a sheet","At scale 1 : 150 a wall is 27 m long in reality. Give the drawing length in cm and the spare length if the drawing fits along a 21 cm edge with no margins.",
  "wrDouble",[1,1.5,18],[18,3],"One drawing centimetre represents 1.5 real metres.",
  "The wall takes 27 ÷ 1.5 = 18 cm.",
  "There are 21 − 18 = 3 cm to spare.","ordered");
ask("A resized mural","A sketch has sides 7 cm and 12 cm. Each 1 cm will become 0.5 m on a wall. Give the real dimensions in metres in the same order.",
  "wrDouble",[1,0.5,12],[3.5,6],"Use half a metre for each centimetre.",
  "The first dimension is 7 × 0.5 = 3.5 m.",
  "The second dimension is 12 × 0.5 = 6 m.","ordered");
ask("A survey line","A 36 mm line represents 108 m. Give the length in metres for each plan millimetre and the map length in mm needed for 150 m.",
  "wrDouble",[2,6,25],[3,50],"Divide 108 by 36 before scaling the new distance.",
  "The rate is 3 m per millimetre.",
  "A distance of 150 m needs 150 ÷ 3 = 50 mm.","ordered");
ask("Read a reduction backwards","A model rail is 18 cm and the real rail is 9 m. Give the multiplier from model to real length, then from real to model, using matching units.",
  "rsUnit",[18,900,0],[50,0.02],"Express 9 m in centimetres. The two factors must multiply to one.",
  "The forward multiplier is 900 ÷ 18 = 50.",
  "The reverse multiplier is 18 ÷ 900 = 0.02.","ordered");

section("Lay out a hall",plan,4,[31,32],"Scale the two sides before multiplying. The screen may zoom, so read the plan measurements from the grid and labels.",
  ["A reading room","A rectangle 55 mm by 40 mm on a 1 : 200 plan represents 11 m by 8 m. The floor area is 88 square metres."]);
ask("A new hall","The floor of a hall measures 90 mm by 64 mm on a 1 : 200 drawing. Give the actual dimensions in metres, in the same order.",
  "sdRoom",[90,64,200,0],[18,12.8],"Multiply each length by 200 and convert millimetres to metres.",
  "The long side is 90 × 200 ÷ 1000 = 18 m.",
  "The short side is 64 × 200 ÷ 1000 = 12.8 m.","ordered");
ask("Mark an activity zone","An activity zone is 75 mm by 50 mm on a 1 : 100 hall plan. Find the actual perimeter in metres and area in square metres.",
  "sdRoom",[75,50,100,1],[25,37.5],"Find the real dimensions of the zone first.",
  "The dimensions are 7.5 m and 5 m. The perimeter is 2 × 12.5 = 25 m.",
  "The area is 7.5 × 5 = 37.5 square metres.","ordered");

section("Follow a map route",map,6,[33,34,35],"A direct measurement and the distance travelled can differ. Select stops on the map, then compare the connecting segment and the path along the track.",
  ["Reading a scale bar","A bar marked 400 m is 20 mm long on a map. A track made of sections 16 mm and 24 mm is 40 mm long in total. It covers 800 m."]);
ask("A sloping segment","On a map A to B is a straight 50 mm line, rising four 10 mm squares and running across three. The scale is 1 : 10 000. Which claims are correct?",
  "rsRoute",[0,1,10000,0],"One grid square has side 100 m in reality|AB represents 500 m","Convert the length of a grid side, then count the equivalent number of sides.",
  "A 10 mm side represents 100 000 mm, or 100 m.",
  "The sloping length is five grid sides, so AB represents 500 m. Adding the horizontal and vertical lengths gives a different route.",
  ["One grid square has side 100 m in reality","AB represents 500 m","AB represents 700 m","One grid side represents 10 km"]);
ask("Path via three corners","A route follows AB = 50 mm, BC = 50 mm and CD = 30 mm on a 1 : 20 000 map. Select every correct statement.",
  "rsRoute",[0,3,20000,1],"The track measures 130 mm on the map|The real track is 2.6 km","Add the three sections before converting units.",
  "The track length on paper is 50 + 50 + 30 = 130 mm.",
  "The real length is 2 600 000 mm, or 2.6 km. A straight segment from A to D is shorter.",
  ["The track measures 130 mm on the map","The real track is 2.6 km","A straight line from A to D is also 130 mm","The scale changes at each corner"]);
ask("A shortcut from B to D","Two perpendicular sections BC and CD measure 50 mm and 30 mm. The map scale is 1 : 5000. Select every valid conclusion.",
  "rsRoute",[1,3,5000,0],"Going via C takes 400 m|The direct segment measures about 58.3 mm","Use the two lengths as the legs of a right triangle for the direct line.",
  "Going via C gives 80 mm, representing 400 m.",
  "The direct length is ~\\sqrt{50^2+30^2}~ mm, about 58.3 mm. It represents about 292 m.",
  ["Going via C takes 400 m","The direct segment measures about 58.3 mm","The direct segment represents 80 m","The straight segment is longer"]);

section("Measure inside the walls",plan,7,[36,38,39,40],"For a wall of uniform thickness on every side, subtract two wall thicknesses from each outer dimension. Find actual lengths before area.",
  ["Clear width","An outer width of 84 mm with walls 3 mm thick gives an inner width of 78 mm. At scale 1 : 50 each millimetre means 0.05 m, so the clear width is 3.9 m."]);
ask("Measure the studio","A studio is drawn as a 124 mm by 84 mm outer rectangle. Walls are 2 mm thick on the drawing. Find the inside dimensions on the drawing in mm.",
  "rsWalls",[124,84,2,50,0],[120,80],"There is a wall at each end of each measurement.",
  "Subtract 4 mm from the outer width to get 120 mm.",
  "Subtract 4 mm from the outer depth to get 80 mm.","ordered");
ask("From plan to floor","The inside dimensions of a studio on a 1 : 50 plan are 120 mm by 80 mm. Give the real inside dimensions in metres.",
  "rsWalls",[124,84,2,50,1],[6,4],"One plan millimetre represents 0.05 m.",
  "The width is 120 × 0.05 = 6 m.",
  "The depth is 80 × 0.05 = 4 m.","ordered");
ask("Flooring and trim","On a 1 : 50 plan a studio measures 124 mm by 84 mm outside. Each wall is 2 mm thick on the plan. Find the floor area in square metres and the distance around the entire inside boundary in metres.",
  "rsWalls",[124,84,2,50,0],[24,20],"Find the two inner lengths, then use their product and twice their sum.",
  "The inner lengths are 120 and 80 mm on the plan, representing 6 m and 4 m. The area is 24 square metres.",
  "The boundary length is 2 × (6 + 4) = 20 m.","ordered");
ask("A missing wall thickness","A 1 : 100 plan shows an outer width of 96 mm. The clear width is 9 m. Both side walls have the same thickness. Give one wall thickness on the drawing in mm and in reality in cm.",
  "rsWalls",[96,70,1,100,0],[3,30],"Convert the clear width back into plan millimetres.",
  "9 m is 90 mm on the plan. The two walls take 96 − 90 = 6 mm, so each is 3 mm.",
  "This represents 300 mm or 30 cm.","ordered");
ask("A reading corner","Outside measurements on a 1 : 100 drawing are 86 mm by 66 mm. Walls are 3 mm thick on the drawing. Give the inside area in square metres and the perimeter in metres.",
  "rsWalls",[86,66,3,100,1],[48,28],"Subtract 6 mm from each outside dimension.",
  "Inside, 80 mm by 60 mm represents 8 m by 6 m. The area is 48 square metres.",
  "The perimeter is 2 × 14 = 28 m.","ordered");

section("Check a building specification",plan,6,[41,43,44],"State whether a measurement is inside or outside. Subtract any fixed obstruction only after converting to matching area or length units.",
  ["A carpet order","A room has 35 square metres inside the walls. A fixed cupboard covers 2 square metres. The exposed floor needs 33 square metres of carpet before any cutting allowance."]);
ask("Space lost to walls","A rectangular room on a 1 : 100 plan is 100 mm by 70 mm outside, with walls 2 mm thick. Give the outer footprint and then the area occupied by the walls, both in square metres.",
  "rsWalls",[100,70,2,100,0],[70,6.64],"Compare the outside and inside areas.",
  "The outer rectangle is 10 m by 7 m, giving 70 square metres.",
  "The inside is 9.6 m by 6.6 m, giving 63.36 square metres. The difference is 6.64.","ordered");
ask("Allow for a doorway","A 1 : 50 plan measures 108 mm by 88 mm outside. Walls are 4 mm thick on the plan. Find the inside perimeter in metres and the length of skirting needed in metres after excluding one doorway 90 cm wide.",
  "rsWalls",[108,88,4,50,1],[18,17.1],"Measure the full inside perimeter before subtracting the opening.",
  "The inside dimensions are 100 mm and 80 mm, representing 5 m and 4 m. The perimeter is 18 m.",
  "Subtract the 0.9 m doorway to get 17.1 m.","ordered");
ask("The fixed cupboard","Outside plan lengths at 1 : 50 are 130 mm and 90 mm. Walls are 5 mm thick on the plan. A cupboard covers 2.5 square metres inside. Find the clear room area before the cupboard and the remaining area, in square metres.",
  "rsWalls",[130,90,5,50,0],[24,21.5],"The cupboard affects area after both wall deductions.",
  "The 120 mm by 80 mm interior represents 6 m by 4 m, or 24 square metres.",
  "The exposed floor has area 24 − 2.5 = 21.5 square metres.","ordered");
ask("Design in reverse","A room must measure 7.2 m by 4.8 m inside. On a 1 : 100 drawing the walls will be 4 mm thick. Give the two outside plan lengths in mm.",
  "rsWalls",[72,48,4,100,0],[80,56],"Convert to plan lengths, then add two thicknesses in each direction.",
  "The inside lengths on paper are 72 mm and 48 mm.",
  "Add 8 mm to each, giving 80 mm and 56 mm.","ordered");

section("Check a new print size",scale,4,[45,46],"A reproduction changes the length of the printed scale bar and the numerical scale. The represented length on the ground stays fixed.",
  ["Reduce a print","A plan at 1 : 300 is printed at half its former dimensions. The same object now occupies half as much paper length. The new scale is 1 : 600."]);
ask("An enlarged plan","An original 1 : 300 plan is printed at 150% of its original linear dimensions. Give the new denominator n in 1 : n and the length in cm of a printed line representing 18 m.",
  "wrDouble",[1.5,3,6],[200,9],"The original 1 cm becomes 1.5 cm and still represents 3 m.",
  "The new comparison is 1.5 : 300 in cm, giving 1 : 200.",
  "At 2 m per centimetre, 18 m needs 9 cm.","ordered");
ask("Check a scale bar","A copied plan has a scale bar 8 cm long labelled 12 m. Find the real metres represented by 1 cm and the printed length in cm of a 21 m path.",
  "wrDouble",[1,1.5,8],[1.5,14],"Use the measured scale bar on this copy.",
  "One centimetre represents 12 ÷ 8 = 1.5 m.",
  "The path takes 21 ÷ 1.5 = 14 cm.","ordered");

section("Independent check",scale,6,[47,48,49],"Read a ruler, reverse an enlargement and find the usable area of a room.");
ask("Exit · a shifted ruler","The ends of a segment on a 1 : 500 plan lie at 13 mm and 87 mm on the ruler. Give its map length in mm and its real length in metres.",
  "sdRuler",[13,74,500,0],[74,37],"Subtract the starting mark.",
  "The segment measures 87 − 13 = 74 mm.",
  "This represents 74 × 500 ÷ 1000 = 37 m.","ordered");
ask("Exit · detail drawing","A 72 mm diagram represents a 9 mm part. Give the multiplier from object to drawing and the real length in mm of another feature drawn 36 mm long.",
  "rsUnit",[72,9,1],[8,4.5],"The equal-unit comparison has the drawing first.",
  "The enlargement factor is 72 ÷ 9 = 8.",
  "Divide the drawn feature by 8 to recover 4.5 mm.","ordered");
ask("Exit · a workshop","A 1 : 100 workshop plan has outer lengths 116 mm and 76 mm. The walls are 3 mm thick throughout the drawing. Give the actual inside width along the longer side in metres and the inside floor area in square metres.",
  "rsWalls",[116,76,3,100,0],[11,77],"Subtract the two walls before applying the scale.",
  "Inside, the plan measures 110 mm by 70 mm. The longer dimension represents 11 m.",
  "The depth is 7 m, giving 11 × 7 = 77 square metres.","ordered");

export const ratioScaleDeck=assemble(course[115],groups,cards,{model:"rsWalls",seed:[124,84,2,50,0]},{
  hook:"A floor plan says 1 : 100. If you enlarge the print, can you still order the right amount of carpet?",
  objective:"Express a scale with one term equal to one, reverse it, and use measured map and floor-plan lengths in practical decisions.",
  success:"I can match units, identify the direction of a scale factor and check an answer using the dimensions on a plan.",
  codes:"C4.3 / E4.3 · C5.1 / E5.1 · C1.11 / E1.11 · C5.2 / E5.2",
  homework:"Draw a 6 m by 4 m room at 1 : 50 measured inside. Add walls 20 cm thick and a 1 m doorway. Mark a 2 m scale bar. Ask a partner to recover the outside dimensions and the length of skirting.",
  examples,notes:[
    ["Match","Compare a model radius with a real radius or a model diameter with a real diameter. Put both in one unit."],
    ["Reverse","For 1 : n multiply a plan length by n to get the actual length in the same units. Divide in the opposite direction."],
    ["Routes","Add successive lengths for a path. A ruler across the endpoints measures only the straight-line distance."],
    ["Plans","Use labelled dimensions or the grid on screen. For equal walls subtract twice the thickness from each outside measurement to find the usable floor dimensions."],
    ["Print size","After resizing by linear factor k the denominator becomes ~n/k~. Check it against a scale bar printed on the same copy."]
  ]
});
