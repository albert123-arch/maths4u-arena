import {additionalLessons} from "./public-additional-lessons";
import type {AmMixedCircularModel} from "./public-am-mixed-circular-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<AmMixedCircularModel>();
const equal="amEqualLens",unequal="amUnequalLens",fixed="amFixedSector",band="amBandData",slice="amTangentSlice",corner="amCornerCuts";
const start=(...v:number[])=>[...v,0];

section("Two equal discs",undefined,10,[1,3,4],
  "The centres O and P are distance d apart. The circles meet at A and B. For equal radii r, the line AB bisects OP at right angles. Each arc around the overlap subtends ~\\theta=2\\cos^{-1}(d/(2r))~ at its own centre. Add two matching segment areas to obtain ~r^2(\\theta-\\sin\\theta)~. For the union, count every point inside either disc just once.",
  ["Stickers with a shared patch","Two circles of radius 6 cm have centres 6 cm apart. Triangle OAP is equilateral. Doubling its angle at O gives ~\\theta=2\\pi/3~ rad. The patch has area ~36(2\\pi/3-\\sqrt3/2)=24\\pi-18\\sqrt3~ cm². The union covers ~72\\pi-(24\\pi-18\\sqrt3)=48\\pi+18\\sqrt3~ cm²."]);
ask("Trace the two arcs","Two circles each of radius 6 cm have centres 6 cm apart. Each arc bounding their overlap subtends ~k\\pi~ rad at its centre. The overlap perimeter is ~m\\pi~ cm. Enter k, then m.",equal,start(6,10,0),["2/3",8],
  "Join both centres to one intersection. Double the angle of the equilateral triangle.","Each central angle is ~2\\pi/3~ rad. Thus one arc measures ~6(2\\pi/3)=4\\pi~ cm.",
  "There are two such arcs and no straight edges, so the perimeter is ~8\\pi~ cm.","ordered");
ask("Find the common chord","Two circles have radii 5 cm and their centres are 6 cm apart. Find the common chord length in cm and then the angle of one overlap arc in radians to 3 decimal places.",equal,start(5,12,0),[8,1.855],
  "The intersection of the common chord and the line of centres is 3 cm from each centre.","Half the chord is ~\\sqrt{5^2-3^2}=4~ cm. The full chord measures 8 cm.",
  "The angle is ~2\\cos^{-1}(3/5)=1.854590\\ldots~ rad, or 1.855 rad.","ordered");
ask("Area and edge of a lens","Two discs of radius 5 cm have centres 6 cm apart. Calculate the area in cm² and then the perimeter in cm of their overlap. Give each to 2 decimal places.",equal,start(5,12,0),[22.36,18.55],
  "The common chord splits the lens into two equal segments. Keep the angle unrounded.","The angle of one arc is ~\\theta=2\\cos^{-1}(3/5)~. The combined segment area is ~25(\\theta-\\sin\\theta)\\approx22.36~ cm².",
  "The two arcs together have length ~2(5\\theta)\\approx18.55~ cm. The chord is inside the lens.","ordered");
ask("Count the overlap once","Two discs of radius 8 cm have centres 8 cm apart. Their common area is ~128\\pi/3-32\\sqrt3~ cm². Which expression gives the area of their union in cm²?",equal,start(8,10,1),"~256\\pi/3+32\\sqrt3~",
  "Adding both full discs counts the common patch twice.","Subtract one copy of the patch from ~128\\pi~. This gives ~128\\pi-(128\\pi/3-32\\sqrt3)~.",
  "Collecting the terms gives ~256\\pi/3+32\\sqrt3~ cm². The square-root term changes sign when the bracket is removed.",
  ["~128\\pi~","~256\\pi/3-32\\sqrt3~","~256\\pi/3+32\\sqrt3~","~128\\pi/3+32\\sqrt3~"]);
