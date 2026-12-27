import {advancedLessons} from "./public-advanced-lessons";
import type {P1CompositesModel} from "./public-p1-composites-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<P1CompositesModel>();
const track="p1TrackEnds",strip="p1AnnularStrip",lens="p1DiscLens",pair="p1UnequalDiscs",rope="p1TautLoop";
const start=(...v:number[])=>[...v,0];


section("Trace only the exposed edges",undefined,8,[1,3,5],
  "Imagine running a finger round the edge of a shape. Mark each straight piece and each arc exactly once. At a join, the two edges in contact become internal. For area, mark regions that fill the shape without overlapping. A rectangle with a semicircle attached to each short end is a useful first model.",
  ["A label with rounded ends","A label is 20 cm long from tip to tip and 6 cm wide. Each semicircular end has radius 3 cm. The rectangle between the ends has length ~20-6=14~ cm. The exposed boundary measures ~28+6\\pi~ cm and the area is ~84+9\\pi~ cm²."]);
ask("Walk round the training loop","Two straight runs of 18 m each are joined by semicircular ends of radius 4 m. The loop length is ~a+b\\pi~ metres. Give a, then b.",
  track,start(18,4,0),[36,8],"Split the model, then put it back together. Which straight edges are hidden?",
  "The two straight runs total 36 m. Each semicircular arc is ~4\\pi~ m long. The diameters are joins inside the loop.",
  "The length is ~36+8\\pi~ m. The coefficients are 36 and 8.","ordered");
ask("Resurface a play area","A rectangle 13 m by 10 m has an outward semicircle on each 10 m side. Its total area is ~130+k\\pi~ m². Find k.",
  track,start(13,5,1),25,"The two semicircles combine into a disc whose diameter is 10 m.",
  "The rectangle has area ~13(10)=130~ m². Each curved end has radius 5 m.",
  "The ends add ~\\pi(5)^2=25\\pi~ m². Therefore ~k=25~.");
ask("Overall length or straight length?","A running loop is 36 m from tip to tip and 12 m wide, with two semicircular ends. Find the length of one straight in metres and then the rectangular area in m².",
  track,start(12,3,0),[24,288],"The model shows a half-scale version. Account for one radius at each end.",
  "Each semicircle contributes 6 m to the tip-to-tip length. A straight measures ~36-2(6)=24~ m.",
  "The width is 12 m, so the rectangular area is ~24(12)=288~ m².","ordered");
ask("Choose a valid cut","A rectangular card 14 cm by 8 cm has a semicircular notch of diameter 8 cm cut inward from one short side. What is the new perimeter in cm?",
  track,start(14,4,1),"~36+4\\pi~","A notch replaces one straight side with a curved edge. Trace this shape separately.",
  "Three straight sides remain, measuring ~14+14+8=36~ cm. The removed side was the diameter of the notch.",
  "The radius is 4 cm. Add the new arc of length ~4\\pi~ cm, giving ~36+4\\pi~ cm.",
  ["~44+4\\pi~","~36-4\\pi~","~36+4\\pi~","~28+8\\pi~"]);
ask("Change only the straights","A loop with semicircular ends has constant width 14 m. The builder increases the area by 84 m² by extending the rectangle. Find the increase in the total perimeter in metres.",
  track,start(8,7,0),12,"Only the rectangle changes area. Both exposed straights get longer.",
  "An extension of x metres adds ~14x~ m². Solve ~14x=84~ to find ~x=6~.",
  "The two arcs are unchanged. The two straight runs together increase by ~2(6)=12~ m.");

section("Open and close a curved strip",undefined,10,[6,7,9,10],
  "Two concentric arcs with radii ~R>r>0~ and angle ~0<\\theta<2\\pi~ bound an annular sector. Subtract the inner sector to get ~A=\\tfrac12(R^2-r^2)\\theta~. Both arcs contribute to the perimeter, as do two radial ends of length ~R-r~. Closing the strip into a complete ring removes both ends from the exposed boundary.",
  ["A curved flower bed","A bed runs through 1.5 radians with inner radius 5 m and outer radius 9 m. Its area is ~\\tfrac12(81-25)(1.5)=42~ m². Its boundary is ~(9+5)(1.5)+2(9-5)=29~ m, including both short ends."]);
ask("A quadrant of paving","A 90° strip has inner radius 6 m and width 4 m. The paved area is ~k\\pi~ m². Find k.",
  strip,start(6,6,4),16,"The outer radius is the inner radius plus the width.",
  "The radii are 10 m and 6 m. A quadrant is one quarter of a complete ring.",
  "The area is ~\\pi(100-36)/4=16\\pi~ m², so ~k=16~.");
