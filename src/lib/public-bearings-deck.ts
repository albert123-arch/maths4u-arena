import {assemble,course} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";
import type {BearingsModel} from "./public-bearings-tools";

const {groups,cards,examples,section,ask}=lessonCards<BearingsModel>();
const reader="geometry-scale-and-bearings";

section("Start at the north line",reader,7,[1,2,3],"Face north at the named starting point. Give each bearing in three figures.",
  ["A small turn","A ranger faces north and turns 8° clockwise towards the east. The ray has bearing 008°. A turn of 8° to the west would give 360° − 8° = 352°. Draw the two rays and check which side of north each one occupies."]);
ask("A path through the reeds","A path heads 7° east of north. Enter its three-figure bearing.",
  "brTurn",[0,7,1,0],"007","Stand at the start. East is to the right of north.","Measure clockwise from north. The required angle is 7°.","Use two leading zeros to write the bearing as 007°.","bearing");
ask("Left of north","A lookout faces north. A lighthouse lies 24° to the west of this direction. What is the bearing of the lighthouse from the lookout?",
  "brTurn",[0,24,0,0],"336","The small marked angle runs anticlockwise.","A clockwise turn reaches the lighthouse 24° before a complete revolution.","Take 360° − 24° = 336°. The direction lies between west and north.","bearing");
ask("Two perpendicular paths","From the well one trail runs east and another runs south. Give their bearings in that order.",
  "brTurn",[1,90,1,0],["090","180"],"Each quarter turn adds 90°.","East is one clockwise quarter turn from north, so the first bearing is 090°.","South is another quarter turn on, giving 180°. Record 090°, then 180°.","bearing");

section("Use a reference direction",reader,7,[4,6,7],"Measure from a convenient axis, then convert to a clockwise bearing from north.",
  ["A route south of west","Due west has bearing 270°. To point 16° south of west, turn anticlockwise towards 180°. The required bearing is 270° − 16° = 254°."]);
ask("The rowing lane","A boat moves 32° south of east. Sketch the lane from the pier and find its bearing.",
  "brTurn",[1,32,1,0],"122","Mark due east first. Decide which way leads towards south.","East is 090°. Turning towards south increases the bearing.","Add 32° to 90° to get 122°. The ray is in the south-east quadrant.","bearing");
ask("Jetty · the red buoy","From a jetty a red buoy is 28° north of east. Find the bearing of the buoy from the jetty.",
  "brTurn",[1,28,0,0],"062","Your answer should be smaller than 090°.","Moving from east towards north decreases the clockwise angle.","90° − 28° = 62°. The bearing is 062°.","bearing");
ask("Jetty · the green buoy","A green buoy is 41° east of south from the jetty. Give the bearing of the green buoy from the jetty.",
  "brTurn",[2,41,0,0],"139","Start at 180°. Move towards east.","East of south puts the ray between 090° and 180°.","The clockwise bearing is 180° − 41° = 139°.","bearing");
ask("Jetty · the channel","The red and green buoys are on bearings 062° and 139° from one jetty. Find the smaller angle between the two sight lines, in degrees.",
  "brTurn",[1,49,1,0],77,"Both bearings share the same north line.","Their clockwise separation is 139° − 62° = 77°.","The other turn is 360° − 77° = 283°. The smaller angle is 77°.");

section("Transfer north to the other end",reader,6,[8,9],"Sketch parallel north lines. Reverse the direction of travel by exactly half a turn.",
  ["Go back along the same road","The bearing of B from A is 286°. To find A from B, start at B and draw a fresh north line parallel to the first. The ray points the opposite way. Subtract 180° from 286° to obtain 106°."]);
ask("From hut to spring","The bearing of a spring from a hut is 058°. A walker returns along the same path. What is the bearing of the hut from the spring?",
  "brReturn",[58,0,0],"238","The starting point is now the spring.","A reverse direction differs by 180°. The outward ray points north-east.","58° + 180° = 238°. This lies in the south-west quadrant.","bearing");
ask("Choose the right starting point","From a ridge the bearing of a garage is 314°. A driver at the garage needs to reach the ridge. What bearing should the driver follow?",
  "brReturn",[314,0,1],"134","Use the ridge as the start of the given direction, then swap the ends.","The given ray points north-west. The required ray points south-east.","314° − 180° = 134°. Adding 180° back gives the original 314°.","bearing");

