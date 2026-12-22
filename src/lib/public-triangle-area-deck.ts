import {assemble,course,type Model} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<Model>();
const area="trigonometry-cosine-rule-and-area",angles="trigonometry-trig-graphs",polygons="geometry-polygon-angles";
section("From a height to a sine",area,12,[1,2,3,4,5],"Drop a perpendicular, then use two sides and the angle where they meet. Check the same construction with an obtuse angle.",
  ["A triangular banner","Two stitched edges are 14 cm and 10 cm long. They meet at 30°. If the 14 cm edge is horizontal, the height is ~10\\sin30^\\circ=5~ cm. The area is ~\\tfrac12\\times14\\times5=35~ cm². At 150° the foot moves outside the base, yet the height stays 5 cm."]);
ask("A perpendicular on an extension","AB is a horizontal base 8 cm long. AC = 16 cm and angle BAC is 150°. Find the perpendicular height from C to the line AB in cm.",
  "taAltitude",[8,16,150,0],8,"Extend AB beyond A. The acute angle between AC and this extension is 30°.",
  "The height is ~16\\sin30^\\circ~, which equals ~16\\sin150^\\circ~.","The height is 8 cm. The sloping side is twice as long.");
ask("Two given edges","You know the lengths PQ and QR. Which angle can be used with these two lengths directly in the sine formula for area?",
  "taAltitude",[12,8,45,0],"PQR","Locate the shared endpoint.",
  "PQ and QR meet at Q. Put Q between the other two letters.","Use ~\\tfrac12 PQ\\times QR\\times\\sin(\\angle PQR)~.",["QPR","PQR","PRQ"]);
ask("Swing past vertical","AB and AC keep their lengths. Angle BAC increases from 55° to 125°. How does the final area compare with the starting area?",
  "taAltitude",[9,11,55,0],"Unchanged","Reflect the arm across a vertical through A.",
  "The two angles add to 180° and have equal sines.","The heights and areas agree at the two endpoints. In between, the area reaches a maximum at 90°.",["Smaller","Unchanged","Larger"]);
ask("Measure a sloping edge","A triangular sign has AB = 12 cm, AC = 8 cm and angle BAC = 45°. Find its height above AB in cm to 2 decimal places.",
  "taAltitude",[12,8,45,0],"5.66","AC is the hypotenuse of a right triangle formed by the height.",
  "Height = ~8\\sin45^\\circ=4\\sqrt2~ cm.","This is 5.65685… cm, so the height is 5.66 cm.","precision");
ask("Keep the exact height","The same dimensions are AB = 12 cm, AC = 8 cm and angle BAC = 45°. Find the triangular sign’s area in cm² to 2 decimal places.",
  "taAltitude",[12,8,45,1],"33.94","Avoid using a height rounded to 5.66 cm.",
  "~K=\\tfrac12(12)(8)\\sin45^\\circ=24\\sqrt2~.","The area is 33.9411… cm², or 33.94 cm². Early rounding would give 33.96 cm².","precision");

section("Recover an angle or a length",area,15,[6,7,9,11,12],"Use the included angle even if it is obtuse. Work backwards by isolating a sine or the unknown side.",
  ["A fixed patch of fabric","A 24 cm² triangle has sides 8 cm and 12 cm meeting at C. Then ~\\sin C=48/(8\\times12)=0.5~. Two angles fit, 30° and 150°. Only a further condition such as ‘obtuse’ distinguishes them."]);
ask("Look beyond the maximum","The area of a triangle is 30 m². Two sides are 10 m and 8 m. Their included angle is obtuse. Find it in degrees to 1 decimal place.",
  "tgCut",[0,0.75,0],131.4,"Plot sin x = 0.75. Keep only the crossing between 90° and 180°.",
  "~\\sin x=2(30)/(10\\times8)=0.75~. The acute solution is about 48.5904°.",
  "Subtract the unrounded angle from 180°. The obtuse solution is about 131.4096°, giving 131.4°.");
