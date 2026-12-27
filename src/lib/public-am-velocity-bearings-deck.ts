import {additionalLessons} from "./public-additional-lessons";
import type {AmVelocityBearingsModel} from "./public-am-velocity-bearings-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<AmVelocityBearingsModel>();
const dial="amAxesBearing",turn="amResolveTurn",bearing="amBearingParts",read="amReadVelocity",time="amJourneyClock";
const start=(...v:number[])=>[...v,0];

section("Read the compass first",undefined,9,[1,3,4],
  "A bearing is measured clockwise from north. Use three digits, including leading zeros. In this lesson ~\\mathbf i~ points east and ~\\mathbf j~ points north. A velocity gives both speed and direction. Work in degrees throughout.",
  ["Reverse a compass course","An outward course is ~255^\\circ~. The reverse differs by ~180^\\circ~. Subtract 180 to get the three-figure bearing ~075^\\circ~. The speed need not change."]);
ask("Set the north reference","A rescue boat goes due north. Give its three-figure bearing, using zero for north.",dial,start(0),"000",
  "Start at north before turning clockwise.","Due north requires a turn of zero degrees.",
  "Use three digits to write ~000^\\circ~.","bearing");
ask("A quarter turn to the right","A drone flies due east. Give the three-figure bearing.",dial,start(6),"090",
  "How far clockwise from north is east?","One quarter of a full turn is ~360^\\circ/4=90^\\circ~.",
  "Write ~090^\\circ~ including the first zero.","bearing");
ask("Move west of north","An aircraft heads ~30^\\circ~ west of north. Give the bearing.",dial,start(22),"330",
  "The short turn to the west is anticlockwise.","A clockwise turn to the same direction is ~360^\\circ-30^\\circ~.",
  "The bearing is ~330^\\circ~.","bearing");
ask("Turn back across the bay","The outward bearing is ~240^\\circ~. Give the reverse bearing.",dial,start(16),"060",
  "A reversal is half a turn.","Subtract 180 because the given bearing is greater than 180.",
  "The result is ~60^\\circ~, written as ~060^\\circ~.","bearing");
ask("Predict signs without calculating","A velocity has bearing ~135^\\circ~. Which signs must its east and north components have, in order?",dial,start(9),"Positive, negative",
  "Find the quadrant between east and south.","The direction is south-east. Eastward motion is positive.",
  "The southward motion makes the north component negative.",
  ["Negative, positive","Positive, positive","Positive, negative","Negative, negative"]);

section("Measure an angle from east",undefined,10,[6,7,9,10],
  "For speed v at angle ~\\theta~ measured anticlockwise from east, the east component is ~v\\cos\\theta~ and the north component is ~v\\sin\\theta~. Draw a right triangle and label the reference axis before choosing a ratio.",
  ["Resolve a launch velocity","A launch travels at 10 m/s, ~60^\\circ~ north of east. The components in m/s are ~10\\cos60^\\circ=5~ and ~10\\sin60^\\circ=5\\sqrt3~. Squaring and adding gives ~25+75=100~."]);
ask("Pick the adjacent side","A ship travels at 12 m/s, ~60^\\circ~ north of east. Find its east component in m/s.",turn,start(12,4),6,
  "The angle starts at the east axis.","The east component is the adjacent side.",
  "Its value is ~12\\cos60^\\circ=12/2=6~ m/s.");
ask("Retain an exact vertical component","A glider moves at 8 m/s, ~30^\\circ~ north of east. Which is its velocity in m/s?",turn,start(8,2),"~4\\sqrt3\\mathbf i+4\\mathbf j~",
  "Use the cosine for the eastward leg.","The east component is ~8\\cos30^\\circ=4\\sqrt3~. The north component is ~8\\sin30^\\circ=4~.",
  "Both are positive, giving ~4\\sqrt3\\mathbf i+4\\mathbf j~.",
  ["~4\\mathbf i+4\\sqrt3\\mathbf j~","~4\\sqrt3\\mathbf i+4\\mathbf j~","~4\\sqrt3\\mathbf i-4\\mathbf j~"]);