ask("Fence the outside only","Two circular beds of radius 10 m have centres 16 m apart. How many metres of fence run around the outside of their union? Give 2 decimal places. The model shows the same shape at a scale of 1 cm to 1 m.",equal,start(10,16,1),99.92,
  "From the two circumferences remove the two arcs inside the union.","One inside arc subtends ~\\theta=2\\cos^{-1}(8/10)~ rad. Each exposed arc has angle ~2\\pi-\\theta~.",
  "The outside length is ~20(2\\pi-\\theta)=99.923661\\ldots~ m, or 99.92 m.");

section("Use one angle at each centre",undefined,11,[6,7,9],
  "For different radii ~OA=r~ and ~PA=s~, the perpendicular bisector of AB still passes through O and P, but the two angles generally differ. Put ~d=OP~, ~\\alpha=2\\angle AOP~ and ~\\beta=2\\angle APO~ in radians. Use the cosine rule in triangle OAP. Add the two segment areas. An equivalent calculation adds both sector areas and subtracts the combined area of triangles OAP and OBP. This is ~dh~, with h equal to half the common chord.",
  ["A lens with unequal sides","Take ~r=5~, ~s=7~ and ~d=8~ cm. The cosine rule gives ~\\cos(\\alpha/2)=40/80=1/2~ and ~\\cos(\\beta/2)=88/112=11/14~. Thus ~\\alpha=2\\pi/3~ and ~\\beta=2\\cos^{-1}(11/14)~. The boundary length is ~5\\alpha+7\\beta\\approx19.81~ cm."]);
ask("Locate the common chord","Two circles of radii 13 cm and 15 cm have centres O and P, 14 cm apart. The common chord AB meets OP at M between the centres. Give OM in cm and then AB in cm. O belongs to the smaller circle.",unequal,start(1,0),[5,24],
  "Write the square of AM in two ways and put ~OM=x~.","Equate ~169-x^2=225-(14-x)^2~. Expanding and cancelling the square terms gives ~169=29+28x~, so ~x=5~.",
  "Half the chord is ~\\sqrt{169-25}=12~ cm. Hence ~AB=24~ cm.","ordered");
ask("Recover two central angles","Two circles of radii 6 cm and 8 cm have centres 10 cm apart. Find the angles subtended by the overlap arcs at the 6 cm centre and the 8 cm centre, in that order. Give radians to 3 decimal places.",unequal,start(2,0),[1.855,1.287],
  "The triangle of the centres and one intersection has sides 6, 8 and 10.","It is right-angled at the intersection. At the first centre, ~\\alpha=2\\cos^{-1}(6/10)\\approx1.855~ rad.",
  "At the second centre, ~\\beta=2\\cos^{-1}(8/10)\\approx1.287~ rad. Before rounding the two angles sum to ~\\pi~.","ordered");
ask("Select the lens boundary","Circles of radii 6 cm and 8 cm meet twice. The overlap arcs subtend ~\\alpha~ rad at the first centre and ~\\beta~ rad at the second. Which expression gives the perimeter of the overlap in cm?",unequal,start(2,0),"~6\\alpha+8\\beta~",
  "Each arc belongs to its own circle.","The curved lengths are ~6\\alpha~ cm and ~8\\beta~ cm. The common chord separates the two segments inside the overlap.",
  "Only the two curved lengths contribute, giving ~6\\alpha+8\\beta~ cm.",
  ["~8\\alpha+6\\beta~","~14(\\alpha+\\beta)~","~6\\alpha+8\\beta~","~28\\pi-6\\alpha-8\\beta~"]);
ask("Subtract two right triangles","Two discs of radii 6 cm and 8 cm have centres 10 cm apart. Calculate their common area in cm² to 2 decimal places.",unequal,start(2,0),26.57,
  "Try adding the two sector areas and removing the two triangles between the centres and the intersections.","Use ~\\alpha=2\\cos^{-1}(0.6)~ and ~\\beta=2\\cos^{-1}(0.8)~. The sectors total ~18\\alpha+32\\beta~ cm².",
  "The triangles have combined area ~2(6)(8)/2=48~ cm². Thus the overlap area is ~18\\alpha+32\\beta-48\\approx26.57~ cm².");