ask("Set a kite panel","Two edges of a triangular panel are 9 cm and 11 cm. They meet at 125°. Find the area in cm² to 2 decimal places.",
  "taAltitude",[9,11,125,0],"40.55","Use the sine of the given angle. Its supplement gives the same height.",
  "~K=\\tfrac12(9)(11)\\sin125^\\circ~.","The result is 40.5480… cm², or 40.55 cm².","precision");
ask("Half of a frame","Two struts of lengths 7.5 m and 6.4 m enclose 72°. Find the area of the triangle they form with a third strut, in m² to 1 decimal place.",
  "taAltitude",[7.5,6.4,72,0],22.8,"The included angle is at the join of the known struts.",
  "~K=\\tfrac12(7.5)(6.4)\\sin72^\\circ=24\\sin72^\\circ~.","The triangle covers about 22.82536 m², or 22.8 m².");
ask("Mix metres and centimetres","A triangular offcut has adjacent sides 0.24 m and 18 cm, enclosing 38°. Find its area in cm² to the nearest whole square centimetre.",
  "taAltitude",[24,18,38,0],133,"Convert both lengths to centimetres first.",
  "0.24 m is 24 cm. The area is ~\\tfrac12(24)(18)\\sin38^\\circ~.","The unrounded area is about 132.98288 cm², giving 133 cm².");
ask("Colour the radii triangle","Two radii of a circle of radius 12 cm enclose 80°. Find the area between the radii and their straight chord in cm² to 1 decimal place.",
  "taAltitude",[12,12,80,0],70.9,"Both known sides are radii.",
  "~K=\\tfrac12(12)^2\\sin80^\\circ~.","This is 70.90615… cm², giving 70.9 cm².");
ask("Leave the curved strip","A circle has radius 12 cm. A chord subtends 80° at the centre. Find the area of the minor segment in cm² to 2 decimal places.",
  "taAltitude",[12,12,80,1],"29.62","The segment lies between the chord and the arc. Remove the triangle from the sector.",
  "Sector area = ~(80/360)\\pi(12)^2=32\\pi~ cm². The radii triangle has area ~72\\sin80^\\circ~ cm².",
  "~32\\pi-72\\sin80^\\circ=29.624806\\ldots~ cm², giving 29.62 cm².","precision");
ask("Replace a missing measurement","A triangular field covers 92.7 m². One side is 25 m. The next side makes 112° with it. Find the next side in metres to 1 decimal place.",
  "taAltitude",[25,7,112,0],"8.0","Solve for the unknown length before substituting. Move the arm to test your estimate.",
  "~92.7=\\tfrac12(25)x\\sin112^\\circ~.","~x=185.4/(25\\sin112^\\circ)\\approx7.998~ m, giving 8.0 m.","precision");

section("Combine triangles",polygons,14,[13,14,16,18],"Use a shared base or equal sectors. Add only pieces that do not overlap.",
  ["A parallelogram in two pieces","Adjacent sides have lengths 8 m and 15 m and enclose 30°. Cut along the diagonal opposite that angle. Both triangles have area ~\\tfrac12(8)(15)\\sin30^\\circ=30~ m². The parallelogram covers 60 m²."]);
ask("Two beds along a path","The path AB is 16 m long. Beds ABC and ABD lie on opposite sides of it. AC = 8 m, AD = 9 m, BAC = 30° and BAD = 70°. Find their combined area in m² to 1 decimal place.",
  "taSplit",[16,8,30,9,70,0],99.7,"Use AB as the base of both triangles.",
  "The two perpendicular heights are ~8\\sin30^\\circ~ and ~9\\sin70^\\circ~ m.",
  "~K=8(4+9\\sin70^\\circ)\\approx99.65787~ m². Round the total to 99.7 m².");
ask("Rearrange the tiles","A parallelogram has sides 20 cm and 7 cm with an acute angle of 40°. Find its area in cm² to 2 decimal places. The lab shows two triangular pieces rearranged along a 20 cm base.",
  "taSplit",[20,7,40,7,40,1],"89.99","Either adjacent angle gives the same height. The height is shared by both pieces.",
  "A parallelogram has area base × height. The height here is ~7\\sin40^\\circ~ cm.",
  "~K=20(7)\\sin40^\\circ=89.9902\\ldots~ cm², giving 89.99 cm².","precision");