ask("Count four edges","A strip subtends ~2\\pi/3~ radians with inner radius 7 m and outer radius 11 m. Its perimeter is ~a\\pi+b~ metres. Find a, then b.",
  strip,start(8,7,4),[12,8],"Add the two arc lengths. Each end spans the difference of the radii.",
  "The arcs total ~(7+11)(2\\pi/3)=12\\pi~ m.",
  "The two ends together measure ~2(11-7)=8~ m. This gives ~12\\pi+8~ m.","ordered");
ask("From area to angle","An annular sector with radii 3 m and 9 m has area 63 m². Find its angle in radians.",
  strip,start(7,3,6),"7/4","The coefficient of the angle is half the difference of the squares.",
  "Write ~63=\\tfrac12(81-9)\\theta=36\\theta~.",
  "The angle is ~63/36=7/4~ radians. This is between 0 and a full turn.");
ask("When the ends meet","A complete flat ring has outer radius 12 cm and inner radius 8 cm. No slit remains. Find the coefficient of π in the total length of its boundaries in cm.",
  strip,start(23,8,4),40,"Move one more step in the model. Identify every edge still exposed.",
  "Only the inner and outer circles remain. Their circumferences are ~16\\pi~ cm and ~24\\pi~ cm.",
  "Adding them gives ~40\\pi~ cm. No radial end is exposed, so the coefficient is 40.");
ask("Reject an impossible sweep","A design uses an annular sector of radii 4 m and 6 m with no repeated coverage. Select every possible area in m² for a sector strictly smaller than the full ring.",
  strip,start(20,4,2),"~15\\pi~|60","Find the area of the complete ring. Test both the lower and the upper limit.",
  "The complete area is ~\\pi(36-16)=20\\pi~ m², about 62.83 m². A sector must have positive area strictly below this.",
  "Both ~15\\pi~ and 60 qualify. The value ~20\\pi~ gives a full ring and 65 requires more than one turn.",
  ["~15\\pi~","~20\\pi~","60","65"]);

section("Overlap or total coverage?",undefined,11,[11,13,15],
  "Two equal discs of radius r have centres a distance d apart. For ~0<d<2r~, their common chord lies halfway between the centres. The angle at each centre for the overlap is ~\\theta=2\\arccos(d/(2r))~. The lens consists of two equal segments, so its area is ~r^2(\\theta-\\sin\\theta)~. To find the union, subtract this overlap once from the sum of both disc areas.",
  ["Two crossed beams","Two spotlights form discs of radius 5 m with centres 8 m apart. The half chord is ~\\sqrt{25-16}=3~ m. For ~\\theta=2\\arccos(4/5)~, the overlap is ~25(\\theta-\\sin\\theta)\\approx8.18~ m². The illuminated union has area ~50\\pi-25(\\theta-\\sin\\theta)\\approx148.90~ m²."]);
ask("Centres one radius apart","Two discs have radius 6 m and centres 6 m apart. The common chord subtends a smaller angle of ~k\\pi~ radians at each centre. Find k.",
  lens,start(10,6,0),"2/3","Use the midpoint of the line of centres and one end of the common chord.",
  "The right triangle has adjacent side 3 m and hypotenuse 6 m. The half-angle has cosine ~1/2~.",
  "Double ~\\pi/3~ to obtain ~2\\pi/3~. The coefficient is ~2/3~.");
ask("Two short arcs","Two circular spray zones each have radius 9 m. Their centres are 9 m apart. The lens perimeter is ~p\\pi~ m. Find p.",
  lens,start(10,9,0),12,"Follow the curved boundary of the overlap. The common chord lies inside it.",
  "The half-angle has cosine ~4.5/9=1/2~, giving an angle of ~2\\pi/3~ at each centre.",
  "Both arcs together measure ~2(9)(2\\pi/3)=12\\pi~ m. The coefficient is 12.");
ask("An exact overlap","Two circles of radius 6 cm have centres 6 cm apart. Their common area is ~a\\pi-b\\sqrt3~ cm². Find a, then b.",
  lens,start(10,6,0),[24,18],"Use the sum of the two segments. Their sector angles are both 120°.",
  "Each angle is ~2\\arccos(1/2)=2\\pi/3~. Each segment contributes half of ~6^2(\\theta-\\sin\\theta)~.",
  "The area is ~36(2\\pi/3-\\sqrt3/2)=24\\pi-18\\sqrt3~ cm². The coefficients are 24 and 18.","ordered");