ask("When an overlap angle is reflex","A circle of radius 6 cm has centre O. A second circle of radius 3 cm has centre P with ~OP=4~ cm. They intersect at A and B. Which two statements are correct?",unequal,start(5,0),"Angle APO is obtuse.|The overlap arc at P is a major arc.",
  "Compare ~OA^2~ with ~AP^2+OP^2~.","Since ~36>9+16~, angle APO is obtuse. Equivalently, the cosine rule gives ~\\cos(\\angle APO)=-11/24~.",
  "The overlap angle at P is twice this obtuse angle. It exceeds ~\\pi~, so the overlap uses the longer arc of the smaller circle.",
  ["Angle APO is obtuse.","Angle APO is acute.","The overlap arc at P is a major arc.","Both overlap angles must be smaller than a half turn."]);

section("Hold the area fixed",undefined,8,[11,12,14],
  "For a sector with fixed area A, the angle and curved length depend on the radius. Rearrange ~2A=r^2\\theta=rs~ to get ~\\theta=2A/r^2~ and ~s=2A/r~. If the angle reaches a full turn, a sector with two exposed radii is no longer possible.",
  ["Change the radius","For area 36 cm² and radius 6 cm the angle is ~72/36=2~ rad and the arc is ~72/6=12~ cm. A 12 cm radius gives an angle of 0.5 rad and an arc of 6 cm. The area stays fixed although the two lengths need different borders."]);
ask("Keep a 24 cm² sector","A sector has area 24 cm² and radius 4 cm. Find its angle in radians, then its full perimeter in cm.",fixed,start(24,4),[3,20],
  "Use twice the given area to find the angle and arc length.","The angle is ~48/16=3~ rad and the arc measures ~48/4=12~ cm.",
  "Add the two radii to obtain ~12+8=20~ cm.","ordered");
ask("Triple the radius","The radius of a sector is tripled while the area stays fixed. Give the new angle as a fraction of the original angle, then the new arc length as a fraction of the original arc length.",fixed,start(18,3),["1/9","1/3"],
  "Try radii of 3 cm and 9 cm. Compare the powers of r in the denominators.","The formula ~\\theta=2A/r^2~ divides the angle by ~3^2=9~.",
  "The formula ~s=2A/r~ divides the arc by 3. The required fractions are ~1/9~ and ~1/3~.","ordered");
ask("The same area and the same border","A sector of area 48 cm² has radius 6 cm. A second sector has the same area and perimeter but a different radius. Find the second radius in cm.",fixed,start(48,6),8,
  "Work out the common perimeter, then solve for the other positive radius.","The first perimeter is ~12+96/6=28~ cm. Hence ~2r+96/r=28~, or ~(r-6)(r-8)=0~.",
  "The other radius is 8 cm. Its angle is ~96/64=1.5~ rad, less than a full turn.");
ask("Smallest feasible whole radius","A sector must have area 54 cm² and two exposed radii. The radius is a whole number of centimetres. Find its smallest possible value.",fixed,start(54,4),5,
  "The area of the whole disc must exceed 54 cm².","For radius 4 cm the disc area is ~16\\pi<54~ cm², so this and all smaller radii fail.",
  "For radius 5 cm the angle is ~108/25=4.32~ rad, less than ~2\\pi~. The smallest radius is 5 cm.");

section("Measure two arcs and the width",undefined,8,[15,16,18],
  "In a ring sector let the inner and outer arcs have lengths ~s_1~ and ~s_2~, and let ~w=R-r~ be the width. Subtract the two arc equations. This gives ~s_2-s_1=w\\theta~. Factor the difference of the two squared radii in the area formula to obtain ~A=\\tfrac12w(s_1+s_2)~.",
  ["A strip measured with string","Two arcs measure 8 cm and 14 cm and the width is 3 cm. The angle is ~(14-8)/3=2~ rad. Hence the radii are 4 cm and 7 cm. The area is ~3(8+14)/2=33~ cm² and the perimeter is ~8+14+6=28~ cm."]);