ask("Compare the two roof faces","In a flat pattern the triangles ABC and ABD share AB = 12 cm and lie on opposite sides of AB. AC = 9 cm, AD = 8 cm, BAC = 65° and BAD = 48°. Find the difference in area in cm² to 2 decimal places.",
  "taSplit",[12,9,65,8,48,1],"13.27","The area difference is half the base times the difference in heights.",
  "ABC is taller. The difference in areas is ~6(9\\sin65^\\circ-8\\sin48^\\circ)~.",
  "Subtract before rounding. The difference is 13.26967… cm², giving 13.27 cm².","precision");
ask("A pair of neighbouring sectors","A is the centre of a regular hexagon with circumradius 12 cm. B is a vertex, and C and D are its neighbours. Find the combined area of ABC and ABD in cm² to 1 decimal place.",
  "taSplit",[12,12,60,12,60,0],124.7,"Each of the six equal angles at A measures 60°.",
  "Both triangles have two sides of 12 cm enclosing 60°.","Their combined area is ~2\\times\\tfrac12(12)^2\\sin60^\\circ=124.7076\\ldots~ cm², or 124.7 cm².");
ask("Complete the hexagon","A regular hexagon has all its vertices 12 cm from the centre. Find its full area in cm² to 1 decimal place.",
  "tpFan",[6,12,0,0],374.1,"Join all six vertices to the centre. Use unrounded triangle areas.",
  "There are six equal triangles, each with included angle 360° ÷ 6 = 60°.",
  "~K=6\\times\\tfrac12(12)^2\\sin60^\\circ=374.12297\\ldots~ cm², or 374.1 cm².");
ask("Trim an octagonal top","A regular octagon is cut from a disc of radius 11 cm with all vertices on the circle. Find the area retained in cm² to 2 decimal places.",
  "tpFan",[8,11,0,1],"342.24","Keep the eight triangles. Their central angles are all equal.",
  "Each angle is 45°. One triangle covers ~\\tfrac12(11)^2\\sin45^\\circ~ cm².",
  "Eight triangles cover ~484\\sin45^\\circ=342.23968\\ldots~ cm², giving 342.24 cm².","precision");

section("Crossing diagonals and limits",angles,14,[19,20,22,23],"Split a quadrilateral at the intersection of its diagonals. Test when a proposed area is too large or gives two possible angles.",
  ["The diagonal shortcut","Diagonals of lengths p and q meet inside a quadrilateral at angle x. Use p as a shared base. The two perpendicular heights together give ~q\\sin x~, since supplementary angles have equal sines. The area is ~\\tfrac12pq\\sin x~, even if the crossing is off-centre."]);
ask("One of the four pieces","Diagonals AB and CD cross at O. AO = 5 cm, OB = 15 cm and OC = OD = 7 cm. Angle BOC is 30°. Find the area of AOC in cm².",
  "taCross",[20,14,30,25,50,0],8.75,"AOC is supplementary to BOC. Use only the two lengths touching O in triangle AOC.",
  "Angle AOC = 150° and its sine is 0.5.",
  "~K=\\tfrac12(5)(7)\\sin150^\\circ=8.75~ cm².");
ask("Shift the crossing","A convex quadrilateral has diagonals of 25 m and 12 m meeting at 65°. The intersection divides them in the ratios 2 : 3 and 3 : 1. Find its area in m² to 1 decimal place.",
  "taCross",[25,12,65,40,75,0],135.9,"Slide O and watch the sum. Only the full diagonal lengths and their angle are needed.",
  "The two heights above and below the 25 m diagonal total ~12\\sin65^\\circ~ m.",
  "~K=\\tfrac12(25)(12)\\sin65^\\circ=135.94616\\ldots~ m², giving 135.9 m².");
