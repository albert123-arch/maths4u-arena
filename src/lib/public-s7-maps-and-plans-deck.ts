import {assemble,type Model} from "./public-lesson";
import {lowerLessons} from "./public-lower-lessons";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<Model>();
const reader="lower-0862-s7-scales-coordinates",moves="lower-0862-s7-transformations",shapes="lower-0862-s7-shapes-lines";

section("Read the units",reader,5,[1,3],"Compare lengths using common units and interpret the order of a scale.",
  ["One to fifty","On a plan at ~1:50~, each centimetre stands for 50 cm in the room. A drawing of 6 cm represents 300 cm or 3 m. To draw a 4 m wall, convert 4 m to 400 cm and divide by 50."]);
ask("Match three rulers","A corridor is 7.5 m long. Give its length in centimetres, in millimetres and in centimetres on a plan of scale ~1:100~.","sdRuler",[0,75,100,0],[750,7500,7.5],
  "Multiply by 100 for real centimetres. Use the scale after conversion.","The length is 750 cm or 7500 mm.","Divide 750 by 100 to get a drawing length of 7.5 cm.","ordered");
ask("A short map key","A map shows 1 cm for 40 m. Give the real centimetres represented by 1 cm, the metres represented by 3 cm and the map centimetres for 200 m.","s7RouteKey",[3,0,40,0],[4000,120,5],
  "The key gives metres, not centimetres.","One map centimetre represents ~40\\times100=4000~ real centimetres.","Three centimetres give 120 m. Divide 200 by 40 for 5 cm.","ordered");
ask("Different units, same path","A distance is 1.6 km. Give this in metres, in centimetres and then in map centimetres if 1 cm stands for 200 m.","s7RouteKey",[8,0,200,0],[1600,160000,8],
  "One kilometre is 1000 metres.","The real distance is 1600 m or 160000 cm.","Divide 1600 by 200 to obtain 8 map centimetres.","ordered");

section("Remember the grid",moves,7,[4,6,7,8],"Read horizontal position before vertical position. Recall which movements preserve shape and size.",
  ["Move a corner","Start at ~(-2,3)~. Move five squares right and one down to reach ~(3,2)~. For a translation move every corner in exactly the same way. A rotation or reflection also preserves lengths and angles."]);
ask("A right-angled corner","From the origin move 3 units left and 4 up to A. B is 5 units to the right of A. Enter the coordinates of A then B, horizontal coordinate first each time.","s7TracePoint",[-3,4,0],[-3,4,2,4],
  "A left move gives a negative horizontal coordinate.","The starting corner is ~(-3,4)~.","Five units right takes the first coordinate to 2 without changing the second. B is ~(2,4)~.","ordered");
ask("A rectangle on the grid","A rectangle has corners at ~(1,1)~, ~(5,1)~, ~(5,3)~ and ~(1,3)~. Choose every true statement.","s7GridBox",[1,5,1,3,0],"Its horizontal sides have length 4|Its vertical sides have length 2|Its perimeter is 12 units",
  "Subtract matching coordinates for each side.","The horizontal length is ~5-1=4~. The vertical length is ~3-1=2~.","The perimeter is twice their sum, 12 units. Adjacent sides differ in length.",
  ["Its horizontal sides have length 4","Its vertical sides have length 2","It is a square","Its perimeter is 12 units"]);
ask("Slide a marker","A marker at ~(2,-3)~ moves 4 left and 5 up. Give its new coordinates, then the coordinates of a second marker initially at ~(5,1)~ after the same translation.","pmShift",[2,-3,-4,5,0,0],[-2,2,1,6],
  "Use the same pair of changes for each marker.","Subtract four from both horizontal coordinates and add five to both vertical coordinates.","The first image is ~(-2,2)~. The second is ~(1,6)~.","ordered");
