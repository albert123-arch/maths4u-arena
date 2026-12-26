import {additionalLessons} from "./public-additional-lessons";
import {chordMark,type AmChordsAndSegmentsModel} from "./public-am-chords-and-segments-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<AmChordsAndSegmentsModel>();
const right="amRightChord",direct="amHalfAngleChord",border="amSegmentBorder",layers="amCutSegment",compare="amComplementarySegment";
const card=(i:number,hidden=0)=>[i,hidden,0,0];
const turn=(r:number,t:number,...option:number[])=>[r,chordMark(t),...option,0];
const pi=Math.PI;

section("Drop a perpendicular",undefined,10,[1,2,4],
  "A chord AB is a straight line segment joining two points on a circle. Let O be the centre and let OM meet AB at right angles at M. The two right triangles share OM and have equal hypotenuses OA and OB, so they are congruent. Hence ~AM=MB~. The perpendicular also bisects the angle at O.",
  ["A brace across a circular frame","A frame has radius 10 cm. Its brace AB lies 6 cm from O. In the right triangle OMA, ~AM=\\sqrt{10^2-6^2}=8~ cm. The brace spans both halves, so ~AB=16~ cm. The perpendicular gap from M to the nearer arc is ~10-6=4~ cm."]);
ask("Half the chord first","A chord AB lies 3 cm from the centre O of a circle of radius 5 cm. M is the foot of the perpendicular from O. Give AM and then AB in cm.",right,card(1),[4,8],
  "OA is the hypotenuse. The perpendicular meets the midpoint.","Use ~AM^2=OA^2-OM^2=25-9=16~. Therefore ~AM=4~ cm.",
  "The two halves are equal, so ~AB=2(4)=8~ cm.","ordered");
ask("Locate a beam","A beam spans a circular window of radius 13 cm. Its ends lie on the circle and its length is 24 cm. Find its perpendicular distance from the centre in cm.",right,card(2,1),5,
  "Only half the beam belongs to either right triangle.","The half-chord is 12 cm. With radius 13 cm, ~OM^2=13^2-12^2=25~.",
  "The distance is the positive square root, 5 cm. The whole 24 cm beam cannot be a leg of a triangle with hypotenuse 13 cm.");
ask("Radius from a cross-section","A straight chord is 12 cm long and its midpoint is 8 cm from the centre. What is the radius in cm?",right,card(3,2),10,
  "Join one endpoint to the centre.","The half-chord and perpendicular have lengths 6 cm and 8 cm.",
  "The radius is ~\\sqrt{6^2+8^2}=10~ cm.");
ask("Depth of an arch","An arch is the smaller arc above a horizontal chord of length 30 cm in a circle of radius 17 cm. Find the distance from the centre to the chord, then the vertical rise from the midpoint of the chord to the top of the arch. Give both in cm.",right,card(4,1),[8,9],
  "The centre, midpoint and top lie on one straight line.","The half-chord is 15 cm. The centre lies ~\\sqrt{17^2-15^2}=8~ cm below the chord.",
  "The top is 17 cm above the centre, so the rise is ~17-8=9~ cm.","ordered");
ask("Which chord is longer?","Two parallel chords of a circle of radius 13 cm lie 5 cm and 12 cm from its centre. Select both true statements.",right,card(5),"The nearer chord is 24 cm long.|The two lengths differ by 14 cm.",
  "Check cards 2 and 5. Use the same radius in both triangles.","The half-lengths are ~\\sqrt{169-25}=12~ and ~\\sqrt{169-144}=5~ cm.",
  "The nearer chord measures 24 cm and the farther one measures 10 cm. Their difference is 14 cm.",
  ["The farther chord is 24 cm long.","The nearer chord is 24 cm long.","The two lengths differ by 7 cm.","The two lengths differ by 14 cm."]);

section("Find a chord from the angle",undefined,10,[6,7,9,11],
  "Write ~\\theta~ for the smaller angle AOB in radians. With OM perpendicular to AB, the angle AOM is ~\\theta/2~. Sine gives ~AM=r\\sin(\\theta/2)~, so the whole chord is ~AB=2r\\sin(\\theta/2)~. Cosine gives ~OM=r\\cos(\\theta/2)~. Set the calculator to radians and keep intermediate values unrounded.",
  ["A right angle at the centre","For radius 6 cm and angle ~\\pi/2~ rad, the half-angle is ~\\pi/4~. Thus ~AB=12\\sin(\\pi/4)=6\\sqrt2~ cm. Check with Pythagoras in AOB, where ~AB^2=6^2+6^2~."]);