ask("Travel below the east axis","A kayak moves at 6 m/s, ~30^\\circ~ south of east. Find the signed north component in m/s.",turn,start(6,22),-3,
  "South makes the vertical component negative.","The size of this component is ~6\\sin30^\\circ=3~.",
  "The signed north component is −3 m/s. The anticlockwise model angle is ~330^\\circ~.");
ask("Check a second-quadrant component","The velocity makes an angle of ~120^\\circ~ anticlockwise from east. The speed is 14 m/s. Find the signed east component in m/s.",turn,start(14,8),-7,
  "An angle between 90 and 180 degrees points west of the vertical.","We use ~14\\cos120^\\circ~.",
  "Since ~\\cos120^\\circ=-1/2~, the component is −7 m/s.");
ask("Resolve symmetrically","A vehicle travels at 10 m/s exactly north-east. Enter east then north components in m/s, each to two decimal places.",turn,start(10,3),["7.07","7.07"],
  "The two positive components are equal.","Each equals ~10/\\sqrt2=5\\sqrt2~ m/s.",
  "Rounding the exact values gives 7.07 and 7.07 m/s.","precision");

section("Resolve a three-figure bearing",undefined,11,[11,13,14,16],
  "For a bearing B the angle starts at north, so the adjacent leg is now the north component. In east and north order the components are ~v\\sin B~ and ~v\\cos B~. These signs work in all four quadrants.",
  ["Cross the southern half","At 16 m/s on bearing ~150^\\circ~, the east component is ~16\\sin150^\\circ=8~. The north component is ~16\\cos150^\\circ=-8\\sqrt3~. The signs agree with a south-easterly route."]);
ask("Use a small clockwise turn","Find the east component in m/s of a velocity of 14 m/s on bearing ~030^\\circ~.",bearing,start(14,2),7,
  "North is the starting axis.","The east component is opposite the 30 degree angle.",
  "It equals ~14\\sin30^\\circ=7~ m/s.");
ask("Give a signed north component","A launch travels at 18 m/s on bearing ~120^\\circ~. Find its north component in m/s.",bearing,start(18,8),-9,
  "The direction is south of east.","Use ~18\\cos120^\\circ~.",
  "This is ~18(-1/2)=-9~ m/s.");
ask("Keep both signs in the south-west","A drone travels at 10 m/s on bearing ~210^\\circ~. Enter the east and north components in m/s in order to two decimal places.",bearing,start(10,14),["-5.00","-8.66"],
  "This direction is west of south.","The components are ~10\\sin210^\\circ=-5~ and ~10\\cos210^\\circ=-5\\sqrt3~.",
  "Both are negative. To two decimal places they are −5.00 and −8.66 m/s.","precision");
ask("Choose an exact north-west vector","Which vector describes 12 m/s on bearing ~300^\\circ~ in m/s?",bearing,start(12,20),"~-6\\sqrt3\\mathbf i+6\\mathbf j~",
  "West is negative. North is positive.","The components are ~12\\sin300^\\circ=-6\\sqrt3~ and ~12\\cos300^\\circ=6~.",
  "The westward component has greater magnitude.",
  ["~-6\\mathbf i+6\\sqrt3\\mathbf j~","~6\\sqrt3\\mathbf i-6\\mathbf j~","~-6\\sqrt3\\mathbf i+6\\mathbf j~"]);
ask("Work backwards from one component","A boat on bearing ~060^\\circ~ has north component 4 m/s. Find its speed in m/s.",bearing,start(8,4),8,
  "The north component is half the speed on this bearing.","Write ~v\\cos60^\\circ=4~.",
  "Thus ~v/2=4~ and ~v=8~ m/s.");
ask("Match two angle conventions","An angle of ~150^\\circ~ is measured anticlockwise from east. Give the equivalent three-figure bearing.",turn,start(8,10),"300",
  "The arrow lies 30 degrees above west.","Due west has bearing ~270^\\circ~. Turn another 30 degrees clockwise towards north.",
  "The bearing is ~270^\\circ+30^\\circ=300^\\circ~.","bearing");