ask("Obtain the common angle","The two arcs of a ring sector measure 10 cm and 18 cm. Its radial width is 4 cm. Give the angle in radians and then the inner radius in cm.",band,start(10,8,4),[2,5],
  "The difference between the arcs comes from the extra 4 cm of radius.","Subtract to get ~4\\theta=18-10=8~, so ~\\theta=2~ rad.",
  "The inner radius is the shorter arc divided by the angle, ~10/2=5~ cm.","ordered");
ask("Area without the radii","A ring sector has arcs of length 12 cm and 21 cm and width 5 cm. Give its area in cm² and then its perimeter in cm.",band,start(12,9,5),[82.5,43],
  "The average of the two arc lengths is the length of the arc halfway across the width.","Multiply this average by the width to get ~5(12+21)/2=82.5~ cm².",
  "The perimeter uses both arcs and two ends, so it is ~12+21+2(5)=43~ cm.","ordered");
ask("Recover the width","The area of a ring sector is 56 cm². Its arcs measure 10 cm and 18 cm. Find the width in cm and then the angle in radians.",band,start(10,8,3),[4,2],
  "Vary the width in the model, then confirm it by solving an equation.","Using the average arc length gives ~56=14w~, so the width is 4 cm.",
  "The angle is ~(18-10)/4=2~ rad.","ordered");
ask("Can a band close too far?","A proposed ring sector has arc lengths 6 cm and 19 cm and width 2 cm. The two radial ends must be separate and the arcs cannot overlap themselves. Which conclusion is correct?",band,start(6,12,2),"It is impossible because the angle exceeds a full turn.",
  "The model reaches an outer arc of 18 cm with these settings. Calculate the angle needed for the extra centimetre.","The required angle is ~(19-6)/2=6.5~ rad, which exceeds ~2\\pi~.",
  "The arcs would start to overlap themselves, so this design is impossible.",
  ["It is possible because both lengths are positive.","It is impossible because the angle exceeds a full turn.","It is possible with an angle of 6 rad.","It is impossible because all ring sectors must have angles below pi."]);

section("A gap beside one tangent",undefined,8,[19,20,22],
  "A tangent at A meets the extension of radius OB at P. Put ~\\theta=\\angle AOP~. The triangle OAP is right-angled at A. The gap is the triangle with sector OAB removed. Its boundary follows AP, the short length ~BP=OP-r~ and arc AB.",
  ["A tangent at 45 degrees","For radius 6 cm and ~\\theta=\\pi/4~ rad, ~AP=6~ cm and ~OP=6\\sqrt2~ cm. The gap has area ~18-9\\pi/2~ cm². Its boundary length is ~6+(6\\sqrt2-6)+3\\pi/2=6\\sqrt2+3\\pi/2~ cm."]);
ask("Find the exposed part","A circle has centre O and radius 5 cm. The tangent at A meets ray OB at P beyond B, with ~\\angle AOP=\\pi/3~ rad. Give OP and then BP in cm.",slice,start(5,8,1),[10,5],
  "Use cosine in the right triangle OAP.","Since ~5/OP=\\cos(\\pi/3)=1/2~, the hypotenuse OP is 10 cm.",
  "Only the part beyond B borders the gap. This is ~10-5=5~ cm.","ordered");
ask("Trace the small gap","A circle has radius 8 cm. Its tangent at A meets the extension of radius OB at P, with ~\\angle AOP=0.7~ rad. Choose all three lengths in cm that enclose the gap outside sector OAB and inside triangle OAP.",slice,start(8,4,0),"~8\\tan(0.7)~|~8/\\cos(0.7)-8~|~5.6~",
  "Identify the tangent, the exposed part of the hypotenuse and the arc.","The tangent is ~8\\tan(0.7)~ cm. Subtract the radius from OP to get ~8/\\cos(0.7)-8~ cm.",
  "The final piece is arc AB of length ~8(0.7)=5.6~ cm. OA and OB are internal construction lines for the calculation.",
  ["~8\\tan(0.7)~","~8/\\cos(0.7)~","~8/\\cos(0.7)-8~","~5.6~"]);