ask("Across the centre line","A triangle is reflected in the vertical coordinate axis. One corner is ~(4,2)~. Choose all true statements.","pmReflect",[4,2,0,0,1,0],"The image of the corner is (−4, 2)|The two triangles are congruent|The corner moves 8 units across",
  "Use the vertical line through the origin as a mirror.","The corner is four units to the right of the mirror. Its image lies four units to the left at the same height.","The two positions are eight units apart. Reflection preserves size and shape.",
  ["The image of the corner is (−4, 2)","The image of the corner is (4, −2)","The two triangles are congruent","The corner moves 8 units across"]);
ask("Turn a sign","A sign has a corner at ~(3,1)~. Rotate it 90° anticlockwise around the origin. Give the new coordinates and then the coordinates after another 90° anticlockwise about the same point.","pmTurn",[3,1,0,0,1,1,0],[-1,3,-3,-1],
  "A rightward step turns upwards and an upward step turns left.","The first turn gives ~(-1,3)~.","A second quarter turn gives ~(-3,-1)~, opposite the starting point.","ordered");

section("From drawing to ground",shapes,8,[9,12,14,16],"Distinguish a move from a change of scale. Use the map key on each leg of a route.",
  ["Compare two prints","A drawing at ~1:200~ is half the length of a drawing of the same wall at ~1:100~. Both show the same shape. A translation, reflection or rotation alone could never shrink one print to fit the other."]);
ask("Copies of a triangle","A triangular sign has side lengths 3 cm, 4 cm and 5 cm. Select all operations that leave a triangle congruent to the sign.","pmTurn",[2,1,0,0,1,1,0],"Slide it 6 cm|Turn it 180 degrees|Reflect it in a line",
  "Congruent copies match in every side length and angle.","Sliding, turning and reflecting preserve all lengths and angles.","Doubling the lengths gives sides 6, 8 and 10 cm, which cannot fit exactly on the original.",
  ["Slide it 6 cm","Double all lengths","Turn it 180 degrees","Reflect it in a line"]);
ask("School wall","A wall is shown as 8 cm at a scale of ~1:150~. Give the real centimetres for 1 cm on the drawing, then the whole wall length in cm and m.","sdRuler",[0,80,150,0],[150,1200,12],
  "Multiply the drawing length by 150.","One centimetre stands for 150 cm. Eight stand for 1200 cm.","Divide by 100 to give 12 m.","ordered");
ask("A small garden","A plan at ~1:50~ shows a flower bed 6.4 cm long. Give the length in drawing millimetres, real millimetres and real metres.","sdRuler",[0,64,50,0],[64,3200,3.2],
  "Keep millimetres on both sides of the scale.","The drawing is 64 mm long. Multiply by 50 for 3200 mm.","One metre is 1000 mm, so the length is 3.2 m.","ordered");
ask("Two ruler readings","A segment on a plan runs from 12 mm to 87 mm on a ruler. The scale is ~1:200~. Give its drawing length in mm, real length in mm and real length in m.","sdRuler",[12,75,200,0],[75,15000,15],
  "The left endpoint is not at zero.","Subtract the readings to obtain 75 mm. Multiply by 200 to obtain 15000 mm.","This represents 15 m.","ordered");
ask("A short cycle ride","A straight road on a map is 7 cm long. One centimetre represents 350 m. Give the actual length in metres, then kilometres.","s7RouteKey",[7,0,350,0],[2450,2.45],
  "Start in metres.","Multiply by seven to get 2450 m.","There are 1000 m in one kilometre, giving 2.45 km.","ordered");
ask("A turn at the bridge","A map route goes 4.5 cm east and 3 cm north. One centimetre represents 80 m. Give the actual lengths of the two legs in metres, then the whole walk in metres.","s7RouteKey",[4.5,3,80,0],[360,240,600],
  "The walk follows the corner.","The east leg is ~4.5\\times80=360~ m and the north leg is 240 m.","Add them to get a 600 m walk.","ordered");
ask("From a ratio to a key","A town map has scale ~1:25000~. Give the metres per map centimetre, then the metres and kilometres for a line of 9.2 cm.","s7RouteKey",[9.2,0,250,0],[250,2300,2.3],
  "Convert 25000 cm into metres.","Each centimetre represents 250 m. A line of 9.2 cm represents 2300 m.","The distance is 2.3 km.","ordered");