ask("A familiar half-angle","An 8 cm radius circle has a chord subtending ~\\pi/3~ rad at the centre. Find the chord length in cm.",direct,turn(8,pi/3),8,
  "Use the sine of one sixth of pi.","Half the angle is ~\\pi/6~ rad, and ~\\sin(\\pi/6)=1/2~.",
  "Hence ~AB=2(8)(1/2)=8~ cm. Triangle AOB is equilateral.");
ask("Cut a straight slot","A slot follows the chord of an arc of radius 10 cm and angle 1.2 rad. Give its length in cm to 2 decimal places.",direct,turn(10,1.2),11.29,
  "The slot runs straight between the endpoints.","The half-angle is 0.6 rad. Evaluate ~20\\sin(0.6)=11.292849\\ldots~ cm.",
  "The slot measures 11.29 cm. This is shorter than the 12 cm arc.");
ask("An exact length","A chord in a circle of radius 9 cm subtends ~2\\pi/3~ rad. Choose its exact length in cm.",direct,turn(9,2*pi/3),"~9\\sqrt3~",
  "Halve the angle before taking its sine.","The half-angle is ~\\pi/3~ rad, so the half-chord is ~9\\sqrt3/2~ cm.",
  "Twice this length gives ~9\\sqrt3~ cm.",
  ["~9\\sqrt3/2~","~6\\pi~","~9\\sqrt3~","~9\\sqrt2~"]);
ask("Two sides of the right triangle","A circle has radius 7 cm and angle AOB of 2.4 rad. The perpendicular from O to AB meets it at M. Find AB, then OM in cm, each to 2 decimal places.",direct,turn(7,2.4),[13.05,2.54],
  "One answer uses twice the opposite side. The other uses the adjacent side once.","The half-angle is 1.2 rad. Thus ~AB=14\\sin(1.2)\\approx13.04855~ cm.",
  "The perpendicular is ~OM=7\\cos(1.2)\\approx2.53650~ cm. The rounded answers are 13.05 cm and 2.54 cm.","ordered");
ask("Find the radius instead","A chord of length ~7\\sqrt2~ cm subtends a right angle at the centre. Find the radius in cm.",direct,turn(6,pi/2),7,
  "The figure starts with a trial radius. Write an equation in r.","The chord is ~2r\\sin(\\pi/4)=r\\sqrt2~ cm.",
  "Equate this to ~7\\sqrt2~ and divide by ~\\sqrt2~ to obtain ~r=7~ cm.");
ask("Recover the angle","A circle has radius 5 cm and chord length 8 cm. Find the smaller angle at the centre in radians to 3 decimal places.",right,card(1,1),1.855,
  "Use inverse sine to obtain the half-angle, then double it.","The ratio is ~AM/OA=4/5~. Thus ~\\theta=2\\sin^{-1}(4/5)=1.854590\\ldots~ rad.",
  "This rounds to 1.855 rad. The smaller central angle is between 0 and ~\\pi~.");

section("Walk the boundary",undefined,9,[12,14,16],
  "A circular segment is the region bounded by one chord and one arc. Its perimeter is the length of that arc plus the chord. Both pieces of the disc share the same chord. Their arc angles are ~\\theta~ and ~2\\pi-\\theta~. A diameter divides the disc into two semicircles.",
  ["A small curved tile","A segment has radius 5 cm and minor arc angle 1.6 rad. The arc is ~5(1.6)=8~ cm and the chord is ~10\\sin(0.8)~ cm. The perimeter is ~8+10\\sin(0.8)\\approx15.17~ cm. The radii drawn inside the construction do not belong to the tile edge."]);
ask("Count the exposed edges","A small circular segment has radius 8 cm and central angle 1.5 rad. Which two lengths in cm form its perimeter?",border,turn(8,1.5,0),"~12~|~16\\sin(0.75)~",
  "Start at one end of the arc and return along the straight edge.","The curved part measures ~8(1.5)=12~ cm. The chord measures ~2(8)\\sin(1.5/2)~ cm.",
  "The straight contribution is ~16\\sin(0.75)~ cm. The two radii would belong to the perimeter of the sector.",
  ["~12~","~16~","~8\\sin(1.5)~","~16\\sin(0.75)~"]);
