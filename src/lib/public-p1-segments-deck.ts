import {advancedLessons} from "./public-advanced-lessons";
import type {P1SegmentsModel} from "./public-p1-segments-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<P1SegmentsModel>();
const bisect="p1SplitChord",fit="p1ChordTest",turn="p1TriangleSweep",peel="p1SegmentLayers",cut="p1CutDisc";
const start=(...v:number[])=>[...v,0];


section("Split the isosceles triangle",undefined,9,[1,2,4],
  "A chord is a straight line segment joining two points A and B on a circle. Draw OM perpendicular to AB from the centre O. The two right triangles have the same hypotenuse length r and share OM, so they are congruent. M bisects AB and OM bisects the smaller central angle ~\\theta~. In triangle OAM, ~AM=r\\sin(\\theta/2)~ and ~OM=r\\cos(\\theta/2)~.",
  ["From the centre to the chord","A chord of length 24 cm spans a circle of radius 15 cm. Half the chord is 12 cm. The perpendicular distance from the centre to it is ~\\sqrt{15^2-12^2}=9~ cm. Using 24 instead of 12 would give a negative radicand."]);
ask("The other half","A chord of a circle of radius 14 cm subtends ~\\pi/3~ radians at the centre. Find its length in cm.",
  bisect,start(4,14,0),14,"Reveal M. Which length is opposite the angle at O in triangle OAM?",
  "The angle at O in the right triangle is ~\\pi/6~. Hence ~AM=14\\sin(\\pi/6)=7~ cm.",
  "M is the midpoint, so ~AB=2AM=14~ cm.");
ask("Find both lengths","A radius of 10 cm meets the end of a chord. The angle between the two radii to its ends is 120°. Find the distance from the centre to the chord in cm, then the square of the chord length in cm².",
  bisect,start(8,10,1),[5,300],"Use 60° in each of the right triangles.",
  "The distance is ~10\\cos60^\\circ=5~ cm. The half chord has square ~10^2-5^2=75~.",
  "Doubling a length multiplies its square by 4. The square of the full chord is ~4(75)=300~ cm².","ordered");
ask("Check the measuring tape","A chord of length 16 cm is 15 cm from the centre of a circle. What is the diameter in cm?",
  bisect,start(4,16,1),34,"The distance to the chord is perpendicular to it. Use half the measured width.",
  "The legs of a right triangle are 8 cm and 15 cm, so its hypotenuse is ~\\sqrt{64+225}=17~ cm.",
  "The hypotenuse is one radius. The diameter is twice this, 34 cm.");
ask("Depth of a curved cover","A circular cover has radius 12 cm. Its straight edge subtends ~2\\pi/3~ radians. How deep is the smaller curved piece at the midpoint of this edge, in cm?",
  bisect,start(8,12,1),6,"Extend OM to the nearer point of the arc. This whole line from O is a radius.",
  "The distance from O to the midpoint is ~12\\cos(\\pi/3)=6~ cm.",
  "Only part of the radius lies beyond the chord. The depth is ~12-6=6~ cm.");
ask("A very shallow arch","A straight span is 24 m wide. The midpoint of the smaller circular arc is 3 m above the midpoint of the span. Find the radius in metres.",
  bisect,start(6,15,1),"51/2","With radius r metres, the distance from the centre to the span is ~r-3~ metres.",
  "Use the right triangle with legs 12 and ~r-3~. Then ~r^2=12^2+(r-3)^2~.",
  "Cancel the squared terms to get ~6r=153~, so ~r=51/2~ m. This is greater than the half span.");

section("Recover the two possible arcs",undefined,10,[6,7,9,10],
  "For chord length c, solve ~\\sin(\\theta/2)=c/(2r)~. The smaller angle is ~2\\arcsin(c/(2r))~. The other arc subtends ~2\\pi-\\theta~. Check ~0<c\\leq 2r~ before using the inverse sine and set the calculator to radians. A diameter gives two equal semicircles.",
  ["One chord and two readings","For ~c=5\\sqrt2~ cm and ~r=5~ cm the ratio is ~\\sqrt2/2~. The angles are ~2(\\pi/4)=\\pi/2~ and ~3\\pi/2~. Multiplying each by 5 gives arc lengths ~5\\pi/2~ cm and ~15\\pi/2~ cm."]);
