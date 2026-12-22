import {assemble,course,type Model} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<Model>();
const ratio="trigonometry-right-triangle-ratios",height="trigonometry-elevation-and-distance",
  space="trigonometry-three-dimensional-trigonometry",polygon="geometry-polygon-angles";

section("Locate the right triangle",ratio,7,[1,3],"Separate a rise from a horizontal reach. Use symmetry to identify the shortest distance.",
  ["A moving platform","A platform 5 m long pivots about one end to 35° above the horizontal. Its free end rises ~5\\sin35^\\circ\\approx2.87~ m. The horizontal reach is ~5\\cos35^\\circ\\approx4.10~ m. Neither projection can exceed 5 m."]);
ask("Two leaves of a bridge","Two 14 m leaves of a bridge meet in the middle when flat. Both rise through 30° from the horizontal. How many metres higher than its hinge is each tip?",
  "tpGate",[14,30,0],7,"The moving leaf is the hypotenuse. The rise is opposite the given angle.",
  "For a single leaf, rise = ~14\\sin30^\\circ~.","Since sin 30° = 1/2, each tip rises 7 m. There is no need to add the two rises.");
ask("A shared perpendicular","A triangle has base angles 45° and 45°. Its vertex is 9 cm above the base. Give the two horizontal runs added together, in cm.",
  "rtLinked",[45,45,9,0],18,"Drop the perpendicular from the top corner to the base.",
  "Each run is ~9/\\tan45^\\circ=9~ cm.","The two runs lie on opposite sides of the foot, so the base measures 9 + 9 = 18 cm.");
ask("The shortest rescue line","A marker is 15 m from a long straight bank, measured at right angles. A line runs to a point 8 m along the bank from the nearest point. Give the present line length and the shortest possible length in metres, in that order.",
  "rtRibbon",[15,8,0],[17,15],"Slide the endpoint to the perpendicular foot.",
  "The present length is ~\\sqrt{15^2+8^2}=17~ m.","Any offset adds its square to 15². The minimum is attained at zero offset and is 15 m.","ordered");

section("Add or subtract the correct length",height,7,[4,5],"Account for the observer’s height and for the horizontal reach at each end of a gap.",
  ["A camera on a tripod","A camera is 1.2 m above level ground, 20 m from a vertical wall. The angle of elevation of a ledge is 28°. The ledge is ~1.2+20\\tan28^\\circ\\approx11.83~ m above ground."]);
ask("Read from a balcony","An observer is 2 m above level ground and 15 m horizontally from a tree. The angle of elevation to the top is 45°. Find the height of the tree in metres.",
  "tpHeight",[15,45,2,0],17,"The starting horizontal is 2 m above the ground.","The rise above the observer is 15 tan 45° = 15 m.","Add the observer’s height. The tree is 15 + 2 = 17 m tall.");
ask("Open the waterway","Two 10 m bridge leaves close a 20 m gap when flat. Each opens to 37° above the horizontal. Find the horizontal distance between their tips in metres to 2 decimal places.",
  "tpGate",[10,37,1],"4.03","The horizontal projection is adjacent to 37°. Subtract the two projections from 20.",
  "Each projection is ~10\\cos37^\\circ~ m. The gap is ~20-20\\cos37^\\circ~.",
  "This gives 4.02728… m, or 4.03 m. Do not round either projection first.","precision");

section("Read the diagram from either end",ratio,6,[6,8],"Check the scale and the labelled angle before choosing a ratio.",
  ["A right-angled panel","The legs of a panel are 30 and 40 cm. Its diagonal is 50 cm. From the corner next to the 40 cm leg, the angle is ~\\cos^{-1}(40/50)\\approx36.9^\\circ~. The other acute angle is about 53.1°."]);
ask("A panel · the diagonal","A right-angled triangular panel has perpendicular sides 16 cm and 30 cm. What is the length of its longest side in cm?",
  "rtSides",[30,16,0,0],34,"Use the side opposite 90°.","The squared length is 16² + 30² = 1156.","The diagonal is √1156 = 34 cm.");