ask("Walk there and back","A trail runs 6 cm east then 2 cm north on a map of scale ~1:50000~. Give the km per map cm, the one-way distance and the return trip distance in km along the same trail.","s7RouteKey",[6,2,500,0],[.5,4,8],
  "The return trip includes both outward and homeward legs.","One map centimetre represents 500 m or 0.5 km. Eight centimetres represent 4 km.","Walking back doubles the distance to 8 km.","ordered");

section("From ground to drawing",reader,9,[17,19,23,25],"Reverse a map key, calculate drawing lengths and decide how far a route fits on the page.",
  ["Plan a walk","A map at ~1:20000~ shows 200 m in 1 cm. For a 1.5 km route use ~1500\\div200=7.5~ cm. Check by multiplying 7.5 by 200 to recover the distance in metres."]);
ask("The station road","One centimetre on a map represents 60 m. A road is 540 m long. Give its map length in cm and mm.","s7RouteKey",[9,0,60,0],[9,90],
  "How many groups of 60 m are in 540 m?","There are nine groups, so the map distance is 9 cm.","Multiply by ten to give 90 mm.","ordered");
ask("Inside a gym","A real wall is 18 m long. At ~1:300~ give the real length in centimetres, then its drawing length in cm and mm.","sdRuler",[0,60,300,0],[1800,6,60],
  "Convert 18 m into centimetres first.","The wall measures 1800 cm. Divide by 300 to get 6 cm.","That is 60 mm on the plan.","ordered");
ask("Trail to the lake","The lake is 3.6 km along a road. The map scale is ~1:40000~. Give metres per cm, then the route length on the map in cm and mm.","s7RouteKey",[9,0,400,0],[400,9,90],
  "Change 3.6 km to 3600 m.","One map centimetre is 400 m. Divide 3600 by 400 for 9 cm.","The distance on the drawing is 90 mm.","ordered");
ask("Drawing a seat","A bench is 1.5 m wide and 60 cm deep. Give the planned width and depth in centimetres for a plan of scale ~1:30~.","s7DeskSpace",[300,300,150,60,30,0],[5,2],
  "Use 150 cm and 60 cm as the real lengths.","Divide both measurements by 30.","The plan rectangle measures 5 cm across and 2 cm down.","ordered");
ask("Route in two pieces","At 120 m per cm, represent 720 m east followed by 300 m north. Give the map lengths of both legs and the full route in cm.","s7RouteKey",[6,2.5,120,0],[6,2.5,8.5],
  "Use the same divisor on both lengths.","The map lengths are ~720\\div120=6~ cm and ~300\\div120=2.5~ cm.","Together the legs measure 8.5 cm on the map.","ordered");
ask("A long journey","A region map has scale ~1:300000~. Give kilometres per cm, then the map lengths in cm for 27 km and 46.5 km.","s7RouteKey",[15.5,0,3000,0],[3,9,15.5],
  "There are 100000 cm in a kilometre.","One centimetre stands for 3 km. Divide each distance by three.","The map lengths are 9 cm and 15.5 cm.","ordered");
ask("A missing leg","At 250 m per map cm a two-leg route is 3 km in all. Its first leg is 7.2 cm. Give the total map length, the remaining map length in cm and the remaining ground distance in m.","s7RouteKey",[7.2,4.8,250,0],[12,4.8,1200],
  "Find the whole route on the map first.","The total is ~3000\\div250=12~ cm. The second leg is ~12-7.2=4.8~ cm.","This represents 1200 m on the ground.","ordered");
ask("Keep within the page","A map uses 1 cm for 150 m. The available straight space is 18 cm. Give the maximum distance shown in metres and km and the additional cm needed for a straight 3 km road.","s7RouteKey",[18,0,150,0],[2700,2.7,2],
  "Compare needed and available lengths in the same units.","Eighteen centimetres stand for 2700 m or 2.7 km.","The road needs 20 cm, so the space is short by 2 cm.","ordered");
