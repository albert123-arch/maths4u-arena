import {assemble,type Model} from "./public-lesson";
import {lowerLessons} from "./public-lower-lessons";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<Model>();
const reader="lower-0862-s8-angles-bearings";

const motion="lower-0862-s8-translations-reflections",distance="lower-0862-s8-area-distance";
const axis="brTurn",back="brReturn",map="s8LakeSurvey",turn="s8WaypointTurn",slide="s7SlideChain",mirror="s7AxisMirror";

section("Getting started · angles and lengths",reader,4,[1,2,4],
  "Identify the starting line, the direction of turn and the units. To measure along a grid line subtract the coordinates that change and take the positive distance.",
  ["Two ways round","A clockwise turn of 68° takes a ray to its destination. The other way round covers ~360°-68°=292°~. Both turns finish in the same direction."]);
ask("Read the inside angle","A ray starts pointing east and turns 34° clockwise. How many degrees short of south does it stop?",axis,[1,34,1,0],56,
  "East to south is a right angle.","The ray has covered 34° of the 90° turn.","The angle still needed is ~90-34=56~ degrees.");
ask("Find the reflex turn","A ray points 47° anticlockwise from north. Find the clockwise angle from north in degrees.",axis,[0,47,0,1],313,
  "The two turns complete one revolution.","A full turn is 360°.","The clockwise angle is ~360-47=313~ degrees.");
ask("Across the grid","On a centimetre grid a line joins ~(-3,2)~ to ~(5,2)~. Find its length in cm.","s7Aligned",[-3,5,2,0,1,0],8,
  "Both heights are the same.","There are three units to the vertical axis, then five more.","The length is ~5-(-3)=8~ cm.");
ask("Up a grid line","A map segment runs from ~(4,-2.5)~ to ~(4,3)~ on a grid of 1 cm squares. What is its length in cm?", "s7Aligned",[-2.5,3,4,1,1,0],"5.5",
  "Use the difference of the vertical coordinates.","The line crosses the horizontal axis.","The length is ~3-(-2.5)=5.5~ cm.");

section("Getting started · follow a point",motion,5,[5,8,10],
  "On this grid north is up and east is right. A translation moves every point by the same amounts. A reflection places a point the same distance on the opposite side of its mirror.",
  ["Locate a station","From ~(-2,1)~ move five squares east and four south. The new coordinates are ~(-2+5,1-4)=(3,-3)~. Reversing the move gives five west and four north."]);
ask("Slide the marker","Move a marker from ~(-4,1)~ to ~(-1,5)~ by a translation. Give the changes in x and y in order.",slide,[-4,1,3,4,0,0,1,0],[3,4],
  "Subtract the start from the finish.","The horizontal change is ~-1-(-4)=3~.","The vertical change is ~5-1=4~.","ordered");
ask("A new station","A station at ~(3,-2)~ moves 5 units west and 4 north. Give its new coordinates, x then y.",slide,[3,-2,-5,4,0,0,1,0],[-2,2],
  "West decreases x and north increases y.","The new x coordinate is ~3-5=-2~.","The new y coordinate is ~-2+4=2~.","ordered");
ask("Undo the slide","After moving 6 east and 3 south a point reaches ~(2,1)~. Find its starting coordinates, x then y.",slide,[-4,4,6,-3,0,0,1,0],[-4,4],
  "Reverse both movements.","Subtract six from 2 to find ~x=-4~.","Add three to 1 to find ~y=4~.","ordered");
ask("Mirror east and west","Reflect ~(-5,2)~ in the y-axis. Give the image coordinates, x then y.",mirror,[-5,2,1,0,1,0],[5,2],
  "The vertical mirror keeps the height unchanged.","Move from five units west of the y-axis to five units east.","The image is ~(5,2)~.","ordered");
