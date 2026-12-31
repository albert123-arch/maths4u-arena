import {advancedLessons} from "./public-advanced-lessons";
import type {FMWireCentresModel} from "./public-fm-centres-of-mass-of-rods-and-wires-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<FMWireCentresModel>();
const a="fmWireCentresLine",b="fmWireCentresElbow",c="fmWireCentresFrame",d="fmWireCentresArc",e="fmWireCentresClip";
const start=(...v:number[])=>[...v,0];

section("Replace a rod by its midpoint mass",undefined,10,[1,2,4],
  "A uniform straight rod of length L and linear density ~\\lambda~ has mass ~\\lambda L~ at its midpoint for the purpose of finding its centre of mass. Mark a single origin for the entire assembly. Compute ~\\bar x=\\sum m_i x_i/\\sum m_i~ with signed coordinates. Mass is positive even when the centre lies left of the origin. The first moment of mass has units kg m.",
  ["A heavy short extension","A rod from ~x=-2~ to 0 m has density 3 kg/m. A second rod from 0 to 4 m has density 1 kg/m. Their masses are 6 and 4 kg, at ~-1~ and 2 m. The total first moment is ~6(-1)+4(2)=2~ kg m. Thus ~\\bar x=2/10=1/5~ m. The centre lies just right of the join. About that centre, ~6(-1-1/5)+4(2-1/5)=0~ confirms balance."]);
ask("Choose a mass measure","A frame is bent from thin wire of constant linear density. Which quantity should weight the midpoint of each straight section when finding the centre of mass?",
  a,start(0,0,0),"The length of the section","Write the mass of a section in terms of its density.",
  "Its mass is ~\\lambda L~. Every first moment and the total mass contain the same factor ~\\lambda~.",
  "Cancelling that common factor leaves lengths as weights.",["The length of the section","The area enclosed by the frame","The square of the length"]);
ask("Keep the negative midpoint","A straight uniform rod spans ~x=-9~ to ~x=3~ m. Find the x coordinate of its centre of mass in metres.",
  a,start(3,0,1),-3,"Average the signed endpoint coordinates.",
  "The midpoint coordinate is ~(-9+3)/2=-6/2~.",
  "It is ~-3~ m, which lies 6 m from each endpoint.");
ask("Distinguish mass from first moment","A rod of linear density 2.5 kg/m covers ~-4\\le x\\le0~ m. Give its mass in kg and its signed first moment ~mx~ about the origin in kg m.",
  a,start(5,1,0),[10,-20],"The mass uses the length. Its coordinate uses the midpoint.",
  "The rod is 4 m long so has mass ~2.5(4)=10~ kg. Its centre lies at ~-2~ m.",
  "Its first moment is ~10(-2)=-20~ kg m.","ordered");
ask("Combine unequal rods","A 3 m rod extends left from the origin at 2 kg/m. A 5 m rod extends right at 1 kg/m. Find the signed x coordinate of their common centre in metres.",
  a,start(8,1,1),"7/22","Keep the two linear densities until you have both masses.",
  "The masses are 6 and 5 kg at ~-3/2~ and ~5/2~ m. Their total first moment is ~-9+25/2=7/2~ kg m.",
  "Dividing by the total mass 11 kg gives ~\\bar x=7/22~ m.");
ask("Infer a density ratio","Rods of lengths 2 m and 6 m extend left and right from a joint. They balance at the joint. Find the left density divided by the right density.",
  a,start(12,0,1),9,"Both mass and midpoint distance depend on length.",
  "For densities p and q, the first moment magnitudes are ~2p(1)~ and ~6q(3)~.",
  "Balance gives ~2p=18q~, so ~p/q=9~.");

section("Locate a bent wire in the plane",undefined,10,[6,7,9,10],
  "Record each component mass and its two centre coordinates. Use the same denominator for ~\\bar x~ and ~\\bar y~. A point on an axis makes a zero contribution to just one numerator. It still contributes to the total mass. A bent wire can have its centre of mass in empty space.",
  ["An L with unequal densities","A 4 m horizontal arm goes right from O at 1 kg/m. A 3 m arm goes up from O at 2 kg/m. Replace them by 4 kg at ~(2,0)~ and 6 kg at ~(0,3/2)~. Then ~\\bar x=(8+0)/10=4/5~ and ~\\bar y=(0+9)/10=9/10~ m. The point lies on the segment between the two midpoints since it is three fifths of the way from the first to the second."]);