ask("One triangle, one sector","OA is an 8 cm radius and AP is tangent at A. Point B is on OP with ~OB=8~ cm. Given ~\\angle AOP=0.7~ rad, find the area of the gap bounded by AP, PB and the minor arc BA in cm² to 2 decimal places.",slice,start(8,4,0),4.55,
  "Calculate the area of a single right triangle.","The triangle has area ~\\tfrac12(8)(8\\tan(0.7))=32\\tan(0.7)~ cm². The sector area is ~32(0.7)~ cm².",
  "The gap has area ~32(\\tan(0.7)-0.7)\\approx4.55~ cm².");
ask("Edge length from a right triangle","A tangent AP to a circle of centre O and radius 6 cm meets the extension of radius OB at P. The angle AOP is 1 rad. Find the length around AP, PB and the minor arc BA in cm to 2 decimal places.",slice,start(6,7,0),20.45,
  "Find OP before subtracting OB. Use radians throughout.","The lengths are ~AP=6\\tan(1)~, ~PB=6/\\cos(1)-6~ and ~s=6(1)~, all in cm.",
  "The negative 6 and the arc length cancel. The total is ~6\\tan(1)+6/\\cos(1)\\approx20.45~ cm.");

section("Cut away a corner",undefined,8,[23,24,26],
  "A quarter-disc is removed from a rectangle with its centre at a corner. Each cut removes two straight lengths r and adds one quarter-circle arc. The material lost has area ~\\pi r^2/4~. Count a second cut separately when the removed regions do not intersect.",
  ["Change one corner","A 16 cm by 10 cm plate loses a quarter-disc of radius 4 cm. The remaining area is ~160-4\\pi~ cm². The old perimeter is 52 cm. Remove 8 cm and add an arc of length ~2\\pi~ cm to obtain ~44+2\\pi~ cm."]);
ask("Measure what disappeared","A quarter-disc of radius 6 cm is cut from a rectangle, centred on a corner. Give the total straight length removed in cm, then k if the arc added measures ~k\\pi~ cm.",corner,start(18,14,6,1),[12,3],
  "Count the change on both sides that meet at the corner.","The two straight pieces total ~2(6)=12~ cm.",
  "The new angle is ~\\pi/2~ rad, so the arc measures ~6(\\pi/2)=3\\pi~ cm.","ordered");
ask("An exact outline","A 20 cm by 12 cm rectangle loses one quarter-disc of radius 4 cm centred at a corner. Its new perimeter is ~(a+b\\pi)~ cm. Enter the integers a and b in order.",corner,start(20,12,4,1),[56,2],
  "Start with the old perimeter. Replace two pieces by one arc.","The exposed straight length is ~2(20+12)-2(4)=56~ cm.",
  "The new arc length is ~4(\\pi/2)=2\\pi~ cm. The perimeter is ~56+2\\pi~ cm.","ordered");
ask("Two opposite corners","Two separate quarter-discs of radius 6 cm are removed from opposite corners of a 22 cm by 14 cm plate. Give a and b if the area left is ~(a-b\\pi)~ cm², where a and b are integers.",corner,start(22,14,6,2),[308,18],
  "The two removed regions together have the area of a semicircle.","The rectangle has area ~22(14)=308~ cm².",
  "The cutouts have total area ~2\\pi(6^2)/4=18\\pi~ cm², leaving ~308-18\\pi~ cm².","ordered");
ask("Infer the cut radius","Two equal quarter-discs centred on opposite corners are removed from a 24 cm by 16 cm plate. The area lost is ~8\\pi~ cm². Find the cut radius in cm, then the total straight length left on the boundary in cm.",corner,start(24,16,3,2),[4,64],
  "Use the area loss to find the radius, then count four removed straight pieces.","Solve ~\\pi r^2/2=8\\pi~ to get ~r^2=16~, so the radius is 4 cm.",
  "The original perimeter is 80 cm. After four pieces of 4 cm are removed, 64 cm of straight edge remains.","ordered");
