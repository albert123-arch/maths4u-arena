import {assemble,type Model} from "./public-lesson";
import {lowerLessons} from "./public-lower-lessons";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<Model>();
const reader="lower-0862-s9-bearings-construction";

const sight="s9Signal",flight="s9Flight",turn="s8WaypointTurn",map="sdCompass",trail="brMap";
const rays=(a:number,b:number,size:number,km:number)=>[a,b,size,km,0,0];
const bay=rays(45,315,8,2);
section("Send a position",reader,14,[1,2,4,5,6],
  "Draw north at the starting point. Measure clockwise from north and write three digits, including any leading zeros. A distance gives a circle of possibilities. A bearing gives a ray. Two forward rays can give a unique fix.",
  ["Locate a buoy","A buoy lies 4 km from a pier on 060°. At 1 cm for 2 km, draw north at the pier, measure 60° clockwise and mark the buoy 2 cm along the ray. From the buoy the pier bears 240°."]);
ask("East of north","A lookout faces north and turns 18° clockwise. Write the three-digit bearing.", "brTurn",[0,18,1,0],"018",
  "Use north as zero.","The clockwise angle is 18°.","Pad the angle with a leading zero to write 018°.","bearing");
ask("West of north","A rescue boat heads 32° west of north. Write its bearing.","brTurn",[0,32,0,0],"328",
  "West is anticlockwise from north here.","The clockwise turn is 360° − 32°.","Write 328°.","bearing");
ask("From the mast","A mast bears 264° from a hut. Give the bearing of the hut from the mast.","brReturn",[264,0,1],"084",
  "Reverse the direction by half a turn.","Subtract 180° from 264° to get 84°.","The three-digit bearing is 084°.","bearing");
ask("One radio report","A signal is on bearing 045° from A. Without a distance, what set of possible locations does this give?",sight,bay,"A ray from A",
  "Imagine walking different distances on the same bearing.","The angle fixes the direction but allows every positive distance.","This gives a ray in front of A.",["A circle around A","A ray from A","One point"]);
ask("Add the second report","B is 8 cm east of A on a chart. A signal bears 045° from A and 315° from B. Draw both rays. How many centimetres east of A is the fix?",sight,bay,4,
  "Use two equal 45° angles at the base.","The rays form a symmetric triangle above AB.","The point lies over the midpoint, 8 ÷ 2 = 4 cm east of A.");
ask("Send the range","On the same chart the fix is 4 cm east and 4 cm north of A. Each centimetre is 2 km. Find the straight distance from A to the nearest 0.1 km.",sight,bay,"11.3",
  "Use your scale drawing or the two perpendicular components.","Both components are 8 km. The range is ~\\sqrt{8^2+8^2}=\\sqrt{128}~ km.","This is about 11.31 km or 11.3 km to one decimal place.","precision");
section("Construct a route",reader,11,[7,8,9,10,11],
  "Choose a scale and mark each leg from its own starting point. Draw parallel north lines. A right turn adds to the previous heading, while a left turn subtracts. Reduce to a bearing between 000° and 359°.",
  ["A turn past north","Approach a junction on 335° and turn right 50°. The new direction is 385° − 360° = 025°. To retrace this final leg use 205°."]);
ask("Draw the first leg","On a 1 : 25 000 map, walk 1.5 km on bearing 070°. What line length should you draw in cm?",map,[70,40,25000,0],6,
  "Find the distance represented by 1 cm.","One centimetre represents 250 m, and 1.5 km = 1500 m.","Draw 1500 ÷ 250 = 6 cm at 070°.");
ask("Turn at the oak","Approach an oak on 070° and turn right through 110°. Give the new bearing.",turn,[70,110,1,0],"180",
  "Turn from the forward direction.","Add 110° to 70°.","The walk continues due south on 180°.","bearing");
ask("Reverse the last leg","From the oak a hiker walks due south to a gate. What is the bearing of the oak from the gate?","brReturn",[180,0,1],"000",
  "Face back along the final leg.","Due north is the reverse of due south.","Use 000° for north.","bearing");