ask("Read the half-angle","A circle has radius 10 cm and chord length 12 cm. Find the smaller central angle in radians to 3 decimal places.",
  fit,start(12,10,0),"1.287","Check that your inverse sine gives the angle of a right triangle.",
  "The sine of the half-angle is ~6/10=0.6~. The half-angle is ~\\arcsin(0.6)=0.643501\\ldots~ radians.",
  "Double the unrounded value. The smaller angle is ~1.287002\\ldots~ radians, or 1.287 radians.","precision");
ask("Long way round","In a circle of radius 9 cm a chord is also 9 cm long. The longer arc has length ~k\\pi~ cm. Find k.",
  fit,start(9,9,1),15,"The two radii and the chord form an equilateral triangle.",
  "The smaller angle is ~\\pi/3~ radians. Subtract from ~2\\pi~ to obtain ~5\\pi/3~.",
  "The longer arc has length ~9(5\\pi/3)=15\\pi~ cm, so ~k=15~.");
ask("Fit the proposed bars","A carpenter has a circular frame of internal radius 7 cm. Choose all bar lengths that could join two points of the inner circle.",
  fit,start(16,7,0),"9 cm|14 cm","Compare each proposal with the largest possible chord.",
  "The largest chord passes through the centre and has length ~2(7)=14~ cm.",
  "The 9 cm bar fits off centre. The 14 cm bar fits as a diameter. Both longer bars exceed the diameter.",
  ["9 cm","14 cm","14.1 cm","21 cm"]);
ask("Reason about inverse sine","For a chord of length 10 cm and radius 13 cm, a student obtains ~0.39479\\ldots~ radians by evaluating ~\\arcsin(5/13)~. Which angle has the student found?",
  fit,start(10,13,0),"Half the smaller central angle","Sketch the perpendicular bisector of the chord.",
  "The side of length 5 cm is half the chord. It is opposite the angle between a radius and the perpendicular bisector.",
  "The full smaller angle is twice the result, about 0.790 radians. The inverse sine returned half of that angle.",
  ["The reflex angle","The angle at an end of the chord","Half the smaller central angle","The smaller central angle"]);
ask("Shortest curved route","A circular rail of radius 15 m has stops separated by a straight distance of 18 m. Find the shorter distance along the rail in metres to 2 decimal places.",
  fit,start(12,10,0),"19.31","Find the angle from the chord, then use the arc formula. Keep full precision.",
  "Half the chord is 9 m. The central angle is ~2\\arcsin(9/15)~ radians.",
  "The route length is ~30\\arcsin(3/5)=19.30503\\ldots~ m, giving 19.31 m. This exceeds the straight distance.","precision");

section("Compare triangles between two radii",undefined,10,[11,13,15],
  "For the smaller central angle ~\\theta~, triangle OAB has area ~T=\\tfrac12 r^2\\sin\\theta~. Equivalently, take AB as the base and OM as its height. Two supplementary angles have the same sine. With fixed radius, the triangle has greatest area when the two radii meet at a right angle.",
  ["Match two triangle areas","For radius 4 cm and angle 30°, the triangle area is ~8\\sin30^\\circ=4~ cm². An angle of 150° gives the same area. The second triangle has a longer chord but a shorter perpendicular height."]);
ask("At right angles","Two radii of length 11 cm meet at 90°. What area in cm² lies inside the triangle formed by the radii and their chord?",
  turn,start(6,11,0),"121/2","Use one radius as the base and the other as the height.",
  "The triangle has two perpendicular sides of length 11 cm.",
  "Its area is ~\\tfrac12(11)(11)=121/2~ cm².");
ask("One angle, two methods","The radius is 8 cm and the smaller central angle is 60°. The triangle area is ~k\\sqrt3~ cm². Find k.",
  turn,start(4,8,0),16,"The included angle formula takes the sine of the whole central angle.",
  "The two sides are 8 cm long and ~\\sin60^\\circ=\\sqrt3/2~.",
  "The area is ~\\tfrac12(8)^2(\\sqrt3/2)=16\\sqrt3~ cm², giving ~k=16~.");
ask("Locate both positions","The two equal sides of a triangle are radii of 12 cm. Its area is 36 cm². Find both possible included angles in degrees between 0° and 180°.",
  turn,start(2,12,1),[30,150],"Divide by half the square of the radius. Compare supplementary angles.",
  "Write ~36=72\\sin\\theta~, so ~\\sin\\theta=1/2~ and the acute solution is 30°.",
  "The other angle is ~180^\\circ-30^\\circ=150^\\circ~. Both give area 36 cm².");