ask("Two possible plans","A hall is 24 m long. Give the length on a ~1:100~ plan and on a ~1:200~ plan in cm, then the spare space on a 16 cm page using the plan that fits.","s7PlanScale",[12,24,16,0],[24,12,4],
  "A larger scale denominator shrinks the drawing.","The real length is 2400 cm. The two drawings measure 24 cm and 12 cm.","Only the second fits. Four centimetres remain.","ordered");

section("Will it fit?",reader,10,[26,28,30,34,35],"Read a plan from above. Test both side lengths, allowing a quarter turn when permitted.",
  ["Turn the shelf","A gap is 80 cm across and 120 cm deep. A shelf is 110 cm by 70 cm. It overhangs the width at first. After a quarter turn the shelf measures 70 by 110 cm, leaving 10 cm spare in each direction."]);
ask("A bedroom plan","A room is 4.5 m across and 3 m deep. At ~1:50~ give the two drawing lengths in cm and the perimeter of the drawing in cm.","s7DeskSpace",[450,300,200,90,50,0],[9,6,30],
  "Write the real lengths as 450 and 300 cm.","The planned lengths are 9 cm and 6 cm.","Twice their sum gives a perimeter of 30 cm.","ordered");
ask("Worktable dimensions","A table is 160 cm across and 80 cm deep. Give its plan dimensions in cm at ~1:20~, then at ~1:40~, width first each time.","s7DeskSpace",[360,300,160,80,20,0],[8,4,4,2],
  "Use the same denominator on each pair.","At the first scale divide both lengths by 20 for 8 cm and 4 cm.","The denominator doubles, so the drawing lengths halve to 4 cm and 2 cm.","ordered");
ask("Turn the bookcase","An alcove is 120 cm across and 190 cm deep. A bookcase is 180 cm across and 60 cm deep. Give the original width overhang, then the spare width and spare depth after a quarter turn, in cm.","s7DeskSpace",[120,190,180,60,50,0],[60,60,10],
  "A quarter turn exchanges width and depth.","The original overhang is ~180-120=60~ cm. The turned item is 60 by 180 cm.","The gaps are 60 cm across and 10 cm down.","ordered");
ask("Place a mat","A mat is 2.4 m by 1.6 m and a room is 4 m by 3 m. Align their longer sides. Give the spare width and depth in real centimetres and then both gaps on a ~1:40~ drawing in cm.","s7DeskSpace",[400,300,240,160,40,0],[160,140,4,3.5],
  "Subtract the two pairs of real lengths first.","The spare lengths are 160 and 140 cm.","Divide by 40 to obtain 4 cm and 3.5 cm on the drawing.","ordered");
ask("Walking space","A 300 cm wide room contains a centred 180 cm wide desk. At scale ~1:30~ give the total spare width in real cm, the real gap on each side and the gap on each side of the plan in cm.","s7DeskSpace",[300,240,180,70,30,0],[120,60,2],
  "The model places the desk at one edge. Split the full gap equally to centre it.","The full spare width is 120 cm, leaving 60 cm on each side.","At the chosen scale 60 cm is drawn as 2 cm.","ordered");
ask("Count benches","A wall is 7.5 m long. Benches are 140 cm wide. No gaps are needed between benches. Give the greatest number that fit, the unused real length in cm and this unused length in cm on a ~1:50~ plan.","s7DeskSpace",[750,300,140,50,50,0],[5,50,1],
  "Use only whole benches.","Five benches occupy 700 cm. Six would need 840 cm.","The remaining 50 cm occupy 1 cm on the drawing.","ordered");
ask("A drawing with a border","A rectangular plan has 16 cm by 12 cm of usable space inside its border. At ~1:50~ give the largest room width and depth it can show in metres, then the remaining drawing width in cm for a 6.5 m wide room.","s7DeskSpace",[800,600,200,120,50,0],[8,6,3],
  "Use the dimensions inside the border.","The usable space represents 800 by 600 cm or 8 by 6 m.","A width of 650 cm uses 13 cm. The plan has 3 cm left across.","ordered");