ask("Draw a shortcut","A walker travels 3 km east and 4 km north. Draw at 1 cm per km. How many kilometres long is the direct path back?","brJoin",[270,3,0,4,0],5,
  "In the lab, O is the corner. The start is west of O and the finish north of O.","The shortcut joins the ends of perpendicular sides of lengths 3 and 4.","Its length is ~\\sqrt{9+16}=5~ km.");
ask("Return to camp","From camp a route ends 3 km east and 4 km north. Use a scale drawing to give the bearing back to camp to the nearest degree.","brJoin",[0,4,270,3,0],"217",
  "Stand at the finish and measure clockwise from north.","The line is about 37° west of south. In the model O is the corner, A the finish and B the camp.","Add 180° and 37° to get 217°.","bearing");

section("Read the flight chart",reader,12,[12,13,14,15,16],
  "Use the marked scale bar, never your screen size. Divide its distance by its length to find a rate. Convert all drawing lengths to one unit first.",
  ["An atlas strip","A 6 cm bar stands for 480 km. The rate is 80 km per cm. An 85 mm route is 8.5 cm and represents 8.5 × 80 = 680 km."]);
ask("Calibrate the map","A scale bar 4 cm long represents 300 km. How many kilometres does 1 cm represent?",flight,[4,300,10,0],75,
  "Compare with a quarter of the bar.","Divide the full distance into four equal lengths.","Each centimetre represents 300 ÷ 4 = 75 km.");
ask("First flight","On a map with 4 cm representing 300 km, an air route measures 72 mm. Give its length in km.",flight,[4,300,72,0],540,
  "First convert 72 mm to cm.","At 75 km per cm the line is 7.2 cm long.","Its length is 7.2 × 75 = 540 km.");
ask("Second flight","On that scale of 300 km per 4 cm, find the map length in mm for a 675 km flight.",flight,[4,300,40,0],90,
  "Find how many copies of the bar you need.","The flight is 675 ÷ 300 = 2.25 bars.","Each bar is 40 mm. Draw 2.25 × 40 = 90 mm.");
ask("Compare two charts","A 65 mm line on a chart where 5 cm represents 600 km is compared with a 540 km flight. How much longer is the first route in km?",flight,[5,600,65,0],240,
  "Use the new scale for the first route.","Its length is 6.5 × 120 = 780 km.","Subtract 540 to get a difference of 240 km.");
ask("A connection","Two legs on a chart measure 4.8 cm and 7.6 cm. The 8 cm bar represents 1000 km. Find the total flight distance in km.",flight,[8,1000,124,0],1550,
  "Use the sum of both legs, not the straight separation.","The route is 12.4 cm and each centimetre represents 125 km.","The distance flown is 12.4 × 125 = 1550 km.");
section("Triangulate and design",reader,16,[17,18,19,21,22,23,24],
  "B lies due east of A in the signal lab. Draw two bearings from their named stations and use only the forward rays. For the town grid one interval is 0.5 km. Prove your route by giving enough information for someone else to reconstruct it.",
  ["Justify a location","With B 3 km east of A, the rays 045° from A and 000° from B meet 3 km north of B. This point is equally far east and north of A and lies directly ahead of B. Both observations agree."]);
const coast=rays(0,315,6,3);
ask("A coastal fix","B is 6 cm east of A. A craft bears 000° from A and 315° from B. How far north of A in cm is it on the chart?",sight,coast,6,
  "The craft is due north of A.","The ray from B goes northwest at 45°, so the north and west changes are equal.","It goes 6 cm west and 6 cm north.");
ask("Distance from B","The craft is 6 cm west and 6 cm north of B. At 3 km per cm find its range from B to the nearest km.",sight,coast,25,
  "Find the diagonal distance before rounding.","The components are 18 km each, giving a distance of ~18\\sqrt{2}~ km.","This is about 25.46 km, rounding to 25 km.");