ask("Total area covered","Two transmitters each cover a disc of radius 5 km. Their centres are 6 km apart. Find the area covered by at least one transmitter in km² to 2 decimal places.",
  lens,start(12,5,1),"134.71","The two complete disc areas include the overlap twice.",
  "The common chord is 3 km from each centre. With ~\\theta=2\\arccos(3/5)~, the lens has area ~25(\\theta-\\sin\\theta)=22.36476\\ldots~ km².",
  "Use the unrounded lens area. The union has area ~50\\pi-25(\\theta-\\sin\\theta)=134.71487\\ldots~ km², giving 134.71 km².","precision");
ask("Outer boundary only","Discs of radius 3 m have centres 3 m apart. The outer perimeter of their union is ~k\\pi~ m. Find k.",
  lens,start(10,3,1),8,"Switch between the lens and the union. The union keeps the longer arcs.",
  "Each interior arc subtends ~2\\arccos(1/2)=2\\pi/3~. Each exposed arc subtends ~2\\pi-2\\pi/3=4\\pi/3~.",
  "Two such arcs have length ~2(3)(4\\pi/3)=8\\pi~ m. No straight edge is exposed, so ~k=8~.");

section("Use a separate angle for each circle",undefined,11,[16,17,19,20],
  "For unequal circles, draw the line of centres perpendicular to the common chord. We will use cases where the centres lie on opposite sides of that chord. Let h be half the chord, and a and b the distances from the centres to it. The radii are ~\\sqrt{a^2+h^2}~ and ~\\sqrt{b^2+h^2}~. Find the two angles separately and add the areas of the two minor segments.",
  ["Why one angle will not do","Take ~h=3~, ~a=4~ and ~b=3~ in metres. The radii are 5 m and ~3\\sqrt2~ m. The angles are ~2\\arctan(3/4)~ and ~\\pi/2~. The two sectors have total area ~25\\arctan(3/4)+9\\pi/2~ m². Remove the triangles of areas 12 and 9 m² to get about 9.22 m²."]);
ask("Reconstruct two circles","A common chord is 24 cm long. The centres are on opposite sides, 5 cm and 9 cm from the chord. Find the radii in cm in the same order.",
  pair,start(12,5,9),[13,15],"Both right triangles have a leg of length 12 cm.",
  "For the first circle ~r_1^2=5^2+12^2=169~. For the second ~r_2^2=9^2+12^2=225~.",
  "Take positive square roots. The radii are 13 cm and 15 cm, respectively.","ordered");
ask("Separate the two triangle areas","Two centres are 7 cm apart on opposite sides of their common chord, which has length 8 cm. Find the sum of the areas of the triangles joining each centre to both chord endpoints, in cm².",
  pair,start(4,3,4),28,"Use the common chord as the base of both triangles.",
  "The heights are the distances to the chord. Their sum is 7 cm because the chord separates the centres.",
  "The sum of the two areas is ~\\tfrac12(8)(7)=28~ cm².");
ask("Locate the common chord","Two circles have radii 13 m and 15 m. Their centres, 14 m apart, are on opposite sides of their common chord. How far in metres is the chord from the centre of the smaller circle?",
  pair,start(12,5,9),5,"Call this distance x. Write the square of half the chord in two ways.",
  "The other distance is ~14-x~. Set ~169-x^2=225-(14-x)^2~.",
  "The squared terms cancel to give ~169=29+28x~. Hence ~x=5~ m. This lies between the two centres.");
ask("Measure both arcs","A common chord of length 8 m separates two centres. Their distances to the chord are 3 m and 4 m. Find the perimeter of the lens in metres to 2 decimal places.",
  pair,start(4,3,4),"18.16","Find both radii and both central angles. The chord is inside the lens.",
  "Half the chord is 4 m. The radii are 5 m and ~4\\sqrt2~ m. The angles are ~2\\arctan(4/3)~ and ~\\pi/2~.",
  "Add the arcs. The perimeter is ~10\\arctan(4/3)+2\\pi\\sqrt2=18.1587\\ldots~ m, giving 18.16 m.","precision");