ask("Compare heights","A triangle has two sides of 13 cm and a base of 10 cm. It sits inside a sector whose radii are the two equal sides. Find its area in cm².",
  turn,start(3,13,0),60,"Find the perpendicular height by splitting the base.",
  "Half the base is 5 cm, so the height is ~\\sqrt{13^2-5^2}=12~ cm.",
  "With the whole base the area is ~\\tfrac12(10)(12)=60~ cm².");
ask("Find the limiting radius","The triangle formed by two radii and a chord must have area 50 cm². Find the smallest possible radius in cm.",
  turn,start(5,10,1),10,"Ask which angle gives the most area for a fixed radius.",
  "Since ~\\sin\\theta\\leq1~, the area cannot exceed ~r^2/2~. Therefore ~r^2\\geq100~.",
  "The positive radius must be at least 10 cm. Perpendicular radii of length 10 cm give the required area exactly.");

section("Remove the triangle",undefined,11,[16,17,19,20],
  "A sector has two radii and an arc as its boundary. A segment has a chord and an arc. For the minor segment, subtract the triangle area from the smaller sector area. In radians this gives ~S=\\tfrac12r^2(\\theta-\\sin\\theta)~. For a narrow piece the two areas can be very close, so subtract before rounding.",
  ["From a quadrant to a segment","A 90° sector of radius 8 cm has area ~16\\pi~ cm². Its triangle has area 32 cm². Removing that triangle leaves a circular segment of area ~16\\pi-32~ cm², about 18.27 cm²."]);
ask("Account for the missing piece","A quarter disc of radius 6 cm is cut along the chord joining the ends of its arc. The area of the curved segment is ~9\\pi-b~ cm². Find b.",
  peel,start(6,6,0),18,"Lift the triangle in the model. Its sides include two perpendicular radii.",
  "A quarter of the disc has area ~\\pi(6)^2/4=9\\pi~ cm². The triangle has area ~6^2/2=18~ cm².",
  "The remaining area is ~9\\pi-18~ cm², so ~b=18~.");
ask("Separate the exact terms","A chord subtends ~2\\pi/3~ radians in a circle of radius 12 cm. The minor segment has area ~a\\pi-b\\sqrt3~ cm². Find a, then b.",
  peel,start(8,12,1),[48,36],"Use the whole included angle and retain the exact sine.",
  "The sector area is ~72(2\\pi/3)=48\\pi~ cm². The triangle area is ~72\\sin(2\\pi/3)=36\\sqrt3~ cm².",
  "Subtract to obtain ~48\\pi-36\\sqrt3~ cm². The coefficients are 48 and 36 in that order.","ordered");
ask("Check the angle unit","A chord subtends 75° in a circle of radius 10 cm. Choose the expression for the minor segment area in cm², with all trigonometric arguments in radians.",
  peel,start(5,10,2),"~50(5\\pi/12-\\sin(5\\pi/12))~","Convert 75° before using the sector formula.",
  "The angle is ~75\\pi/180=5\\pi/12~ radians. The factor ~r^2/2~ equals 50.",
  "The sector uses the angle and the triangle uses its sine. Subtract the triangle to get ~50(5\\pi/12-\\sin(5\\pi/12))~.",
  ["~50(75-\\sin75)~","~50(5\\pi/12-\\sin(5\\pi/12))~","~50\\sin(5\\pi/12)~","~100(5\\pi/12-\\sin(5\\pi/12))~"]);
ask("Keep the small difference","A 15° sector has radius 12 cm. Calculate its minor segment area in cm² to 3 decimal places.",
  peel,start(1,12,2),"0.215","Use a single calculator expression so that rounding does not erase the small difference.",
  "The angle is ~\\pi/12~ radians. Take ~72(\\pi/12-\\sin(\\pi/12))~.",
  "This gives ~0.21458467\\ldots~ cm². Round only at the end to get 0.215 cm².","precision");
ask("Recover a radius from a segment","A minor segment subtends a right angle at the centre. Its area is ~25(\\pi-2)~ cm². Find the radius in cm.",
  peel,start(6,9,1),10,"Write the sector and triangle areas in terms of r. Factor their difference.",
  "The area is ~\\pi r^2/4-r^2/2=r^2(\\pi-2)/4~.",
  "Cancel the common positive factor ~\\pi-2~. Then ~r^2=100~, so ~r=10~ cm.");