ask("A panel · the smaller angle","A right-angled triangular panel has perpendicular sides 16 cm and 30 cm. Find its smaller acute angle in degrees to 1 decimal place.",
  "rtSides",[30,16,0,0],"28.1","The smaller angle is opposite the shorter leg.","Its tangent is 16/30.","The angle is ~\\tan^{-1}(16/30)\\approx28.1^\\circ~.","precision");
ask("Angle to the upright","A rigid support extends 8 m along level ground and rises 15 m against a vertical post. Give the acute angle between the support and the post in degrees to 1 decimal place.",
  "rtSides",[8,15,1,0],"28.1","Measure from the top of the post, with the vertical leg adjacent.","The horizontal distance is opposite the required angle, so its tangent is 8/15.",
  "The angle with the post is ~\\tan^{-1}(8/15)\\approx28.1^\\circ~. Its complement would be measured from the ground.","precision");

section("Extended · turn a pyramid",space,9,[9,10,11],"Rotate the model. Compare a face height with an edge, then draw the true shape of each vertical section.",
  ["True shape first","A square pyramid has apex P directly above centre O, vertical height 12 cm and base side 10 cm. M is a side midpoint. In section POM, OM = 5 cm. The right angle is at O. The face height is ~PM=\\sqrt{12^2+5^2}=13~ cm."]);
ask("Pyramid · a face height","A square pyramid has base side 12 cm. Its apex P is 8 cm vertically above the centre O. M is the midpoint of a base side. Open the flat section and find PM in cm.",
  "tpSlice",[12,8,0,32,0],10,"The projection of PM on the base is OM, half a side.","OM = 6 cm. PO is perpendicular to every base line through O.","In triangle POM, ~PM=\\sqrt{8^2+6^2}=10~ cm.");
ask("Pyramid · an edge","A square pyramid has base side 12 cm and apex P vertically 8 cm above centre O. V is a base vertex. Switch to the corner section. Find PV in cm to 2 decimal places.",
  "tpSlice",[12,8,1,32,0],"11.66","OV is half a diagonal. It runs 6 cm in each of two perpendicular directions.",
  "OV² = 6² + 6² = 72. In section POV, PV² = 8² + 72 = 136.",
  "The edge has length √136 = 11.6619… cm, giving 11.66 cm. This exceeds the face height.","precision");
ask("Pyramid · angle with the base","A square pyramid has side 12 cm and vertical height PO = 8 cm, where O is the centre. Find the angle between edge PV to a corner V and the horizontal base, in degrees to 1 decimal place.",
  "tpSlice",[12,8,1,70,1],"43.3","Project the edge onto the base. Measure at V between PV and VO.",
  "The run is ~OV=\\sqrt{6^2+6^2}=6\\sqrt2~ cm. The tangent of angle PVO is ~8/(6\\sqrt2)~.",
  "Taking inverse tangent gives 43.3138…°, or 43.3°. A section through a side midpoint gives a different angle.","precision");

section("Survey a vertical feature",height,7,[13,14,15],"Choose the horizontal baseline. Use the unrounded rise in any calculation that follows.",
  ["Parallel horizontals","A camera on a roof looks down at a point at 26° below the horizontal. The angle of elevation back to the camera is also 26°, by alternate angles. If the horizontal gap is 40 m, the vertical separation is ~40\\tan26^\\circ\\approx19.5~ m."]);
ask("Return to the ground line","A support 26 m long reaches 10 m up a vertical wall from a point on level ground. Find the distance along the ground from the support’s foot to the wall in metres.",
  "rtMissing",[10,26,1,0,0],24,"The 26 m support is the hypotenuse.",
  "Subtract the squared vertical height from the squared sloping length.",
  "The horizontal distance is ~\\sqrt{26^2-10^2}=\\sqrt{576}=24~ m.");
