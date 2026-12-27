import {advancedLessons} from "./public-advanced-lessons";
import type {P1SectorAreaModel} from "./public-p1-sector-area-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<P1SectorAreaModel>();
const part="p1SectorFraction",scale="p1AreaScale",fan="p1ArcProduct",find="p1RecoverSector",budget="p1BudgetSector";
const start=(...v:number[])=>[...v,0];


section("Take a share of the disc",undefined,9,[1,2,4],
  "An angle of ~\\theta~ radians occupies ~\\theta/(2\\pi)~ of a full turn. A sector occupies the same fraction of the disc. Multiplying by ~\\pi r^2~ gives ~A=\\tfrac12r^2\\theta~. Use radians in this formula. With a degree measure you can instead take the corresponding fraction of 360°.",
  ["An exact share","A sector of radius 12 cm has angle ~75^\\circ~. Its area is ~(75/360)\\pi(12)^2=30\\pi~ cm². Converting first gives ~5\\pi/12~ radians, so ~\\tfrac12(144)(5\\pi/12)=30\\pi~ cm² as well."]);
ask("A quarter of a disc","A 90° sector has radius 6 cm and area ~a\\pi~ cm². Find a.",
  part,start(6,6,0),9,"Compare 90° with one complete turn.",
  "The full disc has area ~\\pi(6)^2=36\\pi~ cm². A right angle takes a quarter of this area.",
  "Divide by 4 to get ~9\\pi~ cm². The coefficient is 9.");
ask("From a diameter to an area","A sector of a circle of diameter 20 cm subtends ~135^\\circ~. Find the coefficient of π in its area in cm².",
  part,start(9,10,0),"75/2","Find the radius before squaring. Reduce the angle as a fraction of 360°.",
  "The radius is 10 cm and the sector covers ~135/360=3/8~ of a disc.",
  "Its area is ~(3/8)(100\\pi)=75\\pi/2~ cm². Enter ~75/2~.");
ask("One fraction, two measurements","A sector subtends ~5\\pi/6~ radians in a circle of radius 8 cm. What fraction of the disc does it occupy?",
  part,start(10,8,1),"5/12","The denominator for a complete turn is ~2\\pi~ radians.",
  "Divide the angle by a full turn. The ratio is ~(5\\pi/6)/(2\\pi)=5/12~.",
  "The same fraction multiplies the full area. The radius cancels when the sector is compared with its own disc.");
ask("Use the larger angle","A rotating blade of length 6 cm sweeps through ~240^\\circ~ about one end. Which area does it sweep out?",
  part,start(16,6,0),"~24\\pi~ cm²","Follow the stated rotation, which is greater than half a turn.",
  "The area of the full disc is ~36\\pi~ cm². The sweep is ~240/360=2/3~ of the full disc.",
  "Thus the area is ~24\\pi~ cm². The remaining smaller sector has area ~12\\pi~ cm².",
  ["~12\\pi~ cm²","~24\\pi~ cm²","~36\\pi~ cm²","~48\\pi~ cm²"]);
ask("A missing angle in degrees","A sector has radius 12 cm and area ~42\\pi~ cm². Find its angle in degrees.",
  part,start(7,12,0),105,"Divide the sector area by the whole disc area first.",
  "The fraction is ~42\\pi/(144\\pi)=7/24~.",
  "Multiply a full turn by ~7/24~. The angle is ~360(7/24)=105~ degrees.");

section("Separate radius and angle effects",undefined,10,[6,7,9,10],
  "At fixed radius, area is proportional to angle. At fixed angle, area is proportional to the square of the radius. When comparing two sectors, keep track of which measurement changes before applying a scale factor.",
  ["Change two measurements together","A sector of radius 4 cm has angle 2 radians, so its area is 16 cm². Triple the radius but halve the angle. The factor is ~3^2/2=9/2~. The new area is 72 cm², agreeing with ~\\tfrac12(12)^2(1)~."]);