ask("Two walls from a plan","A rectangular classroom measures 9 cm by 6.5 cm on a plan at ~1:100~. Give the actual lengths in metres, then the distance around its four walls in metres.","sdRoom",[90,65,100,0],[9,6.5,31],
  "A scale of one to one hundred means a metre per centimetre.","The sides measure 9 m and 6.5 m.","The perimeter is ~2(9+6.5)=31~ m.","ordered");
ask("Where will a cupboard fit?","A gap is 150 cm by 100 cm. A cupboard is 160 cm by 90 cm. Keeping sides parallel to the room, give the width overhang at first, then the depth overhang after a quarter turn, in cm.","s7DeskSpace",[150,100,160,90,50,0],[10,60],
  "Test each arrangement separately.","At first the width exceeds 150 cm by 10 cm.","After turning, the 160 cm side exceeds the depth by 60 cm. Neither arrangement fits.","ordered");
ask("Preserve a doorway","A 5 m wall includes an 80 cm doorway at one end. A cabinet takes 2.7 m at the other end. Give the free length between them in cm, then the plan lengths of the doorway, cabinet and gap at ~1:50~ in cm.","s7DeskSpace",[500,300,270,60,50,0],[150,1.6,5.4,3],
  "Remove both occupied lengths from 500 cm.","There are ~500-80-270=150~ cm free.","Divide each part by 50. The drawing lengths are 1.6, 5.4 and 3 cm, adding to 10 cm.","ordered");

section("Compare two scales",reader,7,[36,38,40],"Fix the real length while changing the drawing scale, then repeat with a fixed drawing length.",
  ["The same road twice","At ~1:10000~, a 600 m road is 6 cm long on paper. At ~1:30000~, it is 2 cm long. The denominator is three times as large and the drawing length is a third of the first length."]);
ask("A larger picture","Map A has scale ~1:5000~ and B has scale ~1:20000~. Choose every true comparison.","s7RouteKey",[4,0,50,0],"A shows 50 m in 1 cm|B shows 200 m in 1 cm|A draws the same path four times as long as B",
  "Compare the metres per centimetre.","On A each centimetre represents 50 m, and on B it represents 200 m.","For a fixed real route, A needs four times as many centimetres.",
  ["A shows 50 m in 1 cm","B shows 200 m in 1 cm","B draws the same path four times as long as A","A draws the same path four times as long as B"]);
ask("An enlarged photocopy","A floor plan at ~1:100~ is copied at 200% of its original lengths. Select all true statements.","pmPrint",[6,4,200],"A 6 cm wall line becomes 12 cm|The real room stays the same size|The new scale is 1 to 50",
  "The copier acts on the drawing.","A 6 cm line becomes 12 cm. It still represents 600 real centimetres.","The ratio ~12:600~ simplifies to ~1:50~.",
  ["A 6 cm wall line becomes 12 cm","The real room stays the same size","The new scale is 1 to 200","The new scale is 1 to 50"]);
ask("Keep the map length","A line measures 5.5 cm on each of two maps with scales ~1:10000~ and ~1:40000~. Give both ground lengths and their difference in metres.","s7RouteKey",[5.5,0,100,0],[550,2200,1650],
  "The drawing lengths are equal but the keys differ.","Each centimetre stands for 100 m on the first map and 400 m on the second.","The lengths are 550 m and 2200 m. The second exceeds the first by 1650 m.","ordered");
ask("Keep the journey","A trail is 4.8 km long. Map A shows 300 m per cm and B shows 800 m per cm. Give the two drawing lengths and the difference between them in cm.","s7RouteKey",[16,0,300,0],[16,6,10],
  "Use 4800 m for both calculations.","Divide by 300 to get 16 cm. Divide by 800 to get 6 cm.","The same journey is 10 cm longer on A.","ordered");
ask("Copy at half size","A map at ~1:6000~ shows a road 14 cm long. A copy halves all lengths. Give the real road length in m, its new drawing length in cm and the new scale denominator.","pmPrint",[14,10,50],[840,7,12000],
  "A real road keeps the same length after printing.","The 14 cm represent 840 m. On the copy the length is 7 cm.","The new ratio is ~7:84000=1:12000~.","ordered");