ask("Mirror north and south","Reflect ~(3,4)~ in the x-axis. Give the image coordinates, x then y.",mirror,[3,4,0,0,1,0],[3,-4],
  "The mirror is horizontal.","Keep x equal to 3.","Change the sign of y, giving ~(3,-4)~.","ordered");
ask("A shared displacement","A triangle moves so that A goes from ~(1,3)~ to ~(5,1)~. Where does its vertex B at ~(5,3)~ go? Enter x then y.",slide,[1,3,4,-2,0,0,1,1],[9,1],
  "Each vertex moves by the same vector.","The change is four east and two south.","Apply it to B to obtain ~(5+4,3-2)=(9,1)~.","ordered");
ask("Which way is north?","The route from A to B goes four squares east and two north. Which compass region contains the return direction from B to A?",slide,[0,0,4,2,-4,-2,2,0],"South-west",
  "Reverse both components.","To undo the movement, travel four squares west and two south.","The return direction lies between south and west.",["North-west","North-east","South-west","South-east"]);

section("Read clockwise from north",reader,13,[12,14,17,21,24,26,28],
  "A bearing measures the clockwise angle from north at the start of a journey. Write three digits, including leading zeros. In the answer box enter the digits alone. Use 000° for north.",
  ["A direction just past east","Turn clockwise from north to east through 90°, then 16° towards south. The bearing is ~90°+16°=106°~. The angle from east is only part of the turn."]);
ask("Find the starting point","A question asks for the bearing of a well from a camp. Where must you draw the north line for the measurement?",back,[54,0,1],"At the camp",
  "Look for the word from.","The journey begins at the camp and ends at the well.","Place the north line at the camp and turn clockwise towards the well.",["At the well","At the camp","Halfway along the path"]);
ask("Choose the scale","A route points slightly east of north. A protractor reads 28° on one scale and 152° on the other. Give the three-figure bearing.",axis,[0,28,1,0],"028",
  "Estimate the quadrant before reading the instrument.","A direction between north and east gives an angle less than 90°.","The correct reading is 28°, written 028°.","bearing");
const direct=(title:string,prompt:string,seed:number[],answer:string,first:string)=>
  ask(title,prompt+" Enter the three-figure bearing.",axis,seed,answer,
    "Locate the named compass axis and trace a clockwise arc from north.",first,"Written with three digits the bearing is "+answer+"°.","bearing");
direct("Just east of north","A post is 6° east of north.",[0,6,1,1],"006","The clockwise angle is 6°. Two zeros are needed in front.");
direct("Above east","A boat heads 27° north of east.",[1,27,0,0],"063","Turn back 27° from east. The angle is ~90°-27°=63°~.");
direct("Below east","A footpath points 38° south of east.",[1,38,1,0],"128","Beyond east, add 38° to 90°.");
direct("Towards the south-east","A mast lies 32° east of south.",[2,32,0,0],"148","The ray is 32° short of 180°. Subtract to get 148°.");
direct("Beyond south","A ridge lies 14° west of south.",[2,14,1,0],"194","Turn through 180° and add 14°.");
direct("Below west","A vehicle heads 21° south of west.",[3,21,0,0],"249","Stop 21° before reaching west at 270°.");
direct("Above west","A track heads 33° north of west.",[3,33,1,0],"303","Pass west at 270° and continue another 33°.");
direct("West of north","A station lies 17° west of north.",[0,17,0,1],"343","The shorter turn is anticlockwise. Subtract 17° from 360°.");
direct("Halfway to south","A route goes exactly south-east.",[1,45,1,1],"135","Halfway from east to south adds 45° to 90°.");
direct("An exact axis","A walker travels due west.",[3,0,1,1],"270","Three clockwise quarter turns give ~3\\times90°=270°~.");
direct("Complete the circle","A path goes due north.",[0,0,1,0],"000","A full turn returns to the initial direction. Use zero for north.");
ask("Read a drawing instruction","Which instruction plots a ray with bearing 285°?",axis,[3,15,1,0],"15° north of west",
  "Compare with west at 270°.","A bearing of 285° is 15° beyond west clockwise.","This is 15° towards north.",["15° west of north","15° north of west","15° south of west"]);