ask("Flagstaff · rise","A surveyor is 24 m horizontally from a flagstaff. The angle of elevation of the top from an instrument is 32°. Find the rise from instrument to top in metres to 2 decimal places.",
  "tpHeight",[24,32,1.5,0],"15.00","Use the horizontal distance as the adjacent leg.","The rise is ~24\\tan32^\\circ=14.99686\\ldots~ m.",
  "The third decimal is 6, so rounding carries through both nines. Enter 15.00 m to two decimal places.","precision");
ask("Extended · depression","A surveyor views the top of a flagstaff at 32° above the horizontal. From the top, what is the angle of depression back to the surveyor’s instrument, in degrees?",
  "tpHeight",[24,32,1.5,0],32,"Show the upper horizontal in the model.","The two horizontal lines are parallel. The sight line cuts both.","Alternate angles are equal, so the angle of depression is 32°.");
ask("Flagstaff · total height","A flagstaff stands on level ground 24 m from an instrument 1.5 m above ground. The top has angle of elevation 32°. Find the full height in metres to 1 decimal place.",
  "tpHeight",[24,32,1.5,1],"16.5","Keep the 1.5 m instrument height separate until the end.",
  "Height = ~1.5+24\\tan32^\\circ=16.49686\\ldots~ m.","The full height rounds to 16.5 m.","precision");

section("Reverse the survey",height,5,[16,18],"Recover a horizontal length and justify why a particular path is shortest.",
  ["Distance to the wall","From a ledge 10 m above a path, the angle of depression to a marker is 40°. If the horizontal distance is x, then ~\\tan40^\\circ=10/x~. Hence ~x=10/\\tan40^\\circ\\approx11.9~ m."]);
ask("Extended · distance from a jetty","A light is 18 m above the water. A buoy is seen from it at an angle of depression of 25°. Find the horizontal distance from the buoy to the point directly below the light in metres to 1 decimal place.",
  "rtLength",[25,1,18,0],"38.6","At the buoy the elevation is 25°. The known side is opposite.",
  "Let the horizontal distance be x. Then ~\\tan25^\\circ=18/x~.",
  "Dividing gives ~x=18/\\tan25^\\circ\\approx38.6~ m.","precision");
ask("Buoy · direct distance","A buoy is 18 m vertically below the level of a light. The sight line is inclined at 25° to the horizontal. Find the distance along the sight line in metres to 1 decimal place.",
  "rtLength",[25,1,18,0],"42.6","The sight line is the hypotenuse.","Dividing 18 by the sine of 25° gives the required length.","~18/\\sin25^\\circ\\approx42.6~ m. This is longer than the horizontal distance.","precision");
ask("Shortest path to a track","From a kiosk, a straight path to a long straight track measures 20 m. It meets the track 12 m along from the nearest point. How many metres would a pedestrian save by taking the shortest path to the track?",
  "rtRibbon",[16,12,0],4,"The 20 m path is the hypotenuse. The shortest path is perpendicular.",
  "If d is the perpendicular distance, then d² + 12² = 20².","The positive solution is √256 = 16 m. This saves 20 − 16 = 4 m.");

section("Bisect a polygon sector",polygon,8,[19,21,22,24],"Join the centre to two neighbouring vertices. The perpendicular to their side halves both the side and the angle at the centre.",
  ["A regular hexagon","A regular hexagon has radius 8 cm. The angle at the centre of one sector is 360° ÷ 6 = 60°. The perpendicular to its side creates two 30° angles. Half a side is 8 sin 30° = 4 cm. The full side is 8 cm."]);
ask("A twelve-sided sign","A regular dodecagon has centre O. Join O to adjacent vertices A and B. Drop a perpendicular OM to side AB. Give angle AOB and then angle AOM, both in degrees.",
  "tpFan",[12,10,0,0],[30,15],"Split a full turn into twelve equal angles.","AOB = 360° ÷ 12 = 30°. The two radii are equal.",
  "In this isosceles triangle OM bisects AOB. The two required angles are 30° and 15°.","ordered");