ask("An exact border","A segment has radius 6 cm and smaller angle ~\\pi/3~ rad. Write the minor segment perimeter as ~(a+b\\pi)~ cm, where a and b are integers. Enter a, then b.",border,turn(6,pi/3,0),[6,2],
  "Keep the arc length exact and use the sine of the half-angle.","The arc is ~6(\\pi/3)=2\\pi~ cm. The chord is ~12\\sin(\\pi/6)=6~ cm.",
  "Thus ~P=6+2\\pi~ cm, with ~a=6~ and ~b=2~.","ordered");
ask("Take the long way back","A chord subtends ~\\pi/2~ rad at the centre of a circle of radius 10 cm. Find the major segment perimeter in cm to 2 decimal places.",border,turn(10,pi/2,1),61.27,
  "The chord stays fixed when the other arc is selected.","The major arc measures ~10(2\\pi-\\pi/2)=15\\pi~ cm. The chord is ~20\\sin(\\pi/4)=10\\sqrt2~ cm.",
  "The sum is ~15\\pi+10\\sqrt2\\approx61.27~ cm.");
ask("A straight cut across the centre","A disc of radius 7 cm is divided into two semicircles. The perimeter of one piece is ~(a+b\\pi)~ cm for integers a and b. Give a, then b.",border,turn(7,pi,0),[14,7],
  "The chord is now the diameter.","The straight edge measures ~2(7)=14~ cm. The arc measures ~7\\pi~ cm.",
  "The perimeter is ~14+7\\pi~ cm. The other piece has the same perimeter.","ordered");
ask("New edges after cutting","A disc of radius 8 cm is cut along a chord subtending 2 rad at the centre. By how many cm does the sum of the two separate perimeters exceed the original circumference? Give 2 decimal places.",border,turn(8,2,0),26.93,
  "When the two boundaries are added, the arcs together make exactly one circumference.","The extra length consists of two copies of the chord, each ~16\\sin(1)~ cm.",
  "Thus the increase is ~32\\sin(1)\\approx26.93~ cm. Round after doubling the unrounded chord.");

section("Remove the triangle",undefined,11,[17,18,19,21],
  "Draw the two radii. The smaller sector consists of triangle AOB and the minor segment. The area of a triangle with two sides a and b and included angle C is ~\\tfrac12 ab\\sin C~. Both sides here have length r. Subtract the triangle area from the sector area to obtain ~\\tfrac12 r^2(\\theta-\\sin\\theta)~. Use radians throughout.",
  ["An area in three layers","A sector of radius 6 cm has angle 1.6 rad. Its area is ~18(1.6)=28.8~ cm². The triangle has area ~18\\sin(1.6)\\approx17.9923~ cm². The segment has area ~18(1.6-\\sin(1.6))\\approx10.81~ cm²."]);
ask("Which region remains?","A sector of radius 9 cm and angle 1.4 rad contains a triangle formed by its two radii and the chord. Select the expression for the area of the minor segment in cm².",layers,turn(9,1.4,0),"~40.5(1.4-\\sin(1.4))~",
  "Switch from Sector to Triangle and then to Segment.","The factor ~r^2/2~ is ~81/2=40.5~. The sector area is ~40.5(1.4)~ and the triangle area is ~40.5\\sin(1.4)~.",
  "Subtracting gives ~40.5(1.4-\\sin(1.4))~ cm². The triangle formula uses the full included angle.",
  ["~40.5(1.4+\\sin(1.4))~","~40.5(1.4-\\sin(1.4))~","~40.5(1.4-\\sin(0.7))~","~9(1.4-\\sin(1.4))~"]);
ask("Area of the triangle","A chord subtends 2.5 rad in a circle of radius 6 cm. Give the sector area, then the area of the triangle with the two radii, in cm². Round the triangle area to 2 decimal places.",layers,turn(6,2.5,1),[45,10.77],
  "Compare the angle itself with its sine.","The sector area is ~18(2.5)=45~ cm².",
  "The triangle area is ~18\\sin(2.5)=10.772498\\ldots~ cm², or 10.77 cm².","ordered");
ask("Area of a curved offcut","A straight cut removes the smaller segment of a disc of radius 10 cm. Its central angle is 2.4 rad. Find the area removed in cm² to 2 decimal places.",layers,turn(10,2.4,2),86.23,
  "The sector and triangle have the same angle at the centre.","The sector area is 120 cm². The triangle area is ~50\\sin(2.4)\\approx33.773159~ cm².",
  "The area removed is ~50(2.4-\\sin(2.4))\\approx86.23~ cm².");