ask("Does cutting always lengthen the edge?","One quarter-disc of radius r is removed at a corner. Which statement about the new perimeter is correct for every positive r that fits?",corner,start(16,12,5,1),"It decreases by ~(2-\\pi/2)r~.",
  "Compare the new arc with the two old straight pieces.","The removed lengths total ~2r~ and the new arc measures ~\\pi r/2~.",
  "Since ~\\pi/2<2~, the old straight length is larger. The decrease is ~(2-\\pi/2)r~.",
  ["It increases by ~\\pi r/2~.","It stays the same.","It decreases by ~(2-\\pi/2)r~.","It decreases by ~2r~."]);

section("Exit check",undefined,7,[28,29,30],
  "Decide whether an edge is exposed, shared or removed. Write the equations before calculating and keep any inverse trigonometric values unrounded. Check angles against a full turn and areas against the original shapes.",
  ["Check a proposed band","A 3 cm wide band has arcs 6 cm and 15 cm. Its angle is ~9/3=3~ rad. The area is ~3(6+15)/2=31.5~ cm². The radii 2 cm and 5 cm give the same area by subtraction of sectors."]);
ask("Exit · the total covered area","Two discs each of radius 5 cm have centres 8 cm apart. Find the area of their union in cm² to 2 decimal places.",equal,start(5,16,1),"148.90",
  "Subtract one overlap from the sum of the two whole areas.","Use ~\\theta=2\\cos^{-1}(4/5)~. The overlap is ~25(\\theta-\\sin\\theta)\\approx8.175055~ cm².",
  "Thus ~50\\pi-25(\\theta-\\sin\\theta)\\approx148.90~ cm². This exceeds the area of one disc and is less than the sum of both.","precision");
ask("Exit · find the outer radius","Two concentric arcs of a ring sector have lengths 8 cm and 20 cm. Its width is 6 cm. Enter the outer radius in cm, then the area in cm².",band,start(8,12,6),[10,84],
  "First determine the angle shared by the two arcs.","The angle is ~(20-8)/6=2~ rad. Hence the outer radius is ~20/2=10~ cm.",
  "The area is ~6(8+20)/2=84~ cm². The inner radius is 4 cm, giving ~\\tfrac12(100-16)(2)=84~ cm².","ordered");
ask("Exit · a quarter-disc cut","A rectangle 18 cm by 12 cm loses a quarter-disc of radius 6 cm centred at one corner. Find the remaining area in cm², then its perimeter in cm. Give each to 2 decimal places.",corner,start(18,12,6,1),[187.73,57.42],
  "Remove a quarter of the disc and replace two old side lengths with one arc.","The remaining area is ~216-9\\pi\\approx187.73~ cm².",
  "The perimeter is ~60-12+3\\pi\\approx57.42~ cm. The straight lengths along the cutout radii have been removed.","ordered");

export const amMixedCircularDeck=assemble(additionalLessons[55],groups,cards,{model:equal,seed:start(6,10,0)},{
  hook:"Two circular sprinklers wet a common patch. What area is watered, and which arcs actually surround it?",
  objective:"Combine radian measure, triangle geometry and area constraints to solve problems with several connected steps.",
  success:"I can choose the right angles for overlapping discs, test a proposed design and trace the changed edge of a cutout.",
  codes:"0606 · 9.1 · Mixed circular measure",
  homework:"Two circular discs of radius 10 cm have centres 16 cm apart. Find the common area and its perimeter to 2 decimal places. A band has arcs 12 cm and 20 cm with width 4 cm. Find the radii and area. A 20 cm by 14 cm panel loses two quarter-discs of radius 4 cm at opposite corners. Give the remaining area and perimeter exactly.",
  examples,notes:[
    ["Overlap","For equal circles, ~A=r^2(\\theta-\\sin\\theta)~ with ~\\theta=2\\cos^{-1}(d/(2r))~."],
    ["Union","Count both disc areas and subtract one copy of the overlap."],
    ["Fixed area","~\\theta=2A/r^2~ and ~s=2A/r~."],
    ["Ring sector","~w\\theta=s_2-s_1~ and ~2A=w(s_1+s_2)~."],
    ["Trace","Remove hidden straight lengths before adding any new arcs."]
  ]
});