section("Map the lake trails",reader,13,[10,11,12,14],"Draw a 1 cm grid, with north up and 0.5 km per square. At the start of each trail, mark a north line before measuring.",
  ["Set up the map","Label points by counting squares east, then north from the bottom left. Put A at (1, 1), E at (5, 1), D at (9, 1), B at (5, 5) and C at (9, 5). For example, E to D is four squares east. Its bearing is 090° and its length is 4 × 0.5 = 2 km."]);
ask("Lake trails · A to B","On the square grid B is four squares east and four squares north of A. Draw AB. What is the bearing of B from A?",
  "brMap",[1,2,0,0],"045","A diagonal cuts a right angle in half.","The east and north movements are equal. AB is halfway between north and east.","90° ÷ 2 = 45°. Record 045°.","bearing");
ask("Lake trails · B to D","D lies four squares east and four squares south of B. Find the bearing of D from B and then the bearing of B from D.",
  "brMap",[2,4,1,0],["135","315"],"The first path heads south-east.","The diagonal makes 45° with east. Add 45° to 90° to get 135°.","The reverse bearing is 135° + 180° = 315°. The two directions are 135° and 315°.","bearing");
ask("Lake trails · a long diagonal","From C, station A is eight squares west and four squares south. Draw and measure the direction. A survey check places the ray 63° west of south to the nearest degree. Use that reading to give the bearing of A from C.",
  "brMap",[3,1,0,0],"243","Start the extra turn from due south.","The ray lies between 180° and 270°. The 63° turn from south to west is clockwise.","180° + 63° = 243°. This should agree with your protractor to within about a degree.","bearing");
ask("Lake trails · follow the edges","A patrol walks from C south to D, west to E and north to B. Each leg is four squares on a 1 cm grid at 1 : 50 000. Find the total distance in kilometres.",
  "brMap",[3,4,1,0],6,"Measure the route along its three legs.","Each square represents 50 000 cm = 500 m = 0.5 km. The patrol walks 12 squares.","12 × 0.5 = 6 km. The direct line from C to B would be shorter.");
ask("Lake trails · cross north","A guide walks from D due north to C and then due west to B. Give the bearing for each leg in order, starting a new north line at C.",
  "brMap",[4,3,1,0],["000","270"],"Use 000° for north. A bearing describes a direction, not the amount turned since the last leg.","At D the first ray is already pointing north. Its bearing is 000°.","At C a clockwise turn through three right angles points west. The second bearing is 270°.","bearing");

section("Join two boats",reader,10,[15,16,17],"Plot two journeys from one harbour, then determine the direction between the boats.",
  ["Angles at the boats","Two boats sail equal distances from O on bearings 020° and 080°. The angle at O is 60°. The two base angles are each (180° − 60°) ÷ 2 = 60°. At the first boat the direction back to O is 200°. Turn anticlockwise 60° from it to face the second boat on 140°."]);
ask("Two boats · the departure angle","A and B each sail 6 km from O. A follows 030° and B follows 110°. Use 1 cm for 1 km and draw both journeys. Find the smaller angle AOB in degrees.",
  "brJoin",[30,6,110,6,0],80,"Both turns are measured clockwise at O.","Mark off 6 cm along each direction. The second ray is clockwise from the first.","The angle between the two rays is 110° − 30° = 80°.");
ask("Two boats · the interior angle","OA and OB each measure 6 km. Their bearings from O are 030° and 110°. Join AB. What is the size of angle OAB in degrees?",
  "brJoin",[30,6,110,6,1],50,"Locate the equal sides and hence the equal angles.","The angle at O is 80°. Triangle OAB is isosceles, leaving 180° − 80° = 100° at A and B together.","Each base angle is 100° ÷ 2 = 50°.");
ask("Two boats · send the launch","From O, two boats A and B are each 6 km away on bearings 030° and 110°. A launch travels straight from A to B. Find its bearing and then its return bearing.",
  "brJoin",[30,6,110,6,1],["160","340"],"Draw north at A. The bearing from A back to O is 210°.","The angle at O is 80°, so the equal base angles are 50°. B lies to the east of A. Turn 50° anticlockwise from AO.","The launch follows 210° − 50° = 160°. To return from B use 160° + 180° = 340°.","bearing");