ask("Octagonal mirror · sector","An octagonal mirror is regular. Its centre O is 12 cm from each corner. Find the angle in degrees at O between radii to two neighbouring corners.",
  "tpFan",[8,12,0,0],45,"Count the equal sectors about O.","All eight angles together make a full turn.","One sector has angle 360° ÷ 8 = 45°.");
ask("Octagonal mirror · half-angle","In a regular octagon, M is the midpoint of side AB and O is the centre. Find angle AOM in degrees.",
  "tpFan",[8,12,0,0],22.5,"The two triangles formed by OM are congruent.",
  "The full angle at O is 360° ÷ 8 = 45°.","Thus angle AOM is 45° ÷ 2 = 22.5°.");
ask("Octagonal mirror · edge length","A regular octagon has centre-to-corner radius 12 cm. Find the full length of one side in cm to 2 decimal places.",
  "tpFan",[8,12,0,0],"9.18","The half-side is opposite half the central angle.",
  "Half a side is ~12\\sin22.5^\\circ~ cm. Double this length before rounding.",
  "~24\\sin22.5^\\circ=9.18440\\ldots~ cm, so one side measures 9.18 cm.","precision");
ask("Octagonal mirror · centre to edge","A regular octagon has radius 12 cm. Find the perpendicular distance from its centre to one side, called the apothem. Give the distance in cm to 2 decimal places.",
  "tpFan",[8,12,0,0],"11.09","The apothem is adjacent to 22.5°.",
  "Divide the apothem by 12 to obtain cos 22.5°.",
  "The length is ~12\\cos22.5^\\circ=11.08655\\ldots~ cm, or 11.09 cm.","precision");
ask("Octagonal mirror · surface area","A regular octagon has radius 12 cm. Split it into eight congruent triangles. Find its total area in cm² to 1 decimal place.",
  "tpFan",[8,12,0,1],"407.3","Each triangle has a whole polygon side as base and the apothem as height.",
  "One area is ~\\frac12(24\\sin22.5^\\circ)(12\\cos22.5^\\circ)~ cm².",
  "Use the unrounded lengths. Multiplying by eight gives 407.2935… cm², or 407.3 cm².","precision");

section("Reverse a polygon calculation",polygon,6,[25,26],"Start with a known side. Select the half-angle and decide whether the unknown is a leg or the hypotenuse.",
  ["Recover a radius","A regular octagon has side 10 cm. Drop a perpendicular from the centre to the midpoint of a side. The half-side is 5 cm. The radius r satisfies ~\\sin22.5^\\circ=5/r~, so r is approximately 13.07 cm."]);
ask("Radius of a pentagon","A regular pentagon has sides of 9 cm. Find its centre-to-corner distance in cm to 2 decimal places.",
  "tpFan",[5,9,1,0],"7.66","Use a half-side of 4.5 cm and a half-angle of 36°.",
  "For radius r, ~\\sin36^\\circ=4.5/r~.",
  "Hence ~r=4.5/\\sin36^\\circ\\approx7.66~ cm.","precision");
ask("A ten-sided tile","A regular decagon has side length 6 cm. Find its area in cm² to 1 decimal place.",
  "tpFan",[10,6,1,0],"277.0","Ten sectors give a half-angle of 18°. Use tangent to find the apothem.",
  "The apothem is ~3/\\tan18^\\circ~ cm. The area is ~10\\times\\frac12\\times6\\times(3/\\tan18^\\circ)~.",
  "The area is 276.9915… cm². Report 277.0 cm² to one decimal place.","precision");