ask("A quarter turn","A chord subtends a right angle in a circle of radius 8 cm. The minor segment area has the form ~(a\\pi-b)~ cm² for integers a and b. Enter a, then b.",layers,turn(8,pi/2,2),[16,32],
  "The sector covers a quarter of the disc.","The sector area is ~64\\pi/4=16\\pi~ cm². The triangle is right-angled with two sides of 8 cm.",
  "Subtract its area, ~8(8)/2=32~ cm², to obtain ~16\\pi-32~ cm².","ordered");
ask("A scale model","Two circular segments have the same smaller central angle of 1.3 rad. The radius of the larger circle is three times that of the smaller circle. Give the multiplier for the chord length and then the multiplier for the segment area.",layers,turn(4,1.3,2),[3,9],
  "Try radii of 4 cm and 12 cm. Which factors in the formulas change?","At fixed angle, the chord ~2r\\sin(\\theta/2)~ is proportional to r, giving length multiplier 3.",
  "The area ~\\tfrac12 r^2(\\theta-\\sin\\theta)~ is proportional to ~r^2~, giving area multiplier ~3^2=9~.","ordered");

section("Account for the larger piece",undefined,12,[22,23,24,27],
  "A chord splits the disc into two segments. Subtract the minor segment area from ~\\pi r^2~ to get the major segment area. As a second check, start with the reflex sector of angle ~2\\pi-\\theta~ and add the central triangle. Keep ~\\theta~ as the smaller angle when finding the positive area of that triangle.",
  ["Check by addition","Take a radius of 7 cm and smaller angle 2.2 rad. The major segment contains the reflex sector and triangle. Its area is ~\\tfrac{49}{2}(2\\pi-2.2+\\sin(2.2))\\approx119.85~ cm². Alternatively subtract ~\\tfrac{49}{2}(2.2-\\sin(2.2))~ from ~49\\pi~."]);
ask("Two valid methods","A chord cuts off a minor segment. Let D be the area of the disc, S the smaller sector area and T the central triangle area. Choose both expressions for the major segment area.",compare,turn(7,2.2,1),"~D-(S-T)~|~(D-S)+T~",
  "Check which piece contains the triangle when you change sides.","The small segment has area ~S-T~, so the larger area is ~D-(S-T)~.",
  "Expanding gives ~D-S+T~. This adds the triangle to the reflex sector of area ~D-S~.",
  ["~D-(S-T)~","~D-S-T~","~(D-S)+T~","~D-T~"]);
ask("Leave pi exact","A chord subtends ~\\pi/2~ rad in a circle of radius 10 cm. The major segment area is ~(a\\pi+b)~ cm² for integers a and b. Give a, then b.",compare,turn(10,pi/2,1),[75,50],
  "The larger segment contains a three-quarter disc and a right triangle.","The reflex sector has area ~3(100\\pi)/4=75\\pi~ cm².",
  "The right triangle contributes ~10(10)/2=50~ cm². The full area is ~75\\pi+50~ cm².","ordered");
ask("Keep the unrounded value","A circular panel of radius 8 cm is cut along a chord subtending 1.8 rad. Find the area of the larger piece in cm² to 2 decimal places.",compare,turn(8,1.8,1),174.63,
  "Keep the smaller segment in calculator memory until the last step.","The smaller area is ~32(1.8-\\sin(1.8))=26.436875\\ldots~ cm².",
  "Subtract that expression from ~64\\pi~ to get ~174.625054\\ldots~ cm². This rounds to 174.63 cm². Subtracting 26.44 too early would change the answer.");
ask("Start with a reflex angle","A circular segment of radius 5 cm is bounded by an arc with central angle ~4\\pi/3~ rad and its chord. Give the segment area in cm² to 2 decimal places.",compare,turn(5,2*pi/3,1),63.19,
  "Use the smaller angle for the triangle and the given reflex angle for the sector.","The smaller angle is ~2\\pi/3~ rad. The sector area is ~50\\pi/3~ cm² and the triangle area is ~25\\sqrt3/4~ cm².",
  "The segment contains both. Its area is ~50\\pi/3+25\\sqrt3/4\\approx63.19~ cm².");