section("Join two survey points",reader,6,[18,19],"Check a ruler measurement with Pythagoras and distinguish a local angle from a bearing.",
  ["A perpendicular pair","From a base, one marker lies 6 km east and another 8 km north. Their distances form the perpendicular sides of a triangle. The separation is ~\\sqrt{6^2+8^2}=10~ km. From the eastern point the other is to the north-west."]);
ask("Survey · direct distance","A is 4 km due east of O. B is 3 km due north of O. Make a scale drawing with 2 cm representing 1 km. Give the length of AB on paper in cm, then the actual distance in km.",
  "brJoin",[90,4,0,3,0],[10,5],"Draw 8 cm east and 6 cm north from the same point.","The paper distance is ~\\sqrt{8^2+6^2}=10~ cm.","Each 2 cm stands for 1 km, so AB is 10 ÷ 2 = 5 km.","ordered");
ask("Survey · a protractor reading","A is 4 km east of O and B is 3 km north of O. On the diagram, AB is 53° west of the north line at A to the nearest degree. Give the three-figure bearing of B from A.",
  "brJoin",[90,4,0,3,1],"307","The 53° reading runs the short way round.","From A, reaching B requires movement west and north. The clockwise turn exceeds 270°.","Subtract the small angle from a full turn to obtain 360° − 53° = 307°.","bearing");

section("Correct a navigation log",reader,4,[20],"Use a diagram to decide which turn crosses the north line.",
  ["Two different turns","From 350° to 025°, the clockwise turn is 10° to north and another 25°, totalling 35°. The long turn the other way measures 325°. Neither turn is the final bearing, which is 025°."]);
ask("A turn across zero","A kayak is heading on 342°. It turns 39° clockwise and continues on a straight course. Give the new bearing, followed by the bearing back along this last straight section.",
  "brTurn",[0,18,0,0],["021","201"],"Work out how much of the turn is left after reaching north.","From 342° it takes 18° to reach north. The remaining 39° − 18° = 21° gives a bearing of 021°.","The opposite direction has bearing 21° + 180° = 201°.","bearing");

section("Independent check",reader,7,[21,22,23],"Check the start point, three-digit notation and the angle across north.");
ask("Exit · west of south","A cyclist heads 12° west of south. Find the three-figure bearing.",
  "brTurn",[2,12,1,0],"192","Face south first.","A turn from south towards west is clockwise.","180° + 12° = 192°.","bearing");
ask("Exit · the way home","A ferry sails from a harbour to an island on 264°. Give the bearing of the harbour from the island.",
  "brReturn",[264,0,0],"084","Subtract a half turn from a bearing above 180°.","The homeward heading is 264° − 180° = 84°.","Write the three figures 084° to show a direction just north of east.","bearing");
ask("Exit · between two signals","Signals A and B lie on bearings 328° and 046° from one receiver. Find the smaller angle between the signals in degrees.",
  "brJoin",[328,4,46,5,0],78,"Find the two parts on either side of north.","The first ray is 360° − 328° = 32° west of north. The second is 46° east of north.","The smaller angle is 32° + 46° = 78°. The other angle is 282°.");

export const bearingsDeck=assemble(course[84],groups,cards,{model:"brTurn",seed:[0,8,0,1]},{
  hook:"Two observers call out different bearings for the same path. Could both be right?",
  objective:"Measure and draw three-figure bearings, reverse a route and use a scale map to connect destinations.",
  success:"I can mark north at the correct endpoint, justify the clockwise turn and check a return bearing.",
  codes:"C4.3 / E4.3 · C4.2 / E4.2 · C6.1 / E6.1",
  homework:"Draw two tracks of 5 km from O on bearings 315° and 045°, using 1 cm per km. Mark the endpoints P and Q in that order. Find both bearings along PQ and measure its length to the nearest millimetre on paper.",
  examples,notes:[
    ["Where to stand","For the bearing of B from A, stand at A. Draw a north line through A and measure clockwise to AB."],
    ["Three figures","Use 000° for north, 090° for east, 180° for south and 270° for west. Write leading zeros for angles below 100°."],
    ["Direction home","From 000° to 179° add 180°. From 180° to 359° subtract 180°. Always check against the opposite quadrant."],
    ["Measuring","Use your paper diagram for ruler and protractor readings. The interactive map uses the marked scale. Its size on screen varies."],
    ["Between points","Do not subtract bearings at different starting points. Draw parallel north lines and use the triangle angles to transfer the direction."]
  ]
});