ask("Radians already given","Find the area in cm² of a sector of radius 8 cm and angle 1.25 radians.",
  scale,start(5,8,1),40,"Square the radius but only multiply by the angle once.",
  "Substitute to get ~A=\\tfrac12(8)^2(5/4)~.",
  "This gives ~32(5/4)=40~ cm². No additional factor of π is needed.");
ask("A scale drawing grows","A sector has radius 6 cm and angle 1.5 radians. Its radius is doubled with the angle fixed. Give the original and enlarged areas in cm² in that order.",
  scale,start(6,6,2),[27,108],"The length factor is 2. Find the area factor.",
  "The first area is ~\\tfrac12(36)(1.5)=27~ cm².",
  "The doubled radius squares to four times the original square. The second area is ~4(27)=108~ cm².","ordered");
ask("Keep the radius fixed","A sector of radius 10 cm increases in angle from 0.75 to 2.25 radians. By what factor does its area increase?",
  scale,start(9,10,1),3,"In a ratio of areas with equal radii, cancel the common factor.",
  "Both areas contain the same factor ~\\tfrac12(10)^2=50~.",
  "The ratio of new to old is therefore ~2.25/0.75=3~. The angle has tripled, so the area has tripled.");
ask("Separate arc and area","Two sectors have the same angle of 2 radians. Their radii are 5 cm and 15 cm. Select every true comparison.",
  scale,start(8,5,3),"The arc length triples.|The area is nine times as large.|The larger sector has area 225 cm².",
  "Arc length contains one factor of r. Area contains two.",
  "The radius ratio is 3, so ~s=r\\theta~ triples and ~A=\\tfrac12r^2\\theta~ grows by a factor of 9.",
  "The areas are ~5^2=25~ and ~15^2=225~ cm² because the angle is 2 radians.",
  ["The arc length triples.","The area triples.","The area is nine times as large.","The larger sector has area 225 cm²."]);
ask("Preserve the shaded area","A sector of radius 4 cm and angle 3 radians is redrawn with radius 8 cm. Find the new angle in radians if the area stays the same.",
  scale,start(3,4,2),"3/4","Doubling the radius multiplies the square of the radius by four. Compensate with the angle.",
  "The starting area is ~\\tfrac12(16)(3)=24~ cm².",
  "The new area is ~32\\theta~. Equating to 24 gives ~\\theta=24/32=3/4~ radians.");

section("Use the arc as the second measurement",undefined,10,[11,13,15],
  "Replace ~r\\theta~ by the arc length s in ~\\tfrac12r^2\\theta~. This gives the exact formula ~A=\\tfrac12rs~. A fan of triangles gives a visual check. Straight chords leave a little area uncovered. More and narrower triangles reduce that gap.",
  ["A wire and a radius","A curved wire 22 cm long forms the arc of a sector of radius 8 cm. The area is ~\\tfrac12(8)(22)=88~ cm². A second route gives ~\\theta=22/8=11/4~ radians, then ~\\tfrac12(64)(11/4)=88~ cm²."]);
ask("No angle on the drawing","The arc of a sector measures 14 cm and the radius is 9 cm. Find its area in cm².",
  fan,start(14,9,2),63,"Use the product of the arc length and radius.",
  "Substitute in ~A=\\tfrac12rs~ to obtain ~A=\\tfrac12(9)(14)~.",
  "The result is 63 cm². Both factors are lengths, giving square centimetres.");
ask("Reconstruct the arc","A sector of radius 10 cm has area 85 cm². Find its arc length in cm.",
  fan,start(17,10,3),17,"Rearrange the area formula with s as the unknown.",
  "From ~85=\\tfrac12(10)s~ obtain ~85=5s~.",
  "This gives ~s=17~ cm. The resulting angle is ~17/10~ radians, less than a full turn.");