ask("Two unequal segments","A common chord of length 12 cm separates two centres. Their distances from it are 8 cm and 6 cm. Find the overlap area in cm² to 2 decimal places.",
  pair,start(6,8,6),"36.90","Calculate the two sector areas, then remove the two triangles with base 12 cm.",
  "The squared radii are 100 and 72. The half-angles are ~\\arctan(6/8)~ and ~\\pi/4~. The sectors have total area ~100\\arctan(3/4)+18\\pi~ cm².",
  "The triangles total ~6(8+6)=84~ cm². Subtraction gives ~36.898778\\ldots~ cm², or 36.90 cm² to two places.","precision");

section("Model a taut loop",undefined,14,[21,23,25,27],
  "Round posts of equal radius r stand with their centres at the vertices of a regular polygon. View them from above. A taut loop follows straight common tangents and circular contact arcs. Radii to the tangent points are parallel and perpendicular to each tangent. Each straight section therefore equals one centre spacing. The loop turns once in all, so the arcs total ~2\\pi r~.",
  ["A loop around five posts","Five posts of radius 2 cm have centres at the vertices of a regular pentagon with side 7 cm. The gap between neighbouring posts is 3 cm. Each turn is ~2\\pi/5~ radians, so the arcs sum to ~4\\pi~ cm. Add five tangents of 7 cm to obtain ~35+4\\pi~ cm."]);
ask("Three touching cylinders","Three circular posts of radius 3 cm touch each other in pairs. A thin string wraps tightly around the outside. Its length is ~a+b\\pi~ cm. Give a, then b.",
  rope,start(0,3,3),[18,6],"The centres form an equilateral triangle. The curved parts together form one circumference.",
  "Touching posts have centre spacing 6 cm. The three tangent lengths total ~3(6)=18~ cm.",
  "The three curved pieces together have length ~2\\pi(3)=6\\pi~ cm. The coefficients are 18 and 6.","ordered");
ask("Length of one contact arc","A belt wraps tightly round six equal wheels of radius 4 cm with centres on a regular hexagon of side 11 cm. The arc on one wheel is ~k\\pi~ cm long. Find k.",
  rope,start(3,4,6),"4/3","The belt turns through one sixth of a revolution at each wheel.",
  "The turn is ~2\\pi/6=\\pi/3~ radians. The radius of the contact arc is 4 cm.",
  "Its length is ~4\\pi/3~ cm, so ~k=4/3~. The clear gap affects the straight sections only.");
ask("Recover the gaps","A taut loop of length ~48+10\\pi~ cm surrounds four posts of radius 5 cm. Their centres form a square. Find the clear gap in cm between adjacent posts.",
  rope,start(1,5,4),2,"Remove the curved length first. Divide what remains among four equal straight tangents.",
  "The arcs total ~2\\pi(5)=10\\pi~ cm. Each tangent therefore has length ~48/4=12~ cm.",
  "The centre spacing is 12 cm and the diameter is 10 cm. The clear gap is ~12-10=2~ cm.");
ask("Choose a feasible layout","Five equal posts of radius 3 cm have centres at the vertices of a regular pentagon. The posts may touch but cannot overlap. Which of these taut loop lengths in cm are feasible?",
  rope,start(0,3,5),"~30+6\\pi~|~45+6\\pi~","Find the smallest possible centre spacing. The total curved length is fixed.",
  "Each spacing must be at least 6 cm. Five straight sections need at least 30 cm, and the arcs need another ~6\\pi~ cm.",
  "The lengths ~30+6\\pi~ and ~45+6\\pi~ give spacings 6 and 9 cm. Both are feasible. The two smaller totals leave less than 6 cm per side.",
  ["~15+6\\pi~","~25+6\\pi~","~30+6\\pi~","~45+6\\pi~"]);
ask("Area inside the loop","Four posts of radius 2 cm have centres forming a square of side 9 cm. A taut string goes round them. Including the posts, the enclosed area is ~a+b\\pi~ cm². Find a, then b.",
  rope,start(5,2,4),[153,4],"Split the shape into the central square, four rectangular strips and four quarter discs.",
  "The square has area 81 cm². The strips add ~4(9)(2)=72~ cm², giving ~81+72=153~ cm².",
  "Four quarter discs make one disc of area ~4\\pi~ cm². The total is ~153+4\\pi~ cm².","ordered");
ask("Enlarge the whole layout","The radii of the posts and all the centre distances are multiplied by ~3/2~. Give the factor for the new loop length and then the factor for the new enclosed area.",
  rope,start(2,4,4),["3/2","9/4"],"All straight lengths and radii change together. The angles stay the same.",
  "Tangent lengths and arc lengths are multiplied by ~3/2~, so the total loop length has this same factor.",
  "The enclosed shapes are similar. Areas scale by ~(3/2)^2=9/4~. The factors are ~3/2~ and ~9/4~.","ordered");