section("Find the missing key",reader,9,[41,42,44,47,49],"Choose a reference measurement, recover the scale and check your prediction on another wall.",
  ["Recover and check","A 9 m wall is 6 cm on a plan. One centimetre represents 1.5 m, giving ~1:150~. A second wall drawn as 4 cm should measure 6 m. If it does not, recheck endpoints, units and whether the print was stretched."]);
ask("Choose a reference","A school plan has lost its key. Select every useful action to recover and test a scale for the plan.","s7PlanScale",[5,10,3,0],"Measure the same wall on paper and in school|Convert the two lengths to matching units|Check the scale on another measured wall",
  "The two measurements must describe the same endpoints.","Use a known length to find the factor after converting units.","Another measured wall can expose a mistake. Comparing two unknown plan lengths alone cannot give real metres.",
  ["Measure the same wall on paper and in school","Use the number of classrooms alone","Convert the two lengths to matching units","Check the scale on another measured wall"]);
ask("Hall and office","A hall 21 m long is 7 cm on the plan. Give the real metres per cm, the denominator of the plan scale and the real length in metres of an office shown as 4 cm.","s7PlanScale",[7,21,4,0],[3,300,12],
  "Start from the known wall.","One centimetre represents 3 m or 300 cm, so the scale is ~1:300~.","Four centimetres represent 12 m.","ordered");
ask("Match a card to 1 to 250","Select all pairs of drawing and real lengths that fit the scale ~1:250~.","s7PlanScale",[4,10,6,0],"2 cm and 5 m|8 cm and 20 m|12 cm and 30 m",
  "The rate is 2.5 m per map centimetre.","Multiply the drawing lengths by 2.5 to check the metres.","For 2, 8 and 12 cm this gives 5, 20 and 30 m. Four centimetres would represent 10 m.",
  ["2 cm and 5 m","4 cm and 1 m","8 cm and 20 m","12 cm and 30 m"]);
ask("Choose the matching scales","One road measures 12 cm on the map and 600 m on the ground. Select every equivalent key.","s7RouteKey",[12,0,50,0],"1 cm represents 50 m|Scale 1 to 5000|2 cm represents 100 m",
  "Reduce the map length to 1 cm.","Divide 600 by 12 to get 50 m per cm. This is 5000 real centimetres per centimetre.","Two centimetres then give 100 m. A key of 1 to 50 would give just half a metre per cm.",
  ["1 cm represents 50 m","Scale 1 to 50","Scale 1 to 5000","2 cm represents 100 m"]);
ask("The missing classroom","The long side of a playground measures 16 cm on a plan and 64 m at school. A classroom is shown as 3 cm by 2 cm. Give the scale denominator and both real classroom lengths in metres.","s7PlanScale",[16,64,3,0],[400,12,8],
  "Work out the metres for one centimetre.","The key is 4 m per cm. That gives a denominator of 400.","The classroom measures 12 m by 8 m.","ordered");
ask("Look for inconsistency","A known 15 m wall measures 5 cm on a plan. A pupil claims that a second wall, drawn as 4 cm, represents 16 m. Select every valid check.","s7PlanScale",[5,15,4,0],"The first wall gives 3 m per cm|The second claim uses 4 m per cm|The first key predicts 12 m",
  "Compare the two metres-per-centimetre rates.","The first rate is ~15\\div5=3~. The second claim implies ~16\\div4=4~.","The first rate gives 12 m for the second wall. Check measurements before using a common scale.",
  ["The first wall gives 3 m per cm","The second claim uses 4 m per cm","The first key predicts 12 m","The two rates agree"]);
ask("A distorted print","A square courtyard appears as a rectangle measuring 6 cm by 5 cm on a plan. Its real sides all measure 30 m. Which statements are correct?","pmPrint",[6,5,100],"The long side implies 5 m per cm|The short side implies 6 m per cm|A single uniform scale cannot explain this print",
  "Compare two perpendicular lengths with the same real length.","The two rates are ~30\\div6=5~ and ~30\\div5=6~ metres per centimetre.","The rates differ. Even a uniform enlargement of the print would keep the unequal side lengths.",
  ["The long side implies 5 m per cm","The short side implies 6 m per cm","A single uniform scale cannot explain this print","Doubling both drawing lengths makes it square"]);