ask("Use area and arc together","An arc has length 15 cm and its sector has area 60 cm². Enter the radius in cm followed by the central angle in radians.",
  fan,start(15,8,2),[8,"15/8"],"Find r from the area and arc, then use the arc formula to recover the angle.",
  "Solve ~60=\\tfrac12(15)r~ to get ~r=120/15=8~ cm.",
  "Now ~\\theta=s/r=15/8~ radians. Substitution in ~\\tfrac12r^2\\theta~ returns 60 cm².","ordered");
ask("A fixed wire on two circles","An arc 12 cm long is laid first on a circle of radius 5 cm and then on one of radius 8 cm. By how many cm² does the sector area increase?",
  fan,start(12,8,1),18,"Here it is the arc length that stays fixed.",
  "The respective areas are ~\\tfrac12(5)(12)=30~ cm² and ~\\tfrac12(8)(12)=48~ cm².",
  "The increase is ~48-30=18~ cm². With fixed arc length the area is proportional to the radius.");
ask("The missing curved strips","A sector of radius 6 cm and arc length 12 cm is filled with equal triangles from the centre to consecutive points on the arc. What happens as their number doubles repeatedly?",
  fan,start(12,6,2),"The total rises towards 36 cm² from below.",
  "Inspect the uncovered strips between chords and arcs. Find the exact sector area separately.",
  "The sector area is ~\\tfrac12(6)(12)=36~ cm². Each straight chord leaves out a curved strip.",
  "Inserting the midpoint of each short arc adds a triangle over the old chord. The strips shrink, so the total increases towards 36 cm².",
  ["The total stays at 36 cm².","The total rises towards 36 cm² from below.","The total falls towards 36 cm² from above.","The total approaches 72 cm²."]);

section("Recover missing dimensions",undefined,11,[16,17,19,20],
  "For a known area and a positive angle, ~r=\\sqrt{2A/\\theta}~. For a known radius, ~\\theta=2A/r^2~. Use the positive square root for a length. A single sector with two separate radial edges needs ~0<\\theta<2\\pi~.",
  ["Keep an exact length","If the area is 40 cm² and the angle is 2.5 radians, ~r^2=80/2.5=32~. The radius is ~4\\sqrt2~ cm. The arc is ~2.5(4\\sqrt2)=10\\sqrt2~ cm. Multiplying the radius by half this arc gives 40 cm²."]);
ask("The radius is a length","The area of a sector is 36 cm² and its angle is 2 radians. Find its radius in cm.",
  find,start(6,1,1),6,"Isolate the square of the radius first.",
  "The area equation reduces to ~36=r^2~.",
  "The mathematical roots are 6 and −6. A radius is positive, so use 6 cm.");
ask("Recover two lengths","A sector of angle 3 radians has area 54 cm². Enter the radius and the arc length in cm in that order.",
  find,start(6,2,1),[6,18],"Find the radius before multiplying by the angle.",
  "Use ~r^2=2(54)/3=36~ to obtain ~r=6~ cm.",
  "The arc length is ~6(3)=18~ cm. Half the product of these two lengths is 54 cm².","ordered");
ask("Infer an unknown angle","A sector has radius 8 cm and area 48 cm². Calculate its angle in radians.",
  find,start(8,3,0),"3/2","Divide twice the area by the squared radius.",
  "The equation ~48=\\tfrac12(64)\\theta~ gives ~32\\theta=48~.",
  "Hence ~\\theta=48/32=3/2~ radians. The corresponding arc length is 12 cm.");
ask("Between integer settings","A sector has area 18 cm² and angle 1.5 radians. Which expression gives its exact radius?",
  find,start(5,5,1),"~2\\sqrt6~ cm","The model can test integer radii. Use the equation to find the value between them.",
  "Compute ~r^2=36/1.5=24~. Since ~16<24<25~, the radius lies strictly between 4 cm and 5 cm.",
  "Take the positive square root. Simplifying ~\\sqrt{24}=2\\sqrt6~ gives the exact length.",
  ["~24~ cm","~4\\sqrt3~ cm","~2\\sqrt6~ cm","~2\\sqrt3~ cm"]);