section("Recover speed and bearing",undefined,12,[17,18,20,22],
  "For velocity ~x\\mathbf i+y\\mathbf j~ use ~\\sqrt{x^2+y^2}~ for the speed. Mark the quadrant. When both components are non-zero, find the acute angle from the north or south axis using ~\\tan^{-1}(|x|/|y|)~. Convert to a clockwise turn from north.",
  ["Choose the correct quadrant","For ~-5\\mathbf i-12\\mathbf j~ m/s, the speed is 13 m/s. The direction is west of south. The angle from south is ~\\tan^{-1}(5/12)\\approx22.62^\\circ~. The bearing to the nearest degree is ~203^\\circ~."]);
ask("Find the speed","The velocity is ~-8\\mathbf i+6\\mathbf j~ m/s. Find its speed in m/s.",read,start(-8,6,0),10,
  "Take the length of the velocity vector.","The squared speed is ~(-8)^2+6^2=100~.",
  "The positive square root gives 10 m/s.");
ask("Read a north-easterly bearing","A velocity has components 3 east and 4 north in m/s. Give the bearing to the nearest degree.",read,start(3,4,1),"037",
  "Measure the angle from the north direction.","The acute angle is ~\\tan^{-1}(3/4)\\approx36.87^\\circ~.",
  "This is already measured clockwise from north. The three-figure bearing is ~037^\\circ~.","bearing");
ask("Cross into the south-east","A velocity is ~4\\mathbf i-3\\mathbf j~ m/s. Give the bearing to the nearest degree.",read,start(4,-3,1),"127",
  "Start from south and turn towards east.","The acute angle from south is ~\\tan^{-1}(4/3)\\approx53.13^\\circ~.",
  "Subtract it from 180 to obtain ~126.87^\\circ~, giving ~127^\\circ~.","bearing");
ask("Choose the north-west turn","A velocity is ~-3\\mathbf i+4\\mathbf j~ m/s. Give the bearing to the nearest degree.",read,start(-3,4,0),"323",
  "The angle from north is measured to the west.","The acute angle is ~\\tan^{-1}(3/4)\\approx36.87^\\circ~.",
  "The clockwise bearing is ~360^\\circ-36.87^\\circ\\approx323^\\circ~ to the nearest degree.","bearing");
ask("An axis with a zero component","Give the bearing for a velocity of ~-7\\mathbf i~ m/s.",read,start(-7,0,1),"270",
  "No northward component is present.","The arrow points due west.",
  "Three clockwise quarter turns from north give ~270^\\circ~.","bearing");
ask("A stationary marker","A tracked buoy has zero velocity. Which statement is correct?",read,start(0,0,0),"The speed is zero and the bearing is undefined.",
  "A bearing describes a direction.","The magnitude of the zero vector is zero.",
  "There is no direction of travel. A bearing of ~000^\\circ~ would specifically mean north.",
  ["The speed is zero and the bearing is undefined.","Its bearing is always ~000^\\circ~.","Its speed is undefined and its bearing is zero."]);

section("From velocity to displacement",undefined,10,[23,25,27],
  "For constant velocity ~\\mathbf v~, displacement after time t is ~t\\mathbf v~. Use compatible units. The clock in this experiment uses quarter hours with velocities in kilometres per hour. Add the displacement to the starting position only when a final position is requested.",
  ["Advance the clock","A boat travels at ~8\\mathbf i-4\\mathbf j~ km/h for 45 minutes. The time is ~3/4~ hour and the displacement is ~6\\mathbf i-3\\mathbf j~ km. From ~(1,5)~ km the final point is ~(7,2)~ km."]);
ask("Travel for half an hour","A cyclist moves at ~-6\\mathbf i+8\\mathbf j~ km/h for 30 minutes. Give the east and north components of displacement in kilometres.",time,start(-6,8,2),[-3,4],
  "Convert minutes to hours before multiplying.","Half an hour gives the multiplier ~1/2~.",
  "The displacement is ~-3\\mathbf i+4\\mathbf j~ km.","ordered");
ask("Recover a velocity","An aircraft model travels 6 km east and 3 km south in 45 minutes at constant velocity. Give its components in km/h.",time,start(8,-4,3),[8,-4],
  "Divide by the elapsed time in hours.","The time is ~3/4~ hour. The displacement components are 6 and −3 km.",
  "Divide both by ~3/4~ to obtain 8 and −4 km/h.","ordered");