ask("Plot a ray","On squared paper mark north through A. Plot a ray at 040° and mark B 6 cm along it. With 1 cm representing 2 km, give AB in km.",map,[40,6,2,0],12,
  "The bearing fixes direction. The scale converts length.","Measure 40° clockwise at A. The ray lies in the north-east quadrant.","Multiply the 6 cm by 2 km per cm to obtain 12 km.");
ask("Set a map distance","A beacon lies 12 km from the pier on a bearing of 215°. A map uses 1 cm for 1.5 km. How many cm along the ray should you mark?",map,[215,8,1.5,0],8,
  "Pick a length whose product with 1.5 gives 12.","The ray goes 35° beyond south.","A map length of ~12/1.5=8~ cm reaches the beacon.");
ask("A whole set of locations","A hut is exactly 9 km from a pier. The map uses 1 cm for 1.5 km. Before a bearing is given, what shape contains every possible hut position?",map,[310,6,1.5,1],"Circle of radius 6 cm",
  "The distance is fixed but the direction is free.","Every location is ~9/1.5=6~ cm from the same centre.","Turning the ray through a full revolution traces a circle of radius 6 cm.",["Circle of diameter 6 cm","Circle of radius 6 cm","A straight line of length 6 cm"]);

section("Plot a journey and change units",distance,10,[29,32,34,35],
  "Mark the north line at the origin. Plot the bearing, measure along the ray with the map scale and attach units to your result. Use 1 mile ≈ 1.6 kilometres to convert between miles and kilometres.",
  ["A route to a spring","On a map with 1 cm representing 2 km, a spring is 4 cm along a ray at 155°. Its distance is 8 km, approximately ~8/1.6=5~ miles. The reverse direction is 335°."]);
const reverse=(title:string,place:string,n:number,answer:string)=>
  ask(title,place+" Give the reverse bearing in three figures.",back,[n,0,1],answer,
    "Face the opposite way at the destination. Turn half a revolution.",
    n<180?"Add 180° to "+n+"° to reach the opposite ray.":"Subtract 180° from "+n+"° to stay within one revolution.",
    "The return bearing is "+answer+"°.","bearing");
reverse("Reverse a ferry trip","A ferry sails on a bearing of 052°.",52,"232");
reverse("Reverse a ridge walk","A path from the viewpoint to the shelter has bearing 246°.",246,"066");
ask("Test a rule","A sailor says a return bearing is always 360° minus the outward bearing. For an outward bearing of 090°, which statement is correct?",back,[90,0,1],"It works here but fails for 030°",
  "Test the claim on more than one direction.","The return from 090° is 270°, which matches the proposed subtraction.","The return from 030° is 210°, while subtraction gives 330°. One example cannot prove the rule.",["It is always correct","It works here but fails for 030°","It fails for 090°"]);
ask("Across the lake","From jetty A draw B on bearing 125°, 7.5 cm away at a scale of 1 cm to 2 km. Find the direct distance in km.",map,[125,7.5,2,0],15,
  "Each centimetre represents two kilometres.","The 7 cm represents 14 km and the extra half centimetre represents 1 km.","The total is 15 km.");
ask("Miles on the water","From a jetty a map ray measures 6 cm. Each centimetre represents 2 km. Using 1 mile ≈ 1.6 km, estimate the distance in miles.",map,[125,6,2,0],"7.5",
  "Find kilometres, then divide by kilometres per mile.","The distance on the water is ~6\\times2=12~ km.","In miles the estimate is ~12/1.6=7.5~.");