ask("Check a reflex sector","A sector of area 98 cm² subtends 4 radians. Find its perimeter in cm.",
  find,start(7,6,1),42,"A reflex sector still has two radii and one arc.",
  "Calculate ~r^2=196/4=49~, so ~r=7~ cm. Its arc length is ~7(4)=28~ cm.",
  "The angle lies between π and ~2\\pi~. Adding both radii gives ~28+14=42~ cm.");

section("A fixed perimeter can give two sectors",undefined,14,[21,23,25,27],
  "Write the perimeter as ~2h~. Removing two radii leaves an arc ~s=2(h-r)~. Therefore ~A=r(h-r)~. This quadratic is symmetric about ~r=h/2~. Solve for all possible radii, then check the arc is positive and ~s/r<2\\pi~. A root of the quadratic alone is not enough.",
  ["Two different designs","For perimeter 24 cm and area 32 cm², solve ~r(12-r)=32~. The factors are ~(r-4)(r-8)=0~. With ~r=4~ the arc is 16 cm and the angle is 4 radians. With ~r=8~ the arc is 8 cm and the angle is 1 radian. Both designs work."]);
ask("Spend the boundary length","A sector has perimeter 40 cm and radius 8 cm. Give the arc length in cm followed by the area in cm².",
  budget,start(8,20,0),[24,96],"Two straight sides have already used part of the perimeter.",
  "Subtract ~2(8)~ from 40 to get the arc length ~s=24~ cm.",
  "The area is ~\\tfrac12(8)(24)=96~ cm². The angle is 3 radians, so this sector is possible.","ordered");
ask("Find every radius","Find both radii in cm of sectors with perimeter 40 cm and area 96 cm².",
  budget,start(12,20,1),[8,12],"Use the half-perimeter 20 and express the arc in terms of r.",
  "The area is ~\\tfrac12r(40-2r)=96~, so ~r^2-20r+96=(r-8)(r-12)=0~.",
  "The radii 8 and 12 give angles ~24/8=3~ and ~16/12=4/3~ radians. Both lie between zero and a full turn.");
ask("Pair the two angles","Two sectors of perimeter 40 cm have radii 8 cm and 12 cm. Enter their angles in radians in order of increasing radius.",
  budget,start(8,20,0),[3,"4/3"],"The two sectors have different arc lengths. Work out each one.",
  "For radius 8 the arc is ~40-16=24~ cm, so the angle is ~24/8=3~ radians.",
  "For radius 12 the arc is ~40-24=16~ cm, so the angle is ~16/12=4/3~ radians.","ordered");
ask("Maximum area without calculus","What is the greatest possible sector area in cm² for a fixed perimeter of 36 cm?",
  budget,start(9,18,1),81,"Complete the square in ~r(18-r)~.",
  "Write ~A=18r-r^2=81-(r-9)^2~. This is at most 81.",
  "At ~r=9~ the arc is 18 cm and the angle is 2 radians. The sector is possible, so the bound of 81 cm² is attained.");
ask("Reject an impossible radius","A sector has area 51 cm² and perimeter 40 cm. It must have a central angle strictly less than a complete turn. Find its radius in cm.",
  budget,start(3,20,0),17,"Find the two roots first. Check the angle at each root before accepting it.",
  "Solve ~r^2-20r+51=(r-3)(r-17)=0~. If ~r=3~, the arc is 34 cm and ~34/3>2\\pi~, so it would wind more than once.",
  "For ~r=17~ the arc is 6 cm and ~6/17<2\\pi~. Only 17 cm is admissible.");
ask("Can the target be reached?","How many sectors have perimeter 28 cm and area 50 cm²?",
  budget,start(7,14,1),0,"Use the maximum of the area quadratic to check feasibility.",
  "The area is ~r(14-r)=49-(r-7)^2~. Its greatest possible value is 49 cm².",
  "The requested 50 cm² exceeds that bound. There are no such sectors.");