ask("Find a southern point","B is 10 km east of A. A drone is on 135° from A and 225° from B. How many kilometres south of AB is it?",sight,rays(135,225,5,2),5,
  "Both rays face south with equal angles to the base.","The drone lies directly below the midpoint. The horizontal change from A is 5 km.","The vertical change equals the horizontal change, so it is 5 km south.");
ask("Reject an impossible fix","With B due east of A, a report gives 315° from A and 045° from B. Can the two forward rays meet?",sight,rays(315,45,6,2),"No",
  "Decide which side of each station the ray enters.","The first travels west of A, while the second travels east of B.","The rays move apart. Extending them backwards would break the bearings.",["Yes","No"]);
ask("An island clue","A shelter is exactly 3 km from a spring on an open plain. Without a bearing, what shape shows all possible sites?","s8LakeSurvey",[120,3,1,1],"Circle",
  "Keep the distance fixed while turning the ray.","Every possible site is 3 km from one fixed centre.","They form a circle centred on the spring.",["Circle","Straight line","Single point"]);
ask("Plot the shelter","The shelter is 3 km from the spring on 128°. Use a chart with 1 cm for 0.5 km. Give the drawing length in cm, then the bearing back in degrees as a number.","s8LakeSurvey",[128,6,0.5,0],[6,308],
  "Divide the distance by the scale and reverse the direction.","Draw 3 ÷ 0.5 = 6 cm along 128°.","The reverse direction is 128° + 180° = 308°.","ordered");
ask("Town landmark","On the town grid A is (1, 5), B (5, 1), C (9, 1), D (9, 5) and E (5, 5). The second coordinate counts down. Which station is due east of A and due south of B?",trail,[1,5,0,0],"E",
  "East keeps the second coordinate. South increases it.","The eastwards ray from A has second coordinate 5. The southwards ray from B has first coordinate 5.","They meet at (5, 5), station E.",["C","D","E"]);
ask("Write tourist directions","On the same grid go from A (1, 5) due east along Mill Road to E (5, 5), then north on Oak Road to B (5, 1). Each interval is 0.5 km. How many kilometres are walked?",trail,[5,2,1,0],4,
  "Check the route by reversing the two legs.","Travel four intervals on 090°, then four on 000°.","Both legs are 2 km long, giving 4 km in total.");
section("Exit check",reader,7,[25,26,27],"Read the scale, reverse a direction and justify a fix.");
ask("Exit · Use a scale","How many kilometres are represented by 54 mm when 3 cm represents 150 km?",flight,[3,150,54,0],270,
  "Compare 54 mm with 30 mm.","The route is 1.8 scale bars.","It represents 1.8 × 150 = 270 km.");
ask("Exit · Reverse","A ferry heads out on 191°. Give the three-digit bearing straight back.","brReturn",[191,0,0],"011",
  "Subtract half a turn.","191 − 180 = 11.","Write 011°.","bearing");
ask("Exit · Two sightings","B is 12 km due east of A. A light bears 045° from A and 000° from B. How far is the light from B in km?",sight,rays(45,0,4,3),12,
  "The light is directly north of B.","From A the 45° direction gives equal movements east and north.","It is 12 km east of A and therefore 12 km north of B.");
export const fix9Deck=assemble(lowerLessons[238],groups,cards,{model:sight,seed:bay},{
  hook:"A rescue team hears a signal. What second clue would pinpoint it?",
  objective:"Use three-digit bearings and scale drawings to locate points, estimate distances and describe routes.",
  success:"I can draw clockwise from the correct north line, interpret a scale bar and justify a location with two clues.",
  codes:"9Gp.01 · TWM.04",
  homework:"Design a town map with north, a scale bar and four named places. Give two clues for a hidden stop and two street directions including bearings and distances. Swap with a partner and verify where each route ends.",
  examples,notes:[
    ["Bearing","Measure clockwise from north at the starting point."],
    ["Return","Change the direction by 180° and use three digits."],
    ["Scale","Match the units on the drawing before scaling."],
    ["Signal","Intersect the forward rays from both stations."],
    ["Route","Measure each leg from the new starting point."]
  ]
});