ask("Finish at a marked point","A survey vessel starts at ~(-2,5)~ km. Its velocity is ~4\\mathbf i-2\\mathbf j~ km/h. Give its position coordinates in kilometres after 90 minutes.",time,start(4,-2,6),[4,2],
  "Find the change before adding the initial position.","The time is 1.5 hours. The displacement has components 6 and −3.",
  "The final point is ~(-2+6,5-3)=(4,2)~ km.","ordered");
ask("Find the duration from a distance","A constant velocity has components 6 and 8 km/h. How many minutes does it take to travel 12.5 km?",time,start(6,8,5),75,
  "First find the speed.","The speed is ~\\sqrt{6^2+8^2}=10~ km/h.",
  "The time is ~12.5/10=1.25~ hours, which is 75 minutes.");
ask("Reach a northing","A vessel starts at the origin with constant velocity ~-4\\mathbf i+6\\mathbf j~ km/h. When its northing reaches 9 km, give the elapsed time in hours then its signed eastward position in kilometres.",time,start(-4,6,1),["3/2",-6],
  "Use the north component for the time.","Solve ~6t=9~ to find ~t=3/2~ hours.",
  "The east component of displacement is ~-4(3/2)=-6~ km, meaning 6 km west.","ordered");

section("Exit check",undefined,8,[28,29,30],
  "Draw north first, identify the reference angle and use the signs to verify each answer. Include leading zeros in bearings and retain the requested decimal places.",
  ["Check an axis case","At 9 m/s on bearing ~180^\\circ~, the east component is ~9\\sin180^\\circ=0~. The north component is ~9\\cos180^\\circ=-9~ m/s. The speed is still 9 m/s."]);
ask("Exit · signed components","A drone flies at 20 m/s on bearing ~315^\\circ~. Give east and north components in m/s to two decimal places.",bearing,start(20,21),["-14.14","14.14"],
  "The direction is exactly north-west.","The east component is ~-10\\sqrt2~ and the north component is ~10\\sqrt2~ m/s.",
  "To two decimal places these are −14.14 and 14.14 m/s.","precision");
ask("Exit · south-west course","The velocity is ~-4\\mathbf i-3\\mathbf j~ m/s. Give the bearing to the nearest degree.",read,start(-4,-3,0),"233",
  "Add an angle west of south to 180 degrees.","The angle is ~\\tan^{-1}(4/3)\\approx53.13^\\circ~.",
  "The bearing is ~233.13^\\circ~ before rounding, giving ~233^\\circ~.","bearing");
ask("Exit · quarter-hour position","At the start a boat is at ~(3,-1)~ km. It travels at ~-8\\mathbf i+12\\mathbf j~ km/h for 15 minutes. Give its final coordinates in kilometres.",time,start(-8,12,1),[1,2],
  "A quarter hour is 0.25 hours.","Multiply the components by ~1/4~ to get −2 and 3 km.",
  "The final point is ~(3-2,-1+3)=(1,2)~ km.","ordered");

export const amVelocityBearingsDeck=assemble(additionalLessons[86],groups,cards,{model:dial,seed:start(17)},{
  hook:"A pilot says 30 degrees north of east. A navigator writes a bearing of 030°. Do these instructions describe the same course?",
  objective:"Resolve velocities from two angle conventions, recover speed and bearing, and track positions using consistent units.",
  success:"I can draw a compass, assign the correct signs and check a bearing and its components against one another.",
  codes:"0606 · 13.4 · Resolving velocities",
  homework:"Resolve 18 m/s on bearing ~240^\\circ~ exactly. Give the bearing of ~5\\mathbf i-12\\mathbf j~ m/s to the nearest degree. Starting at ~(4,3)~ km with velocity ~-6\\mathbf i+2\\mathbf j~ km/h, find the position after 75 minutes.",
  examples,notes:[
    ["Bearing","Measure clockwise from north using three digits."],
    ["From east","For an anticlockwise angle use cosine east and sine north."],
    ["From north","For a bearing use sine east and cosine north."],
    ["Return","Choose the quadrant before converting a reference angle into a bearing."],
    ["Time","Multiply constant velocity by time in compatible units."]
  ]
});