ask("Which design is reflex?","Two sectors each have perimeter 32 cm and area 60 cm². Find the radius in cm of the one whose angle exceeds π radians.",
  budget,start(6,16,0),6,"Compare the angle made by each candidate rather than comparing only the radii.",
  "Solve ~r(16-r)=60~ to obtain ~r=6~ or ~r=10~. Their arc lengths are 20 cm and 12 cm respectively.",
  "The angles are ~20/6=10/3~ and ~12/10=6/5~ radians. Only ~10/3~ lies between π and ~2\\pi~, so the required radius is 6 cm.");

section("Exit check",undefined,6,[28,29,30],
  "Choose a formula that uses the data you have. Check the dimensions, test the angle and substitute a reconstructed sector back into both measurements.",
  ["A consistency test","A proposed design has radius 5 cm, angle 2 radians and area 50 cm². Its arc is 10 cm, so the area is ~\\tfrac12(5)(10)=25~ cm². The stated area is twice the true area."]);
ask("A fractional sweep","A sector has radius 12 cm and angle ~7\\pi/12~ radians. Express its area in cm² as ~a\\pi~. Find a.",
  part,start(7,12,1),42,"The given angle is in radians, so use it directly.",
  "Substitute ~A=\\tfrac12(12)^2(7\\pi/12)~.",
  "Simplifying gives ~72(7\\pi/12)=42\\pi~ cm². The required coefficient is 42.");
ask("Recover the boundary","A sector has arc length 16 cm and area 72 cm². Find its perimeter in cm.",
  fan,start(16,9,3),34,"Find the radius from ~2A=rs~.",
  "Rearrange to get ~r=144/16=9~ cm. The angle is ~16/9~ radians, which is possible.",
  "The perimeter is ~16+2(9)=34~ cm.");
ask("A second radius","A sector has radius 7 cm and perimeter 36 cm. A different sector has the same perimeter and area. Give its radius in cm followed by its angle in radians.",
  budget,start(7,18,0),[11,"14/11"],"Use the symmetry of the quadratic ~r(18-r)~.",
  "The first area is ~7(18-7)=77~ cm². The other radius must be ~18-7=11~ cm, since ~11(18-11)=77~.",
  "The new arc is ~36-22=14~ cm. The angle is ~14/11~ radians. Both sectors have positive angles below one complete turn.","ordered");

export const p1SectorAreaDeck=assemble(advancedLessons.find(l=>l.id==="p1SectorArea")!,groups,cards,{model:part,seed:start(5,12,0)},{
  hook:"Can one length of edging enclose the same sector area in two different ways? Compare the radii and test which designs fit inside a single circle.",
  objective:"Derive both sector area formulas and reconstruct a sector from its area, arc length, angle or perimeter.",
  success:"I can choose between the two area formulas, recover missing dimensions and check every candidate against the angle and perimeter.",
  codes:"9709 P1 · 1.4 Circular measure · Sector area and reconstruction",
  homework:"Find the exact area of a sector of radius 9 cm and angle 80°. An arc 20 cm long bounds a sector of area 110 cm². Find the angle. Find all possible radii of sectors with perimeter 30 cm and area 54 cm².",
  examples,notes:[
    ["Disc fraction","Multiply the fraction of a turn by the full disc area."],
    ["Radians","With the angle in radians use ~A=\\tfrac12r^2\\theta~."],
    ["Known arc","Since ~s=r\\theta~, the area is also ~A=\\tfrac12rs~."],
    ["Scaling","At constant angle the area scales with the square of the radius. At constant arc length it scales with the radius."],
    ["Perimeter","For perimeter ~2h~, use ~A=r(h-r)~ and check that ~0<2(h-r)/r<2\\pi~."]
  ]
});