ask("Use both coordinates","A straight uniform wire joins ~(-2,5)~ and ~(6,-1)~ m. Find the coordinates of its centre of mass in metres, x first.",
  b,start(0,0,0),[2,2],"Average the endpoints in each coordinate separately.",
  "The x midpoint is ~(-2+6)/2=2~ m.",
  "The y midpoint is ~(5-1)/2=2~ m. The centre is ~(2,2)~ m.","ordered");
ask("Put an arm below the axis","A uniform wire has one leg from O to ~(6,0)~ and the other from O to ~(0,-4)~ m. Find ~\\bar x,\\bar y~ in metres.",
  b,start(2,1,0),["9/5","-4/5"],"The vertical leg has a negative midpoint coordinate.",
  "Use lengths 6 and 4 at midpoints ~(3,0)~ and ~(0,-2)~. The weighted sums are 18 and ~-8~.",
  "Divide both by 10 to obtain ~(9/5,-4/5)~ m.","ordered");
ask("Change just one density","A horizontal arm from O to ~(4,0)~ m has density 3 kg/m. An upright arm from O to ~(0,4)~ m has density 1 kg/m. Find the centre coordinates in metres, x first.",
  b,start(5,0,1),["3/2","1/2"],"Equal lengths do not guarantee equal masses.",
  "The masses are 12 kg at ~(2,0)~ and 4 kg at ~(0,2)~.",
  "Thus ~G=(24/16,8/16)=(3/2,1/2)~ m, nearer the denser arm.","ordered");
ask("Explain an empty balance point","A uniform wire forms two nonzero perpendicular arms joined at one end. Where is the centre of mass relative to their midpoints?",
  b,start(8,1,1),"On the open segment joining the midpoints","Treat each arm as a positive point mass.",
  "The weighted mean of two distinct points with positive weights lies strictly between those points.",
  "Here those points are the arm midpoints. The segment between them lies away from the physical wire except at its ends.",["At the joint","On the open segment joining the midpoints","At the outer end of the longer arm"]);
ask("Infer the missing mass","A horizontal arm of mass 6 kg has centre ~(3,0)~ m. A vertical arm has centre ~(0,2)~ m. Their combined centre has x coordinate 2 m. Give the vertical arm mass in kg and the combined y coordinate in metres.",
  b,start(13,0,0),[3,"2/3"],"Start with the x equation to find the denominator.",
  "With vertical mass m the x equation is ~18/(6+m)=2~, giving ~m=3~ kg.",
  "Then ~\\bar y=3(2)/(6+3)=2/3~ m.","ordered");

section("Distinguish a frame from a filled triangle",undefined,11,[11,12,14,15],
  "For a triangular wire frame, find all three side lengths and midpoints. The mean of the vertex coordinates gives the centroid of a uniform filled triangle. It generally fails for a wire frame whose mass is distributed along the sides. Symmetry can remove one coordinate calculation, but only when it applies to the masses too.",
  ["A triangular outline","Uniform wire follows the triangle with vertices ~(0,0),(4,0),(0,3)~ m. The sides have lengths 4, 3 and 5 m. Their midpoints are ~(2,0),(0,3/2),(2,3/2)~. The total length is 12 m. Thus ~\\bar x=(8+10)/12=3/2~ and ~\\bar y=(9/2+15/2)/12=1~ m. A uniform filled triangle would give ~(4/3,1)~ m. Agreement in one coordinate alone does not verify the model."]);
ask("Measure the sloping section","A uniform wire frame has vertices ~(0,0),(12,0),(0,5)~ m. Find the perimeter in metres.",
  c,start(0,0,0),30,"Calculate the length of the third side.",
  "The sloping length is ~\\sqrt{12^2+5^2}=13~ m.",
  "The total wire length is ~12+5+13=30~ m.");
ask("Weight a sloping midpoint","A wire joins ~(12,0)~ to ~(0,5)~ m with linear density 2 kg/m. Find its first moment ~mx~ in kg m.",
  c,start(3,1,0),156,"The midpoint supplies the coordinate and the hypotenuse supplies the mass.",
  "The length is 13 m, so mass is 26 kg. The midpoint is ~(6,5/2)~ m.",
  "Its first moment in x is ~26(6)=156~ kg m.");