ask("Route to a gate","A 90 m path measures 6 cm on a map. A route to the gate measures 5 cm east and 9 cm north. Give the scale denominator, the whole walking distance in metres and the distance for the return walk including both journeys in metres.","s7RouteKey",[5,9,15,0],[1500,210,420],
  "First use the known path to set the key.","Each centimetre represents 15 m, so the scale is ~1:1500~.","The total of 14 cm gives 210 m. Going there and back covers 420 m.","ordered");
ask("Independent check","A 12 cm hall line stands for 30 m. A second wall measures 7 cm on the plan and 17 m in a site check. Give the predicted metres per cm, the predicted second length and the absolute discrepancy in m.","s7PlanScale",[12,30,7,0],[2.5,17.5,.5],
  "Use the first length only to predict the second.","One centimetre represents 2.5 m. The prediction is ~7\\times2.5=17.5~ m.","The measured length differs by 0.5 m. Check the endpoints and precision before drawing a conclusion.","ordered");

section("Exit check",reader,5,[50,51,52],"Convert a route, test a fit and restore a scale.");
ask("Exit · walk to the river","A map at ~1:15000~ shows 3.2 cm east and 4.8 cm north along a path. Give the total map length in cm, the metres per cm and the actual path length in km.","s7RouteKey",[3.2,4.8,150,0],[8,150,1.2],
  "Sum the two map distances.","The route measures 8 cm. The scale gives 150 m per cm.","The real distance is 1200 m or 1.2 km.","ordered");
ask("Exit · place a table","A room measures 3 m by 2 m. A table occupies 180 cm by 90 cm with the longer sides aligned. Give the table dimensions on a ~1:50~ drawing in cm, then the spare real width and depth in cm.","s7DeskSpace",[300,200,180,90,50,0],[3.6,1.8,120,110],
  "Find drawing sizes by division and real gaps by subtraction.","The drawing shows 3.6 cm by 1.8 cm.","Subtract 180 from 300 and 90 from 200 for gaps of 120 and 110 cm.","ordered");
ask("Exit · the lost label","A 24 m wall is 8 cm on a plan. Give the scale denominator, the real length in metres represented by 5 cm and the drawing length in cm for 33 m.","s7PlanScale",[8,24,5,0],[300,15,11],
  "A single centimetre represents three metres.","Three metres is 300 cm, giving a scale of ~1:300~. Five centimetres represent 15 m.","Divide 33 by three to obtain 11 cm.","ordered");

export const floorPlansDeck=assemble(lowerLessons[67],groups,cards,{model:"s7DeskSpace",seed:[120,190,180,60,50,0]},{
  hook:"A cupboard is too wide for a gap. Can a quarter turn make it fit? Can changing the scale of the drawing help?",
  objective:"Read and interpret a scale, convert between map and ground lengths, test a furniture layout and infer a missing key.",
  success:"I can label the units on each side, justify a scale with a known distance and check my answer against another measurement.",
  codes:"7Gp.01 · 7Gg.02 · 7Gp.03 · 7Gp.04 · 7Gp.05 · TWM.04",
  homework:"Sketch a room using a measured width and length. Choose a scale that fits your page and draw one item of furniture. Give a partner the width and your plan without the scale. Ask them to recover the scale and predict the other dimension. Compare with your measurements.",
  examples,notes:[
    ["Scale","At ~1:n~, every drawing length represents ~n~ times that length in the same unit."],
    ["Map to ground","Multiply the map length by the real distance for one map unit."],
    ["Ground to map","Divide a real distance by the distance represented by one map unit."],
    ["Real fit","Check both dimensions. After a quarter turn the width and depth exchange roles."],
    ["Missing key","Compare matching lengths, convert units and simplify the ratio in drawing to real order."],
    ["Check","Use an independent length and explain any difference using evidence."]
  ]
});