ask("Keep the spacings fixed","Four equal posts stand with their centres fixed at the corners of a square of side 12 cm. Increase each radius from 3 cm to 5 cm. How much longer must the taut loop be, in cm?",
  rope,start(6,3,4),"~4\\pi~","Do the straight tangent lengths depend on the clear gap alone?",
  "The final diameter is 10 cm, so the posts still fit. Each straight tangent stays at 12 cm because the centres have not moved.",
  "The arcs grow from ~6\\pi~ to ~10\\pi~ cm in total. The required increase is ~4\\pi~ cm.",
  ["~2\\pi~","~4\\pi~","~8+4\\pi~","~16+4\\pi~"]);

section("Exit check",undefined,6,[28,29,30],
  "Check that you measured the requested region. Label each arc with its radius and angle, keep construction lines out of the perimeter and test that your dimensions describe a possible shape.",
  ["A full-turn trap","A strip of width 2 m has inner radius 7 m. As the opening narrows, its perimeter approaches ~32\\pi+4~ m. Once it forms an uncut ring, only the two circumferences remain. Their sum is ~32\\pi~ m."]);
ask("Work back from two arc lengths","In an annular sector the outer arc is 21 m long and the inner arc is 15 m long. The width is 4 m. Find the angle in radians, then the area in m².",
  strip,start(6,10,4),["3/2",72],"Subtract the arc lengths to eliminate the inner radius.",
  "The difference in arc lengths is the width times the angle. Thus ~4\\theta=21-15=6~ and ~\\theta=3/2~.",
  "The radii are ~21/(3/2)=14~ m and ~15/(3/2)=10~ m. The area is ~\\tfrac12(196-100)(3/2)=72~ m².","ordered");
ask("Recover the common patch","Two discs of radius 10 cm have centres 16 cm apart. Find their common area in cm² to 2 decimal places.",
  lens,start(16,10,0),"32.70","Use two equal segments. The chord is 8 cm from each centre.",
  "Each sector has angle ~\\theta=2\\arccos(8/10)~ radians. The lens has area ~100(\\theta-\\sin\\theta)~ cm².",
  "Evaluating before rounding gives ~32.70022\\ldots~ cm², or 32.70 cm².","precision");
ask("Choose a safe cable length","A taut cable surrounds six equal circular columns of radius 2 m whose centres form a regular hexagon. Adjacent columns have a clear gap of 3 m. Allow an extra 1.2 m for a join. Find the least whole number of metres to order.",
  rope,start(3,2,6),56,"Determine the centre spacing, include the full turn and allow for the join before rounding.",
  "The centre spacing is ~2(2)+3=7~ m. The straight parts total 42 m, and the arcs total ~4\\pi~ m.",
  "Including the join gives ~42+4\\pi+1.2=55.766\\ldots~ m. Order 56 m so the cable reaches.");

export const p1CompositesDeck=assemble(advancedLessons.find(l=>l.id==="p1Composites")!,groups,cards,{model:lens,seed:start(10,5,0)},{
  hook:"Two lamps cast overlapping circles on a floor. Which arcs bound the brightest patch, and which ones bound the whole lit floor?",
  objective:"Build a model from arcs, triangles and straight edges, then calculate an exposed perimeter, overlap area or total coverage.",
  success:"I can trace the outside, choose a radius and an angle for each arc, count overlaps once and reject impossible layouts.",
  codes:"9709 P1 · 1.4 Circular measure · Composite shapes",
  homework:"An annular sector has radii 6 m and 10 m and angle 2 radians. Find its area and perimeter. Two discs of radius 4 m have centres 4 m apart. Find the exact area of their union. A taut cord surrounds four posts of radius 3 cm with centres forming a square of side 10 cm. Find the length and the area it encloses.",
  examples,notes:[
    ["Trace","Mark each exposed edge once. An internal join contributes no length."],
    ["Strip","For an open annular sector, ~P=(R+r)\\theta+2(R-r)~ and ~A=\\tfrac12(R^2-r^2)\\theta~."],
    ["Overlap","Split the lens at the common chord. Use each segment's own angle and radius."],
    ["Coverage","Add the two areas and subtract the overlap once for their union."],
    ["Taut loop","For equal posts on a regular polygon, add the polygon perimeter and one post circumference."]
  ]
});