section("Decide which side to keep",undefined,14,[21,23,25,27],
  "The two segments together make the disc. Subtract the minor segment from ~\\pi r^2~ to find the major one. The perimeter of either segment is its arc length plus the chord length. When the selected angle ~\\phi~ is reflex, ~\\sin\\phi~ is negative. The expression ~\\tfrac12 r^2(\\phi-\\sin\\phi)~ adds the triangle to the reflex sector, as required.",
  ["Keep the centre","A chord of length 6 cm in a circle of radius 6 cm makes a 60° angle at the centre. The small segment area is ~6\\pi-9\\sqrt3~ cm². The major area is ~36\\pi-(6\\pi-9\\sqrt3)=30\\pi+9\\sqrt3~ cm². Its perimeter is ~10\\pi+6~ cm."]);
ask("A cut through the centre","A disc of diameter 16 cm is cut into two equal semicircles. The boundary length of one piece is ~a\\pi+b~ cm. Give a, then b.",
  cut,start(0,8,0),[8,16],"Trace one piece. Count the straight edge once.",
  "The radius is 8 cm, so half the circumference is ~8\\pi~ cm.",
  "Add the diameter of 16 cm for a perimeter of ~8\\pi+16~ cm. The coefficients are 8 and 16.","ordered");
ask("Restore the triangle","The smaller angle at the centre is 90° and the radius is 10 cm. Which expression gives the area of the major segment in cm²?",
  cut,start(-7,10,0),"~75\\pi+50~","Find the smaller curved piece first. The centre belongs to the larger piece.",
  "The smaller segment has area ~25\\pi-50~ cm², while the disc has area ~100\\pi~ cm².",
  "The difference is ~100\\pi-(25\\pi-50)=75\\pi+50~ cm². The triangle stays with the major sector.",
  ["~75\\pi-50~","~75\\pi~","~75\\pi+50~","~25\\pi-50~"]);
ask("Offset cutting blade","A blade cuts across a circular board of radius 10 cm at a distance of 6 cm from its centre. Find the smaller piece's perimeter in cm to 2 decimal places.",
  cut,start(6,10,1),"34.55","Derive both the chord and the angle from the perpendicular distance.",
  "The half chord is ~\\sqrt{10^2-6^2}=8~ cm. The smaller angle is ~2\\arccos(6/10)~ radians.",
  "Add the 16 cm chord to the curved length. This gives ~16+20\\arccos(0.6)=34.5459\\ldots~ cm, or 34.55 cm.","precision");
ask("Measure the broad face","A disc of radius 5 cm has a chord at distance 3 cm from its centre. Find the area of the piece containing the centre, in cm² to 2 decimal places.",
  cut,start(-6,5,0),"67.36","The chord has length 8 cm. Work with the smaller angle before taking the complement.",
  "The half chord is ~\\sqrt{25-9}=4~ cm. The triangle has area ~8(3)/2=12~ cm² and the smaller sector has area ~25\\arccos(3/5)~ cm².",
  "The area required is ~25\\pi-(25\\arccos(3/5)-12)=67.3574\\ldots~ cm², or 67.36 cm².","precision");
ask("New edges after cutting","The perimeters of the two pieces cut from a circular plate total 26 cm more than the original circumference. What is the chord length in cm?",
  cut,start(4,9,1),13,"Separate the curved lengths from all the straight lengths.",
  "The curved lengths still add to one full circumference. Each piece has a copy of the chord as an edge.",
  "For chord length c the extra perimeter is ~2c=26~ cm, giving ~c=13~ cm.");
ask("A reflex sector","A segment is bounded by an arc of angle ~3\\pi/2~ and a chord. The radius is 4 cm. Give the coefficients a and b in its area ~a\\pi+b~ cm², in that order.",
  cut,start(-7,4,0),[12,8],"Use the sine of the reflex angle, including its sign.",
  "Using the angle of the selected arc, the area is ~8(3\\pi/2-\\sin(3\\pi/2))~ cm².",
  "Since ~\\sin(3\\pi/2)=-1~, this gives ~12\\pi+8~ cm². The coefficients are 12 and 8.","ordered");