ask("Complete a right-angled frame","A uniform wire follows the three sides joining ~(0,0),(12,0),(0,5)~ m. Find its centre coordinates in metres, x first.",
  c,start(6,0,1),[5,"3/2"],"Include the whole perimeter in both denominators.",
  "The x numerator using lengths is ~12(6)+13(6)=150~. The y numerator is ~5(5/2)+13(5/2)=45~.",
  "The total length is 30 m, giving ~(5,3/2)~ m.","ordered");
ask("Use reflection symmetry","A uniform triangular wire frame has vertices ~(-3,0),(3,0),(0,4)~ m. Find its centre of mass coordinates in metres, x first.",
  c,start(8,1,1),[0,"5/4"],"The two equal sides have equal masses and opposite midpoint x coordinates.",
  "Symmetry gives ~\\bar x=0~. Each sloping side has length 5 and midpoint height 2 m. The base has length 6.",
  "Hence ~\\bar y=(5(2)+5(2))/16=5/4~ m.","ordered");
ask("Change a side density","A frame has vertices ~(0,0),(4,0),(0,3)~ m. The horizontal and vertical wires have density 1 kg/m and the sloping wire has density 2 kg/m. Find ~\\bar x,\\bar y~ in metres.",
  c,start(12,1,0),["28/17","39/34"],"The sloping side has mass 10 kg.",
  "Masses 4, 3 and 10 kg have respective midpoints ~(2,0),(0,3/2),(2,3/2)~. The mass is 17 kg.",
  "The moments are ~4(2)+10(2)=28~ and ~3(3/2)+10(3/2)=39/2~ kg m. Thus ~G=(28/17,39/34)~ m.","ordered");

section("Use the supplied circular arc result",undefined,10,[16,17,19],
  "For a uniform thin arc of radius r with total angle ~2\\alpha~ radians, use the supplied result ~OG=r\\sin\\alpha/\\alpha~ along its symmetry bisector, towards the arc. The length is ~2r\\alpha~. A straight chord is another wire with its own midpoint and length. Distinguish an arc from a filled circular sector.",
  ["A semicircular arc with a diameter","A semicircular wire of radius 3 m lies above the x axis with centre O. The arc has length ~3\\pi~ and centre height ~6/\\pi~ m. A straight wire of the same density closes the diameter. Its length is 6 m and its midpoint is O. By symmetry ~\\bar x=0~. Hence ~\\bar y=3\\pi(6/\\pi)/(3\\pi+6)=6/(\\pi+2)~ m. Adding the low wire reduces the height from ~6/\\pi~ m."]);
ask("Halve the central angle","A circular wire subtends ~120^\\circ~ at its centre. In the formula ~r\\sin\\alpha/\\alpha~ what is ~\\alpha~ in radians?",
  d,start(0,0,0),"~\\pi/3~","The formula uses half the full angle.",
  "The total angle is ~120^\\circ=2\\pi/3~ radians.",
  "Halving gives ~\\alpha=\\pi/3~.",["~2\\pi/3~","~\\pi/3~","~\\pi/6~"]);
ask("Use an exact arc length","A quarter-circle wire has radius 8 m. Its length is ~k\\pi~ m. Find k.",
  d,start(3,1,0),4,"Multiply radius by the full angle in radians.",
  "A quarter turn subtends ~\\pi/2~. Thus the wire length is ~8(\\pi/2)=4\\pi~ m.",
  "Comparing coefficients gives ~k=4~.");
ask("Locate a semicircular wire","A uniform semicircular arc of radius 5 m lies above its horizontal diameter. Using ~OG=r\\sin\\alpha/\\alpha~ for total angle ~2\\alpha~, write its centre height as ~k/\\pi~ m and find k.",
  d,start(6,0,1),10,"The half-angle is ~\\pi/2~.",
  "The distance is ~5\\sin(\\pi/2)/(\\pi/2)=10/\\pi~ m and symmetry puts G vertically above O.",
  "Hence ~k=10~.");