ask("Locate a rescue boat","A rescue boat is 7.5 miles from a pier, on bearing 244°. Use 1 mile ≈ 1.6 km and a scale of 1 cm to 1.5 km. Give the real distance in km and the plotted distance in cm.",map,[244,8,1.5,1],[12,8],
  "Convert miles to kilometres before applying the scale.","The real distance is approximately ~7.5\\times1.6=12~ km.","Plot ~12/1.5=8~ cm from the pier on the given bearing.","ordered");
ask("Two possible landings","Buoys B and C are 8 km from A on bearings 040° and 130°. At 1 cm to 2 km, give the radius of their distance circle in cm and the smaller angle BAC in degrees.",map,[40,4,2,1],[4,90],
  "Use the scale for the radius. Compare the two rays at A.","The radius is ~8/2=4~ cm.","The clockwise angle between the rays is ~130°-40°=90°~. Use Quarter turn to check.","ordered");

section("Walk through a waypoint",reader,9,[36,37,40,43,47],
  "A right turn adds to a bearing and a left turn subtracts from it. Continue facing forward before making the turn. If you cross north, add or subtract 360° to return to the usual range.",
  ["Past north","Arrive on 325° and turn 57° right. The direction becomes ~325°+57°=382°~, equivalent to 022°. Returning to the previous point instead would use 145°."]);
const walk=(title:string,arrival:string,n:number,right:boolean,answer:string,reason:string)=>
  ask(title,"You arrive on bearing "+arrival+"°. Turn "+n+"° "+(right?"right":"left")+". Give the new bearing in three figures.",turn,[Number(arrival),n,Number(right),0],answer,
    "Measure the turn from the forward direction.",reason,"The new bearing is "+answer+"°.","bearing");
walk("Turn at a gate","070",55,true,"125","A right turn increases the angle to ~70°+55°=125°~.");
walk("Cross north to the right","322",61,true,"023","The sum is 383°. Subtract one revolution to get 23°.");
walk("Cross north to the left","035",80,false,"315","Subtracting gives ~-45°~. Add 360° to reach 315°.");
walk("Face south","248",68,false,"180","Subtract the left turn of 68° from 248°.");
walk("Exactly north","275",85,true,"000","The total is 360°, which is the same direction as 0°.");
ask("Shortest turn at the bridge","A cyclist arrives on bearing 348° and leaves on 024°. What is the size of the smaller turn in degrees?",turn,[348,36,1,0],36,
  "The short route crosses north.","There are 12° left to reach north and 24° beyond it.","The smaller turn is ~12°+24°=36°~ to the right.");
ask("Describe the turn","A surveyor arrives facing 112° and leaves facing 056°. What is the shorter turn?",turn,[112,56,0,0],"Left 56°",
  "Check how the bearing has changed.","The angle decreased by ~112°-56°=56°~.","A decrease here is a left turn.",["Left 56°","Right 56°","Left 124°"]);
ask("Two legs in reverse","A walker goes from A to B on 046° and from B to C on 119°. Enter the bearings for the return journey from C to B and then B to A.",back,[119,0,1],["299","226"],
  "Reverse the last leg first.","Add 180° to 119° for C to B, giving 299°.","Add 180° to 046° for B to A, giving 226°.","bearing");
ask("A signed trail","A trail goes from P to Q at 234° and from Q to R at 301°. Give the bearings from R to Q and from Q to P, in order.",back,[301,0,1],["121","054"],
  "Start the return at R.","The reverse of 301° is ~301°-180°=121°~.","The reverse of 234° is 054°.","bearing");
reverse("Reverse due south","The trail from the cabin to the river is due south.",180,"000");
ask("Find a missing leg","A route turns right through 73° to leave a sign on a bearing of 016°. What was the arrival bearing?",turn,[303,73,1,0],"303",
  "Undo the right turn.","Subtracting 73° from 16° gives ~-57°~.","Add a full turn to obtain 303°.","bearing");