ask("Optional enrichment · approaching a circle","A regular hexagon and a regular dodecagon each have their vertices on the same circle of radius 10 cm. Select every true statement.",
  "tpFan",[12,10,0,1],"The dodecagon has greater area|The dodecagon has a longer apothem","Use the same circle and compare central half-angles 30° and 15°.",
  "The apothem increases from 10 cos 30° to 10 cos 15°. The side decreases from 20 sin 30° to 20 sin 15°.",
  "Inserting a new point halfway around each arc adds six small triangles to the hexagon. Both polygons still fit inside the circle.",["The dodecagon has greater area","The dodecagon has longer sides","The dodecagon has a longer apothem","Both areas equal the circle area"]);
ask("Optional enrichment · area still uncovered","A regular dodecagon is inscribed in a circle of radius 10 cm. How much area of the circle lies outside the polygon? Give the answer in cm² to 2 decimal places.",
  "tpFan",[12,10,0,1],"14.16","The polygon is made of twelve equal triangles.",
  "A triangle has base ~20\\sin15^\\circ~ and height ~10\\cos15^\\circ~. Its area is 25 cm², so the polygon covers 300 cm².",
  "Subtract from the area of the disc. The remainder is ~100\\pi-300=14.15926\\ldots~ cm², giving 14.16 cm².","precision");

section("Independent check",ratio,5,[29,30,31],"Distinguish a horizontal projection, a vertical section and a central half-angle.");
ask("Exit · bridge opening","Two 12 m bridge leaves meet when flat. Both rotate up through 60°. Find the horizontal gap between their tips in metres.",
  "tpGate",[12,60,0],12,"Each leaf projects onto the original 24 m span.",
  "Each horizontal reach is 12 cos 60° = 6 m.","The gap is 24 − 2 × 6 = 12 m.");
ask("Exit · Extended section","A square pyramid has vertical height 12 cm and base side 18 cm. Its apex is above the centre. How long in cm is the line from the apex to the midpoint of a base side?",
  "tpSlice",[18,12,0,28,0],15,"Choose the midpoint section. Its run is half of 18.",
  "The perpendicular lengths are 9 cm and 12 cm.","Pythagoras gives ~\\sqrt{9^2+12^2}=15~ cm.");
ask("Exit · a regular fan","A regular polygon has 15 sides. A perpendicular from the centre to one side splits the central angle for that side in half. Give the half-angle in degrees.",
  "tpFan",[15,6,0,0],12,"Divide a full turn by twice the number of sides.",
  "Each central angle measures 360° ÷ 15 = 24°.","Half of 24° is 12°.");

export const trigProblemsDeck=assemble(course[86],groups,cards,{model:"tpGate",seed:[10,15,0]},{
  hook:"When two bridge leaves rise, does the opening grow by the same amount as the tips rise?",
  objective:"Choose a right triangle in a practical situation, draw a true cross-section and split a regular polygon into equal sectors.",
  success:"I can identify the projection, justify a perpendicular and keep intermediate values unrounded.",
  codes:"C6.2 / E6.2 · C6.1 / E6.1 · E6.6 (pyramid sections)",
  homework:"Design a regular eight-sided table with 50 cm from centre to each vertex. Draw a sector, find the side and apothem to the nearest mm and calculate the area in m² using unrounded lengths.",
  examples,notes:[
    ["Perpendiculars","The nearest point on a straight line is the foot of the perpendicular. Any other segment to that line is a longer hypotenuse."],
    ["Heights","Start a horizontal at the observer. Tangent relates the rise to the run. Add the observer height for a full height above level ground."],
    ["Extended sections","Project a sloping edge to the base. The angle with the base is the angle between the edge and this projection. Use a true-shape sketch for calculation."],
    ["Regular polygons","For n sides the central angle is 360°/n. Bisect it to form a right triangle with angle 180°/n, hypotenuse equal to the radius and opposite leg equal to half a side."],
    ["Area","The total area is half the perimeter times the apothem. Round only after multiplying. Questions 27–28 extend the comparison to an enclosing circle."]
  ]
});