ask("Largest panel","A triangle has two fixed edges of 28 cm and 17 cm. What is its maximum area in cm² and what included angle in degrees achieves it? Enter area first.",
  "taAltitude",[28,17,41,0],[238,90],"The height can never exceed the length of the swinging edge.",
  "~K=238\\sin A~. The largest possible sine is 1.","The maximum is 238 cm² at 90°.","ordered");
ask("Check a specification","A triangular shade is meant to cover 144 m². Its two fixed edges measure 18 m and 15 m. By how many square metres does the target exceed the maximum possible area?",
  "taAltitude",[18,15,60,0],9,"Try setting the included angle to 90°.",
  "For any angle the maximum area is ~\\tfrac12(18)(15)=135~ m².",
  "The target is too large by 144 − 135 = 9 m². No adjustment to the angle can remove this shortfall.");
ask("Two ways to enclose the same area","A triangular insert of area 48 cm² has edges 12 cm and 10 cm. Find all possible included angles in degrees to 1 decimal place.",
  "tgCut",[0,0.8,0],[53.1,126.9],"Rearrange for the sine. Only angles strictly between 0° and 180° qualify.",
  "~\\sin A=96/(12\\times10)=0.8~. The acute solution is about 53.1301°.",
  "Its supplement is about 126.8699°. The answers are 53.1° and 126.9°.");

section("Independent check",area,5,[24,25,26],"Find an area, recover a missing side and check both possible inclinations.");
ask("Exit · an obtuse corner","A triangular shelf has edges 25 cm and 8 cm enclosing 112°. Find its area in cm² to 2 decimal places.",
  "taAltitude",[25,8,112,0],"92.72","The height is 8 times the sine of 112°.",
  "~K=\\tfrac12(25)(8)\\sin112^\\circ~.","The area is 92.71838… cm², or 92.72 cm².","precision");
ask("Exit · missing edge","A triangle covers 39 m². One side measures 13 m and makes an angle of 30° with a second side. Find the second side in metres.",
  "taAltitude",[13,9,30,0],12,"Twice the area is the product of both lengths and the sine.",
  "~78=13x\\sin30^\\circ=6.5x~.","Divide by 6.5. The required length is 12 m.");
ask("Exit · two layouts","A triangle has sides 9 cm and 16 cm enclosing an unknown angle. Its area is 36 cm². Find both possible included angles in degrees.",
  "tgCut",[0,0.5,0],[30,150],"Draw the horizontal at 36 divided by the maximum area.",
  "~\\sin x=36/72=0.5~.","Within a triangle the two possible angles are 30° and 150°.");

export const triangleAreaDeck=assemble(course[89],groups,cards,{model:"taAltitude",seed:[14,10,30,0]},{
  hook:"If two sides stay fixed, how far can you open the angle before the area begins to shrink?",
  objective:"Derive the sine formula for area, reverse it and combine triangles to measure more complex shapes.",
  success:"I can identify the included angle, use an external height and check for zero, one or two possible angles.",
  codes:"E6.5.2 · area of a triangle and applications",
  homework:"An 18 cm diagonal separates two triangles with arms of 13 cm and 10 cm. Their angles with the diagonal are 32° and 108°. Draw the shape and calculate its area. Change just one angle to produce a different outline of equal area.",
  examples,notes:[
    ["The included angle","If the known sides are a and b and the angle between them is C, then ~K=\\tfrac12ab\\sin C~. Use one unit of length throughout and give the area in square units."],
    ["External height","For C greater than 90° the perpendicular may meet an extension. The height is still ~b\\sin C~ because ~\\sin(180^\\circ-C)=\\sin C~."],
    ["Work backwards","Use ~b=2K/(a\\sin C)~ or ~\\sin C=2K/(ab)~. For K positive, a sine below 1 gives two angles, 1 gives a right angle, and a value above 1 is impossible."],
    ["Combine areas","Use one triangle for each equal sector of a regular polygon. For a circular segment, subtract the radii triangle from the minor sector. Keep the intermediate areas unrounded."],
    ["Crossing diagonals","When diagonals p and q meet inside a quadrilateral, its area is ~\\tfrac12pq\\sin x~ where x is either angle between them."]
  ]
});