ask("At a fork","A walker reaches B from A on 058°, then turns right by 105° towards C. Give the bearing of C from B and the bearing of A from B.",turn,[58,105,1,1],["163","238"],
  "Measure the departure from the forward direction. The ray back to A is opposite it.","The departure is ~58°+105°=163°~.","The ray back has bearing ~58°+180°=238°~.","bearing");

section("Explain the north lines",reader,14,[48,50,53,56,60,64],
  "On a local flat map draw the two north lines parallel. A route crossing both is a transversal. Equal alternate angles and a straight angle explain why reversing a ray changes the bearing by 180°.",
  ["Look back along a path","If B is on a bearing of 064° from A, then at B the ray back points 64° west of south. The alternate angle is 64°. The clockwise turn from north is ~180°+64°=244°~."]);
ask("Which fact is needed?","To compare bearings at two endpoints on a local grid map, what do we assume about the two drawn north lines?",back,[71,0,1],"They are parallel",
  "Compare their directions.","Both point the same way on this map.","With parallel lines, the route is a transversal and the alternate angles are equal.",["They cross at the start","They are parallel","They are perpendicular"]);
ask("East of north at A","B is 39° east of north from A. At B, how many degrees west of south is A?",back,[39,0,1],39,
  "Mark the angle with the south ray at B.","The route and the parallel north lines give alternate angles.","The angle at B is 39°.");
reverse("Add a straight angle","B is on a bearing of 039° from A.",39,"219");
ask("West of north at A","From A, the ray to B is 26° west of north. Give the bearing of B from A, then that of A from B.",back,[334,0,1],["334","154"],
  "Measure clockwise to reach the first direction.","The bearing to B is ~360°-26°=334°~.","At B, A lies 26° east of south, so its bearing is ~180°-26°=154°~.","bearing");
ask("An obtuse outward turn","A hiker leaves camp on bearing 137°. What acute angle in degrees does this ray make with the south line?",back,[137,0,1],43,
  "South is at 180°.","The route lies east of south.","Its gap from south is ~180°-137°=43°~.");
ask("Use the acute angle","A path to a lake lies 43° east of south. What is the bearing of the camp from the lake?",back,[137,1,1],"317",
  "At the lake the path back lies west of north.","The angle to the north line equals 43° by alternate angles.","The bearing is ~360°-43°=317°~.","bearing");
ask("A route beyond south","The bearing of Q from P is 208°. Give the acute angle from south at P and the acute angle from north on the return at Q, both in degrees.",back,[208,0,1],[28,28],
  "Find the extra turn beyond south.","At P the angle is ~208°-180°=28°~.","At Q the equal alternate angle is also 28°.","ordered");
reverse("Write all three digits","The bearing of Q from P is 208°.",208,"028");
ask("A direction close to west","The bearing of Y from X is 281°. How many degrees north of west is XY?",back,[281,0,1],11,
  "West is 270°.","The route is just beyond west clockwise.","The difference is ~281°-270°=11°~.");
ask("Use the reverse quadrant","A route starts 11° north of west. On the return it points 11° south of east. What is its return bearing?",back,[281,1,1],"101",
  "East is 090°.","Turning 11° towards south increases this angle.","The return bearing is ~90°+11°=101°~.","bearing");
ask("Inside a bend","A route comes into a checkpoint on bearing 072° and turns 48° right. What is the smaller angle in degrees between the ray back and the departing ray?",turn,[72,48,1,1],132,
  "A straight continuation and the ray back are opposite.","The turn takes 48° from the straight angle.","The angle inside the bend is ~180°-48°=132°~.");
ask("Recover the turn","The smaller angle between the route back and the route forward is 116°. The traveller turns left from the arrival direction. Find the size of the left turn in degrees.",turn,[130,64,0,1],64,
  "The turn and the interior angle fill a straight angle.","Subtract the interior angle from 180°.","The change in direction is ~180°-116°=64°~.");