ask("What percentage was removed?","A disc of radius 6 cm loses its minor segment of angle 2.5 rad. What percentage of the original area is removed? Give the number to 1 decimal place.",compare,turn(6,2.5,0),30.3,
  "Divide the segment area by the area of the whole disc.","The fraction is ~18(2.5-\\sin(2.5))/(36\\pi)~. The radius squared cancels.",
  "Multiplying by 100 gives ~30.2637\\ldots~ percent, or 30.3 percent.");
ask("An area from a measured chord","A circle of radius 10 cm has a chord of length 12 cm. Find the smaller segment area in cm² to 2 decimal places.",right,card(3,1),16.35,
  "Recover the angle using the half-chord. Use the perpendicular for the triangle area.","The half-chord is 6 cm, giving ~\\theta=2\\sin^{-1}(6/10)~. The perpendicular is ~\\sqrt{100-36}=8~ cm, so the triangle area is ~12(8)/2=48~ cm².",
  "The sector area is ~50\\theta~. Thus the segment area is ~100\\sin^{-1}(0.6)-48\\approx16.35~ cm².");

section("Exit check",undefined,8,[28,29,30],
  "Sketch the chosen segment before calculating. Mark its boundary, label the smaller angle in radians and decide which regions to add or subtract. Use the diameter as a check on chord length and the area of a disc as a check on area.",
  ["Two different boundaries","For radius 4 cm and angle 2 rad the sector perimeter is ~8+8=16~ cm. The minor segment perimeter is ~8+8\\sin(1)\\approx14.73~ cm. Replacing the two radii by a chord changes the boundary even though the arc stays fixed."]);
ask("Exit · central angle","A chord is 24 cm long on a circle of radius 13 cm. Find its smaller central angle in radians to 3 decimal places.",right,card(2,1),2.352,
  "Halve the chord, then use inverse sine.","Each half is 12 cm. The sine of the half-angle is ~12/13~.",
  "Doubling gives ~2\\sin^{-1}(12/13)=2.352010\\ldots~ rad, or 2.352 rad.");
ask("Exit · perimeter and area","The minor segment in a circle of radius 12 cm has central angle 1.5 rad. Enter its perimeter in cm, then its area in cm². Give both to 2 decimal places.",border,turn(12,1.5,0),[34.36,36.18],
  "Use the half-angle for the chord and the full angle for the triangle area.","The perimeter is ~12(1.5)+24\\sin(0.75)\\approx34.36~ cm.",
  "The area is ~72(1.5-\\sin(1.5))\\approx36.18~ cm². Only the second result uses square units.","ordered");
ask("Exit · the piece kept","A 9 cm radius disc is cut along a chord whose smaller central angle is 2 rad. The larger piece is kept. Find the area kept in cm² to 2 decimal places.",compare,turn(9,2,1),"210.30",
  "Subtract the entire minor segment from the disc.","The minor segment area is ~\\tfrac{81}{2}(2-\\sin(2))\\approx44.173454~ cm².",
  "The area kept is ~81\\pi-\\tfrac{81}{2}(2-\\sin(2))=210.295550\\ldots~ cm², which rounds to 210.30 cm².","precision");

export const amChordsAndSegmentsDeck=assemble(additionalLessons[53],groups,cards,{model:right,seed:card(8)},{
  hook:"A carpenter cuts a straight line across a round panel. Which measurements give the length of the cut, the edging needed and the area of the offcut?",
  objective:"Use a perpendicular and radian measure to find chord lengths, segment perimeters and the areas of both pieces of a disc.",
  success:"I can select a half-angle or a full angle for the right calculation and explain when the triangle is added or subtracted.",
  codes:"0606 · 9.1 · Chords and circular segments",
  homework:"A chord lies 7 cm from the centre of a circle of radius 25 cm. Find its length and the depth of the minor segment. For another circle of radius 11 cm, the smaller angle is 2.2 rad. Calculate the minor segment perimeter and the areas of both segments to 2 decimal places. Explain how to check your areas before rounding.",
  examples,notes:[
    ["Bisect","The perpendicular from the centre bisects the chord and its central angle."],
    ["Chord","~AB=2r\\sin(\\theta/2)~ for smaller angle ~\\theta~ in radians."],
    ["Perimeter","Add the chord to the arc of the chosen segment."],
    ["Minor segment","Subtract the triangle to obtain ~\\tfrac12 r^2(\\theta-\\sin\\theta)~."],
    ["Major segment","Subtract the minor segment from the disc or add the triangle to the reflex sector."]
  ]
});