ask("Resolve a quarter arc","A uniform quarter-circle wire of radius 6 m joins ~(6,0)~ and ~(0,6)~ in the first quadrant. Use ~OG=r\\sin\\alpha/\\alpha~ for total angle ~2\\alpha~. Write ~G=(a/\\pi,b/\\pi)~ m and give a and b.",
  d,start(8,1,1),[12,12],"Resolve along the bisector at ~45^\\circ~.",
  "With ~\\alpha=\\pi/4~, the distance along the bisector is ~6(\\sqrt2/2)/(\\pi/4)=12\\sqrt2/\\pi~ m.",
  "Each component is this distance divided by ~\\sqrt2~, giving ~a=b=12~.","ordered");
ask("Include a heavier diameter","A semicircular arc of radius 4 m has density 1 kg/m and centre height ~8/\\pi~ m. The closing diameter has density 2 kg/m. The combined height is ~k/(\\pi+4)~ m. Find k.",
  d,start(12,0,1),8,"Include the diameter mass even though its height is zero.",
  "The masses are ~4\\pi~ kg and 16 kg. Their total vertical first moment is ~4\\pi(8/\\pi)=32~ kg m.",
  "Thus ~\\bar y=32/(4\\pi+16)=8/(\\pi+4)~ m and ~k=8~.");

section("Add point masses and solve backwards",undefined,12,[21,22,24,26],
  "A bead or clip adds a point mass, independent of the wire length. If the desired balance point is G, use signed offsets from G and require ~\\sum m_i(x_i-\\bar x)=0~. Check that a movable clip can actually reach the calculated position. A negative coordinate may be valid. A negative physical mass is not.",
  ["Restore balance at the origin","A uniform rod of mass 8 kg extends from ~x=-4~ to 4 m. Fix 2 kg at the right end and place a 4 kg clip at x. The rod itself has zero first moment about O. To balance there, ~2(4)+4x=0~, giving ~x=-2~ m. The clip lies on the rod. A 1 kg clip would need ~x=-8~ m, so it cannot achieve the same balance."]);
ask("Add a mass to the end","A uniform 4 kg rod covers ~0\\le x\\le6~ m. A 2 kg bead is fixed at ~x=6~ m. Find the new centre coordinate in metres.",
  e,start(0,0,0),4,"Replace the rod by a mass at 3 m.",
  "The first moment is ~4(3)+2(6)=24~ kg m.",
  "The total mass is 6 kg and ~\\bar x=24/6=4~ m.");
ask("Recover an unknown bead mass","A 6 kg uniform rod extends from 0 to 8 m. A bead at 8 m shifts the centre to 5 m. Find its mass in kg.",
  e,start(2,1,0),2,"Take first moments about the required centre.",
  "The rod contributes ~6(4-5)=-6~ kg m. The bead contributes ~m(8-5)=3m~ kg m.",
  "Balance gives ~3m=6~, so ~m=2~ kg.");
ask("Set a signed clip position","A uniform rod is centred at the origin and extends from ~-5~ to 5 m. A 3 kg bead is at ~x=4~ m. Where on the rod must a 4 kg clip sit to balance the whole system at O? Give x in metres.",
  e,start(4,0,1),-3,"The rod contributes zero to the first moment about its centre.",
  "We need ~3(4)+4x=0~.",
  "This gives ~x=-3~ m. Its negative coordinate is allowed because the rod extends left of O.");
ask("Reject an unreachable location","A uniform rod extends from ~-3~ to 3 m and carries 5 kg at its right end. Can a 4 kg clip on the rod restore balance at the origin?",
  e,start(6,1,1),"No, the required point is off the rod","Compare the maximum opposing first moment with the fixed first moment.",
  "The end mass gives 15 kg m. The clip can supply at most 12 kg m in the opposite direction.",
  "It would require ~x=-15/4~ m, beyond the left endpoint. Balance is impossible.",["Yes, at the left endpoint","Yes, at an interior point","No, the required point is off the rod"]);
ask("Find the least clip mass","A rod centred at O extends 2 m to either side. A 6 kg bead is fixed 1.5 m right of O. Find the smallest clip mass in kg that can restore balance at O.",
  e,start(9,1,0),"9/2","Minimise the mass by maximising its available arm.",
  "The required opposing first moment has magnitude ~6(1.5)=9~ kg m. A clip has at most a 2 m arm.",
  "Therefore ~m\\ge9/2~ kg, with equality at the left end.");