ask("Which angle is 72°?","A canoe arrives on 021° and turns right through 72°. Choose the bearing of its next leg.",turn,[21,72,1,1],"093",
  "The 72° starts in the direction of travel.","From 021° add the 72° right turn.","The new bearing is 093°. The angle at the bend is 108°.","bearing");
ask("Audit two map labels","A map gives A to B as 164° and B to A as 346°. By how many degrees is the second label in error?",back,[164,1,1],2,
  "Calculate the correct return bearing.","A half turn from 164° gives 344°.","The label is 2° too large.");
ask("Resolve a reversed label","The bearing of the lighthouse from the jetty is 357°. A note claims the jetty is 003° from the lighthouse. Enter the correct bearing of the jetty from the lighthouse.",back,[357,1,1],"177",
  "Changing the starting point reverses the ray.","The outward direction is 3° west of north. Returning gives 3° east of south.","The required bearing is 177°.","bearing");
ask("Two correct operations","When can 180° be added to an outward bearing to obtain a return bearing already in the range 000° to 359°?",back,[179,0,1],"From 000° to 179°",
  "Look at the largest allowed sum.","The largest outward bearing that can take 180° without reaching 360° is 179°.","The rule works directly from 000° through 179°. From 180° onwards subtract 180°.",["From 000° to 179°","From 000° to 180°","Only above 180°"]);
ask("Proof at a boundary","A surveyor draws a path from A to B on bearing 180°. Why is the return bearing written 000°?",back,[180,1,1],"The reversed ray points north",
  "Check the direction opposite south.","A half turn from south ends at north.","In the range 000° to 359° this direction is 000°.",["The reversed ray points north","Both directions are south","The route has zero length"]);

section("Exit · plot, turn and return",reader,5,[65,66,67],"Start with the correct point, measure clockwise, write three figures and check that an outward and return pair differ by half a turn.");
direct("Exit · near east","A rescue craft sails 4° north of east.",[1,4,0,0],"086","The turn is 4° less than 90°.");
ask("Exit · cross north","A ship arrives on 341° and turns 52° right. Enter the new bearing and then its reverse.",turn,[341,52,1,1],["033","213"],
  "Reduce the new direction to one revolution.","The sum 393° is equivalent to 033°.","Add 180° to this new bearing for the reverse, 213°.","bearing");
ask("Exit · scale and units","A route is drawn 9 cm long on a scale of 1 cm to 2 km. Use 1 mile ≈ 1.6 km. Give the distance in kilometres and then in miles.",map,[75,9,2,0],[18,"11.25"],
  "Apply the map scale before converting units.","The route measures ~9\\times2=18~ km.","Divide by 1.6 to obtain approximately 11.25 miles.","ordered");

export const bearingsStage8Deck=assemble(lowerLessons[151],groups,cards,{model:map,seed:[62,8,1.5,1]},{
  hook:"Two boats are equally far from a pier. Which extra measurement would let a rescuer locate just one of them?",
  objective:"Plot and read three-figure bearings, use a scale and justify a reverse bearing using parallel north lines.",
  success:"I can choose the correct origin, convert a map distance, follow a route across north and explain the return direction.",
  codes:"8Gp.01 · 8Gg.03 · 8Gp.03 · 8Gp.04",
  homework:"Draw a route with two legs. Use a map scale of 1 cm to 2 km and give both distances in kilometres and miles. Ask a partner to reconstruct the route. Mark both reverse bearings and justify one of them using alternate angles.",
  examples,notes:[
    ["Bearing","Measure clockwise from north at the starting point."],
    ["Three digits","Use 000° for north, 090° for east, 180° for south and 270° for west."],
    ["Return","Add 180° below 180°. Otherwise subtract 180°."],
    ["At a bend","Measure the turn from the direction of travel. The interior angle and turn add to 180°."],
    ["Scale","Multiply map length by distance per unit. One mile is about 1.6 kilometres."]
  ]
});