ask("Same cut, different sizes","A cut on a circular disc moves from 40% of the radius to the right of the centre to the same distance on the left. In each case keep the piece on the right. Select all true statements.",
  cut,start(4,10,0),"The chord length stays the same.|The second piece contains the centre.|The two areas add to one disc area.",
  "Reflect the first cut in a vertical line through the centre. Decide where the reflected small piece lies.",
  "Both chords have the same perpendicular distance from the centre, hence equal lengths. The reflection of the first piece is precisely the piece discarded after the second cut.",
  "The areas therefore add to the disc area. The second piece contains the centre and has a longer arc. Equal chord lengths do not give equal perimeters.",
  ["The chord length stays the same.","The two perimeters are equal.","The second piece contains the centre.","The two areas add to one disc area."]);

section("Exit check",undefined,6,[28,29,30],
  "Start by marking the required arc. Use a half-angle for chord length and the full included angle for triangle area. Check dimensions and compare your area with half a disc.",
  ["Spot a missing edge","A chord is 8 cm long in a circle of radius 5 cm. The smaller arc length is ~10\\arcsin(4/5)~ cm. The perimeter of the minor segment must also include 8 cm, giving about 17.27 cm."]);
ask("A support below the rim","A circular window of radius 13 cm has a straight support 5 cm from its centre. Find the support length in cm if it joins two points on the rim.",
  fit,start(20,13,0),24,"The nearest point of the support to the centre is its midpoint.",
  "Half the support has length ~\\sqrt{13^2-5^2}=12~ cm.",
  "The entire support has length ~2(12)=24~ cm.");
ask("A sector with a straight cut","A circle has radius 8 cm. The smaller angle between radii OA and OB is 30°. Find the area of the minor segment in cm² to 3 decimal places.",
  peel,start(2,8,0),"0.755","Replace 30° by its radian measure. Check which area you must subtract.",
  "The sector area is ~32\\pi/6~ cm². The triangle area is ~32\\sin(\\pi/6)=16~ cm².",
  "Subtract to get ~16\\pi/3-16=0.755160\\ldots~ cm², giving 0.755 cm².","precision");
ask("Keep the longer rim","The chord of a circle of radius 12 cm is 12 cm long. Find the coefficients a and b in the perimeter ~a\\pi+b~ cm of the major segment, in that order.",
  fit,start(12,12,1),[20,12],"Draw the triangle and identify the angle for the longer rim.",
  "All three sides are equal. The smaller central angle is ~\\pi/3~, so the longer rim subtends ~5\\pi/3~.",
  "The arc length is ~12(5\\pi/3)=20\\pi~ cm. Add the chord to get ~20\\pi+12~ cm, so the coefficients are 20 and 12.","ordered");

export const p1SegmentsDeck=assemble(advancedLessons.find(l=>l.id==="p1Segments")!,groups,cards,{model:cut,seed:start(4,10,0)},{
  hook:"Slide a straight cut from one edge of a disc towards the other. Can the cut have the same length twice while the pieces you keep have very different areas?",
  objective:"Use right triangles to relate chords to central angles, then find the areas and perimeters of minor and major segments.",
  success:"I can distinguish a chord from its arc, choose the right angle for each formula and account for the triangle on either side of a cut.",
  codes:"9709 P1 · 1.4 Circular measure · Chords and segments",
  homework:"A chord 30 cm long is 8 cm from the centre. Find the radius. Find both exact segment areas for a chord subtending 90° in a circle of radius 14 cm. A disc of radius 10 cm is cut 8 cm from the centre. Find both perimeters to 2 decimal places and check their sum.",
  examples,notes:[
    ["Bisect","With smaller angle ~\\theta~, the chord is ~2r\\sin(\\theta/2)~ and the perpendicular distance to it is ~r\\cos(\\theta/2)~."],
    ["Inverse","For chord c, check ~c\\leq2r~ before evaluating ~2\\arcsin(c/(2r))~."],
    ["Triangle","Use ~T=\\tfrac12 r^2\\sin\\theta~ or half the chord times the perpendicular distance."],
    ["Segment","In radians, the smaller area is ~\\tfrac12 r^2(\\theta-\\sin\\theta)~. Subtract it from the disc to get the larger area."],
    ["Edge","Add the chord to the selected arc. Each of the two pieces has a straight edge."]
  ]
});