ask("Balance a two-dimensional frame","A wire frame has mass 5 kg and centre ~(2,1)~ m. A point mass of 3 kg is fixed at ~(-2,5)~ m. Give both coordinates of the new centre in metres.",
  e,start(12,0,1),["1/2","5/2"],"Add the point mass to each first moment.",
  "The new mass is 8 kg. The x sum is ~5(2)+3(-2)=4~ and the y sum is ~5(1)+3(5)=20~ kg m.",
  "Dividing by 8 gives ~(1/2,5/2)~ m.","ordered");
ask("Explain a density change","Every section of an unloaded wire frame has its linear density multiplied by the same positive number. Geometry is unchanged. What happens to its centre of mass?",
  e,start(16,0,0),"It stays fixed","Compare numerator and denominator for each coordinate.",
  "All masses acquire the same multiplier. Both first moments and total mass therefore scale by that factor.",
  "The multiplier cancels from both coordinates, so the centre stays fixed.",["It moves towards the longest side","It stays fixed","It moves to the origin"]);

section("Check an assembly",undefined,7,[28,29,30],
  "Label the reference axes and mark every component centre. Keep the mass, x coordinate and y coordinate of each component together. Use symmetry where the densities permit it. Check that the predicted centre lies inside the convex hull, the smallest convex region enclosing the assembly. Verify the signed first moments about the proposed centre.",
  ["An arc, a diameter and a clip","A semicircular arc of radius 2 m and its diameter are wire at 1 kg/m. The arc lies above the x axis, with centre height ~4/\\pi~ m. Attach a 2 kg clip at ~(2,0)~ m. The masses are ~2\\pi,4,2~ kg. The clip supplies the only x first moment, 4 kg m. The arc supplies the only y first moment, 8 kg m. Hence ~G=(2/(\\pi+3),4/(\\pi+3))~ m. Both coordinates are positive and the point lies below the centre of the arc alone."]);
ask("Exit · Check a signed average","Masses 4 kg and 6 kg lie at ~x=-2~ and ~x=3~ m. Give the common centre coordinate in metres.",
  a,start(5,0,0),1,"Preserve the signs of the positions.",
  "The first moment is ~4(-2)+6(3)=10~ kg m.",
  "The total mass is 10 kg, so the centre is at ~x=1~ m.");
ask("Exit · Bend equal lengths","A uniform wire consists of the segments from O to ~(8,0)~ and from O to ~(0,8)~ m. Give its centre coordinates in metres.",
  b,start(8,1,1),[2,2],"The arms have equal mass.",
  "Their midpoints are ~(4,0)~ and ~(0,4)~ m.",
  "Averaging the two midpoint vectors gives ~(2,2)~ m.","ordered");
ask("Exit · Close a semicircle","A uniform semicircular wire has radius 7 m and centre height ~14/\\pi~ m above its diameter. A diameter wire of the same density is added. Write the new height as ~k/(\\pi+2)~ m and find k.",
  d,start(14,0,0),14,"Use relative masses equal to the wire lengths.",
  "The lengths are ~7\\pi~ and 14 m. The vertical moment using lengths is ~7\\pi(14/\\pi)=98~.",
  "Dividing by ~7\\pi+14~ gives ~14/(\\pi+2)~ m, hence ~k=14~.");

export const fmWireCentresDeck=assemble(advancedLessons.find(l=>l.id==="fmWireCentres")!,groups,cards,{model:a,seed:start(0,0,0)},{
  hook:"Can a bent wire balance about a point where there is no material at all?",
  objective:"Locate centres of rods, wire frames and circular arcs using signed first moments and linear density.",
  success:"I can select the correct mass for each component and reject an impossible balancing position.",
  codes:"9231 Further Mechanics · Equilibrium of a rigid body · 3.2",
  homework:"A triangular wire frame has vertices (0, 0), (6, 0) and (0, 8) m. Its density is 1 kg/m throughout. Find the mass and centre of the bare frame. A clip at (6, 0) m moves the combined x coordinate to 3 m. Find the clip mass. Calculate the new y coordinate and check both signed first moments about the new centre.",
  examples,notes:[
    ["Straight rod","Replace it by its mass at the midpoint."],
    ["Density","Use length times mass per unit length."],
    ["Frame","Include each side once and work from one origin."],
    ["Arc","Use the half-angle in radians to find the distance along the bisector."],
    ["Inverse problem","Verify the mass is positive and the position is attainable."]
  ]
});
